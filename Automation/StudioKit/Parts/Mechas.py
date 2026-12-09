import math

from Assembly import DomeProfile, Part, RoundedRectangle, TorusProfile
from Geometry import Add, FloorFrame, FrameAt, Normalize, PolygonLoop, Scale, Subtract


def ConstructBeveledBox(Machine, Caption, Material, Centre, Width, Depth, Height, Bevel):
    HalfWidth = 0.5 * Width
    HalfDepth = 0.5 * Depth
    Clip = min(Bevel, 0.24 * min(Width, Depth, Height))

    def Loop(SpanX, SpanY, Corner):
        X = 0.5 * SpanX
        Y = 0.5 * SpanY
        Cut = min(Corner, 0.45 * min(SpanX, SpanY))
        return PolygonLoop([(-X + Cut, -Y), (X - Cut, -Y), (X, -Y + Cut),
                            (X, Y - Cut), (X - Cut, Y), (-X + Cut, Y),
                            (-X, Y - Cut), (-X, -Y + Cut)])

    Outer = Loop(2.0 * HalfWidth, 2.0 * HalfDepth, Clip)
    Inner = Loop(2.0 * HalfWidth - 2.0 * Clip, 2.0 * HalfDepth - 2.0 * Clip, 0.55 * Clip)
    Span = max(0.001, min(Clip, 0.45 * Height))
    Origin = (Centre[0], Centre[1], Centre[2] - 0.5 * Height)
    return Machine.Loft(Caption, Material, FloorFrame(Origin),
                    [(Inner, 0.0), (Outer, Span), (Outer, Height - Span), (Inner, Height)],
                    ArcSegments=2, MatchVertices=True)


def ConstructFrontArmor(Machine, Caption, Material, Centre, Width, Height, Thickness, Bevel):
    Clip = min(Bevel, 0.24 * min(Width, Height, Thickness))
    Carrier = FrameAt((Centre[0], Centre[1] + 0.5 * Thickness, Centre[2]),
                     (0.0, -1.0, 0.0), (1.0, 0.0, 0.0))

    def Loop(SpanX, SpanY, Corner):
        X = 0.5 * SpanX
        Y = 0.5 * SpanY
        Cut = min(Corner, 0.45 * min(SpanX, SpanY))
        return PolygonLoop([(-X + Cut, -Y), (X - Cut, -Y), (X, -Y + Cut),
                            (X, Y - Cut), (X - Cut, Y), (-X + Cut, Y),
                            (-X, Y - Cut), (-X, -Y + Cut)])

    Rear = Loop(Width * 0.86, Height * 0.90, Clip * 0.70)
    Mid = Loop(Width, Height, Clip)
    Face = Loop(Width * 0.90, Height * 0.92, Clip * 0.65)
    return Machine.Loft(Caption, Material, Carrier,
                    [(Rear, 0.0), (Mid, Thickness * 0.35), (Mid, Thickness * 0.68),
                     (Face, Thickness)], ArcSegments=2, MatchVertices=True)


def ConstructFrontSlab(Machine, Caption, Material, X, SurfaceY, Z, Width, Height, Thickness, Round=0.0):
    Seat = FrameAt((X, SurfaceY + 0.0005, Z), (0.0, -1.0, 0.0), (1.0, 0.0, 0.0))
    return Machine.Block(Caption, Material, Seat, Width, Height, Thickness, Round=Round)


def ConstructFrontFrame(Machine, Caption, Material, Centre, Width, Height, Thickness,
                        OpeningCentre, OpeningWidth, OpeningHeight, Bevel=0.045):
    Carrier = FrameAt((Centre[0], Centre[1] + 0.5 * Thickness, Centre[2]),
                     (0.0, -1.0, 0.0), (1.0, 0.0, 0.0))

    def Loop(Left, Bottom, Right, Top, Corner):
        Cut = min(Corner, 0.45 * min(Right - Left, Top - Bottom))
        return PolygonLoop([(Left + Cut, Bottom), (Right - Cut, Bottom), (Right, Bottom + Cut),
                            (Right, Top - Cut), (Right - Cut, Top), (Left + Cut, Top),
                            (Left, Top - Cut), (Left, Bottom + Cut)])

    Outer = Loop(-0.5 * Width, -0.5 * Height, 0.5 * Width, 0.5 * Height, Bevel)
    HalfOpeningWidth = 0.5 * OpeningWidth
    HalfOpeningHeight = 0.5 * OpeningHeight
    Inner = Loop(OpeningCentre[0] - HalfOpeningWidth, OpeningCentre[1] - HalfOpeningHeight,
                 OpeningCentre[0] + HalfOpeningWidth, OpeningCentre[1] + HalfOpeningHeight,
                 min(Bevel, 0.035))
    return Machine.Profile(Caption, Material, Carrier, Outer, Thickness, Inner=Inner, ArcSegments=2)


def ConstructRod(Machine, Caption, Material, First, Last, Radius, Inner=None, Segments=20):
    Direction = Subtract(Last, First)
    Length = math.sqrt(sum(Component * Component for Component in Direction))
    if Length <= 1.0e-7:
        return None
    return Machine.Cylinder(Caption, Material, FrameAt(First, Normalize(Direction)), Radius, Length,
                        Inner=Inner, Segments=Segments)


def ConstructRing(Machine, Caption, Material, Centre, Axis, Major, Minor, Segments=20):
    return Machine.Revolve(Caption, Material, FrameAt(Centre, Axis), TorusProfile(Major, Minor, 0.0, 16),
                       Segments=Segments, ArcSegments=4)


def ConstructDigit(Machine, Caption, Digit, CentreX, SurfaceY, CentreZ, Material, Width=0.14, Height=0.25,
                   Stroke=0.024):
    Horizontal = Width - 2.0 * Stroke - 0.004
    Vertical = 0.5 * Height - 2.2 * Stroke
    Locations = {
        'Top': (0.0, 0.5 * Height - 0.5 * Stroke, Horizontal, Stroke),
        'Middle': (0.0, 0.0, Horizontal, Stroke),
        'Bottom': (0.0, -0.5 * Height + 0.5 * Stroke, Horizontal, Stroke),
        'UpperLeft': (-0.5 * Width + 0.5 * Stroke, 0.25 * Height, Stroke, Vertical),
        'UpperRight': (0.5 * Width - 0.5 * Stroke, 0.25 * Height, Stroke, Vertical),
        'LowerLeft': (-0.5 * Width + 0.5 * Stroke, -0.25 * Height, Stroke, Vertical),
        'LowerRight': (0.5 * Width - 0.5 * Stroke, -0.25 * Height, Stroke, Vertical),
    }
    Marks = {
        '8': ('Top', 'UpperLeft', 'UpperRight', 'Middle', 'LowerLeft', 'LowerRight', 'Bottom'),
        '2': ('Top', 'UpperRight', 'Middle', 'LowerLeft', 'Bottom'),
    }
    for Name in Marks[Digit]:
        OffsetX, OffsetZ, SpanX, SpanZ = Locations[Name]
        ConstructFrontSlab(Machine, '%s.%s' % (Caption, Name), Material, CentreX + OffsetX, SurfaceY,
                           CentreZ + OffsetZ, SpanX, SpanZ, 0.006)


def ConstructChevron(Machine, Caption, CentreX, SurfaceY, CentreZ, Span, Height, Thickness, Material):
    Half = 0.5 * Span
    Bar = max(0.012, 0.11 * Span)
    Shape = PolygonLoop([(-Half, 0.5 * Height), (-Half + Bar, 0.5 * Height),
                         (0.0, -0.5 * Height + Bar), (Half - Bar, 0.5 * Height),
                         (Half, 0.5 * Height), (0.0, -0.5 * Height)])
    Plane = FrameAt((CentreX, SurfaceY + 0.0005, CentreZ), (0.0, -1.0, 0.0), (1.0, 0.0, 0.0))
    Machine.Profile(Caption, Material, Plane, Shape, Thickness, ArcSegments=2)


def ConstructVents(Machine, Caption, CentreX, SurfaceY, CentreZ, Width, Count, Material):
    for Index in range(Count):
        Z = CentreZ + (Index - 0.5 * (Count - 1)) * 0.035
        ConstructFrontSlab(Machine, '%s.Slot%d' % (Caption, Index), Material, CentreX, SurfaceY, Z,
                           Width, 0.012, 0.008)


def ConstructLug(Machine, Caption, Centre, Material, Radius=0.052):
    return ConstructRing(Machine, Caption, Material, Centre, (0.0, 1.0, 0.0), Radius, 0.009, 24)


def ConstructSphere(Machine, Caption, Material, Centre, Radius, Segments=24):
    return Machine.Revolve(Caption, Material, FrameAt(Centre, (0.0, -1.0, 0.0)),
                       DomeProfile(Radius), Segments=Segments, ArcSegments=8)


def ConstructDorsalPod(Machine, Caption, Material, First, Direction, Length, Width, Depth):
    Carrier = FrameAt(First, Direction, (0.0, 1.0, 0.0))
    SpanX, SpanY = Width, Depth
    Cut = 0.08 * min(SpanX, SpanY)
    Plan = PolygonLoop([(-0.5 * SpanX + Cut, -0.5 * SpanY),
                        (0.5 * SpanX - Cut, -0.5 * SpanY),
                        (0.5 * SpanX, -0.5 * SpanY + Cut),
                        (0.5 * SpanX, 0.5 * SpanY - Cut),
                        (0.5 * SpanX - Cut, 0.5 * SpanY),
                        (-0.5 * SpanX + Cut, 0.5 * SpanY),
                        (-0.5 * SpanX, 0.5 * SpanY - Cut),
                        (-0.5 * SpanX, -0.5 * SpanY + Cut)])
    Smaller = PolygonLoop([(-0.38 * SpanX, -0.38 * SpanY), (0.38 * SpanX, -0.38 * SpanY),
                           (0.5 * SpanX, -0.20 * SpanY), (0.5 * SpanX, 0.20 * SpanY),
                           (0.38 * SpanX, 0.38 * SpanY), (-0.38 * SpanX, 0.38 * SpanY),
                           (-0.5 * SpanX, 0.20 * SpanY), (-0.5 * SpanX, -0.20 * SpanY)])
    return Machine.Loft(Caption, Material, Carrier,
                    [(Smaller, 0.0), (Plan, 0.10 * Length), (Plan, 0.82 * Length),
                     (Smaller, Length)], ArcSegments=2, MatchVertices=True)


def BuildAutocannonShieldWalker():
    Machine = Part(
        'AutocannonShieldWalker',
        'Olive-Drab Digitigrade Autocannon Shield Walker',
        'A reverse-jointed field walker with a hip-braced heavy autocannon, twin ballistic shields, a flexible ammunition feed, three-tube smoke banks plus a green optical head.',
        'Olive armor, hazard-yellow trim, raised 82 stencils, reactive plates, hydraulic legs plus multi-lens sensors.')
    TorsoRise = Machine.Parameter('TorsoRise', 1.48, 1.36, 1.62, 'Central armor height in metres.')
    CannonReach = Machine.Parameter('CannonReach', 0.82, 0.70, 0.98, 'Autocannon barrel reach in metres.')
    ShieldSpan = Machine.Parameter('ShieldSpan', 0.62, 0.54, 0.72, 'Ballistic shield width in metres.')

    Machine.Block('Torso', 'MechaOliveDark', FloorFrame((0.0, 0.0, 1.70)), 0.94, 0.42, TorsoRise)
    ConstructBeveledBox(Machine, 'Torso.Chest', 'MechaOlive', (0.0, -0.18, 2.67), 0.90, 0.62, 0.70, 0.095)
    ConstructFrontArmor(Machine, 'Torso.Chest.Face', 'MechaOlive', (0.0, -0.52, 2.67), 0.84, 0.65,
                        0.12, 0.075)
    ConstructFrontArmor(Machine, 'Torso.PelvisPlate', 'MechaOlive', (0.0, -0.26, 1.78), 0.88, 0.16,
                        0.10, 0.055)
    ConstructFrontSlab(Machine, 'Torso.PelvisPlate.Seam', 'MechaShieldGrey',
                       0.0, -0.31, 1.78, 0.43, 0.018, 0.010)

    for Side in (-1, 1):
        SideName = 'L' if Side < 0 else 'R'
        for Row in range(2):
            for Column in range(3):
                X = Side * (0.17 + 0.08 * Column)
                Z = 2.39 + 0.18 * Row
                ConstructBeveledBox(Machine, 'Torso.Chest.Reactive%s%d%d' % (SideName, Row, Column),
                                    'MechaOliveDark', (X, -0.6235, Z), 0.075, 0.085, 0.105, 0.014)
        for Tube in range(3):
            X = Side * (0.13 + Tube * 0.095)
            ConstructRod(Machine, 'Torso.Chest.Smoke%s%d' % (SideName, Tube), 'MechaShieldGrey',
                         (X, -0.58, 2.77), (X, -0.76, 2.77), 0.047, Inner=0.031, Segments=20)
            ConstructRod(Machine, 'Torso.Chest.Smoke%s%d.Liner' % (SideName, Tube), 'MechaOliveDark',
                         (X, -0.60, 2.77), (X, -0.73, 2.77), 0.030, Segments=16)
        ConstructLug(Machine, 'Torso.Chest.Lug%s' % SideName,
                     (Side * 0.34, -0.18, 3.02), 'MechaShieldGrey')

    PodX = -0.18
    Machine.Cylinder('Torso.Pod', 'MechaShieldGrey', FloorFrame((PodX, -0.345, 2.0)),
                     0.135, 0.27, Inner=0.102, Segments=32)
    Machine.Cylinder('Torso.PodSpindle', 'MechaOliveDark', FloorFrame((PodX, -0.345, 2.04)),
                     0.1015, 0.19, Segments=24)
    ConstructRing(Machine, 'Torso.PodLip', 'MechaHazardYellow',
                  (PodX, -0.480, 2.135), (0.0, 1.0, 0.0), 0.124, 0.010, 24)

    Machine.Joint('HeadYaw', (0.0, -0.015, 3.12), (0.0, 0.0, 1.0), None, 'Revolute', (-24.0, 24.0),
              'Optical scan yaw.')
    Machine.Joint('HeadPitch', (0.0, -0.035, 3.26), (1.0, 0.0, 0.0), 'HeadYaw', 'Revolute', (-10.0, 14.0),
              'Optical scan pitch.')
    with Machine.On('HeadPitch'):
        ConstructRod(Machine, 'Torso.Head.NeckStem', 'MechaShieldGrey',
                     (0.0, -0.015, 3.16), (0.0, -0.015, 3.21), 0.09, Segments=20)
        ConstructBeveledBox(Machine, 'Torso.Head', 'MechaOlive', (0.0, -0.015, 3.38), 0.52, 0.39, 0.34, 0.065)
        ConstructFrontArmor(Machine, 'Torso.Head.Shroud', 'MechaOliveDark', (0.0, -0.245, 3.38),
                            0.45, 0.25, 0.070, 0.040)
        for Index, X in enumerate((-0.16, -0.08, 0.0, 0.08, 0.16)):
            ConstructRod(Machine, 'Torso.Head.Shroud.Optic%dRing' % Index, 'MechaShieldGrey',
                         (X, -0.28, 3.38), (X, -0.32, 3.38), 0.036, Inner=0.025, Segments=20)
            ConstructRod(Machine, 'Torso.Head.Shroud.Optic%dLens' % Index, 'MechaOpticGreen',
                         (X, -0.281, 3.38), (X, -0.325, 3.38), 0.024, Segments=20)
        ConstructRod(Machine, 'Torso.Head.AntennaMount', 'MechaShieldGrey',
                     (0.18, 0.08, 3.53), (0.18, 0.08, 3.59), 0.026, Inner=0.012, Segments=16)
        ConstructRod(Machine, 'Torso.Head.AntennaMount.Whip', 'MechaShieldGrey',
                     (0.18, 0.08, 3.57), (0.23, 0.08, 3.95), 0.0125, Segments=10)

    for Side in (-1, 1):
        SideName = 'L' if Side < 0 else 'R'
        LegX = Side * 0.73
        SaddleStart = (Side * 0.44, 0.0, 2.10)
        SaddleEnd = (Side * 0.59, 0.0, 2.10)
        ConstructRod(Machine, 'Torso.Leg%s.Hip.Saddle' % SideName, 'MechaShieldGrey',
                     SaddleStart, SaddleEnd, 0.072, Segments=18)
        Machine.Joint('Hip%s' % SideName, (LegX, 0.0, 2.0), (0.0, 1.0, 0.0), None,
                  'Revolute', (-12.0, 12.0), 'Digitigrade hip rotation.')
        Machine.Joint('Thigh%s' % SideName, (LegX, 0.0, 2.0), (1.0, 0.0, 0.0), 'Hip%s' % SideName,
                  'Revolute', (-18.0, 22.0), 'Upper leg rotation.')
        Machine.Joint('Shin%s' % SideName, (LegX, 0.16, 1.32), (1.0, 0.0, 0.0), 'Thigh%s' % SideName,
                  'Revolute', (-34.0, 16.0), 'Reverse knee rotation.')
        Machine.Joint('Tarsus%s' % SideName, (LegX, 0.20, 0.50), (1.0, 0.0, 0.0), 'Shin%s' % SideName,
                  'Revolute', (-24.0, 32.0), 'Digitigrade ankle linkage.')
        Machine.Joint('Foot%s' % SideName, (LegX, 0.05, 0.18), (1.0, 0.0, 0.0), 'Tarsus%s' % SideName,
                  'Revolute', (-20.0, 20.0), 'Multi-toe foot hinge.')
        with Machine.On('Hip%s' % SideName):
            ConstructBeveledBox(Machine, 'Torso.Leg%s.Hip' % SideName, 'MechaOliveDark',
                                (LegX, 0.02, 2.10), 0.28, 0.34, 0.20, 0.035)
            ConstructRing(Machine, 'Torso.Leg%s.Hip.Cap' % SideName, 'MechaShieldGrey',
                          (LegX + Side * 0.14, 0.0, 2.13), (1.0, 0.0, 0.0), 0.080, 0.016, 22)
        with Machine.On('Thigh%s' % SideName):
            ConstructBeveledBox(Machine, 'Torso.Leg%s.Thigh' % SideName, 'MechaOlive',
                                (LegX, 0.01, 1.66), 0.40, 0.40, 0.68, 0.065)
            ConstructFrontArmor(Machine, 'Torso.Leg%s.Thigh.Guard' % SideName, 'MechaOliveDark',
                                (LegX, -0.22, 1.66), 0.33, 0.55, 0.06, 0.040)
            ConstructRod(Machine, 'Torso.Leg%s.Thigh.Damper' % SideName, 'MechaShieldGrey',
                         (LegX + Side * 0.12, 0.235, 1.88),
                         (LegX + Side * 0.12, 0.405, 1.34), 0.032, Inner=0.018)
        with Machine.On('Shin%s' % SideName):
            ConstructBeveledBox(Machine, 'Torso.Leg%s.Thigh.Shin' % SideName, 'MechaOlive',
                                (LegX, 0.18, 0.91), 0.40, 0.48, 0.82, 0.065)
            ConstructFrontArmor(Machine, 'Torso.Leg%s.Thigh.Shin.Calf' % SideName, 'MechaShieldGrey',
                                (LegX, -0.0985, 0.91), 0.33, 0.66, 0.075, 0.045)
            ConstructRod(Machine, 'Torso.Leg%s.Thigh.Shin.Hydraulic' % SideName, 'MechaShieldGrey',
                         (LegX + Side * 0.12, 0.45, 1.18), (LegX + Side * 0.12, 0.45, 0.58),
                         0.030, Inner=0.016)
            ConstructRing(Machine, 'Torso.Leg%s.Thigh.Shin.Knee' % SideName, 'MechaHazardYellow',
                          (LegX + Side * 0.20, 0.18, 1.22), (1.0, 0.0, 0.0), 0.075, 0.014, 22)
        with Machine.On('Tarsus%s' % SideName):
            ConstructBeveledBox(Machine, 'Torso.Leg%s.Thigh.Shin.Tarsus' % SideName, 'MechaOliveDark',
                                (LegX, 0.02, 0.345), 0.26, 0.34, 0.308, 0.038)
            ConstructFrontArmor(Machine, 'Torso.Leg%s.Thigh.Shin.Tarsus.Guard' % SideName, 'MechaOlive',
                                (LegX, -0.17, 0.345), 0.22, 0.24, 0.04, 0.026)
            ConstructRod(Machine, 'Torso.Leg%s.Thigh.Shin.Tarsus.Link' % SideName, 'MechaShieldGrey',
                         (LegX + Side * 0.10, 0.12, 0.29),
                         (LegX + Side * 0.23, 0.12, 0.29), 0.018, Segments=16)
        with Machine.On('Foot%s' % SideName):
            Machine.Block('Torso.Leg%s.Thigh.Shin.Tarsus.Foot' % SideName, 'MechaOliveDark',
                      FloorFrame((LegX, 0.06, 0.0)), 0.48, 0.74, 0.19)
            for Toe in range(3):
                X = LegX + (Toe - 1) * 0.15
                ToeCaption = 'Torso.Leg%s.Thigh.Shin.Tarsus.Foot.Toe%d' % (SideName, Toe)
                Machine.Block(ToeCaption, 'MechaShieldGrey',
                          FloorFrame((X, -0.25, 0.0)), 0.14, 0.45, 0.105, Round=0.018)
                Machine.Block(ToeCaption + '.Pad', 'MechaOlive',
                          FloorFrame((X, -0.26, 0.105)), 0.095, 0.33, 0.045)

    for Side in (-1, 1):
        SideName = 'L' if Side < 0 else 'R'
        Machine.Joint('Shoulder%s' % SideName, (Side * 0.63, -0.02, 2.83), (0.0, 0.0, 1.0), None,
                  'Revolute', (-14.0, 14.0), 'Arm sweep.')
        Machine.Joint('Elbow%s' % SideName, (Side * 1.11, -0.04, 2.30), (1.0, 0.0, 0.0), 'Shoulder%s' % SideName,
                  'Revolute', (-28.0, 20.0), 'Forearm articulation.')
        Machine.Joint('Shield%s' % SideName, (Side * 1.14, -0.43, 2.18), (0.0, 1.0, 0.0), 'Elbow%s' % SideName,
                  'Revolute', (-22.0, 22.0), 'Ballistic shield sweep.')
        with Machine.On('Shoulder%s' % SideName):
            ConstructRod(Machine, 'Torso.Chest.ShoulderSaddle%s' % SideName, 'MechaShieldGrey',
                         (Side * 0.43, -0.02, 2.83), (Side * 0.57, -0.02, 2.83), 0.070, Segments=20)
            ConstructBeveledBox(Machine, 'Torso.Arm%s' % SideName, 'MechaOliveDark',
                                (Side * 0.72, 0.0, 2.78), 0.30, 0.40, 0.36, 0.050)
            ConstructBeveledBox(Machine, 'Torso.Arm%s.Upper' % SideName, 'MechaOlive',
                                (Side * 0.90, -0.015, 2.57), 0.34, 0.40, 0.54, 0.060)
            ConstructRod(Machine, 'Torso.Arm%s.Upper.Cable' % SideName, 'MechaShieldGrey',
                         (Side * 0.90, 0.19, 2.78), (Side * 0.90, 0.23, 2.48), 0.022, Segments=12)
        with Machine.On('Elbow%s' % SideName):
            ConstructBeveledBox(Machine, 'Torso.Arm%s.Forearm' % SideName, 'MechaOliveDark',
                                (Side * 1.13, -0.06, 2.06), 0.34, 0.43, 0.44, 0.050)
            ConstructRing(Machine, 'Torso.Arm%s.Forearm.ElbowRing' % SideName, 'MechaShieldGrey',
                          (Side * 1.13, -0.235, 2.20), (1.0, 0.0, 0.0), 0.070, 0.014, 22)
            ConstructRod(Machine, 'Torso.Arm%s.Forearm.ShieldPin' % SideName, 'MechaShieldGrey',
                         (Side * 1.14, -0.275, 2.18), (Side * 1.14, -0.378, 2.18), 0.052, Segments=20)
            ConstructRing(Machine, 'Torso.Arm%s.Forearm.ShieldRace' % SideName, 'MechaShieldGrey',
                          (Side * 1.14, -0.378, 2.18), (0.0, 1.0, 0.0), 0.065, 0.012, 24)
            Machine.Weld('Torso.Arm%s.Forearm.ElbowRing' % SideName,
                         'Torso.Arm%s.Forearm.ShieldPin' % SideName,
                         'Torso.Arm%s.Forearm.ShieldRace' % SideName)
            ConstructRod(Machine, 'Torso.Arm%s.Upper.ElbowPin' % SideName, 'MechaOliveDark',
                         (Side * 1.03, -0.04, 2.30), (Side * 1.15, -0.04, 2.30), 0.055, Segments=18)
            Machine.Weld('Torso.Arm%s.Forearm' % SideName,
                         'Torso.Arm%s.Upper.ElbowPin' % SideName)
        with Machine.On('Shield%s' % SideName):
            ShieldX = Side * 1.32
            ShieldZ = 2.17
            ShieldWidth = ShieldSpan.Current
            Machine.Block('Torso.Arm%s.Shield' % SideName, 'MechaOliveDark',
                      FrameAt((ShieldX, -0.39, ShieldZ), (0.0, -1.0, 0.0), (1.0, 0.0, 0.0)),
                      ShieldSpan, 0.72, 0.13)
            ConstructFrontArmor(Machine, 'Torso.Arm%s.Shield.SlopedSkin' % SideName, 'MechaOlive',
                                (ShieldX, -0.5475, ShieldZ), ShieldWidth, 0.72, 0.055, 0.050)
            SurfaceY = -0.5765
            ConstructFrontSlab(Machine, 'Torso.Arm%s.Shield.HazardTrim' % SideName, 'MechaHazardYellow',
                               ShieldX, SurfaceY, ShieldZ - 0.30, 0.88 * ShieldWidth, 0.060, 0.010)
            ConstructDigit(Machine, 'Torso.Arm%s.Shield.Mark8' % SideName, '8', ShieldX - 0.075,
                           SurfaceY, ShieldZ + 0.11, 'MechaStencilWhite', Width=0.12, Height=0.22, Stroke=0.022)
            ConstructDigit(Machine, 'Torso.Arm%s.Shield.Mark2' % SideName, '2', ShieldX + 0.075,
                           SurfaceY, ShieldZ + 0.11, 'MechaStencilWhite', Width=0.12, Height=0.22, Stroke=0.022)
            ConstructChevron(Machine, 'Torso.Arm%s.Shield.Chevron0' % SideName, ShieldX, SurfaceY,
                             ShieldZ - 0.08, 0.34, 0.12, 0.006, 'MechaStencilWhite')
            ConstructChevron(Machine, 'Torso.Arm%s.Shield.Chevron1' % SideName, ShieldX, SurfaceY,
                             ShieldZ - 0.19, 0.34, 0.12, 0.006, 'MechaStencilWhite')
            ConstructFrontSlab(Machine, 'Torso.Arm%s.Shield.SightSlot' % SideName, 'MechaOliveDark',
                               ShieldX, SurfaceY, ShieldZ + 0.29, 0.25, 0.035, 0.010)
            ConstructFrontSlab(Machine, 'Torso.Arm%s.Shield.SightSlot.Glass' % SideName, 'MechaOpticGreen',
                               ShieldX, SurfaceY - 0.011, ShieldZ + 0.29, 0.17, 0.014, 0.008)

    Machine.Joint('CannonYaw', (0.18, -0.31, 1.98), (0.0, 0.0, 1.0), None,
              'Revolute', (-15.0, 15.0), 'Hip-braced turret traverse.')
    Machine.Joint('CannonPitch', (0.18, -0.42, 1.98), (1.0, 0.0, 0.0), 'CannonYaw',
              'Revolute', (-12.0, 10.0), 'Autocannon elevation.')
    Machine.Joint('CannonRecoil', (0.18, -0.48, 1.98), (0.0, 1.0, 0.0), 'CannonPitch',
              'Prismatic', (0.0, 0.13), 'Recoil travel in metres.')
    with Machine.On('CannonRecoil'):
        ConstructBeveledBox(Machine, 'Torso.Cannon', 'MechaOliveDark',
                            (0.18, -0.56, 2.00), 0.34, 0.40, 0.30, 0.045)
        ConstructRod(Machine, 'Torso.Cannon.TrunnionSpindle', 'MechaShieldGrey',
                     (0.18, -0.21, 1.98), (0.18, -0.36, 1.98), 0.082, Segments=20)
        ConstructRod(Machine, 'Torso.Cannon.Bore', 'MechaShieldGrey',
                     (0.18, -0.64, 2.01), (0.18, -0.64 - CannonReach.Current, 2.01), 0.092,
                     Segments=24)
        ConstructRod(Machine, 'Torso.Cannon.ThermalSleeve', 'MechaOlive',
                     (0.18, -0.85, 2.01), (0.18, -1.28, 2.01), 0.129, Inner=0.093, Segments=24)
        ConstructRod(Machine, 'Torso.Cannon.ThermalSleeve.YellowStripe', 'MechaHazardYellow',
                     (0.18, -0.90, 2.01), (0.18, -0.965, 2.01), 0.138, Inner=0.129, Segments=24)
        ConstructRod(Machine, 'Torso.Cannon.ThermalSleeve.WhiteStripe', 'MechaStencilWhite',
                     (0.18, -1.00, 2.01), (0.18, -1.048, 2.01), 0.138, Inner=0.129, Segments=24)
        ConstructRod(Machine, 'Torso.Cannon.MuzzleBrake', 'MechaShieldGrey',
                     (0.18, -1.28, 2.01), (0.18, -1.46, 2.01), 0.148, Inner=0.097, Segments=24)
        for Port in range(6):
            X = 0.18 + (Port % 2 - 0.5) * 0.15
            Z = 2.01 + (Port // 2 - 1.0) * 0.075
            ConstructFrontSlab(Machine, 'Torso.Cannon.MuzzleBrake.Port%d' % Port, 'MechaOliveDark',
                               X, -1.448, Z, 0.046, 0.024, 0.008)
        for Side in (-1, 1):
            ConstructRod(Machine, 'Torso.Cannon.RecoilCylinder%d' % Side, 'MechaShieldGrey',
                         (0.18 + Side * 0.18, -0.63, 2.08), (0.18 + Side * 0.18, -0.96, 2.08),
                         0.041, Inner=0.023, Segments=18)
        ConstructRod(Machine, 'Torso.Cannon.Drum', 'MechaAmmoBelt',
                     (0.42, -0.58, 1.76), (0.42, -0.58, 1.96), 0.155, Inner=0.065, Segments=24)
        ConstructRod(Machine, 'Torso.Cannon.Drum.Hub', 'MechaShieldGrey',
                     (0.42, -0.58, 1.78), (0.42, -0.58, 1.94), 0.064, Segments=16)
        ConstructRod(Machine, 'Torso.Cannon.CarryGripA', 'MechaShieldGrey',
                     (0.06, -0.70, 2.16), (0.06, -0.89, 2.16), 0.012, Segments=10)
        ConstructRod(Machine, 'Torso.Cannon.CarryGripB', 'MechaShieldGrey',
                     (0.30, -0.70, 2.16), (0.30, -0.89, 2.16), 0.012, Segments=10)
        ConstructRod(Machine, 'Torso.Cannon.CarryGripTop', 'MechaShieldGrey',
                     (0.06, -0.80, 2.16), (0.30, -0.80, 2.16), 0.012, Segments=10)
        ConstructRod(Machine, 'Torso.Cannon.SpotLamp', 'MechaOpticGreen',
                     (0.18, -0.50, 2.15), (0.18, -0.50, 2.22), 0.035, Segments=18)

    with Machine.On('CannonRecoil'):
        Machine.Pipe('Torso.Cannon.Drum.AmmoFeed', 'MechaAmmoBelt',
                 [(0.52, -0.62, 2.44), (0.56, -0.68, 2.35), (0.56, -0.70, 2.24),
                  (0.52, -0.70, 2.13), (0.44, -0.69, 2.04), (0.34, -0.68, 1.96)],
                 0.045, Segments=12)
        for Index, (X, Y, Z) in enumerate(((0.56, -0.727, 2.35), (0.565, -0.747, 2.26),
                                            (0.55, -0.747, 2.17), (0.49, -0.737, 2.08),
                                            (0.42, -0.727, 2.00))):
            ConstructRod(Machine, 'Torso.Cannon.Drum.AmmoFeed.Round%d' % Index, 'MechaHazardYellow',
                         (X - 0.026, Y, Z), (X + 0.026, Y, Z), 0.016, Segments=12)


    Machine.Weld('Torso.Cannon.CarryGripA', 'Torso.Cannon.CarryGripB', 'Torso.Cannon.CarryGripTop')

    Machine.Motion('Vigilant Combat Scan', 8.0, True, 'Head optics sweep a calm watch arc.')
    Scan = Machine.Clips[-1]
    Scan.Track('HeadYaw', [(0.0, -13.0), (2.0, 0.0), (4.0, 13.0), (6.0, 0.0), (8.0, -13.0)])
    Scan.Track('HeadPitch', [(0.0, 1.0), (2.0, -3.0), (4.0, 2.0), (6.0, -2.0), (8.0, 1.0)])

    Recoil = Machine.Motion('Autocannon Recoil · Turret Sweep', 5.0, True,
                        'The cannon cycles recoil while the cradle traverses.')
    Recoil.Track('CannonYaw', [(0.0, -7.0), (1.0, 0.0), (2.5, 8.0), (4.0, 0.0), (5.0, -7.0)])
    Recoil.Track('CannonPitch', [(0.0, 0.0), (1.0, 3.0), (2.5, -2.0), (4.0, 3.0), (5.0, 0.0)])
    Recoil.Track('CannonRecoil', [(0.0, 0.0), (1.2, 0.0), (1.6, 0.12), (2.0, 0.0),
                                 (3.2, 0.0), (3.6, 0.12), (4.0, 0.0), (5.0, 0.0)])

    Brace = Machine.Motion('Defensive Shield Brace', 6.0, True, 'Both ballistic shields close over the chest.')
    for SideName in ('L', 'R'):
        Sign = -1.0 if SideName == 'L' else 1.0
        Brace.Track('Shoulder%s' % SideName, [(0.0, 0.0), (1.5, 4.0 * Sign),
                                              (3.0, 4.0 * Sign), (4.5, 0.0), (6.0, 0.0)])
        Brace.Track('Elbow%s' % SideName, [(0.0, 0.0), (1.5, -10.0), (3.0, -10.0), (4.5, 0.0), (6.0, 0.0)])
        Brace.Track('Shield%s' % SideName, [(0.0, 0.0), (1.5, -12.0 * Sign),
                                            (3.0, -12.0 * Sign), (4.5, 0.0), (6.0, 0.0)])

    Machine.Note('Multi-toe soles rest at z = 0. The digitigrade leg chain, recoil slide, optical sweep plus shield brace remain independently adjustable.')
    return Machine


def BuildDesertAssaultWalker():
    Machine = Part(
        'DesertAssaultWalker',
        'Desert-Tan Heavy Beveled Hard-Surface Assault Walker',
        'A beveled desert armor biped with a recessed red visor, green chest gimbal, layered shoulder pauldrons, dorsal booster pods, articulated palms plus heavy hydraulic legs.',
        'Chamfered tan plates, crisp dark seams, tie-down lugs, louvered vents plus multi-clip combat articulation.')
    TorsoRise = Machine.Parameter('TorsoRise', 1.48, 1.48, 1.62, 'Central torso height in metres.')
    ShoulderSpan = Machine.Parameter('ShoulderSpan', 1.76, 1.58, 1.94, 'Pauldron centre spacing in metres.')
    PodReach = Machine.Parameter('PodReach', 0.76, 0.64, 0.88, 'Dorsal pod length in metres.')

    Machine.Block('Torso', 'MechaDesertRecess', FloorFrame((-0.01, 0.02, 1.44)), 0.68, 0.42, TorsoRise)
    ConstructBeveledBox(Machine, 'Torso.Pelvis', 'MechaDesertWarm', (0.0, 0.015, 1.74), 1.08, 0.66, 0.28, 0.070)
    ConstructBeveledBox(Machine, 'Torso.Abdomen', 'MechaDesertTan', (0.0, -0.015, 2.06), 0.86, 0.57, 0.36, 0.065)
    ConstructBeveledBox(Machine, 'Torso.Chest', 'MechaDesertTan', (0.0, -0.005, 2.60), 0.90, 0.68, 0.56, 0.100)
    ConstructFrontFrame(Machine, 'Torso.Chest.Face', 'MechaDesertWarm', (0.0, -0.375, 2.60), 0.76, 0.55,
                        0.06, (0.0, -0.13), 0.44, 0.43, 0.035)
    ConstructBeveledBox(Machine, 'Torso.Collar', 'MechaDesertWarm', (0.0, 0.0, 3.04), 0.76, 0.62, 0.24, 0.075)
    ConstructFrontArmor(Machine, 'Torso.Collar.Face', 'MechaDesertTan', (0.0, -0.355, 3.03), 0.68, 0.19,
                        0.09, 0.045)
    ConstructFrontSlab(Machine, 'Torso.Abdomen.Seam0', 'MechaDesertRecess', 0.0, -0.3005, 1.96,
                       0.64, 0.018, 0.009)
    ConstructFrontSlab(Machine, 'Torso.Pelvis.Seam0', 'MechaDesertRecess', 0.0, -0.3155, 1.74,
                       0.82, 0.016, 0.009)
    for Side in (-1, 1):
        SideName = 'L' if Side < 0 else 'R'
        ConstructFrontSlab(Machine, 'Torso.Chest.Seam%s' % SideName, 'MechaDesertRecess',
                           Side * 0.30, -0.4055, 2.60, 0.018, 0.42, 0.009)
        ConstructLug(Machine, 'Torso.Chest.Lug%s' % SideName,
                     (Side * 0.32, -0.409, 3.02), 'MechaDesertRecess', Radius=0.047)
    ConstructVents(Machine, 'Torso.Abdomen.Vent', 0.0, -0.3005, 2.06, 0.40, 5, 'MechaDesertRecess')
    Machine.Joint('ChestGimbal', (0.0, -0.62, 2.48), (0.0, 1.0, 0.0), None,
              'Revolute', (-22.0, 22.0), 'Spherical sensor turret sweep.')
    with Machine.On('ChestGimbal'):
        ConstructSphere(Machine, 'Torso.Chest.Gimbal', 'MechaDesertRecess', (0.0, -0.62, 2.48), 0.205, 28)
        ConstructRod(Machine, 'Torso.Chest.Gimbal.Shaft', 'MechaShieldGrey',
                     (0.0, -0.345, 2.48), (0.0, -0.44, 2.48), 0.060, Segments=20)
        ConstructRod(Machine, 'Torso.Chest.Gimbal.Race', 'MechaShieldGrey',
                     (0.0, -0.66, 2.48), (0.0, -0.77, 2.48), 0.202, Inner=0.176, Segments=28)
        for Index, X in enumerate((-0.105, -0.035, 0.035, 0.105)):
            ConstructRod(Machine, 'Torso.Chest.Gimbal.Optic%dRing' % Index, 'MechaDesertWarm',
                         (X, -0.755, 2.48), (X, -0.800, 2.48), 0.035, Inner=0.023, Segments=18)
            ConstructRod(Machine, 'Torso.Chest.Gimbal.Optic%dLens' % Index, 'MechaOpticGreen',
                         (X, -0.762, 2.48), (X, -0.808, 2.48), 0.022, Segments=18)

    Machine.Joint('HeadYaw', (0.0, -0.02, 3.16), (0.0, 0.0, 1.0), None,
              'Revolute', (-28.0, 28.0), 'Helmet target sweep.')
    Machine.Joint('HeadPitch', (0.0, -0.015, 3.30), (1.0, 0.0, 0.0), 'HeadYaw',
              'Revolute', (-12.0, 16.0), 'Visor pitch.')
    with Machine.On('HeadPitch'):
        ConstructBeveledBox(Machine, 'Torso.Collar.Helmet', 'MechaDesertTan',
                            (0.0, -0.01, 3.45), 0.70, 0.55, 0.58, 0.12)
        ConstructFrontArmor(Machine, 'Torso.Collar.Helmet.VisorPocket', 'MechaDesertRecess',
                            (0.0, -0.304, 3.48), 0.48, 0.22, 0.10, 0.055)
        for Index, X in enumerate((-0.18, -0.09, 0.0, 0.09, 0.18)):
            ConstructRod(Machine, 'Torso.Collar.Helmet.VisorLens%d' % Index, 'MechaOpticRed',
                         (X, -0.354, 3.48), (X, -0.404, 3.48), 0.027, Segments=18)
        for Side in (-1, 1):
            SideName = 'L' if Side < 0 else 'R'
            ConstructBeveledBox(Machine, 'Torso.Collar.Helmet.Cheek%s' % SideName, 'MechaDesertWarm',
                                (Side * 0.31, -0.18, 3.32), 0.14, 0.26, 0.28, 0.035)
            ConstructRod(Machine, 'Torso.Collar.Helmet.Cheek%s.RedLens' % SideName, 'MechaOpticRed',
                         (Side * 0.31, -0.305, 3.32), (Side * 0.31, -0.347, 3.32), 0.042, Segments=18)
        ConstructRod(Machine, 'Torso.Collar.Helmet.AntennaRoot', 'MechaDesertRecess',
                     (0.22, 0.08, 3.70), (0.22, 0.08, 3.79), 0.037, Inner=0.020, Segments=18)
        ConstructRod(Machine, 'Torso.Collar.Helmet.AntennaMast', 'MechaShieldGrey',
                     (0.22, 0.08, 3.76), (0.30, 0.08, 4.12), 0.019, Segments=10)

    for Side in (-1, 1):
        SideName = 'L' if Side < 0 else 'R'
        SpanX = Side * (0.5 * ShoulderSpan.Current + 0.06)
        PivotX = Side * 0.505
        ConstructRod(Machine, 'Torso.Chest.ShoulderMount%s.Bearing' % SideName, 'MechaShieldGrey',
                     (PivotX, 0.0, 2.72), (PivotX, 0.0, 2.84), 0.075,
                     Inner=0.051, Segments=24)
        Machine.Joint('Shoulder%s' % SideName, (PivotX, 0.0, 2.78), (0.0, 0.0, 1.0), None,
                  'Revolute', (-18.0, 18.0), 'Pauldron swing.')
        Machine.Joint('Elbow%s' % SideName, (Side * 0.79, -0.02, 2.22), (1.0, 0.0, 0.0),
                  'Shoulder%s' % SideName, 'Revolute', (-34.0, 20.0), 'Forearm articulation.')
        Machine.Joint('Wrist%s' % SideName, (Side * 0.82, -0.21, 1.76), (0.0, 0.0, 1.0),
                  'Elbow%s' % SideName, 'Revolute', (-35.0, 35.0), 'Wrist rotation.')
        Machine.Joint('Palm%s' % SideName, (Side * 0.82, -0.42, 1.56), (1.0, 0.0, 0.0),
                  'Wrist%s' % SideName, 'Revolute', (-24.0, 24.0), 'Palm tilt.')
        with Machine.On('Shoulder%s' % SideName):
            PivotPin = 'Torso.Shoulder%s.PivotPin' % SideName
            PivotBrace = 'Torso.Shoulder%s.PivotBrace' % SideName
            ConstructRod(Machine, PivotPin, 'MechaShieldGrey',
                         (PivotX, 0.0, 2.69), (PivotX, 0.0, 2.90), 0.050, Segments=24)
            ConstructRod(Machine, PivotBrace, 'MechaShieldGrey',
                         (Side * 0.555, 0.0, 2.90), (Side * 0.62, -0.28, 2.90),
                         0.040, Segments=18)
            Machine.Weld(PivotPin, PivotBrace)
            ConstructFrontArmor(Machine, 'Torso.Shoulder%s' % SideName, 'MechaDesertTan',
                                (SpanX, -0.325, 2.79), 0.70, 0.63, 0.18, 0.10)
            ConstructFrontSlab(Machine, 'Torso.Shoulder%s.WarningPocket' % SideName, 'MechaDesertRecess',
                               SpanX, -0.4145, 2.82, 0.33, 0.095, 0.012)
            for Slot in range(3):
                ConstructFrontSlab(Machine, 'Torso.Shoulder%s.WarningOptic%d' % (SideName, Slot), 'MechaOpticRed',
                                   SpanX + (Slot - 1) * 0.095, -0.4265, 2.82, 0.060, 0.034, 0.010)
            ConstructRing(Machine, 'Torso.Shoulder%s.Lug' % SideName, 'MechaDesertRecess',
                          (Side * 0.67, -0.424, 3.02), (0.0, 1.0, 0.0), 0.056, 0.009, 22)
            ConstructBeveledBox(Machine, 'Torso.Shoulder%s.UpperArm' % SideName, 'MechaDesertWarm',
                                (Side * 0.78, -0.015, 2.38), 0.46, 0.48, 0.74, 0.075)
            ConstructRod(Machine, 'Torso.Shoulder%s.UpperDamper' % SideName, 'MechaShieldGrey',
                         (Side * 0.79, 0.265, 2.58), (Side * 0.79, 0.305, 2.25), 0.040, Inner=0.023)
        with Machine.On('Elbow%s' % SideName):
            ConstructBeveledBox(Machine, 'Torso.Shoulder%s.UpperArm.Forearm' % SideName, 'MechaDesertTan',
                                (Side * 0.82, -0.035, 1.99), 0.43, 0.50, 0.50, 0.065)
            ConstructRing(Machine, 'Torso.Shoulder%s.UpperArm.Forearm.ElbowRing' % SideName,
                          'MechaDesertRecess', (Side * 0.79, -0.02, 2.22), (1.0, 0.0, 0.0),
                          0.145, 0.024, 24)
            for Pod in range(3):
                X = Side * 0.82 + (Pod - 1) * 0.105
                ConstructRod(Machine, 'Torso.Shoulder%s.UpperArm.Forearm.GrenadeTube%d' % (SideName, Pod),
                             'MechaDesertRecess', (X, -0.25, 1.99), (X, -0.43, 1.99),
                             0.042, Inner=0.027, Segments=18)
                ConstructRod(Machine, 'Torso.Shoulder%s.UpperArm.Forearm.GrenadeCap%d' % (SideName, Pod),
                             'MechaOpticRed', (X, -0.423, 1.99), (X, -0.451, 1.99), 0.026, Segments=16)
            ConstructRod(Machine, 'Torso.Shoulder%s.UpperArm.Forearm.Hydraulic' % SideName,
                         'MechaShieldGrey', (Side * 0.83, 0.18, 2.13), (Side * 0.83, 0.22, 1.82),
                         0.036, Inner=0.020)
        with Machine.On('Wrist%s' % SideName):
            ConstructBeveledBox(Machine, 'Torso.Shoulder%s.UpperArm.Forearm.Wrist' % SideName,
                                'MechaDesertWarm', (Side * 0.82, -0.21, 1.76), 0.34, 0.37, 0.25, 0.040)
        with Machine.On('Palm%s' % SideName):
            ConstructBeveledBox(Machine, 'Torso.Shoulder%s.UpperArm.Forearm.Wrist.Palm' % SideName,
                                'MechaDesertTan', (Side * 0.82, -0.42, 1.54), 0.31, 0.31, 0.23, 0.035)
            for Finger in range(4):
                X = Side * 0.82 + (Finger - 1.5) * 0.067
                ConstructBeveledBox(Machine, 'Torso.Shoulder%s.UpperArm.Forearm.Wrist.Palm.Finger%d' %
                                    (SideName, Finger), 'MechaDesertWarm',
                                    (X, -0.435, 1.34), 0.052, 0.23, 0.22, 0.012)
            ConstructBeveledBox(Machine, 'Torso.Shoulder%s.UpperArm.Forearm.Wrist.Palm.Thumb' % SideName,
                                'MechaDesertWarm', (Side * 1.015, -0.44, 1.48), 0.10, 0.23, 0.12, 0.015)

    for Side in (-1, 1):
        SideName = 'L' if Side < 0 else 'R'
        Direction = Normalize((Side * 0.22, 0.0, 1.0))
        First = (Side * 0.43, 0.505, 2.57)
        Machine.Joint('Dorsal%s' % SideName, First, (0.0, 1.0, 0.0), None,
                  'Revolute', (-10.0, 10.0), 'Dorsal pod elevation.')
        with Machine.On('Dorsal%s' % SideName):
            ConstructDorsalPod(Machine, 'Torso.Dorsal%s' % SideName, 'MechaDesertWarm', First, Direction,
                               PodReach.Current, 0.34, 0.36)
            ConstructRod(Machine, 'Torso.Dorsal%s.Nozzle' % SideName, 'MechaDesertRecess',
                         Add(First, Scale(Direction, PodReach.Current * 0.80)),
                         Add(First, Scale(Direction, PodReach.Current + 0.16)), 0.112, Inner=0.076, Segments=24)
            for Vent in range(4):
                Start = Add(First, Scale(Direction, 0.19 + 0.11 * Vent))
                Start = Add(Start, (0.0, 0.171, 0.0))
                End = Add(Start, Scale(Direction, 0.055))
                ConstructRod(Machine, 'Torso.Dorsal%s.Louvre%d' % (SideName, Vent), 'MechaOpticRed',
                             Start, End, 0.015, Segments=12)

    for Side in (-1, 1):
        SideName = 'L' if Side < 0 else 'R'
        Machine.Joint('Hip%s' % SideName, (Side * 0.48, 0.02, 1.48), (0.0, 1.0, 0.0), None,
                  'Revolute', (-16.0, 16.0), 'Heavy hip rotation.')
        Machine.Joint('Thigh%s' % SideName, (Side * 0.50, 0.02, 1.46), (1.0, 0.0, 0.0), 'Hip%s' % SideName,
                  'Revolute', (-20.0, 24.0), 'Thigh articulation.')
        Machine.Joint('Shin%s' % SideName, (Side * 0.52, 0.10, 0.88), (1.0, 0.0, 0.0), 'Thigh%s' % SideName,
                  'Revolute', (-34.0, 18.0), 'Knee articulation.')
        Machine.Joint('Ankle%s' % SideName, (Side * 0.52, 0.02, 0.18), (1.0, 0.0, 0.0), 'Shin%s' % SideName,
                  'Revolute', (-22.0, 28.0), 'Ankle articulation.')
        Machine.Joint('Foot%s' % SideName, (Side * 0.52, 0.0, 0.16), (0.0, 1.0, 0.0), 'Ankle%s' % SideName,
                  'Revolute', (-16.0, 16.0), 'Foot tilt.')
        with Machine.On('Hip%s' % SideName):
            ConstructBeveledBox(Machine, 'Torso.Leg%s' % SideName, 'MechaDesertRecess',
                                (Side * 0.50, 0.025, 1.48), 0.32, 0.16, 0.24, 0.032)
            ConstructRing(Machine, 'Torso.Leg%s.HipRace' % SideName, 'MechaDesertWarm',
                          (Side * 0.50, 0.02, 1.57), (1.0, 0.0, 0.0), 0.080, 0.014, 24)
        with Machine.On('Thigh%s' % SideName):
            ConstructBeveledBox(Machine, 'Torso.Leg%s.Thigh' % SideName, 'MechaDesertTan',
                                (Side * 0.52, -0.005, 1.11), 0.43, 0.50, 0.68, 0.075)
            ConstructFrontArmor(Machine, 'Torso.Leg%s.Thigh.Face' % SideName, 'MechaDesertWarm',
                                (Side * 0.52, -0.25, 1.11), 0.35, 0.57, 0.09, 0.055)
            ConstructRod(Machine, 'Torso.Leg%s.Thigh.Damper' % SideName, 'MechaShieldGrey',
                         (Side * 0.52, 0.26, 1.43), (Side * 0.52, 0.30, 0.96), 0.042, Inner=0.023)
        with Machine.On('Shin%s' % SideName):
            ConstructBeveledBox(Machine, 'Torso.Leg%s.Thigh.Shin' % SideName, 'MechaDesertTan',
                                (Side * 0.52, 0.10, 0.52), 0.43, 0.49, 0.78, 0.07)
            ConstructFrontArmor(Machine, 'Torso.Leg%s.Thigh.Shin.Face' % SideName, 'MechaDesertWarm',
                                (Side * 0.52, -0.15, 0.655), 0.35, 0.62, 0.085, 0.052)
            ConstructRod(Machine, 'Torso.Leg%s.Thigh.Shin.Hydraulic' % SideName, 'MechaShieldGrey',
                         (Side * 0.52, 0.36, 0.80), (Side * 0.52, 0.40, 0.26), 0.038, Inner=0.020)
            ConstructRing(Machine, 'Torso.Leg%s.Thigh.Shin.KneeRing' % SideName, 'MechaDesertRecess',
                          (Side * 0.52, 0.10, 0.88), (1.0, 0.0, 0.0), 0.14, 0.022, 24)
        with Machine.On('Ankle%s' % SideName):
            ConstructBeveledBox(Machine, 'Torso.Leg%s.Thigh.Shin.Ankle' % SideName, 'MechaDesertWarm',
                                (Side * 0.52, -0.015, 0.19), 0.33, 0.39, 0.30, 0.05)
            ConstructRod(Machine, 'Torso.Leg%s.Thigh.Shin.Ankle.Piston' % SideName, 'MechaShieldGrey',
                         (Side * 0.52, 0.18, 0.32), (Side * 0.52, 0.24, 0.12), 0.031, Segments=14)
        with Machine.On('Foot%s' % SideName):
            Machine.Block('Torso.Leg%s.Thigh.Shin.Ankle.Foot' % SideName, 'MechaDesertRecess',
                      FloorFrame((Side * 0.52, 0.04, 0.0)), 0.50, 0.72, 0.16)
            for Toe in range(3):
                X = Side * 0.52 + (Toe - 1) * 0.16
                Machine.Block('Torso.Leg%s.Thigh.Shin.Ankle.Foot.Pad%d' % (SideName, Toe), 'MechaDesertWarm',
                          FloorFrame((X, -0.27, 0.0)), 0.15, 0.44, 0.105, Round=0.014)

    Sweep = Machine.Motion('Sensor Sweep · Dorsal Tracking', 8.0, True,
                       'The helmet, chest optics plus dorsal pods scan in a coordinated arc.')
    Sweep.Track('HeadYaw', [(0.0, -16.0), (2.0, 0.0), (4.0, 16.0), (6.0, 0.0), (8.0, -16.0)])
    Sweep.Track('HeadPitch', [(0.0, 2.0), (2.0, -3.0), (4.0, 2.0), (6.0, -3.0), (8.0, 2.0)])
    Sweep.Track('ChestGimbal', [(0.0, -16.0), (2.0, 0.0), (4.0, 16.0), (6.0, 0.0), (8.0, -16.0)])
    Sweep.Track('DorsalL', [(0.0, -5.0), (2.0, 5.0), (4.0, -5.0), (6.0, 5.0), (8.0, -5.0)])
    Sweep.Track('DorsalR', [(0.0, 5.0), (2.0, -5.0), (4.0, 5.0), (6.0, -5.0), (8.0, 5.0)])

    Ready = Machine.Motion('Weapon Ready · Target Tracking', 7.0, True,
                       'Forearm pods aim while the helmet follows a measured target arc.')
    Ready.Track('HeadYaw', [(0.0, -18.0), (1.5, 0.0), (3.5, 18.0), (5.0, 0.0), (7.0, -18.0)])
    Ready.Track('ShoulderL', [(0.0, 0.0), (2.0, -8.0), (4.0, 5.0), (7.0, 0.0)])
    Ready.Track('ShoulderR', [(0.0, 0.0), (2.0, 8.0), (4.0, -5.0), (7.0, 0.0)])
    Ready.Track('ElbowL', [(0.0, 0.0), (2.0, -12.0), (4.0, -5.0), (7.0, 0.0)])
    Ready.Track('ElbowR', [(0.0, 0.0), (2.0, -12.0), (4.0, -5.0), (7.0, 0.0)])
    Ready.Track('WristL', [(0.0, 0.0), (2.0, 12.0), (4.0, -10.0), (7.0, 0.0)])
    Ready.Track('WristR', [(0.0, 0.0), (2.0, -12.0), (4.0, 10.0), (7.0, 0.0)])

    Brace = Machine.Motion('Heavy Defensive Brace', 6.0, True,
                       'The heavy stance settles while both wrists lock into a guarded pose.')
    for SideName in ('L', 'R'):
        Sign = -1.0 if SideName == 'L' else 1.0
        Brace.Track('Shoulder%s' % SideName, [(0.0, 0.0), (1.5, 5.0 * Sign),
                                              (3.0, 5.0 * Sign), (4.5, 0.0), (6.0, 0.0)])
        Brace.Track('Elbow%s' % SideName, [(0.0, 0.0), (1.5, -14.0), (3.0, -14.0), (4.5, 0.0), (6.0, 0.0)])
        Brace.Track('Wrist%s' % SideName, [(0.0, 0.0), (1.5, 8.0 * Sign),
                                            (3.0, 8.0 * Sign), (4.5, 0.0), (6.0, 0.0)])
        Brace.Track('Palm%s' % SideName, [(0.0, 0.0), (1.5, -9.0), (3.0, -9.0), (4.5, 0.0), (6.0, 0.0)])

    Machine.Note('Multi-pad soles rest at z = 0. The head, chest gimbal, dorsal pods, elbows, wrists plus palms articulate independently.')
    return Machine


MechaBuilders = (BuildAutocannonShieldWalker, BuildDesertAssaultWalker)
