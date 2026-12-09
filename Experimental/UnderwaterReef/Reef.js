import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const Viewport = document.querySelector('#ReefViewport');
const Loading = document.querySelector('#Loading');
const ErrorMessage = document.querySelector('#ErrorMessage');
const ResetView = document.querySelector('#ResetView');

const WORLD = { width: 48, depth: 52, kelpCount: 42, grassPatches: 154, reefPatches: 96 };
const MaterialsToAnimate = [];
const Random = makeRandom(0x6B3A917D);
let Renderer;
let Scene;
let AssetRoot;
let Camera;
let Controls;
let Clock;

function makeRandom(Seed)
{
    let State = Seed >>> 0;
    return () =>
    {
        State = (State + 0x6D2B79F5) >>> 0;
        let Value = State;
        Value = Math.imul(Value ^ (Value >>> 15), Value | 1);
        Value ^= Value + Math.imul(Value ^ (Value >>> 7), Value | 61);
        return ((Value ^ (Value >>> 14)) >>> 0) / 4294967296;
    };
}

function clamp(Value, Low = 0, High = 1)
{
    return Math.min(High, Math.max(Low, Value));
}

function mix(A, B, T)
{
    return A + (B - A) * T;
}

function smooth(T)
{
    return T * T * (3 - 2 * T);
}

function hash2(X, Z)
{
    const Sine = Math.sin(X * 127.1 + Z * 311.7 + 17.13) * 43758.5453123;
    return Sine - Math.floor(Sine);
}

function valueNoise(X, Z)
{
    const X0 = Math.floor(X);
    const Z0 = Math.floor(Z);
    const Fx = smooth(X - X0);
    const Fz = smooth(Z - Z0);
    const A = mix(hash2(X0, Z0), hash2(X0 + 1, Z0), Fx);
    const B = mix(hash2(X0, Z0 + 1), hash2(X0 + 1, Z0 + 1), Fx);
    return mix(A, B, Fz) * 2 - 1;
}

function fbm(X, Z, Octaves = 5)
{
    let Sum = 0;
    let Weight = 0;
    let Amplitude = 0.56;
    let Frequency = 1;
    for (let Octave = 0; Octave < Octaves; Octave++)
    {
        Sum += valueNoise(X * Frequency, Z * Frequency) * Amplitude;
        Weight += Amplitude;
        Frequency *= 2.03;
        Amplitude *= 0.49;
    }
    return Sum / Weight;
}

function terrainHeight(X, Z)
{
    const Broad = fbm(X * 0.105 + 5.3, Z * 0.095 - 9.7, 5);
    const Detail = fbm(X * 0.34 - 21.0, Z * 0.31 + 7.2, 4);
    const RidgeNoise = fbm(X * 0.075 + 32.0, Z * 0.11 + 13.0, 3);
    const ChannelCentre = -0.2 + 0.68 * Math.sin(Z * 0.075 + 0.6);
    const Channel = Math.exp(-Math.pow((X - ChannelCentre) / 3.05, 2));
    const Shelf = Math.pow(Math.max(0, Math.sin(X * 0.245 + RidgeNoise * 1.3 + Z * 0.035)), 2.2);
    const Height = 0.72 + Broad * 1.25 + Detail * 0.24 + Shelf * 0.46 - Channel * (0.62 + Math.max(0, Broad) * 0.2);
    return Math.max(-0.08, Height);
}

function lerpColour(A, B, T)
{
    return A.clone().lerp(B, clamp(T));
}

function linearToSrgb(Value)
{
    return Value <= 0.0031308 ? Value * 12.92 : 1.055 * Math.pow(Value, 1 / 2.4) - 0.055;
}

function makeMottledTexture(Seed, Base, Contrast, Size = 512)
{
    const Canvas = document.createElement('canvas');
    Canvas.width = Canvas.height = Size;
    const Context = Canvas.getContext('2d');
    const Image = Context.createImageData(Size, Size);
    const BaseColour = new THREE.Color(Base);
    const SeedOffset = Seed * 7.17;
    for (let Y = 0; Y < Size; Y++)
    {
        for (let X = 0; X < Size; X++)
        {
            const U = X / Size;
            const V = Y / Size;
            const Cloud = fbm(U * 9 + SeedOffset, V * 9 - SeedOffset, 5);
            const Fine = fbm(U * 39 - SeedOffset, V * 39 + SeedOffset, 3);
            const Grain = (hash2(X + Seed * 31, Y - Seed * 13) - 0.5) * 0.16;
            const Value = clamp(0.74 + Cloud * 0.29 + Fine * 0.12 + Grain, 0.34, 1.18);
            const Slot = (Y * Size + X) * 4;
            Image.data[Slot] = Math.round(linearToSrgb(clamp(BaseColour.r * Value * Contrast[0], 0, 1)) * 255);
            Image.data[Slot + 1] = Math.round(linearToSrgb(clamp(BaseColour.g * Value * Contrast[1], 0, 1)) * 255);
            Image.data[Slot + 2] = Math.round(linearToSrgb(clamp(BaseColour.b * Value * Contrast[2], 0, 1)) * 255);
            Image.data[Slot + 3] = 255;
        }
    }
    Context.putImageData(Image, 0, 0);
    const Texture = new THREE.CanvasTexture(Canvas);
    Texture.wrapS = Texture.wrapT = THREE.RepeatWrapping;
    Texture.colorSpace = THREE.SRGBColorSpace;
    Texture.anisotropy = Math.min(8, Renderer.capabilities.getMaxAnisotropy());
    Texture.generateMipmaps = true;
    return Texture;
}

function makeBladeTexture()
{
    const Canvas = document.createElement('canvas');
    Canvas.width = 256;
    Canvas.height = 512;
    const Context = Canvas.getContext('2d');
    const Gradient = Context.createLinearGradient(0, 0, Canvas.width, Canvas.height);
    Gradient.addColorStop(0, '#5b5730');
    Gradient.addColorStop(0.24, '#718044');
    Gradient.addColorStop(0.5, '#9a9c55');
    Gradient.addColorStop(0.76, '#687744');
    Gradient.addColorStop(1, '#414a31');
    Context.fillStyle = Gradient;
    Context.fillRect(0, 0, Canvas.width, Canvas.height);
    for (let Line = 0; Line < 70; Line++)
    {
        const X = (Line / 69) * Canvas.width + (Random() - 0.5) * 3;
        Context.beginPath();
        Context.moveTo(X, 0);
        Context.bezierCurveTo(X + (Random() - 0.5) * 13, 150, X + (Random() - 0.5) * 18, 350,
                              X + (Random() - 0.5) * 10, Canvas.height);
        Context.strokeStyle = `rgba(${Line % 3 === 0 ? '211,207,126' : '26,55,38'},${0.05 + Random() * 0.11})`;
        Context.lineWidth = 0.6 + Random() * 1.2;
        Context.stroke();
    }
    for (let Speck = 0; Speck < 1900; Speck++)
    {
        Context.fillStyle = `rgba(214,211,139,${Random() * 0.09})`;
        Context.fillRect(Random() * Canvas.width, Random() * Canvas.height, 1, 1 + Random() * 2);
    }
    const Texture = new THREE.CanvasTexture(Canvas);
    Texture.colorSpace = THREE.SRGBColorSpace;
    Texture.wrapS = Texture.wrapT = THREE.RepeatWrapping;
    Texture.anisotropy = Math.min(8, Renderer.capabilities.getMaxAnisotropy());
    return Texture;
}

function addCaustics(Material)
{
    Material.onBeforeCompile = Shader =>
    {
        Shader.uniforms.uReefTime = { value: 0 };
        Shader.vertexShader = Shader.vertexShader
            .replace('#include <common>', '#include <common>\nvarying vec3 vReefWorldPosition;')
            .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvReefWorldPosition = worldPosition.xyz;');
        Shader.fragmentShader = Shader.fragmentShader
            .replace('#include <common>', '#include <common>\nuniform float uReefTime;\nvarying vec3 vReefWorldPosition;')
            .replace('#include <color_fragment>', `#include <color_fragment>
                float reefWaveA = sin(vReefWorldPosition.x * 2.7 + sin(vReefWorldPosition.z * 1.9 + uReefTime * 0.24));
                float reefWaveB = sin(vReefWorldPosition.z * 3.1 - vReefWorldPosition.x * 1.35 - uReefTime * 0.31);
                float reefLattice = max(0.0, reefWaveA * reefWaveB);
                float reefCaustic = pow(reefLattice, 8.0) * 0.34;
                float reefShallow = 1.0 - smoothstep(0.5, 4.2, vReefWorldPosition.y);
                diffuseColor.rgb += vec3(0.065, 0.29, 0.34) * reefCaustic * reefShallow;`);
        Material.userData.reefShader = Shader;
    };
    Material.customProgramCacheKey = () => 'FrontierUnderwaterCausticsV1';
    MaterialsToAnimate.push(Material);
}

function addSway(Material, Amplitude, PhaseScale = 0.11)
{
    Material.onBeforeCompile = Shader =>
    {
        Shader.uniforms.uReefTime = { value: 0 };
        Shader.vertexShader = Shader.vertexShader
            .replace('#include <common>', '#include <common>\nuniform float uReefTime;')
            .replace('#include <begin_vertex>', `#include <begin_vertex>
                float reefHeight = smoothstep(0.45, 8.6, position.y);
                float reefPhase = uReefTime * 0.43 + position.y * 0.48 + position.x * ${PhaseScale.toFixed(3)} + position.z * 0.075;
                transformed.x += sin(reefPhase) * ${Amplitude.toFixed(3)} * reefHeight;
                transformed.z += cos(reefPhase * 0.77 + position.z * 0.06) * ${ (Amplitude * 0.64).toFixed(3)} * reefHeight;`);
        Material.userData.reefShader = Shader;
    };
    Material.customProgramCacheKey = () => `FrontierUnderwaterSway${Amplitude.toFixed(3)}`;
    MaterialsToAnimate.push(Material);
}

class GeometryBank
{
    constructor()
    {
        this.positions = [];
        this.uvs = [];
        this.colors = [];
        this.indices = [];
    }

    vertex(Position, UV, Colour)
    {
        this.positions.push(Position[0], Position[1], Position[2]);
        this.uvs.push(UV[0], UV[1]);
        this.colors.push(Colour.r, Colour.g, Colour.b);
        return this.positions.length / 3 - 1;
    }

    triangle(A, B, C)
    {
        this.indices.push(A, B, C);
    }

    quad(A, B, C, D)
    {
        this.triangle(A, B, C);
        this.triangle(A, C, D);
    }

    tube(Points, Radius, Colour, RadialSegments = 7, Taper = true)
    {
        if (Points.length < 2) return;
        const Rings = [];
        for (let I = 0; I < Points.length; I++)
        {
            const Previous = Points[Math.max(0, I - 1)];
            const Next = Points[Math.min(Points.length - 1, I + 1)];
            const Tangent = new THREE.Vector3(Next[0] - Previous[0], Next[1] - Previous[1], Next[2] - Previous[2]).normalize();
            let Side = new THREE.Vector3().crossVectors(Tangent, new THREE.Vector3(0, 0, 1));
            if (Side.lengthSq() < 0.001) Side.crossVectors(Tangent, new THREE.Vector3(1, 0, 0));
            Side.normalize();
            const Binormal = new THREE.Vector3().crossVectors(Tangent, Side).normalize();
            const T = I / (Points.length - 1);
            const TaperFactor = Taper ? 0.32 + 0.68 * Math.pow(1 - T, 0.72) : 1.0;
            const Ring = [];
            for (let Step = 0; Step < RadialSegments; Step++)
            {
                const Angle = Step * Math.PI * 2 / RadialSegments;
                const Offset = Side.clone().multiplyScalar(Math.cos(Angle) * Radius * TaperFactor)
                    .addScaledVector(Binormal, Math.sin(Angle) * Radius * TaperFactor);
                Ring.push(this.vertex([Points[I][0] + Offset.x, Points[I][1] + Offset.y, Points[I][2] + Offset.z],
                                      [Step / RadialSegments, T], Colour));
            }
            Rings.push(Ring);
        }
        for (let I = 0; I < Rings.length - 1; I++)
        {
            for (let Step = 0; Step < RadialSegments; Step++)
            {
                const Next = (Step + 1) % RadialSegments;
                this.quad(Rings[I][Step], Rings[I][Next], Rings[I + 1][Next], Rings[I + 1][Step]);
            }
        }
    }

    blade(Start, Direction, Length, Width, BaseColour, Phase = 0, Rows = 16)
    {
        const DirectionVector = new THREE.Vector3(Direction[0], Direction[1], Direction[2]).normalize();
        let Side = new THREE.Vector3().crossVectors(DirectionVector, new THREE.Vector3(0, 1, 0));
        if (Side.lengthSq() < 0.001) Side.set(1, 0, 0);
        Side.normalize();
        const Across = [-1, -0.5, 0, 0.5, 1];
        const Grid = [];
        for (let Row = 0; Row <= Rows; Row++)
        {
            const T = Row / Rows;
            const Profile = Math.pow(Math.max(0, Math.sin(Math.PI * T)), 0.62) * (0.76 + 0.38 * T);
            const Ripple = Math.sin(Phase + T * 8.2) * 0.055 * T * T;
            const Centre = new THREE.Vector3(Start[0], Start[1], Start[2])
                .addScaledVector(DirectionVector, Length * T);
            Centre.x += Math.sin(Phase + T * 2.8) * 0.11 * T + Ripple;
            Centre.y += Math.sin(T * Math.PI) * 0.07 + Math.sin(Phase * 0.7 + T * 4) * 0.035 * T;
            Centre.z += Math.cos(Phase + T * 2.0) * 0.10 * T;
            const RowIndices = [];
            for (let Column = 0; Column < Across.length; Column++)
            {
                const S = Across[Column];
                const Crown = (1 - Math.abs(S)) * 0.035 * Math.sin(Math.PI * T);
                const P = Centre.clone().addScaledVector(Side, S * Width * Profile * 0.5);
                P.y += Crown;
                const UV = [Column / (Across.length - 1), T];
                const Colour = BaseColour.clone().multiplyScalar(0.79 + 0.19 * (1 - T) + 0.06 * Math.sin(Phase + T * 11 + S));
                RowIndices.push(this.vertex([P.x, P.y, P.z], UV, Colour));
            }
            Grid.push(RowIndices);
        }
        for (let Row = 0; Row < Rows; Row++)
        {
            for (let Column = 0; Column < Across.length - 1; Column++)
            {
                this.quad(Grid[Row][Column], Grid[Row + 1][Column], Grid[Row + 1][Column + 1], Grid[Row][Column + 1]);
            }
        }
    }

    appendGeometry(Geometry, Transform, Colour, UVTransform = null)
    {
        const Positions = Geometry.getAttribute('position');
        const Normals = Geometry.getAttribute('normal');
        const Uvs = Geometry.getAttribute('uv');
        const Index = Geometry.index;
        const Offset = this.positions.length / 3;
        const Vector = new THREE.Vector3();
        for (let I = 0; I < Positions.count; I++)
        {
            Vector.fromBufferAttribute(Positions, I).applyMatrix4(Transform);
            this.vertex([Vector.x, Vector.y, Vector.z],
                        Uvs ? [Uvs.getX(I), Uvs.getY(I)] : [0, 0], Colour);
        }
        if (Index)
        {
            for (let I = 0; I < Index.count; I += 3) this.triangle(Offset + Index.getX(I), Offset + Index.getX(I + 1), Offset + Index.getX(I + 2));
        }
        else
        {
            for (let I = 0; I < Positions.count; I += 3) this.triangle(Offset + I, Offset + I + 1, Offset + I + 2);
        }
    }

    build()
    {
        const Geometry = new THREE.BufferGeometry();
        Geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
        Geometry.setAttribute('uv', new THREE.Float32BufferAttribute(this.uvs, 2));
        Geometry.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3));
        Geometry.setIndex(this.indices);
        Geometry.computeVertexNormals();
        Geometry.computeBoundingSphere();
        return Geometry;
    }
}

function colourRamp(T, Stops)
{
    for (let I = 0; I < Stops.length - 1; I++)
    {
        if (T <= Stops[I + 1][0])
        {
            const Amount = smooth((T - Stops[I][0]) / (Stops[I + 1][0] - Stops[I][0]));
            return lerpColour(new THREE.Color(Stops[I][1]), new THREE.Color(Stops[I + 1][1]), Amount);
        }
    }
    return new THREE.Color(Stops[Stops.length - 1][1]);
}

function addTerrain(Target)
{
    const SegmentsX = 208;
    const SegmentsZ = 224;
    const HalfWidth = WORLD.width * 0.5;
    const HalfDepth = WORLD.depth * 0.5;
    const Positions = [];
    const Uvs = [];
    const Colours = [];
    const Indices = [];
    const Rock = new THREE.Color('#777b6b');
    const Sand = new THREE.Color('#968e72');
    const Algae = new THREE.Color('#535f45');
    for (let Row = 0; Row <= SegmentsZ; Row++)
    {
        const V = Row / SegmentsZ;
        const Z = -HalfDepth + V * WORLD.depth;
        for (let Column = 0; Column <= SegmentsX; Column++)
        {
            const U = Column / SegmentsX;
            const X = -HalfWidth + U * WORLD.width;
            const Y = terrainHeight(X, Z);
            Positions.push(X, Y, Z);
            Uvs.push(U * 18, V * 20);
            const Channel = Math.exp(-Math.pow((X + 0.2 - 0.68 * Math.sin(Z * 0.075 + 0.6)) / 3.35, 2));
            const SlopeNoise = fbm(X * 0.22 + 2, Z * 0.25 - 3, 3);
            let Colour = Rock.clone().multiplyScalar(0.86 + (SlopeNoise + 1) * 0.08);
            Colour.lerp(Sand, smooth(Channel * 0.92) * 0.86);
            Colour.lerp(Algae, clamp((Y - 0.42) * 0.22 + Math.max(0, SlopeNoise) * 0.14));
            Colours.push(Colour.r, Colour.g, Colour.b);
        }
    }
    for (let Row = 0; Row < SegmentsZ; Row++)
    {
        for (let Column = 0; Column < SegmentsX; Column++)
        {
            const A = Row * (SegmentsX + 1) + Column;
            const B = A + 1;
            const D = A + SegmentsX + 1;
            const C = D + 1;
            Indices.push(A, D, B, B, D, C);
        }
    }
    const Geometry = new THREE.BufferGeometry();
    Geometry.setAttribute('position', new THREE.Float32BufferAttribute(Positions, 3));
    Geometry.setAttribute('uv', new THREE.Float32BufferAttribute(Uvs, 2));
    Geometry.setAttribute('color', new THREE.Float32BufferAttribute(Colours, 3));
    Geometry.setIndex(Indices);
    Geometry.computeVertexNormals();
    Geometry.computeBoundingSphere();
    const Texture = makeMottledTexture(9, '#aaa48f', [1.0, 1.0, 1.0]);
    Texture.repeat.set(5, 5);
    const Material = new THREE.MeshStandardMaterial({ map: Texture, bumpMap: Texture, bumpScale: 0.08,
        roughness: 0.96, metalness: 0.0, vertexColors: true });
    addCaustics(Material);
    const Mesh = new THREE.Mesh(Geometry, Material);
    Mesh.receiveShadow = true;
    Mesh.frustumCulled = false;
    Target.add(Mesh);
}

function addBoulderBank(Target, RockMaterial)
{
    const Bank = new GeometryBank();
    const UnitRock = new THREE.IcosahedronGeometry(1, 3);
    const Source = UnitRock.getAttribute('position');
    const SourceIndex = UnitRock.index;
    const RockStops = [[0, '#343c3b'], [0.45, '#54594d'], [0.78, '#777462'], [1, '#8b8368']];
    const Clusters = [];
    for (const Side of [-1, 1])
    {
        for (let Cluster = 0; Cluster < 12; Cluster++)
        {
            Clusters.push({ x: Side * (5.1 + Random() * 11.2), z: -21 + Random() * 42, scale: 0.85 + Random() * 1.9 });
        }
    }
    for (let Rock = 0; Rock < 42; Rock++)
    {
        const Parent = Clusters[Math.floor(Random() * Clusters.length)];
        const X = THREE.MathUtils.clamp(Parent.x + (Random() - 0.5) * 5.2, -22, 22);
        const Z = THREE.MathUtils.clamp(Parent.z + (Random() - 0.5) * 5.0, -24, 24);
        const Radius = (0.56 + Random() * 1.8) * Parent.scale;
        const ScaleX = Radius * (0.78 + Random() * 0.78);
        const ScaleY = Radius * (0.46 + Random() * 0.53);
        const ScaleZ = Radius * (0.75 + Random() * 0.82);
        const Rotation = Random() * Math.PI * 2;
        const Cos = Math.cos(Rotation), Sin = Math.sin(Rotation);
        const BaseY = terrainHeight(X, Z) - ScaleY * (0.26 + Random() * 0.13);
        const BaseColour = colourRamp(Random(), RockStops);
        const Offset = Bank.positions.length / 3;
        for (let I = 0; I < Source.count; I++)
        {
            const Nx = Source.getX(I), Ny = Source.getY(I), Nz = Source.getZ(I);
            const Facet = fbm(Nx * 6.5 + Rock, Ny * 7.0 - Rock * 0.6, 3) * 0.115;
            const Ridge = Math.sin(Nx * 6.1 + Nz * 4.6 + Rock) * Math.cos(Ny * 4.2 - Nz * 5.1) * 0.035;
            const Deform = 1 + Facet + Ridge;
            const X0 = Nx * ScaleX * Deform;
            const Y0 = Ny * ScaleY * Deform;
            const Z0 = Nz * ScaleZ * Deform;
            const WorldX = X + X0 * Cos - Z0 * Sin;
            const WorldZ = Z + X0 * Sin + Z0 * Cos;
            const Colour = BaseColour.clone().multiplyScalar(0.79 + clamp((Ny + 1) * 0.14) + (Random() - 0.5) * 0.06);
            const U = Math.atan2(Nz, Nx) / (Math.PI * 2) + 0.5;
            const V = Math.asin(THREE.MathUtils.clamp(Ny, -1, 1)) / Math.PI + 0.5;
            Bank.vertex([WorldX, BaseY + Y0 + ScaleY, WorldZ], [U, V], Colour);
        }
        if (SourceIndex)
        {
            for (let I = 0; I < SourceIndex.count; I += 3)
                Bank.triangle(Offset + SourceIndex.getX(I), Offset + SourceIndex.getX(I + 1), Offset + SourceIndex.getX(I + 2));
        }
        else
        {
            for (let I = 0; I < Source.count; I += 3) Bank.triangle(Offset + I, Offset + I + 1, Offset + I + 2);
        }
    }
    const Rocks = new THREE.Mesh(Bank.build(), RockMaterial);
    Rocks.castShadow = true;
    Rocks.receiveShadow = true;
    Target.add(Rocks);
}

function pathPoint(Base, Height, T, Phase, Sway = 0.35)
{
    const Weight = T * T;
    return [
        Base[0] + Math.sin(Phase + T * 3.1) * Sway * Weight,
        Base[1] + Height * T,
        Base[2] + Math.cos(Phase * 0.83 + T * 2.6) * Sway * 0.62 * Weight,
    ];
}

function addGiantKelp(StemBank, BladeBank, BladderBank, X, Z, Height, Phase, PlantIndex)
{
    const Base = [X, terrainHeight(X, Z) + 0.04, Z];
    const MainColour = new THREE.Color(PlantIndex % 4 === 0 ? '#343e2b' : '#3d482e');
    const BladeColour = new THREE.Color(['#77783e', '#928b46', '#687845', '#a2954e'][PlantIndex % 4]);
    const StemPath = [];
    for (let Step = 0; Step <= 18; Step++) StemPath.push(pathPoint(Base, Height, Step / 18, Phase, 0.48));
    StemBank.tube(StemPath, 0.046 + (PlantIndex % 3) * 0.007, MainColour, 8, true);

    // The root-like holdfast grips the rock; it does not penetrate it like a terrestrial taproot.
    for (let Root = 0; Root < 8; Root++)
    {
        const Angle = Phase + Root * Math.PI * 2 / 8;
        const Reach = 0.18 + Random() * 0.48;
        const RootPath = [
            [Base[0], Base[1] + 0.03, Base[2]],
            [Base[0] + Math.cos(Angle) * Reach * 0.42, Base[1] + 0.045, Base[2] + Math.sin(Angle) * Reach * 0.42],
            [Base[0] + Math.cos(Angle + 0.12) * Reach, Base[1] + 0.012, Base[2] + Math.sin(Angle + 0.12) * Reach],
        ];
        StemBank.tube(RootPath, 0.019 + Random() * 0.009, new THREE.Color('#303b2d'), 5, true);
    }

    const BranchCount = 7 + Math.floor(Random() * 5);
    for (let Branch = 0; Branch < BranchCount; Branch++)
    {
        const T = 0.22 + Branch / BranchCount * 0.64 + (Random() - 0.5) * 0.055;
        const Start = pathPoint(Base, Height, T, Phase, 0.48);
        const Angle = Phase + Branch * 2.399963 + (Random() - 0.5) * 0.7;
        const Outward = 0.92 + Random() * 0.9;
        const Rise = 0.18 + Random() * 0.46;
        const BranchLength = (0.72 + Random() * 1.5) * (0.58 + T * 0.62);
        const BranchPath = [];
        for (let Point = 0; Point <= 5; Point++)
        {
            const F = Point / 5;
            BranchPath.push([
                Start[0] + Math.cos(Angle) * BranchLength * F,
                Start[1] + Rise * F + Math.sin(F * Math.PI) * 0.1,
                Start[2] + Math.sin(Angle) * BranchLength * F,
            ]);
        }
        StemBank.tube(BranchPath, 0.015 + Random() * 0.009, MainColour.clone().multiplyScalar(1.14), 6, true);
        const BladeCount = 3 + Math.floor(Random() * 4);
        for (let Leaf = 0; Leaf < BladeCount; Leaf++)
        {
            const F = 0.15 + Leaf / BladeCount * 0.78;
            const Row = Math.min(4, Math.floor(F * 5));
            const Point = BranchPath[Row];
            const Side = (Leaf % 2 === 0 ? 1 : -1);
            const LeafDirection = [Math.cos(Angle) * 0.42 + Math.cos(Angle + Side * 1.28) * 0.82,
                                   0.38 + Random() * 0.62,
                                   Math.sin(Angle) * 0.42 + Math.sin(Angle + Side * 1.28) * 0.82];
            const LeafLength = (0.8 + Random() * 1.45) * (0.62 + T * 0.58);
            const LeafWidth = (0.14 + Random() * 0.2) * (0.72 + T * 0.45);
            BladeBank.blade(Point, LeafDirection, LeafLength, LeafWidth, BladeColour.clone().multiplyScalar(0.83 + Random() * 0.31),
                            Phase + Branch * 1.7 + Leaf * 0.83, 14);
            // Pneumatocysts occur sparingly near blade bases and buoy the upper canopy.
            if (T > 0.57 && Leaf === 1 && PlantIndex % 2 === 0)
            {
                const Sphere = new THREE.SphereGeometry(1, 8, 6);
                const Matrix = new THREE.Matrix4().compose(
                    new THREE.Vector3(Point[0], Point[1], Point[2]),
                    new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0),
                        new THREE.Vector3(...LeafDirection).normalize()),
                    new THREE.Vector3(0.075, 0.16, 0.075));
                BladderBank.appendGeometry(Sphere, Matrix, new THREE.Color('#9a9347'));
                Sphere.dispose();
            }
        }
    }
}

function addSeagrass(GrassBank, X, Z, Phase, HeightScale = 1)
{
    const Ground = terrainHeight(X, Z) + 0.025;
    const Count = 8 + Math.floor(Random() * 8);
    const Base = new THREE.Color(['#47624a', '#5a704d', '#3c5c4b', '#6c754a'][Math.floor(Random() * 4)]);
    for (let Blade = 0; Blade < Count; Blade++)
    {
        const Angle = Phase + Blade * 2.399963 + (Random() - 0.5) * 0.5;
        const RootX = X + Math.cos(Angle) * Random() * 0.16;
        const RootZ = Z + Math.sin(Angle) * Random() * 0.16;
        const Direction = [Math.cos(Angle) * (0.4 + Random() * 0.45),
                           0.72 + Random() * 0.58,
                           Math.sin(Angle) * (0.4 + Random() * 0.45)];
        const Height = (0.34 + Random() * 0.68) * HeightScale;
        const Width = 0.035 + Random() * 0.055;
        GrassBank.blade([RootX, Ground, RootZ], Direction, Height, Width, Base.clone().multiplyScalar(0.82 + Random() * 0.3),
                        Phase + Blade * 0.71, 9);
    }
}

function addUnderstory(StemBank, BladeBank, X, Z, Phase, Scale = 1)
{
    const Ground = terrainHeight(X, Z) + 0.035;
    const Fronds = 5 + Math.floor(Random() * 7);
    const Ochre = new THREE.Color(['#564936', '#69513e', '#735446', '#4f573c'][Math.floor(Random() * 4)]);
    for (let Frond = 0; Frond < Fronds; Frond++)
    {
        const Angle = Phase + Frond * 2.399963;
        const Length = (0.32 + Random() * 0.7) * Scale;
        const Direction = [Math.cos(Angle) * (0.3 + Random() * 0.42), 0.54 + Random() * 0.48,
                           Math.sin(Angle) * (0.3 + Random() * 0.42)];
        const Tip = [X + Direction[0] * Length * 0.72, Ground + Length, Z + Direction[2] * Length * 0.72];
        const Mid = [X + Direction[0] * Length * 0.35, Ground + Length * 0.48, Z + Direction[2] * Length * 0.35];
        StemBank.tube([[X, Ground, Z], Mid, Tip], 0.014 * Scale, Ochre, 5, true);
        for (let Leaf = 0; Leaf < 3; Leaf++)
        {
            const T = 0.26 + Leaf * 0.21;
            const Start = [mix(X, Tip[0], T), mix(Ground, Tip[1], T), mix(Z, Tip[2], T)];
            const Side = Leaf % 2 ? 1 : -1;
            BladeBank.blade(Start, [Math.cos(Angle + Side * 0.95), 0.55 + Random() * 0.35, Math.sin(Angle + Side * 0.95)],
                            Length * (0.55 + Random() * 0.25), 0.08 * Scale, Ochre.clone().multiplyScalar(1.08),
                            Phase + Frond + Leaf, 10);
        }
    }
}

function createWaterDome()
{
    const Geometry = new THREE.SphereGeometry(100, 48, 32);
    const Material = new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        vertexShader: `varying vec3 vWorldDirection;
            void main() {
                vec4 World = modelMatrix * vec4(position, 1.0);
                vWorldDirection = normalize(World.xyz);
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }`,
        fragmentShader: `varying vec3 vWorldDirection;
            void main() {
                float Height = clamp(vWorldDirection.y * 0.5 + 0.5, 0.0, 1.0);
                vec3 Deep = vec3(0.008, 0.070, 0.095);
                vec3 Mid = vec3(0.025, 0.245, 0.305);
                vec3 Surface = vec3(0.235, 0.565, 0.585);
                vec3 Colour = mix(Deep, Mid, smoothstep(0.05, 0.62, Height));
                Colour = mix(Colour, Surface, pow(max(0.0, Height), 5.0) * 0.82);
                gl_FragColor = vec4(Colour, 1.0);
                #include <tonemapping_fragment>
                #include <colorspace_fragment>
            }`,
    });
    const Dome = new THREE.Mesh(Geometry, Material);
    Dome.frustumCulled = false;
    Dome.renderOrder = -10;
    return Dome;
}

function addLightShafts(Target)
{
    const Geometry = new THREE.PlaneGeometry(1, 1, 1, 1);
    const Shafts = [
        { x: -11, z: -8, w: 3.4, h: 13, rot: -0.26, alpha: 0.17 },
        { x: -4, z: -13, w: 2.3, h: 15, rot: 0.12, alpha: 0.20 },
        { x: 6, z: -15, w: 3.1, h: 14, rot: 0.22, alpha: 0.14 },
        { x: 13, z: -10, w: 2.2, h: 12, rot: -0.2, alpha: 0.13 },
        { x: 1.8, z: 0, w: 1.8, h: 12, rot: -0.08, alpha: 0.085 },
    ];
    for (const [Index, Shaft] of Shafts.entries())
    {
        const Material = new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide,
            blending: THREE.AdditiveBlending,
            uniforms: { uTime: { value: 0 }, uOpacity: { value: Shaft.alpha }, uSeed: { value: Index * 1.7 } },
            vertexShader: `varying vec2 vUv;
                void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
            fragmentShader: `uniform float uTime; uniform float uOpacity; uniform float uSeed; varying vec2 vUv;
                void main() {
                    float Edge = pow(max(0.0, sin(vUv.x * 3.14159265)), 2.4);
                    float Ends = smoothstep(0.0, 0.18, vUv.y) * (1.0 - smoothstep(0.70, 1.0, vUv.y));
                    float Pulse = 0.82 + 0.18 * sin(uTime * 0.34 + uSeed + vUv.y * 4.0);
                    float Streak = 0.78 + 0.22 * sin(vUv.x * 31.0 + vUv.y * 6.0 + uTime * 0.17);
                    float A = Edge * Ends * Pulse * Streak * uOpacity;
                    gl_FragColor = vec4(0.35, 0.77, 0.84, A);
                    #include <tonemapping_fragment>
                    #include <colorspace_fragment>
                }`,
        });
        MaterialsToAnimate.push({ userData: { shaftUniforms: Material.uniforms } });
        const Mesh = new THREE.Mesh(Geometry, Material);
        Mesh.position.set(Shaft.x, 7.7, Shaft.z);
        Mesh.rotation.set(0, Shaft.rot, -0.06 + Index * 0.018);
        Mesh.scale.set(Shaft.w, Shaft.h, 1);
        Mesh.renderOrder = -1;
        Target.add(Mesh);
    }
}

function addSuspendedSediment(Target)
{
    const Positions = [];
    const Sizes = [];
    const Count = 1650;
    for (let I = 0; I < Count; I++)
    {
        const X = (Random() - 0.5) * 43;
        const Z = (Random() - 0.5) * 48;
        const Y = terrainHeight(X, Z) + 0.25 + Random() * 12;
        Positions.push(X, Y, Z);
        Sizes.push(0.55 + Random() * 1.4);
    }
    const Geometry = new THREE.BufferGeometry();
    Geometry.setAttribute('position', new THREE.Float32BufferAttribute(Positions, 3));
    Geometry.setAttribute('aSize', new THREE.Float32BufferAttribute(Sizes, 1));
    const Material = new THREE.PointsMaterial({ color: 0x93c8c3, size: 0.025, sizeAttenuation: true, transparent: true,
        opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending });
    const Points = new THREE.Points(Geometry, Material);
    Points.frustumCulled = false;
    Target.add(Points);
    return Points;
}

function createScene()
{
    Renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    Renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    Renderer.setSize(Viewport.clientWidth, Viewport.clientHeight);
    Renderer.outputColorSpace = THREE.SRGBColorSpace;
    Renderer.toneMapping = THREE.ACESFilmicToneMapping;
    Renderer.toneMappingExposure = 1.2;
    Renderer.shadowMap.enabled = true;
    Renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    Viewport.prepend(Renderer.domElement);

    Scene = new THREE.Scene();
    Scene.background = new THREE.Color(0x0b4d60);
    Scene.fog = new THREE.FogExp2(0x0c4d5d, 0.026);
    Scene.add(createWaterDome());
    AssetRoot = new THREE.Group();
    AssetRoot.name = 'PacificKelpReef';
    Scene.add(AssetRoot);

    Camera = new THREE.PerspectiveCamera(48, Viewport.clientWidth / Viewport.clientHeight, 0.08, 180);
    Camera.position.set(0.3, 4.1, 16.6);
    Controls = new OrbitControls(Camera, Renderer.domElement);
    Controls.target.set(0, 4.15, -7.5);
    Controls.enableDamping = true;
    Controls.dampingFactor = 0.045;
    Controls.minDistance = 4.5;
    Controls.maxDistance = 30;
    Controls.maxPolarAngle = Math.PI * 0.49;
    Controls.minPolarAngle = 0.23;
    Controls.enablePan = true;
    Controls.panSpeed = 0.38;
    Controls.rotateSpeed = 0.42;
    Controls.update();

    const Hemi = new THREE.HemisphereLight(0x9be4e7, 0x14281d, 1.36);
    Scene.add(Hemi);
    const Sun = new THREE.DirectionalLight(0xe9ffd5, 3.6);
    Sun.position.set(-8, 22, 7);
    Sun.castShadow = true;
    Sun.shadow.mapSize.set(2048, 2048);
    Sun.shadow.camera.left = -28;
    Sun.shadow.camera.right = 28;
    Sun.shadow.camera.top = 25;
    Sun.shadow.camera.bottom = -25;
    Sun.shadow.bias = -0.0003;
    Sun.shadow.normalBias = 0.035;
    Scene.add(Sun, Sun.target);
    const BlueFill = new THREE.DirectionalLight(0x2e9dbc, 0.72);
    BlueFill.position.set(12, 7, 18);
    Scene.add(BlueFill);
    const SurfaceRim = new THREE.DirectionalLight(0x7bd2d4, 1.15);
    SurfaceRim.position.set(1, 15, -22);
    Scene.add(SurfaceRim);

    const RockTexture = makeMottledTexture(17, '#b2b09e', [1.0, 0.99, 0.95]);
    RockTexture.repeat.set(3, 3);
    const RockMaterial = new THREE.MeshStandardMaterial({ map: RockTexture, bumpMap: RockTexture, bumpScale: 0.16,
        color: 0xffffff, roughness: 0.94, metalness: 0.0, vertexColors: true });
    addTerrain(AssetRoot);
    addBoulderBank(AssetRoot, RockMaterial);

    const KelpTexture = makeBladeTexture();
    const KelpMaterial = new THREE.MeshPhysicalMaterial({ map: KelpTexture, bumpMap: KelpTexture, bumpScale: 0.015,
        color: 0xffffff, roughness: 0.42, metalness: 0.0, clearcoat: 0.07, clearcoatRoughness: 0.6,
        side: THREE.DoubleSide, vertexColors: true });
    const StipeMaterial = new THREE.MeshStandardMaterial({ color: 0x667047, roughness: 0.72, metalness: 0.0, vertexColors: true });
    const GrassMaterial = new THREE.MeshPhysicalMaterial({ map: KelpTexture, color: 0xffffff, roughness: 0.58,
        side: THREE.DoubleSide, vertexColors: true, clearcoat: 0.04 });
    const UnderstoryMaterial = new THREE.MeshStandardMaterial({ map: KelpTexture, color: 0xffffff, roughness: 0.72,
        side: THREE.DoubleSide, vertexColors: true });
    addSway(KelpMaterial, 0.28, 0.13);
    addSway(StipeMaterial, 0.17, 0.08);
    addSway(GrassMaterial, 0.10, 0.17);
    addSway(UnderstoryMaterial, 0.09, 0.11);

    const Stems = new GeometryBank();
    const Blades = new GeometryBank();
    const Bladders = new GeometryBank();
    const Grass = new GeometryBank();
    const UnderstoryStems = new GeometryBank();
    const Understory = new GeometryBank();
    let PlantIndex = 0;
    // Taller edge stands frame a clear sand corridor; density thins into blue water in the distance.
    for (const Side of [-1, 1])
    {
        for (let Row = 0; Row < 7; Row++)
        {
            const Z = 14 - Row * 4.7 + (Random() - 0.5) * 2.2;
            for (let Offset = 0; Offset < 3; Offset++)
            {
                const X = Side * (5.2 + Offset * 3.4 + Random() * 1.8);
                if (Math.abs(X) < 4.8) continue;
                const Height = (7.4 + Random() * 4.5) * (1.0 - Row * 0.035);
                addGiantKelp(Stems, Blades, Bladders, X, Z + (Random() - 0.5) * 2.8, Height,
                             Random() * Math.PI * 2, PlantIndex++);
            }
        }
    }
    // A few shorter, more open edge plants stop the background from reading as a repeated wall.
    for (let I = 0; I < 7; I++)
    {
        const Side = I % 2 === 0 ? -1 : 1;
        const X = Side * (6.4 + Random() * 8.5);
        const Z = -17 + Random() * 31;
        addGiantKelp(Stems, Blades, Bladders, X, Z, 5.5 + Random() * 3.2, Random() * Math.PI * 2, PlantIndex++);
    }

    const StemMesh = new THREE.Mesh(Stems.build(), StipeMaterial);
    const BladeMesh = new THREE.Mesh(Blades.build(), KelpMaterial);
    const BladderMaterial = new THREE.MeshStandardMaterial({ color: 0x988e45, roughness: 0.46, metalness: 0.0 });
    addSway(BladderMaterial, 0.16, 0.12);
    const BladderMesh = new THREE.Mesh(Bladders.build(), BladderMaterial);
    StemMesh.castShadow = BladeMesh.castShadow = true;
    StemMesh.receiveShadow = BladeMesh.receiveShadow = true;
    AssetRoot.add(StemMesh, BladeMesh, BladderMesh);

    let GrassIndex = 0;
    for (let Patch = 0; Patch < WORLD.grassPatches; Patch++)
    {
        const X = (Random() - 0.5) * 7.3;
        const Z = -23 + Random() * 46;
        const Channel = Math.abs(X - (-0.2 + 0.68 * Math.sin(Z * 0.075 + 0.6)));
        if (Channel > 4.4 || terrainHeight(X, Z) > 0.9) continue;
        addSeagrass(Grass, X, Z, Random() * Math.PI * 2, 0.64 + Random() * 0.65);
        GrassIndex++;
    }
    const GrassMesh = new THREE.Mesh(Grass.build(), GrassMaterial);
    GrassMesh.castShadow = true;
    AssetRoot.add(GrassMesh);

    for (let Patch = 0; Patch < WORLD.reefPatches; Patch++)
    {
        const Side = Random() < 0.5 ? -1 : 1;
        const X = Side * (4.7 + Random() * 16.5);
        const Z = -24 + Random() * 48;
        if (terrainHeight(X, Z) < 0.12) continue;
        addUnderstory(UnderstoryStems, Understory, X, Z, Random() * Math.PI * 2, 0.6 + Random() * 1.4);
    }
    const UnderstoryStemMesh = new THREE.Mesh(UnderstoryStems.build(), StipeMaterial);
    const UnderstoryMesh = new THREE.Mesh(Understory.build(), UnderstoryMaterial);
    UnderstoryStemMesh.castShadow = UnderstoryMesh.castShadow = true;
    AssetRoot.add(UnderstoryStemMesh, UnderstoryMesh);

    addLightShafts(Scene);
    const Sediment = addSuspendedSediment(Scene);
    Clock = new THREE.Clock();
    window.addEventListener('resize', resize);
    ResetView.addEventListener('click', resetCamera);
    Renderer.setAnimationLoop(render);
    Loading.classList.add('Ready');

    const Details = `${PlantIndex} kelp stands · ${GrassIndex} eelgrass patches · ${Stems.indices.length / 3 + Blades.indices.length / 3 + Grass.indices.length / 3 + Understory.indices.length / 3} triangles`;
    document.body.dataset.sceneStats = Details;
    console.info('Underwater reef ready:', Details, 'No fauna placed.');
}

function resetCamera()
{
    Camera.position.set(0.3, 4.1, 16.6);
    Controls.target.set(0, 4.15, -7.5);
    Controls.update();
}

function resize()
{
    if (!Renderer || !Camera) return;
    const Width = Viewport.clientWidth;
    const Height = Viewport.clientHeight;
    Camera.aspect = Width / Math.max(1, Height);
    Camera.updateProjectionMatrix();
    Renderer.setSize(Width, Height);
    Renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
}

function render()
{
    if (!Renderer) return;
    const Seconds = Clock.getElapsedTime();
    for (const Material of MaterialsToAnimate)
    {
        if (Material.userData?.reefShader) Material.userData.reefShader.uniforms.uReefTime.value = Seconds;
        if (Material.userData?.shaftUniforms) Material.userData.shaftUniforms.uTime.value = Seconds;
    }
    Controls.update();
    Renderer.render(Scene, Camera);
}

try
{
    createScene();
}
catch (Failure)
{
    console.error(Failure);
    Loading.classList.add('Ready');
    ErrorMessage.hidden = false;
    ErrorMessage.textContent = 'WebGL could not build the reef preview. Try a browser with WebGL 2 enabled, then reload.';
}
