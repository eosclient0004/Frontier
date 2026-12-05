/*============================================================================================================================================
                                               TRAFFICCONEPREVIEWRENDERER.CPP
============================================================================================================================================*/
// 🧩 Deterministic CPU triangle rasterizer for an actual SketcherScene comparison render

#include "Exhibits/ParametricSketcher/TrafficConePreviewRenderer.h"

#include "Engine/Workspaces/ParametricSketcher/Document/SketcherMatcap.h"
#include "Engine/Workspaces/ParametricSketcher/Viewport/SketcherPortableImage.h"

#include <algorithm>
#include <array>
#include <cmath>
#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <limits>
#include <string>
#include <string_view>
#include <vector>

namespace Frontier::Workspaces::Sketcher
{
namespace
{
struct V3 { double X{}, Y{}, Z{}; };
struct Rgb { double R{}, G{}, B{}; };
struct RasterVertex { double X{}, Y{}, Depth{}, Nx{}, Ny{}, Nz{}; };

constexpr int ImageWidth = 1720;
constexpr int ImageHeight = 1000;
constexpr double CellSpacing = 0.92;
constexpr double RowSpacing = 1.05;

[[nodiscard]] V3 Add(V3 A, V3 B) noexcept { return { A.X + B.X, A.Y + B.Y, A.Z + B.Z }; }
[[nodiscard]] V3 Sub(V3 A, V3 B) noexcept { return { A.X - B.X, A.Y - B.Y, A.Z - B.Z }; }
[[nodiscard]] V3 Mul(V3 A, double S) noexcept { return { A.X * S, A.Y * S, A.Z * S }; }
[[nodiscard]] double Dot(V3 A, V3 B) noexcept { return A.X * B.X + A.Y * B.Y + A.Z * B.Z; }
[[nodiscard]] V3 Cross(V3 A, V3 B) noexcept { return { A.Y * B.Z - A.Z * B.Y, A.Z * B.X - A.X * B.Z, A.X * B.Y - A.Y * B.X }; }
[[nodiscard]] V3 Normalize(V3 A) noexcept
{
    const double L = std::sqrt(Dot(A, A));
    return L > 1.0e-12 ? Mul(A, 1.0 / L) : V3{ 0.0, 0.0, 1.0 };
}

[[nodiscard]] V3 Position(const SketcherSceneCorner& C) noexcept
{
    return { C.Position[0], C.Position[1], C.Position[2] };
}
[[nodiscard]] V3 Normal(const SketcherSceneCorner& C) noexcept
{
    return Normalize({ C.Normal[0], C.Normal[1], C.Normal[2] });
}

[[nodiscard]] double SrgbToLinear(double V) noexcept
{
    V = std::clamp(V, 0.0, 1.0);
    return V <= 0.04045 ? V / 12.92 : std::pow((V + 0.055) / 1.055, 2.4);
}

[[nodiscard]] uint32_t Pack(Rgb C) noexcept
{
    const auto Byte = [](double V)
    {
        V = std::clamp(V, 0.0, 1.0);
        const double Srgb = V <= 0.0031308 ? 12.92 * V : 1.055 * std::pow(V, 1.0 / 2.4) - 0.055;
        return static_cast<uint32_t>(std::clamp(std::lround(Srgb * 255.0), 0l, 255l));
    };
    const uint32_t R = Byte(C.R), G = Byte(C.G), B = Byte(C.B);
    return 0xff000000u | (B << 16u) | (G << 8u) | R;
}

void BlendPixel(std::vector<uint32_t>& Pixels, int X, int Y, Rgb C, double Alpha)
{
    if (X < 0 || Y < 0 || X >= ImageWidth || Y >= ImageHeight) return;
    const std::size_t I = static_cast<std::size_t>(Y * ImageWidth + X);
    const uint32_t P = Pixels[I];
    const Rgb D{ SrgbToLinear((P & 255u) / 255.0),
                 SrgbToLinear(((P >> 8u) & 255u) / 255.0),
                 SrgbToLinear(((P >> 16u) & 255u) / 255.0) };
    Pixels[I] = Pack({ D.R * (1.0 - Alpha) + C.R * Alpha,
                       D.G * (1.0 - Alpha) + C.G * Alpha,
                       D.B * (1.0 - Alpha) + C.B * Alpha });
}

[[nodiscard]] Rgb MaterialColour(const SketcherDocument& Document, const SketcherScene& Scene, uint32_t BodyIndex)
{
    if (BodyIndex >= Scene.Bodies.size()) return { 0.92, 0.20, 0.015 };
    const std::string& Name = SketcherBodyMatcap(Document.Appearance, Scene.Bodies[BodyIndex].Key);
    if (Name == "GlossBlackPlastic") return { 0.025, 0.030, 0.040 };
    if (Name == "Ceramic") return { 0.84, 0.84, 0.80 };
    return { 0.92, 0.20, 0.015 };
}

[[nodiscard]] Rgb Shade(Rgb Base, V3 N, V3 Light, V3 View, bool Ceramic) noexcept
{
    N = Normalize(N);
    const double Diffuse = std::max(0.0, Dot(N, Light));
    const V3 Half = Normalize(Add(Light, View));
    const double Specular = std::pow(std::max(0.0, Dot(N, Half)), Ceramic ? 46.0 : 28.0) * (Ceramic ? 0.12 : 0.27);
    const double Ambient = Ceramic ? 0.42 : 0.30;
    const double Illumination = Ambient + (1.0 - Ambient) * Diffuse;
    return { Base.R * Illumination + Specular,
             Base.G * Illumination + Specular,
             Base.B * Illumination + Specular };
}

[[nodiscard]] std::array<uint8_t, 7> Glyph(char C) noexcept
{
    switch (C)
    {
        case 'A': return { 14,17,17,31,17,17,17 }; case 'B': return { 30,17,17,30,17,17,30 };
        case 'C': return { 14,17,16,16,16,17,14 }; case 'D': return { 30,17,17,17,17,17,30 };
        case 'E': return { 31,16,16,30,16,16,31 }; case 'F': return { 31,16,16,30,16,16,16 };
        case 'G': return { 14,17,16,23,17,17,15 }; case 'H': return { 17,17,17,31,17,17,17 };
        case 'I': return { 14,4,4,4,4,4,14 }; case 'J': return { 7,2,2,2,18,18,12 };
        case 'K': return { 17,18,20,24,20,18,17 }; case 'L': return { 16,16,16,16,16,16,31 };
        case 'M': return { 17,27,21,21,17,17,17 }; case 'N': return { 17,25,25,21,19,19,17 };
        case 'O': return { 14,17,17,17,17,17,14 }; case 'P': return { 30,17,17,30,16,16,16 };
        case 'Q': return { 14,17,17,17,21,18,13 }; case 'R': return { 30,17,17,30,20,18,17 };
        case 'S': return { 15,16,16,14,1,1,30 }; case 'T': return { 31,4,4,4,4,4,4 };
        case 'U': return { 17,17,17,17,17,17,14 }; case 'V': return { 17,17,17,17,17,10,4 };
        case 'W': return { 17,17,17,21,21,21,10 }; case 'X': return { 17,17,10,4,10,17,17 };
        case 'Y': return { 17,17,10,4,4,4,4 }; case 'Z': return { 31,1,2,4,8,16,31 };
        case '0': return { 14,17,19,21,25,17,14 }; case '1': return { 4,12,4,4,4,4,14 };
        case '2': return { 14,17,1,2,4,8,31 }; case '3': return { 30,1,1,14,1,1,30 };
        case '4': return { 2,6,10,18,31,2,2 }; case '5': return { 31,16,16,30,1,1,30 };
        case '6': return { 14,16,16,30,17,17,14 }; case '7': return { 31,1,2,4,8,8,8 };
        case '8': return { 14,17,17,14,17,17,14 }; case '9': return { 14,17,17,15,1,1,14 };
        case '-': return { 0,0,0,31,0,0,0 }; case '.': return { 0,0,0,0,0,12,12 };
        case '/': return { 1,2,2,4,8,8,16 }; default: return {};
    }
}

void DrawText(std::vector<uint32_t>& Pixels, int X, int Y, int Scale, std::string_view Text, Rgb Colour)
{
    const uint32_t Ink = Pack(Colour);
    for (const char Raw : Text)
    {
        const char C = (Raw >= 'a' && Raw <= 'z') ? static_cast<char>(Raw - 'a' + 'A') : Raw;
        const auto Rows = Glyph(C);
        for (int R = 0; R < 7; ++R)
            for (int Col = 0; Col < 5; ++Col)
                if ((Rows[static_cast<std::size_t>(R)] & (1u << (4 - Col))) != 0u)
                    for (int Dy = 0; Dy < Scale; ++Dy)
                        for (int Dx = 0; Dx < Scale; ++Dx)
                        {
                            const int Px = X + Col * Scale + Dx;
                            const int Py = Y + R * Scale + Dy;
                            if (Px >= 0 && Py >= 0 && Px < ImageWidth && Py < ImageHeight)
                                Pixels[static_cast<std::size_t>(Py * ImageWidth + Px)] = Ink;
                        }
        X += 6 * Scale;
    }
}

struct CameraProjection
{
    V3 Target{ 0.0, 0.0, 0.42 };
    V3 Forward{};
    V3 Right{};
    V3 Up{};
    V3 Camera{};
    double Scale{};
    double OffsetX{};
    double OffsetY{};

    [[nodiscard]] std::array<double, 3> Transform(V3 P) const noexcept
    {
        const V3 Rel = Sub(P, Camera);
        return { Dot(Rel, Right), Dot(Rel, Up), Dot(Rel, Forward) };
    }
    [[nodiscard]] RasterVertex Project(V3 P, V3 N) const noexcept
    {
        const auto C = Transform(P);
        return { OffsetX + C[0] * Scale, OffsetY - C[1] * Scale, C[2], N.X, N.Y, N.Z };
    }
};

void RasterTriangle(std::vector<uint32_t>& Pixels, std::vector<double>& DepthBuffer,
                    const RasterVertex& A, const RasterVertex& B, const RasterVertex& C,
                    Rgb Base, V3 Light, V3 View, bool Ceramic)
{
    const double Den = (B.Y - C.Y) * (A.X - C.X) + (C.X - B.X) * (A.Y - C.Y);
    if (std::abs(Den) < 1.0e-10) return;
    const int MinX = std::clamp(static_cast<int>(std::floor(std::min({ A.X, B.X, C.X }))), 0, ImageWidth - 1);
    const int MaxX = std::clamp(static_cast<int>(std::ceil(std::max({ A.X, B.X, C.X }))), 0, ImageWidth - 1);
    const int MinY = std::clamp(static_cast<int>(std::floor(std::min({ A.Y, B.Y, C.Y }))), 0, ImageHeight - 1);
    const int MaxY = std::clamp(static_cast<int>(std::ceil(std::max({ A.Y, B.Y, C.Y }))), 0, ImageHeight - 1);
    for (int Y = MinY; Y <= MaxY; ++Y)
        for (int X = MinX; X <= MaxX; ++X)
        {
            const double Px = X + 0.5, Py = Y + 0.5;
            const double W0 = ((B.Y - C.Y) * (Px - C.X) + (C.X - B.X) * (Py - C.Y)) / Den;
            const double W1 = ((C.Y - A.Y) * (Px - C.X) + (A.X - C.X) * (Py - C.Y)) / Den;
            const double W2 = 1.0 - W0 - W1;
            if (W0 < -1.0e-7 || W1 < -1.0e-7 || W2 < -1.0e-7) continue;
            const double Depth = W0 * A.Depth + W1 * B.Depth + W2 * C.Depth;
            const std::size_t Pixel = static_cast<std::size_t>(Y * ImageWidth + X);
            if (Depth >= DepthBuffer[Pixel]) continue;
            DepthBuffer[Pixel] = Depth;
            const V3 N = Normalize({ W0 * A.Nx + W1 * B.Nx + W2 * C.Nx,
                                     W0 * A.Ny + W1 * B.Ny + W2 * C.Ny,
                                     W0 * A.Nz + W1 * B.Nz + W2 * C.Nz });
            Pixels[Pixel] = Pack(Shade(Base, N, Light, View, Ceramic));
        }
}

[[nodiscard]] Rgb Background(int Y) noexcept
{
    const double T = static_cast<double>(Y) / static_cast<double>(ImageHeight);
    return { 0.0088 + 0.0042 * T, 0.0100 + 0.0040 * T, 0.0160 + 0.0050 * T };
}

} // namespace

bool WriteSolidArcTrafficConeComparisonPng(
    const SketcherScene& Scene,
    const SketcherDocument& Document,
    const std::array<SolidArcTrafficConeDescriptor, static_cast<std::size_t>(SolidArcTrafficConeOrdinal::Count)>& Cones,
    const std::filesystem::path& Path,
    std::string& OutDiagnostic)
{
    OutDiagnostic.clear();
    if (Scene.Corners.empty() || Scene.Faces.empty() || Scene.Bodies.empty())
    {
        OutDiagnostic = "the comparison scene has no rasterizable faces";
        return false;
    }

    CameraProjection Camera{};
    const V3 CameraOffset = Normalize({ 0.22, -1.0, 0.55 });
    Camera.Forward = Mul(CameraOffset, -1.0);
    Camera.Right = Normalize(Cross(Camera.Forward, { 0.0, 0.0, 1.0 }));
    Camera.Up = Normalize(Cross(Camera.Right, Camera.Forward));
    Camera.Camera = Sub(Camera.Target, Mul(Camera.Forward, 7.0));

    double MinU = std::numeric_limits<double>::infinity();
    double MaxU = -MinU, MinV = MinU, MaxV = -MinU;
    for (const SketcherSceneCorner& Corner : Scene.Corners)
    {
        const auto C = Camera.Transform(Position(Corner));
        MinU = std::min(MinU, C[0]); MaxU = std::max(MaxU, C[0]);
        MinV = std::min(MinV, C[1]); MaxV = std::max(MaxV, C[1]);
    }
    const double SpanU = std::max(MaxU - MinU, 0.1);
    const double SpanV = std::max(MaxV - MinV, 0.1);
    Camera.Scale = std::min((ImageWidth - 180.0) / SpanU, (ImageHeight - 250.0) / SpanV);
    const double PanelTop = 132.0;
    const double PanelHeight = ImageHeight - 220.0;
    Camera.OffsetX = 0.5 * (ImageWidth - SpanU * Camera.Scale) - MinU * Camera.Scale;
    Camera.OffsetY = PanelTop + 0.5 * (PanelHeight - SpanV * Camera.Scale) + MaxV * Camera.Scale;

    std::vector<uint32_t> Pixels(static_cast<std::size_t>(ImageWidth * ImageHeight));
    for (int Y = 0; Y < ImageHeight; ++Y)
    {
        const uint32_t Row = Pack(Background(Y));
        std::fill_n(Pixels.begin() + static_cast<std::ptrdiff_t>(Y * ImageWidth), ImageWidth, Row);
    }
    DrawText(Pixels, 62, 38, 4, "TRAFFIC CONE COMPARISON", { 0.93, 0.95, 0.98 });
    DrawText(Pixels, 66, 82, 2, "TEN PARAMETRIC PROTOTYPES - ACTUAL CAD MESH", { 0.53, 0.68, 0.78 });

    // Soft contact shadows from the same two-row assembly layout; the solids themselves are the tessellated CAD scene below.
    for (std::size_t Index = 0u; Index < Cones.size(); ++Index)
    {
        const std::size_t Column = Index % 5u, Row = Index / 5u;
        const double X = (static_cast<double>(Column) - 2.0) * CellSpacing;
        const double Y = (0.5 - static_cast<double>(Row)) * RowSpacing;
        const RasterVertex Ground = Camera.Project({ X, Y, 0.0 }, { 0.0, 0.0, 1.0 });
        const int RadiusX = std::max(10, static_cast<int>(Cones[Index].BaseWidthMetres * Camera.Scale * 0.65));
        const int RadiusY = std::max(4, static_cast<int>(Cones[Index].BaseDepthMetres * Camera.Scale * 0.18));
        for (int Dy = -RadiusY; Dy <= RadiusY; ++Dy)
            for (int Dx = -RadiusX; Dx <= RadiusX; ++Dx)
            {
                const double R2 = (static_cast<double>(Dx * Dx) / (RadiusX * RadiusX)) +
                                  (static_cast<double>(Dy * Dy) / (RadiusY * RadiusY));
                if (R2 <= 1.0) BlendPixel(Pixels, static_cast<int>(Ground.X) + Dx,
                                         static_cast<int>(Ground.Y) + Dy,
                                         { 0.015, 0.020, 0.026 }, (1.0 - R2) * 0.55);
            }
    }

    std::vector<double> DepthBuffer(static_cast<std::size_t>(ImageWidth * ImageHeight), std::numeric_limits<double>::infinity());
    const V3 Light = Normalize({ -0.45, -0.62, 1.0 });
    const V3 View = Mul(Camera.Forward, -1.0);
    for (const SketcherSceneFace& Face : Scene.Faces)
    {
        if (Face.CornerCount < 3u) continue;
        const Rgb Base = MaterialColour(Document, Scene, Face.Body);
        const bool Ceramic = Face.Body < Scene.Bodies.size() &&
            SketcherBodyMatcap(Document.Appearance, Scene.Bodies[Face.Body].Key) == "Ceramic";
        const uint32_t End = Face.FirstCorner + Face.CornerCount;
        for (uint32_t I = Face.FirstCorner; I + 2u < End; I += 3u)
        {
            const SketcherSceneCorner& C0 = Scene.Corners[I];
            const SketcherSceneCorner& C1 = Scene.Corners[I + 1u];
            const SketcherSceneCorner& C2 = Scene.Corners[I + 2u];
            const RasterVertex A = Camera.Project(Position(C0), Normal(C0));
            const RasterVertex B = Camera.Project(Position(C1), Normal(C1));
            const RasterVertex C = Camera.Project(Position(C2), Normal(C2));
            RasterTriangle(Pixels, DepthBuffer, A, B, C, Base, Light, View, Ceramic);
        }
    }

    // Subtle topology edges reinforce the real CAD surface boundaries while hidden edges stay depth-occluded.
    for (const SketcherSceneSegment& Segment : Scene.Segments)
    {
        const RasterVertex A = Camera.Project({ Segment.Start[0], Segment.Start[1], Segment.Start[2] }, {});
        const RasterVertex B = Camera.Project({ Segment.End[0], Segment.End[1], Segment.End[2] }, {});
        const double Dx = B.X - A.X, Dy = B.Y - A.Y;
        const int Steps = std::max(1, static_cast<int>(std::ceil(std::max(std::abs(Dx), std::abs(Dy)))));
        for (int Step = 0; Step <= Steps; ++Step)
        {
            const double T = static_cast<double>(Step) / Steps;
            const int X = static_cast<int>(std::lround(A.X + Dx * T));
            const int Y = static_cast<int>(std::lround(A.Y + Dy * T));
            if (X < 0 || Y < 0 || X >= ImageWidth || Y >= ImageHeight) continue;
            const double Depth = A.Depth + (B.Depth - A.Depth) * T;
            const std::size_t Pixel = static_cast<std::size_t>(Y * ImageWidth + X);
            if (Depth <= DepthBuffer[Pixel] + 0.012)
                Pixels[Pixel] = Pack({ 0.10, 0.045, 0.025 });
        }
    }

    // Size labels are projected from each model's own ground location, so the raster remains tied to assembly placement.
    for (std::size_t Index = 0u; Index < Cones.size(); ++Index)
    {
        const std::size_t Column = Index % 5u, Row = Index / 5u;
        const double X = (static_cast<double>(Column) - 2.0) * CellSpacing;
        const double Y = (0.5 - static_cast<double>(Row)) * RowSpacing;
        const RasterVertex Ground = Camera.Project({ X, Y, 0.0 }, { 0.0, 0.0, 1.0 });
        const std::string Label = std::to_string(static_cast<int>(std::lround(Cones[Index].HeightMetres * 1.0 / 0.0254))) + " IN";
        DrawText(Pixels, static_cast<int>(Ground.X) - static_cast<int>(Label.size()) * 6,
                 static_cast<int>(Ground.Y) + 13, 2, Label, { 0.82, 0.88, 0.92 });
    }
    DrawText(Pixels, 64, ImageHeight - 42, 2,
             "REFERENCE GEOMETRY - NOT A MANUFACTURING DRAWING OR COMPLIANCE CERTIFICATION",
             { 0.50, 0.58, 0.65 });

    const std::string NativePath = Path.string();
    if (!WriteSketcherPng(NativePath, ImageWidth, ImageHeight, Pixels.data()))
    {
        OutDiagnostic = "unable to write comparison PNG: " + NativePath;
        return false;
    }
    return true;
}

} // namespace Frontier::Workspaces::Sketcher
