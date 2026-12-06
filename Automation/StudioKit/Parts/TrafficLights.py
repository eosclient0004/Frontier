#==========================================================================================================================================
#                                                        TRAFFICLIGHTS.PY
#==========================================================================================================================================
# 🧩 Road signal heads, drawn as mechanisms rather than as dots on sticks. Four designs, four mounting ideas:
#
#      * MastArmSignal   — a bolted foot on a concrete plinth, a tapered round pole, a horizontal outreach arm
#        with a riser and back-brace, and a three-aspect head (red, amber, green) hung under the arm over the
#        traffic lane. The classic intersection signal, engineered.
#      * CantileverSignal — a cranked gooseneck pole bending out over the kerb line, the head bolted to its
#        underside with a top-entry cable and a lowering hinge at the bend.
#      * PillarSignal    — a compact post-top signal on a short plinth for a pedestrian island, with the head
#        sitting directly on the pole under a capped weather hood.
#      * PedestrianSignal — a two-aspect pedestrian crossing signal: red standing figure, green walking figure,
#        a push-button call box on the pole and a wait indicator.
#
#    Every aspect is a WORKING optic: a hooded, ringed housing with a discrete red / amber / green lens
#    behind a black lens ring, not a ball. Hoods point the way the light faces (+x), the visor drops over
#    the top of each lens, and the backing board frames the head so it reads at distance.
#
#    Metres, Z up. Each part declares `Hover` = 0 and stands on its own anchor flange.

import math

from Assembly import Part
from Geometry import Add, FrameAt, Length, Normalize, Scale, Subtract
from Parts.Common import BallProfile, Lathe


#------------------------------------------------------------------------------------------------------------------------
#                                              SHARED HARDWARE
#------------------------------------------------------------------------------------------------------------------------

def _Foot(Kit, Prefix, Finish, Radius, SocketRadius, SocketHeight, Plinth=0.070):
    """📝 The bolted foot every signal stands on: a cast fillet, the anchor flange, four bolts with nuts, and the
       socket the post grows from.

       `Plinth` is the height of the concrete pad the foot is bolted to. The pad sits ON the floor with its own
       base at z = 0, so the part still passes the catalogue contract that every standing prop touches the
       ground — a curb modelled UNDER the flange reads as the part hovering below its own floor. The bolts are
       long enough to stand proud of the pad AND the flange: a bolt that stops inside the concrete is reported
       as buried hardware, not as an anchor."""
    Kit.Cylinder(Prefix + 'Fillet', Finish, FrameAt((0.0, 0.0, Plinth)), Radius * 0.92, 0.026, Segments=32)
    Kit.Cylinder(Prefix + 'Flange', Finish, FrameAt((0.0, 0.0, Plinth + 0.026)), Radius, 0.030, Segments=32)
    Kit.Cylinder(Prefix + 'Socket', Finish, FrameAt((0.0, 0.0, Plinth + 0.056)), SocketRadius, SocketHeight, Segments=24)
    for Bi in range(4):
        A = math.radians(45.0 + 90.0 * Bi)
        BX, BY = Radius * 0.76 * math.cos(A), Radius * 0.76 * math.sin(A)
        Kit.Cylinder(Prefix + 'Bolt%d' % Bi, 'BrushedSteel', FrameAt((BX, BY, Plinth - 0.010)), 0.009, 0.072, Segments=12)
        Kit.Cylinder(Prefix + 'Nut%d' % Bi, 'MachinedAlloy', FrameAt((BX, BY, Plinth + 0.058)), 0.015, 0.014, Segments=6)


def _Housing(Kit, Prefix, Finish, Radius, Depth, Facing, AspectCount=3, Spacing=0.0, Centre=(0.0, 0.0, 0.0)):
    """📝 The head body: a backing board behind the aspect stack, plus one modular lens housing per aspect.

       A signal head is not one tall can — it is a stack of identical modules bolted to a board, which is
       why a failed aspect can be swapped without touching the rest. The board owns the modules and the
       yoke owns the board, so nothing hangs off a sliver of contact between two large cylinders."""
    Span = Spacing * (AspectCount - 1)
    Tall = Span + Radius * 2.0 + 0.070
    Kit.Block(Prefix + 'Board', 'AnodizedBlack',
              FrameAt(Add((Centre[0], 0.0, Centre[2]), Scale(Facing, -Depth - 0.014)), Facing),
              0.016, Radius * 2.0 + 0.070, Tall, Round=0.008)
    for Ai in range(AspectCount):
        Off = Span * 0.5 - Spacing * Ai
        Kit.Cylinder(Prefix + 'Module%d' % Ai, Finish,
                     FrameAt(Add(Add(Centre, Scale(Facing, -Depth)), (0.0, 0.0, Off)), Facing),
                     Radius + 0.024, Depth, Segments=26)


def _Aspect(Kit, Prefix, Facing, Centre, Radius, Lens, Finish='AnodizedBlack', Hood=True):
    """📝 One working aspect: a lens set in a black ring with a hood over the top of it.

       The lens stands proud of the ring so the colour reads as a full disc from any angle instead of being
       sliced in half by the ring's parting line."""
    Kit.Cylinder(Prefix + 'Lens', Lens, FrameAt(Add(Centre, Scale(Facing, -0.004)), Facing), Radius, 0.022, Segments=24)
    Kit.Cylinder(Prefix + 'Ring', 'AnodizedBlack', FrameAt(Add(Centre, Scale(Facing, -0.016)), Facing),
                 Radius + 0.018, 0.020, Inner=Radius - 0.002, Segments=24)
    if Hood:
        Kit.Block(Prefix + 'Visor', Finish,
                  FrameAt(Add(Add(Centre, Scale(Facing, 0.000)), (0.0, 0.0, Radius + 0.022)), Facing),
                  0.056, Radius * 2.0 + 0.040, 0.014, Round=0.004)


def _Aspects(Kit, Prefix, Facing, Centre, Radius, Spacing, Colours, StartZ, Finish='AnodizedBlack'):
    """📝 A vertical stack of aspects, top to bottom, on one head body."""
    for Ai, Lens in enumerate(Colours):
        Spot = Add(Centre, (0.0, 0.0, StartZ - Spacing * Ai))
        _Aspect(Kit, Prefix + '%d.' % Ai, Facing, Spot, Radius, Lens, Finish)


def _Head(Kit, Prefix, Facing, LensCentre, Radius, Spacing, Colours, Finish='AnodizedBlack', Depth=0.150):
    """📝 A complete head: the body, its backing board, and the aspects hung on its face."""
    StartZ = Spacing * (len(Colours) - 1) * 0.5
    _Housing(Kit, Prefix, Finish, Radius, Depth, Facing, len(Colours), Spacing, LensCentre)
    _Aspects(Kit, Prefix, Facing, LensCentre, Radius, Spacing, Colours, StartZ, Finish)


#------------------------------------------------------------------------------------------------------------------------
#                                  MAST ARM: FOOT, POLE, OUTREACH ARM, RISER, THREE-ASPECT HEAD
#------------------------------------------------------------------------------------------------------------------------

def BuildMastArmSignal():
    Kit = Part(
        'MastArmSignal',
        'Mast Arm Traffic Signal',
        'bolted foot · tapered pole · outreach arm with riser and back-brace · three-aspect head over the lane',
        'The intersection signal: a foot bolted to a concrete plinth, a pole carrying a horizontal outreach arm braced from above, and a three-aspect head hung under the arm over the traffic lane.')
    P = 'MastArm.'

    _Foot(Kit, P + 'Foot.', 'AnodizedBlack', 0.190, 0.105, 0.120)

    #-- concrete curb UNDER the flange (z < 0) so the bolted foot stands proud on its anchor ring
    Kit.Block(P + 'Curb', 'PlinthConcrete', FrameAt((0.0, 0.0, 0.0)), 0.620, 0.620, 0.070, Round=0.006)
    Kit.Cylinder(P + 'AnchorRing', 'PlinthConcrete', FrameAt((0.0, 0.0, 0.062)), 0.240, 0.014, Inner=0.112, Segments=28)

    PoleTop, PoleR = 4.900, 0.085
    Kit.Cylinder(P + 'Pole', 'PowderCoatGrey', FrameAt((0.0, 0.0, 0.120)), PoleR, PoleTop - 0.120, Segments=24)
    Kit.Cylinder(P + 'PoleCap', 'AnodizedBlack', FrameAt((0.0, 0.0, PoleTop)), 0.100, 0.035, Segments=20)

    #-- outreach arm: a tapered tube from a bolted clamp low on the pole, running out over the lane just
    #   under the top, with a vertical riser at mid-span and a back-brace from the pole head
    ArmZ, ArmY = 4.620, 0.0
    ArmLen = 2.500
    Kit.Cylinder(P + 'Arm', 'PowderCoatGrey', FrameAt((0.0, 0.0, ArmZ), (1.0, 0.0, 0.0)), 0.058, ArmLen, Segments=20)
    Kit.Block(P + 'ArmClamp', 'AnodizedBlack', FrameAt((0.0, 0.0, ArmZ)), 0.140, 0.180, 0.180, Round=0.006)
    Kit.Block(P + 'ArmEnd', 'AnodizedBlack', FrameAt((ArmLen - 0.050, 0.0, ArmZ)), 0.090, 0.130, 0.130, Round=0.005)
    #-- riser: the short upright that stops the arm whipping, and its cap
    RiserX = 1.150
    Kit.Cylinder(P + 'Riser', 'PowderCoatGrey', FrameAt((RiserX, 0.0, ArmZ), (0.0, 0.0, 1.0)), 0.030, 0.420, Segments=16)
    Kit.Cylinder(P + 'RiserCap', 'AnodizedBlack', FrameAt((RiserX, 0.0, ArmZ + 0.420)), 0.040, 0.030, Segments=14)
    #-- back-brace from the pole head down to the riser top
    BraceA = (0.090, 0.0, PoleTop - 0.130)
    BraceB = (RiserX, 0.0, ArmZ + 0.390)
    BraceD = Subtract(BraceB, BraceA)
    Kit.Cylinder(P + 'BackBrace', 'PowderCoatGrey', FrameAt(BraceA, Normalize(BraceD)), 0.026, Length(BraceD), Segments=14)
    for Bi, Spot in enumerate((BraceA, BraceB)):
        Kit.Cylinder(P + 'BraceBolt%d' % Bi, 'BrushedSteel', FrameAt(Add(Spot, (0.0, 0.0, 0.0)), (0.0, 1.0, 0.0)),
                     0.020, 0.020, Segments=12)

    #-- the head hangs under the arm on a bolted bracket, lens facing +x down the road
    HeadX, HeadZ = ArmLen - 0.280, ArmZ - 0.460
    Kit.Block(P + 'HeadBracket', 'AnodizedBlack', FrameAt((HeadX - 0.030, 0.0, ArmZ - 0.170)), 0.160, 0.150, 0.380, Round=0.006)
    Kit.Block(P + 'HeadYoke', 'AnodizedBlack', FrameAt((HeadX - 0.030, 0.0, HeadZ + 0.300)), 0.300, 0.160, 0.070, Round=0.005)
    _Head(Kit, P + 'Head.', (1.0, 0.0, 0.0), (HeadX + 0.075, 0.0, HeadZ), 0.118, 0.246,
          ('SignalRed', 'SignalAmber', 'SignalGreen'))
    #-- top-entry cable: arm drop, gland on the head crown, lashing block on the pole
    Kit.Pipe(P + 'Cable', 'CableJacket',
             [(HeadX - 0.140, 0.0, ArmZ - 0.060), (HeadX - 0.060, 0.030, ArmZ - 0.300),
              (HeadX - 0.010, 0.040, HeadZ + 0.290), (HeadX + 0.060, 0.020, HeadZ + 0.250)],
             0.013, Segments=8)
    Kit.Block(P + 'CableGland', 'AnodizedBlack', FrameAt((HeadX + 0.040, 0.0, HeadZ + 0.235)), 0.060, 0.060, 0.030, Round=0.004)

    Kit.Weld(P + '*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                            CANTILEVER: A CRANKED GOOSENECK BENDING OUT OVER THE KERB
#------------------------------------------------------------------------------------------------------------------------

def BuildCantileverSignal():
    Kit = Part(
        'CantileverSignal',
        'Cantilever Traffic Signal',
        'cranked gooseneck pole · lowering hinge · three-aspect head over the kerb line',
        'A signal mast that bends out over the kerb in one cranked curve, carrying a three-aspect head on a lowering hinge so the head can be serviced from the footway.')
    P = 'Cantilever.'

    _Foot(Kit, P + 'Foot.', 'PowderCoatGrey', 0.200, 0.115, 0.130)
    Kit.Block(P + 'Curb', 'PlinthConcrete', FrameAt((0.0, 0.0, 0.0)), 0.660, 0.660, 0.070, Round=0.006)
    Kit.Cylinder(P + 'AnchorRing', 'PlinthConcrete', FrameAt((0.0, 0.0, 0.062)), 0.250, 0.014, Inner=0.122, Segments=28)

    #-- the gooseneck: straight up, one crank, then the cantilever run, as a single pipe through stations
    RiseZ, CrankX, ReachX, RunZ = 3.200, 0.420, 2.050, 4.380
    Stations = [(0.0, 0.0, 0.130), (0.0, 0.0, 1.600), (0.0, 0.0, RiseZ - 0.320),
                (0.060, 0.0, RiseZ - 0.080), (0.200, 0.0, RiseZ + 0.060),
                (CrankX, 0.0, RiseZ + 0.240), (CrankX + 0.380, 0.0, RunZ - 0.060),
                (CrankX + 1.050, 0.0, RunZ), (ReachX, 0.0, RunZ)]
    Kit.Pipe(P + 'Gooseneck', 'PowderCoatGrey', Stations, 0.078, Segments=20)
    Kit.Cylinder(P + 'PostCap', 'AnodizedBlack', FrameAt((0.0, 0.0, 0.300)), 0.094, 0.030, Segments=20)

    #-- collar at the crank foot and the lowering hinge where the run leaves the crank
    Kit.Cylinder(P + 'CrankCollar', 'AnodizedBlack', FrameAt((0.0, 0.0, RiseZ - 0.340), (0.0, 0.0, 1.0)), 0.092, 0.070, Segments=20)
    HingeA = (CrankX + 0.300, 0.0, RunZ - 0.030)
    Kit.Cylinder(P + 'HingePin', 'BrushedSteel', FrameAt(Add(HingeA, (0.0, -0.090, 0.0)), (0.0, 1.0, 0.0)), 0.028, 0.180, Segments=16)
    for Si in (-1.0, 1.0):
        Kit.Cylinder(P + 'HingeCheek%s' % ('B' if Si < 0 else 'F'), 'AnodizedBlack',
                     FrameAt((HingeA[0], Si * 0.062, HingeA[2] + 0.010), (0.0, 1.0, 0.0)), 0.042, 0.024, Segments=16)

    #-- head hung below the end of the run off a bolted bracket
    HeadX, HeadZ = ReachX - 0.240, RunZ - 0.520
    Kit.Block(P + 'HeadBracket', 'AnodizedBlack', FrameAt((HeadX - 0.030, 0.0, RunZ - 0.170)), 0.150, 0.140, 0.360, Round=0.006)
    Kit.Block(P + 'HeadYoke', 'AnodizedBlack', FrameAt((HeadX - 0.030, 0.0, HeadZ + 0.305)), 0.300, 0.150, 0.065, Round=0.005)
    _Head(Kit, P + 'Head.', (1.0, 0.0, 0.0), (HeadX + 0.075, 0.0, HeadZ), 0.118, 0.246,
          ('SignalRed', 'SignalAmber', 'SignalGreen'))
    Kit.Pipe(P + 'Cable', 'CableJacket',
             [(HeadX - 0.120, 0.0, RunZ - 0.080), (HeadX - 0.050, 0.030, RunZ - 0.330),
              (HeadX - 0.020, 0.040, HeadZ + 0.300), (HeadX + 0.060, 0.020, HeadZ + 0.255)],
             0.013, Segments=8)
    Kit.Block(P + 'CableGland', 'AnodizedBlack', FrameAt((HeadX + 0.040, 0.0, HeadZ + 0.240)), 0.060, 0.060, 0.030, Round=0.004)
    Kit.Block(P + 'Hatch', 'AnodizedBlack', FrameAt((0.0, 0.080, 0.620)), 0.070, 0.020, 0.280, Round=0.004)

    Kit.Weld(P + '*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                              PILLAR: A COMPACT POST-TOP HEAD ON A SHORT PLINTH, ISLAND SIGNAL
#------------------------------------------------------------------------------------------------------------------------

def BuildPillarSignal():
    Kit = Part(
        'PillarSignal',
        'Pillar Traffic Signal',
        'post-top three-aspect head under a capped hood · short plinth · pedestrian island signal',
        'A compact island signal: a short heavy post on a concrete plinth carrying a three-aspect head directly on top, capped by a weather hood and ringed by a black lens board.')
    P = 'Pillar.'

    Kit.Block(P + 'Curb', 'PlinthConcrete', FrameAt((0.0, 0.0, 0.0)), 0.470, 0.470, 0.070, Round=0.006)
    Kit.Cylinder(P + 'AnchorRing', 'PlinthConcrete', FrameAt((0.0, 0.0, 0.062)), 0.192, 0.014, Inner=0.086, Segments=26)
    _Foot(Kit, P + 'Foot.', 'AnodizedBlack', 0.150, 0.080, 0.100)

    Kit.Cylinder(P + 'Post', 'PowderCoatGrey', FrameAt((0.0, 0.0, 0.170)), 0.072, 1.020, Segments=20)
    Kit.Cylinder(P + 'PostCollar', 'AnodizedBlack', FrameAt((0.0, 0.0, 1.130)), 0.096, 0.060, Segments=20)

    #-- the head sits ON the post, lens facing +x, aspects stacked, weather hood on top
    HeadZ = 1.690
    _Head(Kit, P + 'Head.', (1.0, 0.0, 0.0), (0.088, 0.0, HeadZ), 0.110, 0.230,
          ('SignalRed', 'SignalAmber', 'SignalGreen'))
    Kit.Cylinder(P + 'HeadNeck', 'AnodizedBlack', FrameAt((0.0, 0.0, 1.190), (0.0, 0.0, 1.0)), 0.050, 0.230, Segments=16)
    Kit.Cylinder(P + 'WeatherHood', 'AnodizedBlack', FrameAt((0.0, 0.0, HeadZ + 0.372), (0.0, 0.0, 1.0)), 0.150, 0.022, Segments=24)
    Kit.Pipe(P + 'Cable', 'CableJacket',
             [(0.0, -0.030, 1.190), (0.0, -0.040, 1.390), (0.030, -0.020, 1.550), (0.050, 0.0, HeadZ + 0.255)],
             0.012, Segments=8)
    Kit.Block(P + 'Hatch', 'AnodizedBlack', FrameAt((0.0, 0.060, 0.590)), 0.060, 0.018, 0.240, Round=0.004)

    Kit.Weld(P + '*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                         PEDESTRIAN: TWO-ASPECT CROSSING SIGNAL WITH A CALL BOX AND WAIT LAMP
#------------------------------------------------------------------------------------------------------------------------

def BuildPedestrianSignal():
    Kit = Part(
        'PedestrianSignal',
        'Pedestrian Crossing Signal',
        'two-aspect pedestrian head · red standing and green walking figures · call box with wait lamp · 2.9 m',
        'A pedestrian crossing signal: a post carrying a two-aspect head with the red standing figure and the green walking figure, a push-button call box with a wait lamp, and a weather hood over the head.')
    P = 'Pedestrian.'

    Kit.Block(P + 'Curb', 'PlinthConcrete', FrameAt((0.0, 0.0, 0.0)), 0.430, 0.430, 0.070, Round=0.006)
    Kit.Cylinder(P + 'AnchorRing', 'PlinthConcrete', FrameAt((0.0, 0.0, 0.062)), 0.182, 0.014, Inner=0.080, Segments=26)
    _Foot(Kit, P + 'Foot.', 'PowderCoatGrey', 0.140, 0.075, 0.095)

    Kit.Cylinder(P + 'Post', 'PowderCoatGrey', FrameAt((0.0, 0.0, 0.165)), 0.068, 1.980, Segments=20)
    Kit.Cylinder(P + 'PostCap', 'AnodizedBlack', FrameAt((0.0, 0.0, 2.145)), 0.080, 0.035, Segments=18)

    #-- the head: a two-aspect board with the figures cut as emissive tiles standing on the lens face
    HeadZ = 2.500
    Kit.Block(P + 'HeadBody', 'AnodizedBlack', FrameAt((-0.010, 0.0, HeadZ)), 0.120, 0.330, 0.470, Round=0.010)
    Kit.Block(P + 'HeadBoard', 'AnodizedBlack', FrameAt((-0.070, 0.0, HeadZ)), 0.030, 0.430, 0.560, Round=0.010)
    for Ai, Lens in enumerate(('SignalRed', 'SignalGreen')):
        Z = HeadZ + 0.108 - 0.216 * Ai
        Kit.Block(P + 'Aspect%d.Lens' % Ai, Lens, FrameAt((0.052, 0.0, Z)), 0.030, 0.176, 0.176, Round=0.008)
        Kit.Cylinder(P + 'Aspect%d.Ring' % Ai, 'AnodizedBlack', FrameAt((0.055, 0.0, Z), (1.0, 0.0, 0.0)),
                     0.108, 0.030, Inner=0.088, Segments=24)
        #-- the figure: standing bars for red, a striding figure for green, cut as emissive tiles on the lens
        if Ai == 0:
            Bars = ((0.0, 0.028, 0.012, 0.062), (0.0, -0.006, 0.010, 0.018),
                    (-0.014, -0.030, 0.010, 0.030), (0.014, -0.030, 0.010, 0.030))
        else:
            Bars = ((0.0, 0.030, 0.012, 0.052), (0.0, 0.000, 0.010, 0.014),
                    (-0.020, -0.026, 0.010, 0.034), (0.020, -0.022, 0.010, 0.030))
        for Bi, (By, Bz, Bw, Bh) in enumerate(Bars):
            Kit.Block(P + 'Aspect%d.Figure%d' % (Ai, Bi), 'LampEmissive',
                      FrameAt((0.066, By, Z + Bz)), 0.014, Bw, Bh, Round=0.002)
    Kit.Block(P + 'HeadNeck', 'AnodizedBlack', FrameAt((-0.020, 0.0, 2.110)), 0.080, 0.100, 0.520, Round=0.006)
    Kit.Block(P + 'WeatherHood', 'AnodizedBlack', FrameAt((-0.030, 0.0, HeadZ + 0.262)), 0.330, 0.460, 0.040, Round=0.008)
    Kit.Block(P + 'HoodCap', 'AnodizedBlack', FrameAt((-0.030, 0.0, HeadZ + 0.302)), 0.240, 0.340, 0.030, Round=0.006)

    #-- call box: a bolted box on the post with a push button, a speaker grille and a wait lamp above it
    BoxZ = 1.200
    Kit.Block(P + 'CallBox', 'AnodizedBlack', FrameAt((0.075, 0.0, BoxZ)), 0.075, 0.130, 0.220, Round=0.008)
    Kit.Cylinder(P + 'CallButton', 'BrushedSteel', FrameAt((0.118, 0.0, BoxZ - 0.030), (1.0, 0.0, 0.0)), 0.022, 0.014, Segments=18)
    Kit.Cylinder(P + 'CallButtonRing', 'SignalAmber', FrameAt((0.112, 0.0, BoxZ - 0.030), (1.0, 0.0, 0.0)),
                 0.030, 0.010, Inner=0.020, Segments=18)
    for Gi in range(3):
        Kit.Block(P + 'Grille%d' % Gi, 'MachinedAlloy', FrameAt((0.113, 0.0, BoxZ + 0.040 + 0.020 * Gi)), 0.006, 0.070, 0.008, Round=0.002)
    Kit.Block(P + 'WaitLamp', 'LampEmissive', FrameAt((0.113, 0.0, BoxZ + 0.125)), 0.010, 0.050, 0.028, Round=0.004)
    Kit.Block(P + 'WaitLampHood', 'AnodizedBlack', FrameAt((0.110, 0.0, BoxZ + 0.148)), 0.024, 0.066, 0.010, Round=0.003)

    #-- tactile paving cone on the post base? no: keep the post clean, just a hatch
    Kit.Block(P + 'Hatch', 'AnodizedBlack', FrameAt((0.0, 0.058, 0.550)), 0.055, 0.018, 0.220, Round=0.004)

    Kit.Weld(P + '*')
    return Kit
