#==========================================================================================================================================
#                                                        STREETLIGHTS.PY
#==========================================================================================================================================
# 🧩 Street lights drawn the way a furniture designer would draw them: one continuous curve, one constant
#    section, one glowing line. These are deliberately NOT the bracket-arm columns of the highway — no
#    outreach arms bolted to tapered poles, no cobra heads. Each lamp is a single gesture:
#
#      * SweepBladeLamp — the pole rises straight, then sweeps forward in one long bend and tapers past
#        the light; a slim leaf luminaire hangs off its flank two-thirds of the way up.
#      * BarTopLamp     — a square pole carrying a square bar, the LED strip a bright line under the bar.
#      * HaloLoopLamp   — the pole flowers into a full circle; a second, glowing ring floats inside it
#        on three spokes from a hub.
#      * OrbStemLamp    — a short tapered stem with an opal glass orb resting in a cup on top.
#      * ForkTwinLamp   — the pole forks like a sapling into two arms, each ending in a slim drum head.
#
#    Metres, Z up, +x the way the light reaches. Every lamp stands on its own anchor flange with the
#    access hatch in its base, and every diffuser is a live emissive finish.

import math

from Assembly import Part
from Geometry import Add, FrameAt, Length, Normalize, Scale, Subtract
from Parts.Common import BallProfile, Lathe


def _Flange(Kit, Prefix, Finish, Radius, SocketRadius, SocketHeight):
    """📝 The foot every lamp stands on: anchor flange, four bolts with nuts, and a socket the pole grows from."""
    Kit.Cylinder(Prefix + '.Flange', Finish, FrameAt((0.0, 0.0, 0.0)), Radius, 0.025, Segments=36)
    Kit.Cylinder(Prefix + '.Socket', Finish, FrameAt((0.0, 0.0, 0.020)), SocketRadius, SocketHeight, Segments=28)
    for Bi in range(4):
        A = math.radians(45.0 + 90.0 * Bi)
        BX, BY = Radius * 0.78 * math.cos(A), Radius * 0.78 * math.sin(A)
        Kit.Cylinder(Prefix + '.Bolt%d' % Bi, 'BrushedSteel', FrameAt((BX, BY, 0.0)), 0.011, 0.040, Segments=12)
        Kit.Cylinder(Prefix + '.Nut%d' % Bi, 'MachinedAlloy', FrameAt((BX, BY, 0.025)), 0.018, 0.013, Segments=6)


#------------------------------------------------------------------------------------------------------------------------
#                                     SWEEP BLADE: ONE CURVE, A LEAF LAMP HUNG OFF ITS FLANK
#------------------------------------------------------------------------------------------------------------------------

def BuildSweepBladeLamp():
    Kit = Part(
        'SweepBladeLamp',
        'Sweep Blade Street Lamp',
        'continuous-curve blade pole · leaf luminaire with opal strip · 4.1 m',
        'A street lamp whose pole sweeps up in one continuous curve, past a slim leaf luminaire hung off its flank, to a softened tip.')
    P = 'SweepBlade.'

    _Flange(Kit, P, 'PowderCoatWhite', 0.170, 0.085, 0.110)
    Kit.Block(P + 'Hatch', 'PowderCoatGrey', FrameAt((0.0, 0.080, 0.045)), 0.070, 0.020, 0.075, Round=0.006)

    #-- the blade: straight to 2.4 m, a 1.1 m radius bend, then on along the tangent to the tip
    BendR, BendZ = 1.100, 2.400
    Points = [(0.0, 0.0, 0.060), (0.0, 0.0, 0.900), (0.0, 0.0, 1.700), (0.0, 0.0, BendZ)]
    for Deg in range(174, 127, -6):
        A = math.radians(float(Deg))
        Points.append((BendR + BendR * math.cos(A), 0.0, BendZ + BendR * math.sin(A)))
    LastA = math.radians(128.0)
    Tangent = (math.sin(LastA), 0.0, -math.cos(LastA))
    TipBase = Points[-1]
    Tip = Add(TipBase, Scale(Tangent, 1.300))
    Points.append(Tip)
    Kit.Pipe(P + 'Blade', 'PowderCoatWhite', Points, 0.040, Segments=16)
    Kit.Cylinder(P + 'TipCap', 'PowderCoatGrey', FrameAt(Add(Tip, Scale(Tangent, -0.050)), Tangent), 0.0435, 0.055, Segments=16)

    #-- the leaf luminaire: a slim rounded blade tilted 8 degrees, opal strip glowing underneath
    AttachA = math.radians(152.0)
    Attach = (BendR + BendR * math.cos(AttachA), 0.0, BendZ + BendR * math.sin(AttachA))
    Tilt = math.radians(8.0)
    Xd = (math.cos(Tilt), 0.0, -math.sin(Tilt))
    Zd = (math.sin(Tilt), 0.0, math.cos(Tilt))
    LeafBase = Add(Add(Attach, (0.400, 0.0, -0.030)), Scale(Zd, -0.0225))
    Kit.Block(P + 'Leaf', 'AnodizedBlack', FrameAt(LeafBase, Zd, Xd), 0.560, 0.170, 0.045, Round=0.018)
    Kit.Block(P + 'Strip', 'LampEmissive', FrameAt(Add(LeafBase, Scale(Zd, -0.006)), Zd, Xd), 0.470, 0.115, 0.012, Round=0.005)
    LeafCentre = Add(LeafBase, Scale(Zd, 0.0225))
    LeafBack = Add(LeafCentre, Scale(Xd, -0.200))
    ArmDir = Normalize(Subtract(LeafBack, Attach))
    Kit.Cylinder(P + 'LeafArm', 'PowderCoatWhite', FrameAt(Attach, ArmDir), 0.020,
                 Length(Subtract(LeafBack, Attach)) + 0.020, Segments=14)

    Kit.Weld(P + '*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                          BAR TOP: A SQUARE POLE, A SQUARE BAR, A LINE OF LIGHT
#------------------------------------------------------------------------------------------------------------------------

def BuildBarTopLamp():
    Kit = Part(
        'BarTopLamp',
        'Bar Top Street Lamp',
        'square pole and bar · LED strip and lens row under the bar · 3.6 m',
        'An architectural street lamp: a square pole carrying one long square bar, the light a bright strip with a row of lenses beneath it.')
    P = 'BarTop.'

    Kit.Block(P + 'Plinth', 'AnodizedBlack', FrameAt((0.0, 0.0, 0.0)), 0.380, 0.380, 0.050, Round=0.010)
    Kit.Block(P + 'Flange', 'AnodizedBlack', FrameAt((0.0, 0.0, 0.050)), 0.240, 0.240, 0.030, Round=0.006)
    for Bi, (BX, BY) in enumerate(((0.085, 0.085), (0.085, -0.085), (-0.085, 0.085), (-0.085, -0.085))):
        Kit.Cylinder(P + 'Bolt%d' % Bi, 'BrushedSteel', FrameAt((BX, BY, 0.080)), 0.010, 0.024, Segments=12)
        Kit.Cylinder(P + 'Nut%d' % Bi, 'MachinedAlloy', FrameAt((BX, BY, 0.080)), 0.016, 0.011, Segments=6)

    Kit.Block(P + 'Pole', 'AnodizedBlack', FrameAt((0.0, 0.0, 0.050)), 0.090, 0.090, 3.510, Round=0.006)
    Kit.Block(P + 'Hatch', 'PowderCoatGrey', FrameAt((0.0, 0.045, 0.450)), 0.055, 0.014, 0.260, Round=0.004)
    Kit.Block(P + 'Bar', 'AnodizedBlack', FrameAt((0.460, 0.0, 3.550)), 1.560, 0.075, 0.095, Round=0.006)
    Kit.Block(P + 'BarCap', 'PowderCoatGrey', FrameAt((1.243, 0.0, 3.5475)), 0.012, 0.080, 0.100, Round=0.004)
    Kit.Block(P + 'Strip', 'LampEmissive', FrameAt((0.460, 0.0, 3.537)), 1.400, 0.048, 0.013, Round=0.004)
    for Di in range(9):
        Kit.Cylinder(P + 'Lens%d' % Di, 'OpalDiffuser', FrameAt((-0.160 + 0.160 * Di, 0.0, 3.528)), 0.0105, 0.014, Segments=14)

    Kit.Weld(P + '*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                          HALO LOOP: THE POLE FLOWERS INTO A CIRCLE, A GLOWING RING INSIDE
#------------------------------------------------------------------------------------------------------------------------

def BuildHaloLoopLamp():
    Kit = Part(
        'HaloLoopLamp',
        'Halo Loop Street Lamp',
        'pole flowering into a full loop · emissive inner ring on spokes · 3.7 m',
        'A street lamp whose pole opens into a complete circle, a second glowing ring suspended inside it on three spokes from a hub.')
    P = 'HaloLoop.'

    _Flange(Kit, P, 'PowderCoatGrey', 0.160, 0.080, 0.100)
    Kit.Revolve(P + 'Pole', 'PowderCoatGrey', FrameAt((0.0, 0.0, 0.030)),
                Lathe([(0.0, 0.0), (0.058, 0.0), (0.050, 0.800), (0.042, 1.800), (0.038, 2.470), (0.0, 2.470)]), 28)
    Kit.Block(P + 'Hatch', 'PowderCoatBlack', FrameAt((0.0, 0.078, 0.050)), 0.064, 0.018, 0.070, Round=0.006)

    Centre = (0.550, 0.0, 3.100)
    LoopR, GlowR = 0.550, 0.460
    LoopPts = [(Centre[0] + LoopR * math.cos(math.radians(Deg)), 0.0,
                Centre[2] + LoopR * math.sin(math.radians(Deg))) for Deg in range(0, 360, 10)]
    Kit.Pipe(P + 'Loop', 'PowderCoatGrey', LoopPts, 0.032, Segments=14, Closed=True)
    GlowPts = [(Centre[0] + GlowR * math.cos(math.radians(Deg)), 0.0,
                Centre[2] + GlowR * math.sin(math.radians(Deg))) for Deg in range(0, 360, 10)]
    Kit.Pipe(P + 'GlowRing', 'LampEmissive', GlowPts, 0.017, Segments=12, Closed=True)

    #-- connector from the pole top into the loop's lower-left quadrant
    LoopJoin = (Centre[0] + LoopR * math.cos(math.radians(225.0)), 0.0,
                Centre[2] + LoopR * math.sin(math.radians(225.0)))
    JoinDir = Normalize(Subtract(LoopJoin, (0.0, 0.0, 2.400)))
    Kit.Cylinder(P + 'Join', 'PowderCoatGrey', FrameAt((0.0, 0.0, 2.400), JoinDir), 0.034,
                 Length(Subtract(LoopJoin, (0.0, 0.0, 2.400))) + 0.030, Segments=16)

    #-- hub and spokes carrying the glowing ring
    Kit.Cylinder(P + 'Hub', 'BrushedSteel', FrameAt((Centre[0], -0.028, Centre[2]), (0.0, 1.0, 0.0)), 0.042, 0.056, Segments=20)
    for Si, Deg in enumerate((90.0, 210.0, 330.0)):
        A = math.radians(Deg)
        Dir = (math.cos(A), 0.0, math.sin(A))
        Reach = LoopR + 0.010 if Deg == 90.0 else GlowR
        Kit.Cylinder(P + 'Spoke%d' % Si, 'BrushedSteel', FrameAt(Add(Centre, Scale(Dir, 0.020)), Dir),
                     0.011, Reach - 0.020, Segments=10)

    Kit.Weld(P + '*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                 ORB STEM: A SHORT TAPERED STEM, AN OPAL ORB IN A CUP
#------------------------------------------------------------------------------------------------------------------------

def BuildOrbStemLamp():
    Kit = Part(
        'OrbStemLamp',
        'Orb Stem Street Lamp',
        'tapered stem · opal glass orb in a steel cup · 2.7 m',
        'A garden-scale street lamp: one tapered stem rising to a steel cup, an opal orb resting in it, glowing all round.')
    P = 'OrbStem.'

    _Flange(Kit, P, 'AnodizedBlack', 0.170, 0.070, 0.075)
    Kit.Revolve(P + 'Stem', 'AnodizedBlack', FrameAt((0.0, 0.0, 0.050)),
                Lathe([(0.0, 0.0), (0.052, 0.0), (0.041, 0.900), (0.031, 1.750), (0.026, 2.020), (0.0, 2.020)]), 28)
    Kit.Cylinder(P + 'Collar', 'BrushedSteel', FrameAt((0.0, 0.0, 2.045)), 0.042, 0.035, Segments=20)
    Kit.Cylinder(P + 'Rod', 'BrushedSteel', FrameAt((0.0, 0.0, 2.070)), 0.011, 0.260, Segments=12)
    Kit.Revolve(P + 'Cup', 'AnodizedBlack', FrameAt((0.0, 0.0, 2.300)),
                Lathe([(0.0, 0.0), (0.055, 0.0), (0.085, 0.028), (0.080, 0.045), (0.0, 0.045)]), 24)
    Kit.Revolve(P + 'Orb', 'OpalDiffuser', FrameAt((0.0, 0.0, 2.335)), Lathe(BallProfile(0.200, 14)), 36)

    Kit.Weld(P + '*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                      FORK TWIN: ONE POLE, TWO ARMS, TWO DRUM HEADS
#------------------------------------------------------------------------------------------------------------------------

def BuildForkTwinLamp():
    Kit = Part(
        'ForkTwinLamp',
        'Fork Twin Street Lamp',
        'forked twin arms · slim drum luminaires · 3.5 m',
        'A street lamp that forks like a sapling into two smooth arms, each ending in a slim drum head tilted down over the path.')
    P = 'ForkTwin.'

    _Flange(Kit, P, 'PowderCoatBlack', 0.160, 0.080, 0.100)
    Kit.Revolve(P + 'Pole', 'PowderCoatBlack', FrameAt((0.0, 0.0, 0.020)),
                Lathe([(0.0, 0.0), (0.062, 0.0), (0.050, 1.000), (0.042, 2.000), (0.040, 2.300), (0.0, 2.300)]), 28)
    Kit.Block(P + 'Hatch', 'PowderCoatGrey', FrameAt((0.0, 0.078, 0.050)), 0.064, 0.018, 0.070, Round=0.006)

    for Side, Sy in (('L', -1.0), ('R', 1.0)):
        Points = [(0.0, Sy * 0.000, 2.050), (0.0, Sy * 0.060, 2.450), (0.0, Sy * 0.220, 2.850),
                  (0.0, Sy * 0.420, 3.180), (0.0, Sy * 0.560, 3.380)]
        Kit.Pipe(P + 'Arm' + Side, 'PowderCoatBlack', Points, 0.027, Segments=14)
        End = Points[-1]
        DirH = Normalize((0.0, Sy * 0.350, 0.937))
        Kit.Cylinder(P + 'Head' + Side, 'AnodizedBlack', FrameAt(Add(End, Scale(DirH, -0.050)), DirH),
                     0.052, 0.270, Segments=20)
        Kit.Cylinder(P + 'HeadCap' + Side, 'PowderCoatGrey', FrameAt(Add(End, Scale(DirH, -0.085)), DirH),
                     0.057, 0.040, Segments=20)
        Kit.Cylinder(P + 'Lens' + Side, 'LampEmissive', FrameAt(Add(End, Scale(DirH, 0.215)), DirH),
                     0.044, 0.012, Segments=20)

    Kit.Weld(P + '*')
    return Kit
