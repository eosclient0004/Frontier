#======================================================================================================================
#                                                       CARRIERRACETRACK.PY
#======================================================================================================================
# 🧩 A race circuit laid out on the flight deck of an original-concept supercarrier, modelled parametrically in
#    SolidArc. Every dimension below is taken from published reference proportions (see
#    Docs/CarrierRaceTrack/ReferenceDossier.md): a 332 m flight deck, 76.8 m deck width, 40.8 m waterline beam,
#    flight deck 19.1 m above the waterline, four catapults, four arresting wires, four deck-edge elevators, an
#    F/A-18-class fighter 18.3 m long with folding wings, and a GT-class race car about 4.9 m long. No imported
#    mesh, no traced blueprint and no third-party CAD file is used anywhere: each body is authored here from
#    those measured proportions, in the same feature-tree style as the rest of the kit.

import math

from Assembly import DomeProfile, Part, RoundedRectangle
from Geometry import Frame, FrameAt, FloorFrame
from Parts.Common import Lathe, Outline
from Parts.Robots import Barrel, Casting, Shaft, Slab


#------------------------------------------------------------------------------------------------------------------------
#                                                      SHIP CONSTANTS
#------------------------------------------------------------------------------------------------------------------------
# 🧩 One set of numbers, shared by the standalone carrier and by the race-circuit assembly, so the track always
#    lands on the deck the carrier actually has. Keel at z = 0 (the kit floor), waterline at the 11.3 m draft,
#    flight deck top at 30.6 m above the baseline — the reference ship carries its flight deck 19.1 m above the
#    waterline and its masthead 74.4 m above the baseline.

DeckZ = 30.600          # flight deck surface
HullTopZ = 28.400       # gallery deck underside, where the hull loft stops and the flight deck slab begins
WaterZ = 11.300         # load waterline (draft)
DeckHalf = 38.400       # half the 76.8 m flight deck width
Angled = (0.984, -0.176)          # angled-deck axis, pointing forward and inboard (9.8 degrees off centreline)
AngledSide = (0.176, 0.984)       # the same axis turned 90 degrees: outboard, toward port
LandingOrigin = (10.0, 37.2)      # stern end of the landing-area centreline


#------------------------------------------------------------------------------------------------------------------------
#                                                      SMALL HELPERS
#------------------------------------------------------------------------------------------------------------------------

def Yaw(Heading):
    """Unit plan direction for a heading given as an angle in radians."""
    return (math.cos(Heading), math.sin(Heading))


def Place(Centre, Heading):
    """📝 A plan transform: local (forward, across, up) at `Centre` facing `Heading` becomes world (x, y, z).

       Every vehicle in this file is authored nose-first in local space and then placed — on the grid, in a
       parking spot, wherever the scene needs it — through this one transform, so a heading is a number rather
       than a second copy of the builder."""
    Cos, Sin = math.cos(Heading), math.sin(Heading)

    def Point(LocalX, LocalY, LocalZ):
        return (Centre[0] + Cos * LocalX - Sin * LocalY,
                Centre[1] + Sin * LocalX + Cos * LocalY,
                Centre[2] + LocalZ)

    def Direction(LocalX, LocalY):
        return (Cos * LocalX - Sin * LocalY, Sin * LocalX + Cos * LocalY)

    Point.Direction = Direction
    return Point


def PlanSlab(Kit, Caption, Material, Centre, Heading, Width, Depth, Height, Round=0.0):
    """A block centred on `Centre`, its width running along `Heading` (an (x, y) direction)."""
    return Slab(Kit, Caption, Material, Centre, Width, Depth, Height, Round, Hint=(Heading[0], Heading[1], 0.0))


def BoundBarrel(Kit, Caption, Material, Centre, Axis, Radius, Width, Segments=14):
    """A cylinder centred on `Centre` whose length may be a bound Dimension: `Barrel` computes its base from
       the width, which only works on floats, so parameter-driven barrels come through here instead."""
    WidthVal = getattr(Width, 'Value', Width)
    Base = (Centre[0] - Axis[0] * WidthVal / 2, Centre[1] - Axis[1] * WidthVal / 2,
            Centre[2] - Axis[2] * WidthVal / 2)
    Hint = (0.0, 0.0, 1.0) if abs(Axis[2]) < 0.9 else (1.0, 0.0, 0.0)
    return Kit.Cylinder(Caption, Material, FrameAt(Base, Axis, Hint), Radius, Width, Segments=Segments)


def PlanLoft(Kit, Caption, Material, Centre, Heading, Sections, ArcSegments=6):
    """📝 A loft along a plan heading. Sections are (HeightAboveCentre, WidthAcross, Tall) triples of rounded
       rectangles, so a fuselage or a car body is a table of station sizes rather than a pile of blocks.
       Local loop x is world up, local loop y runs across the heading."""
    Frame_ = FrameAt(Centre, (Heading[0], Heading[1], 0.0), (0.0, 0.0, 1.0))
    Built = []
    for Forward, Width, Tall in Sections:
        Loop = RoundedRectangle(Tall, Width, 0.42 * min(Tall, Width))
        Built.append((Loop, Forward))
    return Kit.Loft(Caption, Material, Frame_, Built, ArcSegments=ArcSegments)


def DashRun(Kit, Caption, MaterialA, MaterialB, Start, Heading, Length, Dash, Width, Z=DeckZ):
    """📝 Alternating painted dashes along a deck line — foul lines, safe-parking lines and the landing-area
       centreline are all this one marking at different lengths and colours."""
    Cos, Sin = Heading
    Count = max(1, int(round(Length / Dash)))
    Step = Length / Count
    for Index in range(Count):
        Mid = (Index + 0.5) * Step
        Centre = (Start[0] + Cos * Mid, Start[1] + Sin * Mid, Z + 0.015)
        PlanSlab(Kit, '%s.Dash%d' % (Caption, Index + 1),
                 MaterialA if Index % 2 == 0 else MaterialB,
                 Centre, Heading, Step - 0.04, Width, 0.030)


def Stripe(Kit, Caption, Material, Start, Heading, Length, Width, Z=DeckZ):
    """One continuous painted line on the deck, laid along `Heading` from `Start`."""
    Cos, Sin = Heading
    Centre = (Start[0] + 0.5 * Length * Cos, Start[1] + 0.5 * Length * Sin, Z + 0.015)
    return PlanSlab(Kit, Caption, Material, Centre, Heading, Length, Width, 0.030)


#------------------------------------------------------------------------------------------------------------------------
#                                                      THE CARRIER
#------------------------------------------------------------------------------------------------------------------------

DeckOutline = [
    (6.0, -38.4), (120.0, -38.4), (240.0, -38.4), (298.0, -38.4),
    (314.0, -33.0), (325.0, -22.0), (331.0, -8.0), (332.5, 0.0), (331.0, 8.0),
    (325.0, 22.0), (314.0, 33.0), (298.0, 38.4),
    (200.0, 38.4), (120.0, 38.4),
    (64.0, 50.0), (30.0, 54.5), (4.0, 54.5), (2.0, 30.0), (2.0, 16.0),
    (3.0, -10.0), (5.0, -26.0),
]

#-- hull stations: (x, half-beam at the waterline, half-beam at the gallery deck, half-beam at the flat keel) --
HullStations = [
    (8.0, 2.0, 4.0, 1.0), (18.0, 12.0, 20.0, 6.0), (40.0, 18.5, 30.0, 13.0),
    (80.0, 20.4, 34.5, 17.5), (140.0, 20.4, 35.0, 18.5), (200.0, 20.4, 35.0, 18.5),
    (260.0, 20.0, 34.0, 17.0), (295.0, 18.5, 30.0, 13.0), (312.0, 15.0, 24.0, 8.0),
    (322.0, 10.0, 16.0, 4.0), (328.0, 4.5, 7.0, 1.5),
]


def HullSection(HalfWater, HalfTop, HalfKeel):
    """📝 One transverse hull section as a (height, across) loop: flat keel, hard bilge, flared topsides out to
       the gallery deck. The flare is the sponson structure that carries the wide flight deck on a 40.8 m hull."""
    HalfBilge = 0.86 * HalfWater + 0.14 * HalfKeel
    HalfMid = 0.55 * HalfWater + 0.45 * HalfTop
    Points = [
        (HullTopZ, -0.92 * HalfTop), (24.0, -HalfTop), (18.0, -HalfMid), (WaterZ, -HalfWater),
        (4.5, -HalfBilge), (1.2, -HalfKeel), (0.0, -0.55 * HalfKeel),
        (0.0, 0.55 * HalfKeel), (1.2, HalfKeel), (4.5, HalfBilge), (WaterZ, HalfWater),
        (18.0, HalfMid), (24.0, HalfTop), (HullTopZ, 0.92 * HalfTop), (HullTopZ, 0.0),
    ]
    return Outline(Points)


def BuildHull(Kit, Prefix, Weld=True):
    """The bare hull: a loft through the stations, a bulbous bow, four shafts with five-bladed screws and twin
       rudders. The screws are 6.6 m across against a 7.6 m reference diameter, held 0.3 m clear of the keel
       line so the part still stands on the kit floor plane."""
    Frame_ = FrameAt((0.0, 0.0, 0.0), (1.0, 0.0, 0.0), (0.0, 0.0, 1.0))
    Sections = [(HullSection(HalfWater, HalfTop, HalfKeel), X)
                for X, HalfWater, HalfTop, HalfKeel in HullStations]
    Kit.Loft('%sHull.Shell' % Prefix, 'HullGrey', Frame_, Sections, ArcSegments=2)

    #-- bulbous bow: a teardrop revolved about the ship's axis, buried in the bow stations
    Bulb = Lathe([(0.0, -7.0), (1.3, -4.5), (2.1, -0.5), (2.35, 2.5), (1.7, 5.5), (0.7, 7.5), (0.0, 8.2)])
    Kit.Revolve('%sHull.Bulb' % Prefix, 'HullGrey',
                FrameAt((325.0, 0.0, 6.0), (1.0, 0.0, 0.0), (0.0, 0.0, 1.0)), Bulb, Segments=20)

    #-- shafts, screws and rudders aft
    Bronze = 'ShipBronze'
    for Index, Lane in enumerate((-13.5, -6.5, 6.5, 13.5)):
        Hub = (4.0, Lane, 3.6)
        Root = (22.0, Lane * 0.82, 3.4)
        #-- an A-bracket from the hull side down to the shaft: a bare shaft crossing the hull skin is a
        #   contact the auditor cannot be trusted to sample, and a real shaft has a bearing bracket anyway.
        #   The inner shafts leave through the stern cap and need no bracket; a boss on them would sit buried
        #   inside the hull, invisible and detached.
        if abs(Lane) > 10.0:
            Casting(Kit, '%sHull.ShaftStrut%d' % (Prefix, Index + 1), 'HullGrey',
                    (26.0, Lane * 0.66, 6.6), (16.5, Lane * 0.88, 3.55), (0.48, 0.48), (0.42, 0.42), 0.08)
            Slab(Kit, '%sHull.ShaftBoss%d' % (Prefix, Index + 1), 'HullGrey',
                 (20.5, Lane * 0.83, 4.7), 2.4, 1.5, 1.5, 0.10)
            Slab(Kit, '%sHull.ShaftBlock%d' % (Prefix, Index + 1), 'HullGrey',
                 (16.5, Lane * 0.88, 3.55), 1.3, 0.95, 0.95, 0.06)
        Shaft(Kit, '%sHull.Shaft%d' % (Prefix, Index + 1), 'CatTrackSteel', Root,
              (Hub[0] - Root[0], Hub[1] - Root[1], Hub[2] - Root[2]), 0.34, 19.0, Segments=14)
        Barrel(Kit, '%sHull.Screw%d.Hub' % (Prefix, Index + 1), Bronze, Hub, (-1.0, 0.0, 0.0),
               0.62, 1.9, Segments=16)
        Blade = Slab(Kit, '%sHull.Screw%d.Blade' % (Prefix, Index + 1), Bronze,
                     (Hub[0], Hub[1], Hub[2] + 1.85), 0.16, 1.05, 3.3, 0.05)
        Kit.Radial(Blade, 5, Hub, (-1.0, 0.0, 0.0))
    for Index, Lane in enumerate((-13.5, 13.5)):
        Slab(Kit, '%sHull.Rudder%d' % (Prefix, Index + 1), 'HullGrey',
             (0.6, Lane, 4.6), 4.2, 0.42, 7.2, 0.12)
        #-- a stock arm from the rudder's leading edge up to the outer shaft line
        Casting(Kit, '%sHull.RudderArm%d' % (Prefix, Index + 1), 'HullGrey',
                (2.6, Lane, 4.4), (7.0, Lane * 0.97, 3.6), (0.44, 0.44), (0.40, 0.40), 0.08)


def BuildDeck(Kit, Prefix, Weld=True):
    """The flight deck slab itself — the strength deck of the ship — with its white edge lines, foul lines,
       catapult tracks, jet blast deflectors, arresting wires, landing centreline and deck-edge elevators."""
    Kit.Profile('%sDeck.Slab' % Prefix, 'DeckNonSkid', FloorFrame((0.0, 0.0, HullTopZ)),
                Outline(DeckOutline), DeckZ - HullTopZ, ArcSegments=2)
    Stripe(Kit, '%sDeck.EdgeStbd' % Prefix, 'DeckPaintWhite', (40.0, -37.6), (1.0, 0.0), 258.0, 0.5)
    Stripe(Kit, '%sDeck.EdgePort' % Prefix, 'DeckPaintWhite', (40.0, 37.6), (1.0, 0.0), 258.0, 0.5)
    EdgeDir = (-0.984, 0.176)
    Stripe(Kit, '%sDeck.EdgeAngled' % Prefix, 'DeckPaintWhite', (119.0, 38.9), EdgeDir, 90.0, 0.5)

    #-- foul lines: red and white dashes marking the boundary of the landing and catapult areas
    DashRun(Kit, '%sDeck.FoulAngled' % Prefix, 'DeckPaintRed', 'DeckPaintWhite',
            (8.3, 50.8), Angled, 150.0, 6.0, 0.35)
    DashRun(Kit, '%sDeck.FoulBowP' % Prefix, 'DeckPaintRed', 'DeckPaintWhite',
            (205.0, 13.5), (1.0, 0.0), 95.0, 6.0, 0.35)
    DashRun(Kit, '%sDeck.FoulBowS' % Prefix, 'DeckPaintRed', 'DeckPaintWhite',
            (205.0, -13.5), (1.0, 0.0), 95.0, 6.0, 0.35)

    #-- landing-area centreline: alternating yellow and white, 0.9 m wide
    DashRun(Kit, '%sDeck.LandingLine' % Prefix, 'DeckPaintYellow', 'DeckPaintWhite',
            LandingOrigin, Angled, 150.0, 13.7, 0.9)

    #-- arresting wires: four spans across the angled deck on dark recessed strips
    for Index in range(4):
        Along = 38.0 + 6.5 * Index
        Centre = (LandingOrigin[0] + Angled[0] * Along, LandingOrigin[1] + Angled[1] * Along)
        PlanSlab(Kit, '%sDeck.WireBed%d' % (Prefix, Index + 1), 'CatTrackSteel',
                 (Centre[0], Centre[1], DeckZ + 0.012), AngledSide, 21.0, 0.9, 0.025)
        A = (Centre[0] - 10.5 * AngledSide[0], Centre[1] - 10.5 * AngledSide[1], DeckZ + 0.07)
        B = (Centre[0] + 10.5 * AngledSide[0], Centre[1] + 10.5 * AngledSide[1], DeckZ + 0.07)
        Kit.Pipe('%sDeck.Wire%d' % (Prefix, Index + 1), 'WireRope', [A, B], 0.05, Segments=8)

    #-- deck-edge elevators: flush platforms with yellow borders on arms down to the hull side
    for Index, (SpotX, Lane) in enumerate(((240.0, -30.2), (148.0, -30.2), (215.0, 30.2), (130.0, 30.2))):
        Tag = '%sDeck.Elevator%d' % (Prefix, Index + 1)
        PlanSlab(Kit, Tag + '.Platform', 'JbdSteel', (SpotX, Lane, DeckZ - 0.16), (1.0, 0.0), 25.9, 15.9, 0.26)
        Sign = 1.0 if Lane > 0 else -1.0
        Stripe(Kit, Tag + '.BorderA', 'DeckPaintYellow', (SpotX - 12.7, Lane - Sign * 7.7), (1.0, 0.0), 25.4, 0.4)
        Stripe(Kit, Tag + '.BorderB', 'DeckPaintYellow', (SpotX - 12.7, Lane + Sign * 7.7), (1.0, 0.0), 25.4, 0.4)
        for ArmIndex, ArmX in enumerate((SpotX - 8.0, SpotX + 8.0)):
            Casting(Kit, '%s.Arm%d' % (Tag, ArmIndex + 1), 'HullGrey',
                    (ArmX, Lane + Sign * 7.2, DeckZ - 0.35), (ArmX, Lane + Sign * 2.6, HullTopZ - 1.2),
                    (0.55, 0.55), (0.55, 0.55), 0.06)

    #-- helicopter spot on the stern starboard corner: a painted circle
    Spot = []
    for Index in range(24):
        Angle = 2.0 * math.pi * Index / 24.0
        Spot.append((38.0 + 8.0 * math.cos(Angle), -27.0 + 8.0 * math.sin(Angle), DeckZ + 0.04))
    Kit.Pipe('%sDeck.HeliSpot' % Prefix, 'DeckPaintWhite', Spot, 0.16, Segments=8, Closed=True)


def BuildCatapult(Kit, Prefix, Tag, Start, Heading, RigJbd, YardParam=None):
    """📝 One catapult: track, shuttle slot and jet blast deflector. The deflector is a hinged panel lying in a
       painted recess at the aft end of the track; on the standalone carrier it is rigged and a clip raises all
       four, which is the launch configuration. In the race-circuit assembly the deflectors stay down and the
       circuit runs over the lowered tracks."""
    Cos, Sin = Heading
    Side = (-Sin, Cos)
    Centre = (Start[0] + 47.5 * Cos, Start[1] + 47.5 * Sin, DeckZ + 0.006)
    PlanSlab(Kit, '%s.CatTrack' % Tag, 'CatTrackSteel', Centre, Heading, 95.0, 1.3, 0.035)
    PlanSlab(Kit, '%s.CatSlot' % Tag, 'JetDarkGrey',
             (Centre[0], Centre[1], DeckZ + 0.010), Heading, 95.0, 0.28, 0.045)
    #-- yellow recess border around the deflector panel
    Hinge = (Start[0] + 0.2 * Cos, Start[1] + 0.2 * Sin)
    for Name, Across, Along, Wide, Deep in (('Front', 0.0, 10.1, 8.3, 0.45),
                                            ('Port', 4.05, 5.0, 9.8, 0.45),
                                            ('Starboard', -4.05, 5.0, 9.8, 0.45)):
        Spot = (Hinge[0] + Cos * Along + Side[0] * Across, Hinge[1] + Sin * Along + Side[1] * Across,
                DeckZ + 0.015)
        PlanSlab(Kit, '%s.JbdBorder%s' % (Tag, Name), 'DeckPaintYellow', Spot, Heading, Wide, Deep, 0.030)
    PanelCentre = (Hinge[0] + Cos * 4.62, Hinge[1] + Sin * 4.62, DeckZ + 0.10)
    Axis = (Side[0], Side[1], 0.0)
    PanelWidth = YardParam * 1.0 if YardParam is not None else 7.5
    if RigJbd:
        JointName = Tag.split('.')[-1] + 'Jbd'
        Kit.Joint(JointName, (Hinge[0], Hinge[1], DeckZ + 0.10), Axis, None, 'Revolute', (-75.0, 5.0),
                  'the jet blast deflector, hinged at its aft edge')
        with Kit.On(JointName):
            PlanSlab(Kit, '%s.JbdPanel' % Tag, 'JbdSteel', PanelCentre, Heading, 9.3, PanelWidth, 0.18, 0.03)
            BoundBarrel(Kit, '%s.JbdHinge' % Tag, 'CatTrackSteel',
                        (Hinge[0], Hinge[1], DeckZ + 0.10), Axis, 0.17, PanelWidth, Segments=12)
    else:
        PlanSlab(Kit, '%s.JbdPanel' % Tag, 'JbdSteel', PanelCentre, Heading, 9.3, PanelWidth, 0.18, 0.03)
        BoundBarrel(Kit, '%s.JbdHinge' % Tag, 'CatTrackSteel',
                    (Hinge[0], Hinge[1], DeckZ + 0.10), Axis, 0.17, PanelWidth, Segments=12)
    #-- no weld of its own: the panel laps the hinge barrel, and the caller's ship weld group already owns
    #   both captions, which is what keeps a lowered deflector from reading as buried in the deck


def BuildIsland(Kit, Prefix, YardParam, Weld=True):
    """📝 The island: three stepped levels on the starboard side with glazed bridge bands, a primary flight
       control platform reaching out over the deck, twin exhaust stacks aft, a tapered mast with yardarms, the
       two big air-search radar faces, radomes and whip antennas. Heights follow the reference island, whose
       bridge sits about seven decks above the flight deck."""
    Tag = '%sIsland' % Prefix
    Base = (200.0, -32.5)
    Slab(Kit, Tag + '.Base', 'IslandGrey', (Base[0], Base[1], DeckZ + 2.6), 28.0, 10.0, 5.2, 0.35)
    Slab(Kit, Tag + '.Level2', 'IslandGrey', (200.0, -32.5, DeckZ + 6.8), 24.0, 8.0, 3.2, 0.30)
    Slab(Kit, Tag + '.Bridge', 'IslandGrey', (200.5, -32.5, DeckZ + 10.0), 21.0, 7.0, 3.2, 0.25)
    Slab(Kit, Tag + '.Roof', 'IslandGrey', (200.5, -32.5, DeckZ + 11.85), 23.0, 8.6, 0.5, 0.20)
    #-- glazed bands: front and outboard faces of the upper two levels
    for Name, Centre, Size in (
            ('BridgeGlassFront', (211.05, -32.5, DeckZ + 10.55), (0.18, 6.2, 1.35)),
            ('BridgeGlassPort', (200.5, -28.95, DeckZ + 10.55), (17.0, 0.18, 1.35)),
            ('BridgeGlassStbd', (200.5, -36.05, DeckZ + 10.55), (17.0, 0.18, 1.35)),
            ('Level2GlassFront', (212.05, -32.5, DeckZ + 7.35), (0.18, 7.0, 1.10)),
            ('Level2GlassPort', (200.0, -28.45, DeckZ + 7.35), (19.0, 0.18, 1.10))):
        Slab(Kit, '%s.%s' % (Tag, Name), 'CarGlassDark', Centre, Size[0], Size[1], Size[2], 0.02)
    #-- primary flight control: the platform that reaches out over the flight deck at bridge level
    Slab(Kit, Tag + '.PriFly', 'IslandGrey', (202.0, -25.6, DeckZ + 9.35), 12.0, 6.8, 2.3, 0.25)
    Slab(Kit, Tag + '.PriFlyGlass', 'CarGlassDark', (202.0, -22.15, DeckZ + 9.85), 10.5, 0.18, 1.30, 0.02)
    Slab(Kit, Tag + '.PriFlyRoof', 'IslandGrey', (202.0, -25.6, DeckZ + 10.65), 12.6, 7.4, 0.32, 0.10)
    #-- exhaust stacks on the aft face
    for Index, Lane in enumerate((-35.2, -29.8)):
        Slab(Kit, '%s.Stack%d' % (Tag, Index + 1), 'IslandGrey', (185.2, Lane, DeckZ + 4.6), 2.6, 3.4, 9.2, 0.25)
        Slab(Kit, '%s.StackCap%d' % (Tag, Index + 1), 'JetDarkGrey', (185.2, Lane, DeckZ + 9.35), 2.8, 3.6, 0.35, 0.08)
    #-- life-raft canisters racked along the base
    for Index, SpotX in enumerate((192.0, 200.0, 208.0)):
        Barrel(Kit, '%s.Raft%d' % (Tag, Index + 1), 'DeckPaintWhite', (SpotX, -27.32, DeckZ + 3.1),
               (1.0, 0.0, 0.0), 0.46, 1.35, Segments=18)
    #-- mast: tapered pole, two yardarms with struts, radar faces, radomes, whips
    MastX, MastY = 203.0, -32.5
    Barrel(Kit, Tag + '.MastLow', 'IslandGrey', (MastX, MastY, DeckZ + 17.1), (0.0, 0.0, 1.0), 1.00, 10.0, Segments=16)
    Barrel(Kit, Tag + '.MastHigh', 'IslandGrey', (MastX, MastY, DeckZ + 28.1), (0.0, 0.0, 1.0), 0.62, 12.0, Segments=16)
    Barrel(Kit, Tag + '.MastTop', 'IslandGrey', (MastX, MastY, DeckZ + 35.3), (0.0, 0.0, 1.0), 0.34, 2.6, Segments=12)
    YardLen = YardParam.Value if YardParam is not None else 17.0
    YardDim = YardParam * 1.0 if YardParam is not None else YardLen
    BoundBarrel(Kit, Tag + '.YardUpper', 'IslandGrey', (MastX, MastY, DeckZ + 31.4), (0.0, 1.0, 0.0), 0.17, YardDim, Segments=10)
    Barrel(Kit, Tag + '.YardLower', 'IslandGrey', (MastX, MastY, DeckZ + 23.4), (0.0, 1.0, 0.0), 0.20, 0.72 * YardLen, Segments=10)
    Barrel(Kit, Tag + '.YardCollarLow', 'IslandGrey', (MastX, MastY, DeckZ + 23.4), (0.0, 0.0, 1.0), 0.80, 0.95, Segments=14)
    Barrel(Kit, Tag + '.YardCollarUp', 'IslandGrey', (MastX, MastY, DeckZ + 31.4), (0.0, 0.0, 1.0), 0.76, 0.85, Segments=14)
    for Index, Sign in enumerate((1.0, -1.0)):
        Casting(Kit, '%s.YardStrut%d' % (Tag, Index + 1), 'IslandGrey',
                (MastX, MastY, DeckZ + 24.6), (MastX, MastY + Sign * 0.42 * YardLen, DeckZ + 31.2),
                (0.16, 0.16), (0.16, 0.16), 0.04)
        Shaft(Kit, '%s.Whip%d' % (Tag, Index + 1), 'JetDarkGrey',
              (MastX, MastY + Sign * 0.50 * YardLen, DeckZ + 31.4), (0.0, 0.0, 1.0), 0.045, 6.5, Segments=8)
        Shaft(Kit, '%s.WhipLow%d' % (Tag, Index + 1), 'JetDarkGrey',
              (MastX, MastY + Sign * 0.36 * YardLen, DeckZ + 23.4), (0.0, 0.0, 1.0), 0.045, 5.0, Segments=8)
    #-- the two air-search faces: a tall planar array forward, a long bar below it
    Slab(Kit, Tag + '.Radar48', 'IslandGrey', (MastX + 3.4, MastY, DeckZ + 27.6), 0.55, 7.6, 4.6, 0.06)
    for Index, Sign in enumerate((1.0, -1.0)):
        Casting(Kit, '%s.RadarArm%d' % (Tag, Index + 1), 'IslandGrey',
                (MastX + 0.25, MastY + Sign * 0.25, DeckZ + 27.6), (MastX + 3.30, MastY + Sign * 1.9, DeckZ + 27.6),
                (0.34, 0.34), (0.34, 0.34), 0.04)
    Slab(Kit, Tag + '.Radar48Face', 'JetDarkGrey', (MastX + 3.72, MastY, DeckZ + 27.6), 0.10, 7.2, 4.2, 0.02)
    Slab(Kit, Tag + '.Radar49', 'IslandGrey', (MastX + 0.80, MastY, DeckZ + 32.6), 0.45, 11.0, 0.95, 0.05)
    for Index, Sign in enumerate((1.0, -1.0)):
        Slab(Kit, '%s.Radar49Bracket%d' % (Tag, Index + 1), 'IslandGrey',
             (MastX + 0.42, MastY + Sign * 0.30, DeckZ + 32.6), 0.55, 0.28, 0.55, 0.03)
    #-- radomes on the bridge roof
    for Index, (SpotX, Lane, Radius) in enumerate(((194.0, -35.6, 1.7), (207.0, -35.6, 1.45), (200.5, -29.6, 1.25))):
        Barrel(Kit, '%s.RadomeBase%d' % (Tag, Index + 1), 'IslandGrey', (SpotX, Lane, DeckZ + 12.45),
               (0.0, 0.0, 1.0), Radius * 0.82, 0.7, Segments=16)
        Kit.Revolve('%s.Radome%d' % (Tag, Index + 1), 'RadomeGrey',
                    FrameAt((SpotX, Lane, DeckZ + 13.1), (0.0, 0.0, 1.0)), DomeProfile(Radius), Segments=20)
    #-- signal halyards from the yardarm tips down to the island corners
    for Index, Sign in enumerate((1.0, -1.0)):
        Kit.Pipe('%s.Halyard%d' % (Tag, Index + 1), 'WireRope',
                 [(MastX, MastY + Sign * 0.50 * YardLen, DeckZ + 31.3),
                  (MastX - 6.0, MastY + Sign * 3.4, DeckZ + 12.2)], 0.035, Segments=6)


def BuildDeckFurniture(Kit, Prefix, Weld=True):
    """📝 Small deck-edge furniture that makes the scale readable: floodlight poles along both edges, life-raft
       canisters on the port side, anchor windlasses at the bow and the close-in weapon stations on sponsons
       at the stern quarters."""
    for Index, SpotX in enumerate(range(55, 295, 40)):
        for Sign, Lane in ((1.0, 37.7), (-1.0, -37.7)):
            Tag = '%sDeckFurn.Flood%d%s' % (Prefix, Index + 1, 'P' if Sign > 0 else 'S')
            Barrel(Kit, Tag + '.Pole', 'IslandGrey', (float(SpotX), Lane, DeckZ + 2.0), (0.0, 0.0, 1.0),
                   0.11, 4.0, Segments=10)
            Slab(Kit, Tag + '.Head', 'JetDarkGrey', (float(SpotX), Lane - Sign * 0.35, DeckZ + 4.05),
                 0.55, 0.9, 0.30, 0.04)
    for Index, SpotX in enumerate(range(70, 285, 32)):
        Barrel(Kit, '%sDeckFurn.Raft%d' % (Prefix, Index + 1), 'DeckPaintWhite',
               (float(SpotX), 37.0, DeckZ + 0.62), (1.0, 0.0, 0.0), 0.45, 1.3, Segments=14)
        Slab(Kit, '%sDeckFurn.RaftRack%d' % (Prefix, Index + 1), 'IslandGrey',
             (float(SpotX), 37.0, DeckZ + 0.16), 1.5, 0.8, 0.32, 0.04)
    for Index, Lane in enumerate((-15.0, 15.0)):
        Slab(Kit, '%sDeckFurn.Windlass%d' % (Prefix, Index + 1), 'JetDarkGrey',
             (303.0, Lane, DeckZ + 0.55), 3.2, 2.2, 1.1, 0.12)
        Barrel(Kit, '%sDeckFurn.Drum%d' % (Prefix, Index + 1), 'CatTrackSteel',
               (303.0, Lane, DeckZ + 1.25), (0.0, 1.0, 0.0), 0.55, 1.7, Segments=14)
    #-- Phalanx-style close-in weapon stations: white dome, barrel cluster, sponson platform
    for Index, (SpotX, Lane) in enumerate(((16.0, -44.5), (300.0, -44.5), (16.0, 56.8))):
        Tag = '%sDeckFurn.Ciws%d' % (Prefix, Index + 1)
        Sign = 1.0 if Lane > 0 else -1.0
        PlanSlab(Kit, Tag + '.Sponson', 'HullGrey', (SpotX, Lane, DeckZ - 1.35), (1.0, 0.0), 9.0, 6.5, 2.2, 0.15)
        PlanSlab(Kit, Tag + '.Arm', 'HullGrey', (SpotX, Lane - Sign * 4.9, DeckZ - 0.85), (1.0, 0.0), 4.5, 7.5, 0.6, 0.08)
        Barrel(Kit, Tag + '.Base', 'DeckPaintWhite', (SpotX, Lane, DeckZ + 0.45), (0.0, 0.0, 1.0), 1.65, 1.5, Segments=18)
        Kit.Revolve(Tag + '.Dome', 'DeckPaintWhite',
                    FrameAt((SpotX, Lane, DeckZ + 1.2), (0.0, 0.0, 1.0)), DomeProfile(1.65), Segments=18)
        for BarrelIndex in range(6):
            Angle = 2.0 * math.pi * BarrelIndex / 6.0
            Tip = (SpotX + 1.15 * math.cos(Angle) * 0.72, Lane + 1.15 * math.sin(Angle),
                   DeckZ + 2.25)
            Shaft(Kit, '%s.Barrel%d' % (Tag, BarrelIndex + 1), 'JetDarkGrey',
                  (SpotX + 0.35 * math.cos(Angle), Lane + 0.35 * math.sin(Angle), DeckZ + 1.6),
                  (Tip[0] - SpotX, Tip[1] - Lane, 0.65), 0.075, 1.35, Segments=8)


def BuildCarrier(Kit, Prefix, RigDeflectors, JbdParam=None, YardParam=None, WeldShip=True):
    """📝 The whole ship, authored once and shared by the standalone carrier part and the race-circuit assembly.
       `Prefix` namespaces every caption so the same builder can furnish two different parts. The circuit
       assembly passes WeldShip=False and declares one weld for ship, track and furniture together, because
       the track is laid on the deck and the parked aircraft stand on both."""
    BuildHull(Kit, Prefix)
    BuildDeck(Kit, Prefix)
    BuildIsland(Kit, Prefix, YardParam)
    BuildDeckFurniture(Kit, Prefix)
    BuildCatapult(Kit, Prefix, '%sDeck.Cat1' % Prefix, (208.0, -6.5), (1.0, 0.0), RigDeflectors, JbdParam)
    BuildCatapult(Kit, Prefix, '%sDeck.Cat2' % Prefix, (208.0, 6.5), (1.0, 0.0), RigDeflectors, JbdParam)
    BuildCatapult(Kit, Prefix, '%sDeck.Cat3' % Prefix, (102.0, 31.0), Angled, RigDeflectors, JbdParam)
    BuildCatapult(Kit, Prefix, '%sDeck.Cat4' % Prefix, (102.0, 19.5), Angled, RigDeflectors, JbdParam)
    if WeldShip:
        Kit.Weld('%sHull.*' % Prefix, '%sDeck.*' % Prefix, '%sIsland.*' % Prefix, '%sDeckFurn.*' % Prefix)
    return {'DeckZ': DeckZ}


#------------------------------------------------------------------------------------------------------------------------
#                                                      CIRCUIT FURNITURE
#------------------------------------------------------------------------------------------------------------------------

def BuildGantry(Kit, Tag, Centre, Heading, Weld=True, SpanParam=None):
    """📝 The start/finish gantry: two truss legs off the track edges, a two-chord beam across the circuit, a
       banner face and a five-lamp start panel hanging below the beam facing the grid. `Centre` is the point on
       the deck under the middle of the track; `Heading` is the direction of travel."""
    Cos, Sin = Heading
    Side = (-Sin, Cos)
    P = Place(Centre, math.atan2(Sin, Cos))

    def Box(Name, Material, Local, Size, Round=0.03):
        return PlanSlab(Kit, '%s.%s' % (Tag, Name), Material, P(*Local), Heading, Size[0], Size[1], Size[2], Round)

    for Label, Lane in (('Port', 8.4), ('Stbd', -8.4)):
        Box('Leg%s' % Label, 'CraneYellow', (0.0, Lane, 2.80), (0.55, 0.55, 5.60), 0.05)
        Box('Foot%s' % Label, 'JetDarkGrey', (0.0, Lane, 0.09), (1.15, 1.15, 0.18), 0.03)
        for Brace in range(3):
            Low = P(-0.34, Lane - 0.28, 0.7 + 1.55 * Brace)
            High = P(-0.34, Lane + 0.28, 2.25 + 1.55 * Brace)
            Casting(Kit, '%s.Brace%s%d' % (Tag, Label, Brace + 1), 'JetDarkGrey', Low, High,
                    (0.13, 0.13), (0.13, 0.13), 0.03)
    SpanVal = SpanParam.Value if SpanParam is not None else 17.4
    Span = SpanParam * 1.0 if SpanParam is not None else SpanVal
    Box('ChordLow', 'CraneYellow', (0.0, 0.0, 5.05), (0.50, Span, 0.42), 0.04)
    Box('ChordHigh', 'CraneYellow', (0.0, 0.0, 6.25), (0.50, Span, 0.42), 0.04)
    Count = 9
    for Index in range(Count):
        Lane = -SpanVal / 2 + (Index + 0.5) * SpanVal / Count
        Box('Upright%d' % (Index + 1), 'CraneYellow', (0.0, Lane, 5.65), (0.34, 0.22, 1.18 if Index == Count - 1 else 0.80), 0.02)
        if Index < Count - 1:
            Low = P(0.0, Lane + 0.05, 5.12)
            High = P(0.0, Lane + SpanVal / Count - 0.05, 6.18)
            Casting(Kit, '%s.Diag%d' % (Tag, Index + 1), 'JetDarkGrey', Low, High,
                    (0.18, 0.18), (0.18, 0.18), 0.03)
    #-- banner face on the front of the top chord, with chevron stripes
    Box('Banner', 'RaceLiveryWhite', (-0.27, 0.0, 6.25), (0.06, SpanVal - 0.6, 0.62), 0.01)
    for Index in range(7):
        Lane = -6.9 + 2.3 * Index
        Box('BannerStripe%d' % (Index + 1), 'JetDarkGrey' if Index % 2 == 0 else 'KerbRed',
            (-0.315, Lane, 6.25), (0.04, 1.15, 0.62), 0.005)
    #-- start-light panel below the beam, lamps facing back along the track toward the grid
    Box('LightPanel', 'MattPlastic', (-0.18, 0.0, 4.32), (0.34, 3.6, 1.05), 0.04)
    for Index in range(5):
        Lane = -1.32 + 0.66 * Index
        Barrel(Kit, '%s.Lamp%d' % (Tag, Index + 1), 'SignalRedLight', P(-0.38, Lane, 4.32),
               (-Cos, -Sin, 0.0), 0.175, 0.10, Segments=14)
    if Weld:
        Kit.Weld('%s.*' % Tag)


def BuildTyreStack(Kit, Tag, Centre, PaintedTop=True, Weld=True):
    """📝 A corner marker stack: three racing tyres (0.78 m across, 0.27 m wide each) on the deck, the top one
       painted white the way marshals paint the outside stack at a turn-in point."""
    Tyre = Barrel(Kit, '%s.Tyre' % Tag, 'TyreRubber', (Centre[0], Centre[1], Centre[2] + 0.135),
                  (0.0, 0.0, 1.0), 0.39, 0.27, Bore=0.20, Segments=18)
    if PaintedTop:
        Kit.Linear(Tyre, 2, (0.0, 0.0, 1.0), 0.27)
        Barrel(Kit, '%s.TyreTop' % Tag, 'TyrePaintWhite', (Centre[0], Centre[1], Centre[2] + 0.675),
               (0.0, 0.0, 1.0), 0.39, 0.27, Bore=0.20, Segments=18)
    else:
        Kit.Linear(Tyre, 3, (0.0, 0.0, 1.0), 0.27)
    if Weld:
        Kit.Weld('%s.*' % Tag)


def BuildCone(Kit, Tag, Centre, Weld=True):
    """A traffic cone: square rubber base, tapered cone and a reflective band, 0.68 m tall."""
    PlanSlab(Kit, '%s.Base' % Tag, 'TrafficOrange', (Centre[0], Centre[1], Centre[2] + 0.015),
             (1.0, 0.0), 0.38, 0.38, 0.03, 0.01)
    Profile = Lathe([(0.0, 0.0), (0.165, 0.0), (0.058, 0.60), (0.030, 0.68), (0.0, 0.68)])
    Kit.Revolve('%s.Cone' % Tag, 'TrafficOrange',
                FrameAt((Centre[0], Centre[1], Centre[2] + 0.03), (0.0, 0.0, 1.0)), Profile, Segments=18)
    Band = Lathe([(0.093, 0.47), (0.125, 0.31), (0.113, 0.285), (0.084, 0.435)])
    Kit.Revolve('%s.Band' % Tag, 'ReflectiveTape',
                FrameAt((Centre[0], Centre[1], Centre[2] + 0.03), (0.0, 0.0, 1.0)), Band, Segments=18)
    if Weld:
        Kit.Weld('%s.*' % Tag)


def BuildFloodMast(Kit, Tag, Centre, Facing, Weld=True):
    """📝 A temporary race-lighting mast: tapered pole, crossbar and four lamp heads aimed along `Facing`."""
    Barrel(Kit, '%s.Pole' % Tag, 'GalvanisedSteel', (Centre[0], Centre[1], Centre[2] + 8.5),
           (0.0, 0.0, 1.0), 0.17, 17.0, Segments=12)
    Barrel(Kit, '%s.Base' % Tag, 'JetDarkGrey', (Centre[0], Centre[1], Centre[2] + 0.30),
           (0.0, 0.0, 1.0), 0.55, 0.60, Segments=14)
    P = Place(Centre, math.atan2(Facing[1], Facing[0]))
    PlanSlab(Kit, '%s.Bar' % Tag, 'GalvanisedSteel', P(0.0, 0.0, 17.15), Facing, 0.28, 3.4, 0.28, 0.03)
    for Index, Lane in enumerate((-1.25, -0.42, 0.42, 1.25)):
        PlanSlab(Kit, '%s.Head%d' % (Tag, Index + 1), 'JetDarkGrey', P(0.30, Lane, 17.05),
                 Facing, 0.55, 0.72, 0.38, 0.03)
        PlanSlab(Kit, '%s.Lens%d' % (Tag, Index + 1), 'LampEmissive', P(0.60, Lane, 17.05),
                 Facing, 0.06, 0.60, 0.28, 0.01)
    if Weld:
        Kit.Weld('%s.*' % Tag)


def BuildMarshalPost(Kit, Tag, Centre, Heading, Weld=True):
    """A marshal's post: equipment hut with an orange roof, a glazed front and a whip antenna."""
    P = Place(Centre, Heading)
    PlanSlab(Kit, '%s.Hut' % Tag, 'DeckPaintWhite', P(0.0, 0.0, 1.25), Yaw(Heading), 2.4, 1.7, 2.5, 0.06)
    PlanSlab(Kit, '%s.Roof' % Tag, 'RobotOrange', P(0.0, 0.0, 2.58), Yaw(Heading), 2.8, 2.1, 0.22, 0.04)
    PlanSlab(Kit, '%s.Window' % Tag, 'ScreenPanel', P(1.22, 0.0, 1.75), Yaw(Heading), 0.08, 1.5, 0.85, 0.01)
    Barrel(Kit, '%s.WhipBase' % Tag, 'JetDarkGrey', P(-0.9, -0.6, 2.60), (0.0, 0.0, 1.0), 0.10, 0.22, Segments=12)
    Shaft(Kit, '%s.Whip' % Tag, 'JetDarkGrey', P(-0.9, -0.6, 2.50), (0.0, 0.0, 1.0), 0.03, 2.6, Segments=8)
    if Weld:
        Kit.Weld('%s.*' % Tag)


def BuildDistanceBoard(Kit, Tag, Centre, Heading, Weld=True):
    """A braking-zone distance board on a single post."""
    Barrel(Kit, '%s.Post' % Tag, 'GalvanisedSteel', (Centre[0], Centre[1], Centre[2] + 0.75),
           (0.0, 0.0, 1.0), 0.06, 1.5, Segments=10)
    PlanSlab(Kit, '%s.Board' % Tag, 'DeckPaintYellow', (Centre[0], Centre[1], Centre[2] + 1.75),
             Yaw(Heading), 0.08, 1.25, 0.95, 0.02)
    PlanSlab(Kit, '%s.BoardStripe' % Tag, 'JetDarkGrey', (Centre[0], Centre[1], Centre[2] + 1.75),
             Yaw(Heading), 0.10, 0.28, 0.95, 0.005)
    if Weld:
        Kit.Weld('%s.*' % Tag)


#------------------------------------------------------------------------------------------------------------------------
#                                                      THE CIRCUIT
#------------------------------------------------------------------------------------------------------------------------

TrackWidth = 12.0
TrackTopZ = DeckZ + 0.040

#-- centreline waypoints: start straight along the starboard side, a fast bow sweeper (T1), a chicane on the
#   port straight, the run onto the angled deck and a tight hairpin at the stern before the last straight home --
CircuitWaypoints = [
    (120.0, -16.0), (200.0, -16.0), (250.0, -16.0),
    (282.0, -13.0), (303.0, -4.0), (308.0, 8.0), (298.0, 18.0),
    (255.0, 20.0), (228.0, 14.0), (205.0, 21.0), (182.0, 13.0),
    (150.0, 18.0), (115.0, 24.0), (82.0, 30.0),
    (48.0, 35.0), (22.0, 34.0), (10.0, 24.0), (12.0, 10.0), (24.0, -2.0),
    (52.0, -10.0), (84.0, -14.0),
]


def SmoothClosed(Points, Iterations=3):
    """Chaikin corner cutting on a closed loop: three rounds turn the waypoint polygon into a drivable line
       whose tightest radius is the stern hairpin, exactly as a circuit designer would draw it."""
    Current = list(Points)
    for _ in range(Iterations):
        Next = []
        for Index in range(len(Current)):
            A = Current[Index]
            B = Current[(Index + 1) % len(Current)]
            Next.append((0.75 * A[0] + 0.25 * B[0], 0.75 * A[1] + 0.25 * B[1]))
            Next.append((0.25 * A[0] + 0.75 * B[0], 0.25 * A[1] + 0.75 * B[1]))
        Current = Next
    return Current


def TrackSamples(Step=6.0):
    """📝 The smoothed centreline resampled every `Step` metres, with a heading and a turn rate per sample.
       Returns (samples, lap_length); each sample is (x, y, heading_angle, turn_radians_from_previous)."""
    Line = SmoothClosed(CircuitWaypoints)
    Lengths = []
    Total = 0.0
    for Index in range(len(Line)):
        A = Line[Index]
        B = Line[(Index + 1) % len(Line)]
        Total += math.hypot(B[0] - A[0], B[1] - A[1])
        Lengths.append(Total)
    Samples = []
    Count = int(round(Total / Step))
    Actual = Total / Count
    for Index in range(Count):
        Target = (Index + 0.5) * Actual
        Seg = 0
        while Lengths[Seg] < Target:
            Seg += 1
        A = Line[Seg]
        B = Line[(Seg + 1) % len(Line)]
        SegLen = Lengths[Seg] - (Lengths[Seg - 1] if Seg > 0 else 0.0)
        Frac = 0.0 if SegLen <= 0 else (Target - (Lengths[Seg - 1] if Seg > 0 else 0.0)) / SegLen
        X = A[0] + Frac * (B[0] - A[0])
        Y = A[1] + Frac * (B[1] - A[1])
        Samples.append([X, Y, math.atan2(B[1] - A[1], B[0] - A[0]), 0.0])
    for Index in range(Count):
        Turn = Samples[(Index + 1) % Count][2] - Samples[Index][2]
        while Turn > math.pi:
            Turn -= 2.0 * math.pi
        while Turn < -math.pi:
            Turn += 2.0 * math.pi
        Samples[Index][3] = Turn
    return Samples, Total


def BuildTrackSurface(Kit, Prefix):
    """📝 The circuit itself: asphalt ribbon slabs on the deck, white edge lines, red-and-white kerbing on the
       inside of every corner the turn-rate sampling finds, a chequered start line and eight grid slots."""
    Samples, Lap = TrackSamples()
    Step = 6.0
    for Index, (X, Y, Heading, Turn) in enumerate(Samples):
        Direction = Yaw(Heading)
        Side = (-Direction[1], Direction[0])
        Tag = '%sTrack.Seg%03d' % (Prefix, Index + 1)
        PlanSlab(Kit, Tag + '.Surface', 'TrackAsphalt', (X, Y, DeckZ + 0.015), Direction,
                 Step + 0.7, TrackWidth, 0.050, 0.02)
        for Label, Sign in (('L', 1.0), ('R', -1.0)):
            PlanSlab(Kit, Tag + '.Edge' + Label, 'DeckPaintWhite',
                     (X + Sign * (TrackWidth / 2 - 0.25) * Side[0],
                      Y + Sign * (TrackWidth / 2 - 0.25) * Side[1], DeckZ + 0.048),
                     Direction, Step + 0.7, 0.35, 0.032, 0.005)
        #-- kerbing on the inside of the corner: inside is the side the track turns toward
        if abs(Turn) > 0.045:
            Sign = 1.0 if Turn > 0 else -1.0
            PlanSlab(Kit, Tag + '.Kerb', 'KerbRed' if Index % 2 == 0 else 'DeckPaintWhite',
                     (X + Sign * (TrackWidth / 2 - 0.75) * Side[0],
                      Y + Sign * (TrackWidth / 2 - 0.75) * Side[1], DeckZ + 0.052),
                     Direction, Step + 0.7, 0.95, 0.040, 0.01)
    #-- chequered start line across the track at x = 238 on the starboard straight
    for Row in range(2):
        for Col in range(12):
            PlanSlab(Kit, '%sTrack.StartLine%d_%d' % (Prefix, Row, Col),
                     'JetDarkGrey' if (Row + Col) % 2 == 0 else 'DeckPaintWhite',
                     (237.4 + 1.2 * Row, -21.5 + 1.0 * Col, DeckZ + 0.052), (1.0, 0.0), 1.15, 0.95, 0.035, 0.005)
    #-- eight grid slots behind the line, staggered in two columns
    for Slot in range(8):
        Row, Col = divmod(Slot, 2)
        SlotX = 230.0 - 8.0 * Row
        SlotY = -19.0 if Col == 0 else -13.0
        Tag = '%sTrack.Grid%d' % (Prefix, Slot + 1)
        for Name, Centre, Size in (
                ('L', (SlotX, SlotY - 2.3, DeckZ + 0.052), (5.6, 0.20, 0.035)),
                ('R', (SlotX, SlotY + 2.3, DeckZ + 0.052), (5.6, 0.20, 0.035)),
                ('Aft', (SlotX - 2.8, SlotY, DeckZ + 0.052), (0.20, 4.8, 0.035))):
            PlanSlab(Kit, '%s.%s' % (Tag, Name), 'DeckPaintWhite', Centre, (1.0, 0.0),
                     Size[0], Size[1], Size[2], 0.005)
    return Lap


def BuildPitLane(Kit, Prefix, Weld=True):
    """📝 The pit lane on the infield of the start straight: a low white wall with a red top, six lined boxes
       behind it, tyre stacks closing the ends and a cone-marked entry taper."""
    Tag = '%sTrack.Pit' % Prefix
    for Index in range(10):
        SpotX = 152.0 + 6.2 * Index
        PlanSlab(Kit, '%s.Wall%d' % (Tag, Index + 1), 'DeckPaintWhite',
                 (SpotX, -23.4, DeckZ + 0.45), (1.0, 0.0), 6.0, 0.42, 0.90, 0.03)
        PlanSlab(Kit, '%s.WallTop%d' % (Tag, Index + 1), 'KerbRed',
                 (SpotX, -23.4, DeckZ + 0.95), (1.0, 0.0), 6.0, 0.52, 0.12, 0.02)
    Stripe(Kit, Tag + '.LineAft', 'DeckPaintWhite', (148.0, -28.8), (1.0, 0.0), 62.0, 0.30, Z=DeckZ - 0.005)
    Stripe(Kit, Tag + '.LineFore', 'DeckPaintWhite', (148.0, -24.4), (1.0, 0.0), 62.0, 0.30, Z=DeckZ - 0.005)
    for Index in range(7):
        SpotX = 148.0 + 10.33 * Index
        Stripe(Kit, '%s.Divider%d' % (Tag, Index + 1), 'DeckPaintWhite',
               (SpotX, -28.8), (0.0, 1.0), 4.4, 0.30, Z=DeckZ - 0.005)
    BuildTyreStack(Kit, Tag + '.EndA', (146.0, -23.4, DeckZ), Weld=Weld)
    BuildTyreStack(Kit, Tag + '.EndB', (216.0, -23.4, DeckZ), Weld=Weld)
    for Index in range(5):
        BuildCone(Kit, '%s.EntryCone%d' % (Tag, Index + 1),
                  (128.0 + 7.0 * Index, -19.5 - 0.85 * Index, DeckZ), Weld=Weld)
    if Weld:
        Kit.Weld('%s.*' % Tag)


def BuildCornerFurniture(Kit, Prefix, Weld=True):
    """📝 Tyre stacks on the outside of the high-turn samples, a barrier arc guarding the stern hairpin,
       floodlight masts, marshal posts and distance boards at the braking zones."""
    Samples, _Lap = TrackSamples()
    StackIndex = 0
    for Index, (X, Y, Heading, Turn) in enumerate(Samples):
        if abs(Turn) > 0.055 and Index % 3 == 0:
            Direction = Yaw(Heading)
            Side = (-Direction[1], Direction[0])
            Sign = -1.0 if Turn > 0 else 1.0     # outside of the corner
            Spot = (X + Sign * (TrackWidth / 2 + 2.4) * Side[0],
                    Y + Sign * (TrackWidth / 2 + 2.4) * Side[1])
            if -36.0 < Spot[1] < 52.0 and 4.0 < Spot[0] < 326.0:
                BuildTyreStack(Kit, '%sTrack.Stack%02d' % (Prefix, StackIndex + 1),
                               (Spot[0], Spot[1], DeckZ), PaintedTop=(StackIndex % 2 == 0), Weld=Weld)
                StackIndex += 1
    #-- barrier arc outside the stern hairpin
    for Index in range(11):
        Angle = math.radians(-115.0 + 17.0 * Index)
        SpotX = 18.0 + 24.0 * math.cos(Angle)
        SpotY = 17.0 + 24.0 * math.sin(Angle)
        Heading = Angle + math.pi / 2
        PlanSlab(Kit, '%sTrack.Barrier%02d' % (Prefix, Index + 1),
                 'KerbRed' if Index % 2 == 0 else 'DeckPaintWhite',
                 (SpotX, SpotY, DeckZ + 0.48), Yaw(Heading), 7.4, 0.45, 0.96, 0.04)
    BuildFloodMast(Kit, '%sTrack.Flood1' % Prefix, (58.0, -34.0, DeckZ), (0.7, 0.7), Weld=Weld)
    BuildFloodMast(Kit, '%sTrack.Flood2' % Prefix, (302.0, -31.0, DeckZ), (-0.7, 0.7), Weld=Weld)
    BuildFloodMast(Kit, '%sTrack.Flood3' % Prefix, (302.0, 33.0, DeckZ), (-0.7, -0.7), Weld=Weld)
    BuildFloodMast(Kit, '%sTrack.Flood4' % Prefix, (52.0, 47.0, DeckZ), (0.7, -0.7), Weld=Weld)
    BuildMarshalPost(Kit, '%sTrack.Marshal1' % Prefix, (292.0, -27.0, DeckZ), math.radians(50.0), Weld=Weld)
    BuildMarshalPost(Kit, '%sTrack.Marshal2' % Prefix, (34.0, -8.0, DeckZ), math.radians(140.0), Weld=Weld)
    BuildMarshalPost(Kit, '%sTrack.Marshal3' % Prefix, (196.0, 31.0, DeckZ), math.radians(-95.0), Weld=Weld)
    BuildMarshalPost(Kit, '%sTrack.Marshal4' % Prefix, (118.0, -27.0, DeckZ), math.radians(85.0), Weld=Weld)
    BuildDistanceBoard(Kit, '%sTrack.Board1' % Prefix, (264.0, -24.8, DeckZ), 0.0, Weld=Weld)
    BuildDistanceBoard(Kit, '%sTrack.Board2' % Prefix, (96.0, 40.5, DeckZ), math.radians(170.0), Weld=Weld)
    BuildDistanceBoard(Kit, '%sTrack.Board3' % Prefix, (168.0, 27.5, DeckZ), math.radians(180.0), Weld=Weld)


def BuildDeckCargo(Kit, Prefix, Weld=True):
    """Crates, barrels and a pallet by the starboard-aft elevator: the freight that shares a flight deck with
       the racing, kept clear of the circuit."""
    Tag = '%sTrack.Cargo' % Prefix
    PlanSlab(Kit, Tag + '.Pallet', 'CradleTimber', (156.0, -31.0, DeckZ + 0.07), (1.0, 0.0), 2.6, 2.2, 0.14, 0.02)
    PlanSlab(Kit, Tag + '.Crate1', 'OliveDrab', (155.4, -31.3, DeckZ + 0.74), (1.0, 0.0), 1.7, 1.5, 1.2, 0.04)
    PlanSlab(Kit, Tag + '.Crate2', 'ContainerOxide', (155.6, -31.1, DeckZ + 1.86), (1.0, 0.0), 1.4, 1.3, 1.1, 0.04)
    PlanSlab(Kit, Tag + '.Crate3', 'OliveDrab', (159.4, -31.4, DeckZ + 0.45), (1.0, 0.0), 1.5, 1.4, 0.9, 0.04)
    for Index, (SpotX, Lane) in enumerate(((152.5, -28.6), (153.6, -28.4), (152.9, -27.5), (159.2, -28.8))):
        Barrel(Kit, '%s.Barrel%d' % (Tag, Index + 1), 'ContainerBlue', (SpotX, Lane, DeckZ + 0.45),
               (0.0, 0.0, 1.0), 0.30, 0.90, Segments=16)
        Barrel(Kit, '%s.BarrelRim%d' % (Tag, Index + 1), 'ContainerBlue', (SpotX, Lane, DeckZ + 0.68),
               (0.0, 0.0, 1.0), 0.315, 0.07, Segments=16)
    if Weld:
        Kit.Weld('%s.*' % Tag)


#------------------------------------------------------------------------------------------------------------------------
#                                                      VEHICLE HELPERS
#------------------------------------------------------------------------------------------------------------------------

def ShiftLoop(Loop, Dz):
    """Lift every point (and arc centre) of a loop by Dz along loop-x, which is world up in a plan loft."""
    Raised = []
    for Kind, Centre, Point, Clockwise in Loop:
        NewCentre = None if Centre is None else (Centre[0] + Dz, Centre[1])
        Raised.append((Kind, NewCentre, (Point[0] + Dz, Point[1]), Clockwise))
    return Raised


def PlanLoftZ(Kit, Caption, Material, Centre, Heading, Sections, ArcSegments=6):
    """📝 A loft along a plan heading whose sections carry their own centre heights: each section is
       (Forward, WidthAcross, Tall, CentreHeightAboveGround), so a nose can sit low and a canopy high in the
       same loft. `Centre` is the ground point under the vehicle origin."""
    Frame_ = FrameAt(Centre, (Heading[0], Heading[1], 0.0), (0.0, 0.0, 1.0))
    Built = []
    for Forward, Width, Tall, Rise in Sections:
        Loop = ShiftLoop(RoundedRectangle(Tall, Width, 0.42 * min(Tall, Width)), Rise)
        Built.append((Loop, Forward))
    return Kit.Loft(Caption, Material, Frame_, Built, ArcSegments=ArcSegments)


def WheelSet(Kit, Tag, Centre, Heading, Radius, Width, BoreRim=True):
    """One tyre and rim disc, centred on `Centre`, axle across the heading. Returns the tyre record."""
    P = Place(Centre, Heading)
    Axis2 = P.Direction(0.0, 1.0)
    Axis = (Axis2[0], Axis2[1], 0.0)
    WidthVal = getattr(Width, 'Value', Width)
    Tyre = BoundBarrel(Kit, '%s.Tyre' % Tag, 'TyreRubber', Centre, Axis, Radius, Width, Segments=22)
    if BoreRim:
        Barrel(Kit, '%s.Rim' % Tag, 'MachinedAlloy', Centre, Axis,
               0.60 * Radius, WidthVal + 0.016, Segments=18)
        Barrel(Kit, '%s.Nut' % Tag, 'JetDarkGrey', Centre, Axis,
               0.20 * Radius, WidthVal + 0.12, Segments=10)
    return Tyre


#------------------------------------------------------------------------------------------------------------------------
#                                                      GT RACE CAR
#------------------------------------------------------------------------------------------------------------------------

def BuildRaceCar(Kit, Tag, Centre, Heading, Livery, Rig=False, Weld=True, TyreParam=None, SplitterParam=None):
    """📝 A GT-class race car on published proportions: 4.9 m long over splitter and wing, 2.0 m wide, 1.28 m
       tall, 2.9 m wheelbase, slicks 0.335/0.35 m radius. The body is a seven-station loft, the greenhouse a
       second loft under a roof panel, with splitter, dive planes, swan-neck rear wing, diffuser with fins,
       centre-lock wheel discs and a light bar. Standalone it is rigged: steered front wheels carrying spinning
       wheel joints, driven by a rolling-road clip."""
    P = Place(Centre, Heading)
    Forward = P.Direction(1.0, 0.0)
    Body = [(2.42, 1.80, 0.36, 0.30), (2.05, 1.96, 0.52, 0.38), (1.45, 2.00, 0.78, 0.52),
            (0.60, 1.94, 0.88, 0.56), (-0.70, 1.98, 0.92, 0.58), (-1.90, 2.00, 0.90, 0.60),
            (-2.38, 1.92, 0.82, 0.62)]
    PlanLoftZ(Kit, '%s.Body' % Tag, Livery, Centre, Forward, Body, ArcSegments=5)
    Cabin = [(1.05, 1.28, 0.50, 0.99), (0.45, 1.50, 0.56, 1.00), (-0.55, 1.48, 0.54, 0.99),
             (-1.15, 1.20, 0.42, 0.94)]
    PlanLoftZ(Kit, '%s.Cabin' % Tag, 'CarGlassDark', Centre, Forward, Cabin, ArcSegments=5)
    PlanSlab(Kit, '%s.Roof' % Tag, Livery, P(-0.05, 0.0, 1.26), Forward, 1.45, 1.24, 0.06, 0.03)
    PlanSlab(Kit, '%s.RoofStripe' % Tag, 'RaceLiveryWhite', P(-0.05, 0.0, 1.32), Forward, 1.55, 0.34, 0.03, 0.01)
    PlanSlab(Kit, '%s.RoofScoop' % Tag, Livery, P(0.42, 0.0, 1.34), Forward, 0.48, 0.36, 0.13, 0.03)
    PlanSlab(Kit, '%s.ScoopMouth' % Tag, 'JetDarkGrey', P(0.65, 0.0, 1.34), Forward, 0.06, 0.28, 0.08, 0.01)
    SplitterW = SplitterParam * 1.0 if SplitterParam is not None else 1.86
    PlanSlab(Kit, '%s.Splitter' % Tag, 'CarbonFibre', P(2.32, 0.0, 0.11), Forward, 0.90, SplitterW, 0.05, 0.01)
    PlanSlab(Kit, '%s.Grille' % Tag, 'JetDarkGrey', P(2.42, 0.0, 0.30), Forward, 0.08, 1.00, 0.16, 0.01)
    for Label, Sign in (('L', 1.0), ('R', -1.0)):
        PlanSlab(Kit, '%s.DivePlane%s' % (Tag, Label), 'CarbonFibre', P(2.02, Sign * 0.96, 0.47),
                 Forward, 0.26, 0.30, 0.03, 0.01)
        PlanSlab(Kit, '%s.Headlight%s' % (Tag, Label), 'LampEmissive', P(2.02, Sign * 0.52, 0.60),
                 Forward, 0.46, 0.34, 0.035, 0.01)
        PlanSlab(Kit, '%s.Mirror%s' % (Tag, Label), 'CarbonFibre', P(1.02, Sign * 1.00, 1.04),
                 Forward, 0.18, 0.24, 0.11, 0.02)
        PlanSlab(Kit, '%s.MirrorStalk%s' % (Tag, Label), 'CarbonFibre', P(1.02, Sign * 0.82, 0.97),
                 Forward, 0.07, 0.36, 0.07, 0.01)
        PlanSlab(Kit, '%s.NumberPanel%s' % (Tag, Label), 'RaceLiveryWhite', P(0.55, Sign * 0.985, 0.62),
                 Forward, 0.85, 0.045, 0.55, 0.01)
    #-- rear wing on swan-neck posts, endplates, gurney flap, diffuser and fins
    PlanSlab(Kit, '%s.Wing' % Tag, 'CarbonFibre', P(-2.44, 0.0, 1.24), Forward, 0.44, 1.88, 0.055, 0.01)
    PlanSlab(Kit, '%s.Gurney' % Tag, 'CarbonFibre', P(-2.65, 0.0, 1.28), Forward, 0.045, 1.88, 0.10, 0.005)
    for Label, Sign in (('L', 1.0), ('R', -1.0)):
        PlanSlab(Kit, '%s.Endplate%s' % (Tag, Label), Livery, P(-2.44, Sign * 0.95, 1.22),
                 Forward, 0.58, 0.05, 0.30, 0.01)
        PlanSlab(Kit, '%s.WingPost%s' % (Tag, Label), 'CarbonFibre', P(-2.30, Sign * 0.30, 1.10),
                 Forward, 0.30, 0.09, 0.34, 0.01)
    PlanSlab(Kit, '%s.Diffuser' % Tag, 'JetDarkGrey', P(-2.28, 0.0, 0.17), Forward, 0.58, 1.52, 0.05, 0.01)
    for Index, Lane in enumerate((-0.58, -0.20, 0.20, 0.58)):
        PlanSlab(Kit, '%s.DiffuserFin%d' % (Tag, Index + 1), 'JetDarkGrey', P(-2.30, Lane, 0.19),
                 Forward, 0.52, 0.04, 0.24, 0.005)
    PlanSlab(Kit, '%s.TailLight' % Tag, 'SignalRedLight', P(-2.40, 0.0, 0.92), Forward, 0.06, 1.60, 0.10, 0.01)
    for Index, Lane in enumerate((-0.20, 0.20)):
        Barrel(Kit, '%s.Exhaust%d' % (Tag, Index + 1), 'ExhaustMetal', P(-2.44, Lane, 0.36),
               (-Forward[0], -Forward[1], 0.0), 0.052, 0.20, Segments=12)
    #-- wheels: steered fronts on their own joints when rigged, spinners everywhere
    RearWidth = TyreParam * 1.0 if TyreParam is not None else 0.34
    Spots = (('FL', 1.45, 0.94, 0.335, 0.31), ('FR', 1.45, -0.94, 0.335, 0.31),
             ('RL', -1.55, 0.96, 0.350, RearWidth), ('RR', -1.55, -0.96, 0.350, RearWidth))
    for Label, SpotX, Lane, Radius, Width in Spots:
        CentreWheel = P(SpotX, Lane, Radius)
        if Rig:
            if Label in ('FL', 'FR'):
                Steer = 'Steer' + Label[1]
                Kit.Joint(Steer, (CentreWheel[0], CentreWheel[1], Centre[2] + 0.30), (0.0, 0.0, 1.0),
                          None, 'Revolute', (-35.0, 35.0), 'front steering upright')
                WheelJoint = 'Wheel' + Label
                Kit.Joint(WheelJoint, CentreWheel, (0.0, 1.0, 0.0), Steer, 'Revolute', (-2000.0, 2000.0),
                          'front wheel')
                with Kit.On(WheelJoint):
                    WheelSet(Kit, '%s.%s' % (Tag, Label), CentreWheel, Heading, Radius, Width)
            else:
                WheelJoint = 'Wheel' + Label
                Kit.Joint(WheelJoint, CentreWheel, (0.0, 1.0, 0.0), None, 'Revolute', (-2000.0, 2000.0),
                          'rear wheel')
                with Kit.On(WheelJoint):
                    WheelSet(Kit, '%s.%s' % (Tag, Label), CentreWheel, Heading, Radius, Width)
        else:
            WheelSet(Kit, '%s.%s' % (Tag, Label), CentreWheel, Heading, Radius, Width)
    if Weld:
        Kit.Weld('%s.*' % Tag)
    return Tag


#------------------------------------------------------------------------------------------------------------------------
#                                                      CARRIER FIGHTER JET
#------------------------------------------------------------------------------------------------------------------------

def FinFrame(Origin, Forward, SideSign):
    """📝 The frame of one canted vertical tail: x forward, y up-and-outboard at 18 degrees, z across the fin.
       The loop is drawn in (forward, up) so the fin profile reads the same from either side."""
    XAxis = (Forward[0], Forward[1], 0.0)
    Outboard = (-Forward[1] * SideSign, Forward[0] * SideSign, 0.0)
    Cant = math.radians(18.0)
    YAxis = (Outboard[0] * math.sin(Cant), Outboard[1] * math.sin(Cant), math.cos(Cant))
    ZAxis = (XAxis[1] * YAxis[2] - XAxis[2] * YAxis[1],
             XAxis[2] * YAxis[0] - XAxis[0] * YAxis[2],
             XAxis[0] * YAxis[1] - XAxis[1] * YAxis[0])
    return Frame(Origin, XAxis, YAxis, ZAxis)


def BuildJet(Kit, Tag, Centre, Heading, Weld=True, IntakeParam=None, PitotParam=None):
    """📝 A carrier fighter at rest with wings folded: an 18.3 m fuselage lofted through nine stations, bubble
       canopy, wedge intakes, LERX strakes, inner wing stubs with the outer panels folded back along the
       fuselage, canted twin tails with painted tips, twin nozzles, centreline tank, tricycle gear with doors
       and a tail hook. Folded, the aircraft is barely wider than its own fuselage — which is the whole point
       of the fold on a crowded deck."""
    P = Place(Centre, Heading)
    Forward = P.Direction(1.0, 0.0)
    Fuselage = [(9.15, 0.55, 0.55, 2.52), (8.20, 1.25, 1.05, 2.48), (6.60, 1.65, 1.45, 2.44),
                (4.60, 1.95, 1.78, 2.38), (2.20, 2.95, 1.95, 2.28), (-0.50, 3.00, 1.88, 2.24),
                (-3.50, 2.80, 1.75, 2.25), (-6.50, 2.45, 1.55, 2.30), (-9.15, 2.10, 1.28, 2.34)]
    PlanLoftZ(Kit, '%s.Fuselage' % Tag, 'JetGrey', Centre, Forward, Fuselage, ArcSegments=6)
    Canopy = [(6.40, 0.95, 0.75, 3.45), (5.20, 1.25, 0.95, 3.50), (3.60, 1.30, 0.90, 3.48),
              (2.60, 1.05, 0.65, 3.38)]
    PlanLoftZ(Kit, '%s.Canopy' % Tag, 'CarGlassDark', Centre, Forward, Canopy, ArcSegments=6)
    Tank = [(2.20, 0.85, 0.85, 1.15), (-1.00, 0.95, 0.95, 1.12), (-4.40, 0.60, 0.60, 1.20)]
    PlanLoftZ(Kit, '%s.CentreTank' % Tag, 'JetGrey', Centre, Forward, Tank, ArcSegments=6)
    IntakeW = IntakeParam * 1.0 if IntakeParam is not None else 0.85
    PitotLen = PitotParam.Bound(1.0, 0.60) if PitotParam is not None else 1.50
    for Label, Sign in (('L', 1.0), ('R', -1.0)):
        PlanSlab(Kit, '%s.Intake%s' % (Tag, Label), 'JetGrey', P(0.80, Sign * 1.42, 1.82),
                 Forward, 3.20, IntakeW, 1.35, 0.16)
        PlanSlab(Kit, '%s.IntakeMouth%s' % (Tag, Label), 'JetDarkGrey', P(2.42, Sign * 1.42, 1.82),
                 Forward, 0.08, getattr(IntakeW, 'Value', IntakeW) - 0.12, 1.26, 0.02)
        SweepIn = P.Direction(1.0, -Sign * 0.22)
        PlanSlab(Kit, '%s.Lerx%s' % (Tag, Label), 'JetGrey', P(0.55, Sign * 1.78, 2.86),
                 SweepIn, 4.60, 1.25, 0.09, 0.03)
        WingHead = P.Direction(1.0, -Sign * 0.30)
        PlanSlab(Kit, '%s.WingStub%s' % (Tag, Label), 'JetGrey', P(-1.55, Sign * 2.05, 2.48),
                 WingHead, 3.10, 1.45, 0.15, 0.03)
        PlanSlab(Kit, '%s.WingFold%s' % (Tag, Label), 'JetGrey', P(-3.55, Sign * 1.82, 2.36),
                 P.Direction(1.0, Sign * 0.06), 5.40, 0.55, 0.15, 0.03)
        PlanSlab(Kit, '%s.FoldFairing%s' % (Tag, Label), 'JetDarkGrey', P(-1.25, Sign * 1.95, 2.44),
                 Forward, 1.50, 0.75, 0.52, 0.08)
        StabHead = P.Direction(1.0, -Sign * 0.55)
        PlanSlab(Kit, '%s.Stab%s' % (Tag, Label), 'JetGrey', P(-7.55, Sign * 1.82, 2.42),
                 StabHead, 1.90, 1.98, 0.12, 0.03)
        PlanSlab(Kit, '%s.StabRoot%s' % (Tag, Label), 'JetGrey', P(-7.55, Sign * 1.28, 2.42),
                 Forward, 2.05, 0.62, 0.36, 0.05)
        #-- canted twin tail with a painted tip cap proud of both faces
        FinOrigin = P(-4.20, Sign * 1.02, 2.82)
        PlanSlab(Kit, '%s.FinRoot%s' % (Tag, Label), 'JetGrey', P(-6.30, Sign * 1.06, 2.98),
                 Forward, 4.90, 0.52, 0.42, 0.06)
        FinFrame_ = FinFrame(FinOrigin, Forward, Sign)
        FinLoop = Outline([(0.60, 0.0), (-3.80, 0.12), (-4.45, 1.72), (-3.55, 1.86),
                           (-0.70, 1.18), (0.55, 0.55)])
        Kit.Profile('%s.Fin%s' % (Tag, Label), 'JetGrey', FinFrame_, FinLoop, 0.16, ArcSegments=2)
        TipLoop = Outline([(-4.45, 1.72), (-3.55, 1.86), (-3.30, 1.42), (-4.18, 1.28)])
        Kit.Profile('%s.FinTip%s' % (Tag, Label), 'RaceCarBlue', FinFrame_, TipLoop, 0.205, ArcSegments=2)
        #-- nozzle and dark tailpipe face
        Barrel(Kit, '%s.Nozzle%s' % (Tag, Label), 'ExhaustMetal', P(-9.05, Sign * 0.62, 2.35),
               (-Forward[0], -Forward[1], 0.0), 0.52, 0.75, Segments=16)
        Barrel(Kit, '%s.Tailpipe%s' % (Tag, Label), 'JetDarkGrey', P(-9.40, Sign * 0.62, 2.35),
               (-Forward[0], -Forward[1], 0.0), 0.40, 0.10, Segments=16)
        #-- main gear: raked strut, single wheel, door
        PlanSlab(Kit, '%s.GearStub%s' % (Tag, Label), 'JetGrey', P(-1.62, Sign * 1.48, 1.85),
                 Forward, 1.50, 0.62, 0.95, 0.08)
        Casting(Kit, '%s.GearLeg%s' % (Tag, Label), 'MachinedAlloy', P(-1.55, Sign * 1.42, 1.55),
                P(-1.85, Sign * 1.58, 0.58), (0.17, 0.17), (0.15, 0.15), 0.03)
        WheelSet(Kit, '%s.MainWheel%s' % (Tag, Label), P(-1.85, Sign * 1.60, 0.56), Heading, 0.56, 0.34)
        PlanSlab(Kit, '%s.GearDoor%s' % (Tag, Label), 'JetGrey', P(-1.80, Sign * 1.34, 1.02),
                 Forward, 1.45, 0.045, 0.95, 0.01)
    #-- nose gear: strut and twin wheels
    Shaft(Kit, '%s.NoseStrut' % Tag, 'MachinedAlloy', P(6.80, 0.0, 1.95), (0.0, 0.0, -1.0), 0.09, 1.55, Segments=12)
    for Label, Lane in (('L', 0.14), ('R', -0.14)):
        WheelSet(Kit, '%s.NoseWheel%s' % (Tag, Label), P(6.80, Lane, 0.30), Heading, 0.30, 0.15)
    Shaft(Kit, '%s.Pitot' % Tag, 'MachinedAlloy', P(8.55, 0.0, 2.55),
          (Forward[0], Forward[1], 0.0), 0.025, PitotLen, Segments=10)
    Barrel(Kit, '%s.PitotCollar' % Tag, 'MachinedAlloy', P(9.17, 0.0, 2.55),
           (Forward[0], Forward[1], 0.0), 0.065, 0.16, Segments=12)
    PlanSlab(Kit, '%s.Hook' % Tag, 'CatTrackSteel', P(-8.05, 0.0, 1.60), Forward, 1.85, 0.13, 0.30, 0.02)
    if Weld:
        Kit.Weld('%s.*' % Tag)
    return Tag


#------------------------------------------------------------------------------------------------------------------------
#                                                      DECK HELICOPTER
#------------------------------------------------------------------------------------------------------------------------

def BuildHelicopter(Kit, Tag, Centre, Heading, Rig=False, Weld=True, BladeParam=None):
    """📝 A shipborne helicopter parked with rotors still: cabin loft tapering into the tail boom, glazed
       cockpit, engine deck with side exhausts, four-blade main rotor on its mast, tail fin with a two-blade
       tail rotor, sensor ball under the nose, rescue hoist on the starboard side and wheeled gear. Rigged
       standalone, the main and tail rotors spin on their shafts in a ground-run clip."""
    P = Place(Centre, Heading)
    Forward = P.Direction(1.0, 0.0)
    Cabin = [(5.20, 1.60, 1.50, 2.00), (3.80, 2.30, 2.00, 2.05), (1.00, 2.45, 2.15, 2.05),
             (-2.50, 2.35, 2.00, 2.10), (-5.00, 1.90, 1.70, 2.20), (-6.80, 1.20, 1.20, 2.35),
             (-9.80, 0.55, 0.70, 2.55)]
    PlanLoftZ(Kit, '%s.Cabin' % Tag, 'HeliGrey', Centre, Forward, Cabin, ArcSegments=6)
    Glass = [(5.20, 1.50, 1.10, 2.35), (4.20, 2.00, 1.30, 2.30), (3.20, 2.15, 1.20, 2.25)]
    PlanLoftZ(Kit, '%s.CockpitGlass' % Tag, 'CarGlassDark', Centre, Forward, Glass, ArcSegments=6)
    PlanSlab(Kit, '%s.EngineDeck' % Tag, 'JetDarkGrey', P(-0.80, 0.0, 3.32), Forward, 3.40, 1.70, 0.55, 0.12)
    for Label, Sign in (('L', 1.0), ('R', -1.0)):
        ExhaustAxis = P.Direction(-1.0, Sign * 0.45)
        Barrel(Kit, '%s.Exhaust%s' % (Tag, Label), 'ExhaustMetal', P(-2.20, Sign * 0.90, 3.18),
               (ExhaustAxis[0], ExhaustAxis[1], 0.0), 0.17, 0.70, Segments=12)
        PlanSlab(Kit, '%s.Sponson%s' % (Tag, Label), 'HeliGrey', P(-1.20, Sign * 1.38, 1.32),
                 Forward, 3.20, 0.55, 0.72, 0.10)
    Kit.Revolve('%s.SensorBall' % Tag, 'ScreenPanel',
                FrameAt(P(4.80, 0.0, 1.28), (0.0, 0.0, 1.0)), DomeProfile(0.42), Segments=16)
    PlanSlab(Kit, '%s.TailFin' % Tag, 'HeliGrey', P(-9.35, 0.0, 2.95), Forward, 1.55, 0.13, 1.55, 0.03)
    #-- main rotor
    MastTop = P(-0.60, 0.0, 3.85)
    Barrel(Kit, '%s.RotorMast' % Tag, 'JetDarkGrey', MastTop, (0.0, 0.0, 1.0), 0.21, 0.75, Segments=14)
    BladeLen = BladeParam.Value if BladeParam is not None else 7.6
    BladeDim = BladeParam * 1.0 if BladeParam is not None else BladeLen
    RotorCentre = P(-0.60, 0.0, 4.30)
    if Rig:
        Kit.Joint('MainRotor', RotorCentre, (0.0, 0.0, 1.0), None, 'Revolute', (-9000.0, 9000.0),
                  'the main rotor head')
        RotorScope = Kit.On('MainRotor')
    else:
        RotorScope = Kit.On(None)
    with RotorScope:
        Barrel(Kit, '%s.RotorHub' % Tag, 'JetDarkGrey', RotorCentre, (0.0, 0.0, 1.0), 0.46, 0.30, Segments=16)
        for Index in range(4):
            Angle = math.radians(20.0 + 90.0 * Index)
            BladeDir = (math.cos(Angle), math.sin(Angle))
            BladeCentre = P(-0.60 + BladeDir[0] * (0.30 + BladeLen / 2),
                            BladeDir[1] * (0.30 + BladeLen / 2), 4.34)
            PlanSlab(Kit, '%s.Blade%d' % (Tag, Index + 1), 'JetDarkGrey', BladeCentre,
                     P.Direction(BladeDir[0], BladeDir[1]), BladeDim, 0.34, 0.055, 0.01)
    #-- tail rotor on the fin
    TailCentre = P(-9.45, 0.16, 3.15)
    if Rig:
        Kit.Joint('TailRotor', TailCentre, (0.0, 1.0, 0.0), None, 'Revolute', (-30000.0, 30000.0),
                  'the tail rotor')
        TailScope = Kit.On('TailRotor')
    else:
        TailScope = Kit.On(None)
    with TailScope:
        Barrel(Kit, '%s.TailHub' % Tag, 'JetDarkGrey', TailCentre, (0.0, 1.0, 0.0), 0.17, 0.36, Segments=12)
        TailBlade = PlanSlab(Kit, '%s.TailBlade' % Tag, 'JetDarkGrey',
                             (TailCentre[0], TailCentre[1] + 0.18, TailCentre[2] + 1.28),
                             Forward, 0.30, 0.06, 2.55, 0.01)
        Kit.Radial(TailBlade, 2, TailCentre, (0.0, 1.0, 0.0))
    #-- gear and hoist
    for Label, Lane in (('L', 0.52), ('R', -0.52)):
        WheelSet(Kit, '%s.NoseWheel%s' % (Tag, Label), P(3.60, Lane, 0.35), Heading, 0.35, 0.22)
        Casting(Kit, '%s.NoseStrut%s' % (Tag, Label), 'MachinedAlloy', P(3.60, Lane * 0.72, 1.38),
                P(3.60, Lane, 0.42), (0.13, 0.13), (0.11, 0.11), 0.03)
    Shaft(Kit, '%s.NoseAxle' % Tag, 'JetDarkGrey', P(3.60, -0.52, 0.35), P.Direction(0.0, 1.0) + (0.0,),
          0.05, 1.04, Segments=10)
    for Label, Sign in (('L', 1.0), ('R', -1.0)):
        Casting(Kit, '%s.GearLeg%s' % (Tag, Label), 'MachinedAlloy', P(-1.60, Sign * 1.30, 1.30),
                P(-1.60, Sign * 1.42, 0.45), (0.15, 0.15), (0.13, 0.13), 0.03)
        WheelSet(Kit, '%s.MainWheel%s' % (Tag, Label), P(-1.60, Sign * 1.45, 0.42), Heading, 0.42, 0.28)
    Casting(Kit, '%s.HoistArm' % Tag, 'CraneYellow', P(0.82, -0.78, 3.35), P(2.65, -2.05, 3.10),
            (0.14, 0.14), (0.12, 0.12), 0.03)
    Shaft(Kit, '%s.HoistCable' % Tag, 'WireRope', P(2.65, -2.05, 3.08), (0.0, 0.0, -1.0), 0.025, 1.15, Segments=8)
    if Weld:
        Kit.Weld('%s.*' % Tag)
    return Tag


#------------------------------------------------------------------------------------------------------------------------
#                                                      DECK TOW TRACTOR
#------------------------------------------------------------------------------------------------------------------------

def BuildTractor(Kit, Tag, Centre, Heading, Rig=False, Weld=True, RearTyreParam=None, TowBarParam=None):
    """📝 A flight-deck tow tractor: low yellow body, open glazed cab on four posts, roof beacon, fenders over
       the wheels, a converging tow bar with hitch pin, exhaust stack and headlights. Rigged standalone with
       spinning wheels and steering fronts for a tow-away clip."""
    P = Place(Centre, Heading)
    Forward = P.Direction(1.0, 0.0)
    Body = [(1.80, 1.70, 0.75, 0.85), (1.20, 1.80, 0.85, 0.88), (0.20, 1.80, 0.90, 0.90),
            (-1.20, 1.75, 0.90, 0.90), (-1.80, 1.65, 0.80, 0.88)]
    PlanLoftZ(Kit, '%s.Body' % Tag, 'CraneYellow', Centre, Forward, Body, ArcSegments=5)
    for Label, SpotX, Lane in (('FL', 0.90, 0.78), ('FR', 0.90, -0.78), ('RL', -0.70, 0.78), ('RR', -0.70, -0.78)):
        PlanSlab(Kit, '%s.CabPost%s' % (Tag, Label), 'JetDarkGrey', P(SpotX, Lane, 1.80),
                 Forward, 0.10, 0.10, 1.30, 0.02)
    PlanSlab(Kit, '%s.CabRoof' % Tag, 'CraneYellow', P(0.10, 0.0, 2.44), Forward, 1.95, 1.78, 0.10, 0.03)
    PlanSlab(Kit, '%s.CabGlassFront' % Tag, 'CarGlassDark', P(0.93, 0.0, 1.95), Forward, 0.06, 1.55, 0.85, 0.01)
    PlanSlab(Kit, '%s.CabGlassRear' % Tag, 'CarGlassDark', P(-0.73, 0.0, 1.95), Forward, 0.06, 1.55, 0.85, 0.01)
    for Label, Sign in (('L', 1.0), ('R', -1.0)):
        PlanSlab(Kit, '%s.CabGlass%s' % (Tag, Label), 'CarGlassDark', P(0.10, Sign * 0.81, 1.95),
                 Forward, 1.55, 0.06, 0.85, 0.01)
        PlanSlab(Kit, '%s.FenderF%s' % (Tag, Label), 'JetDarkGrey', P(1.15, Sign * 0.84, 0.74),
                 Forward, 0.98, 0.36, 0.08, 0.02)
        PlanSlab(Kit, '%s.FenderR%s' % (Tag, Label), 'JetDarkGrey', P(-1.25, Sign * 0.85, 0.83),
                 Forward, 1.05, 0.38, 0.08, 0.02)
        PlanSlab(Kit, '%s.Headlight%s' % (Tag, Label), 'LampEmissive', P(1.82, Sign * 0.55, 0.95),
                 Forward, 0.07, 0.34, 0.20, 0.01)
    Barrel(Kit, '%s.BeaconBase' % Tag, 'JetDarkGrey', P(-0.55, 0.0, 2.52), (0.0, 0.0, 1.0), 0.11, 0.07, Segments=12)
    Barrel(Kit, '%s.Beacon' % Tag, 'WarningAmber', P(-0.55, 0.0, 2.62), (0.0, 0.0, 1.0), 0.09, 0.14, Segments=12)
    Barrel(Kit, '%s.ExhaustStack' % Tag, 'JetDarkGrey', P(-1.70, -0.68, 1.55), (0.0, 0.0, 1.0), 0.065, 1.15, Segments=10)
    TowLen = TowBarParam.Value if TowBarParam is not None else 1.30
    TowDim = TowBarParam * 1.0 if TowBarParam is not None else TowLen
    PlanSlab(Kit, '%s.TowBar' % Tag, 'JetDarkGrey', P(1.80 + TowLen / 2, 0.0, 0.42), Forward,
             TowDim, 0.13, 0.11, 0.02)
    for Label, Sign in (('L', 1.0), ('R', -1.0)):
        Casting(Kit, '%s.TowArm%s' % (Tag, Label), 'JetDarkGrey', P(1.75, Sign * 0.58, 0.45),
                P(2.15, Sign * 0.08, 0.42), (0.10, 0.10), (0.10, 0.10), 0.02)
    Barrel(Kit, '%s.Hitch' % Tag, 'CatTrackSteel', P(1.80 + TowLen - 0.05, 0.0, 0.50), (0.0, 0.0, 1.0),
           0.055, 0.30, Segments=10)
    RearWidth = RearTyreParam * 1.0 if RearTyreParam is not None else 0.26
    Spots = (('FL', 1.15, 0.84, 0.34, 0.24), ('FR', 1.15, -0.84, 0.34, 0.24),
             ('RL', -1.25, 0.86, 0.38, RearWidth), ('RR', -1.25, -0.86, 0.38, RearWidth))
    for Label, SpotX, Lane, Radius, Width in Spots:
        CentreWheel = P(SpotX, Lane, Radius)
        if Rig:
            if Label in ('FL', 'FR'):
                Steer = 'Steer' + Label[1]
                Kit.Joint(Steer, (CentreWheel[0], CentreWheel[1], Centre[2] + 0.26), (0.0, 0.0, 1.0),
                          None, 'Revolute', (-40.0, 40.0), 'steering knuckle')
                WheelJoint = 'Wheel' + Label
                Kit.Joint(WheelJoint, CentreWheel, (0.0, 1.0, 0.0), Steer, 'Revolute', (-2000.0, 2000.0),
                          'front wheel')
                with Kit.On(WheelJoint):
                    WheelSet(Kit, '%s.%s' % (Tag, Label), CentreWheel, Heading, Radius, Width)
            else:
                WheelJoint = 'Wheel' + Label
                Kit.Joint(WheelJoint, CentreWheel, (0.0, 1.0, 0.0), None, 'Revolute', (-2000.0, 2000.0),
                          'rear wheel')
                with Kit.On(WheelJoint):
                    WheelSet(Kit, '%s.%s' % (Tag, Label), CentreWheel, Heading, Radius, Width)
        else:
            WheelSet(Kit, '%s.%s' % (Tag, Label), CentreWheel, Heading, Radius, Width)
    if Weld:
        Kit.Weld('%s.*' % Tag)
    return Tag


#------------------------------------------------------------------------------------------------------------------------
#                                                      PART BUILDERS
#------------------------------------------------------------------------------------------------------------------------

def BuildAircraftCarrier():
    """📝 The carrier on its own, in flight-operations trim: deflectors down at rest, and a launch clip that
       raises all four jet blast deflectors together."""
    Kit = Part('AircraftCarrier', 'Aircraft Carrier',
               'Original-concept supercarrier · 332.5 m flight deck, 76.8 m deck width, 40.8 m waterline beam · '
               'angled deck to port with four arresting wires, four catapults with hinged jet blast deflectors, '
               'four deck-edge elevators, island with mast, yardarms and air-search faces, four screws and twin rudders',
               'A supercarrier at rest in flight-operations trim, angled deck aft to port, island on the starboard '
               'side, catapult tracks and arresting wires painted on a dark non-skid deck.')
    Jbd = Kit.Parameter('JbdPanelWidth', 7.5, 5.0, 9.0, 'width of each jet blast deflector panel')
    Yard = Kit.Parameter('MastYardLength', 17.0, 10.0, 24.0, 'span of the upper mast yardarm')
    BuildCarrier(Kit, '', True, JbdParam=Jbd, YardParam=Yard)
    Launch = Kit.Motion('Catapult Launch', 6.0, False, 'all four jet blast deflectors raised for launching')
    for Name in ('Cat1Jbd', 'Cat2Jbd', 'Cat3Jbd', 'Cat4Jbd'):
        Launch.Track(Name, [(0.0, 0.0), (1.5, 0.0), (4.0, -52.0), (6.0, -52.0)])
    Kit.Note('The deflectors are the only moving parts on the ship. Everything else — island, elevators, '
             'arresting gear — is fixed structure, so the launch clip is the one honest motion to declare.')
    return Kit


def BuildCarrierRaceCircuit():
    """📝 The hero assembly: the carrier with a full race circuit laid on its flight deck — asphalt ribbon,
       kerbing, chequered start line, grid slots, pit lane, gantry, tyre stacks, barriers, floodlights and
       marshal posts — with two GT cars on the grid, three folded-wing fighters and a helicopter parked clear
       of the track, and a tow tractor in the pit boxes."""
    Kit = Part('CarrierRaceCircuit', 'Carrier Race Circuit',
               'Race circuit on a supercarrier flight deck · 332.5 m deck carrying a closed asphalt circuit '
               'with bow sweeper, port-straight chicane, angled-deck run and stern hairpin, start gantry with '
               'five-lamp panel, pit lane and grid · two GT race cars, three folded-wing fighters, helicopter '
               'and tow tractor parked clear of the track',
               'A supercarrier flight deck turned into a race circuit: dark asphalt loop with red and white '
               'kerbs, a yellow start gantry over the grid, tyre stacks at the corners, jets parked on the '
               'port side and a helicopter on the stern spot.')
    Jbd = Kit.Parameter('JbdPanelWidth', 7.5, 5.0, 9.0, 'width of each jet blast deflector panel')
    Yard = Kit.Parameter('MastYardLength', 17.0, 10.0, 24.0, 'span of the upper mast yardarm')
    BuildCarrier(Kit, 'Ship.', False, JbdParam=Jbd, YardParam=Yard, WeldShip=False)
    Lap = BuildTrackSurface(Kit, '')
    BuildPitLane(Kit, '', Weld=False)
    BuildCornerFurniture(Kit, '', Weld=False)
    BuildDeckCargo(Kit, '', Weld=False)
    BuildGantry(Kit, 'Track.Gantry', (238.0, -16.0, DeckZ), (1.0, 0.0), Weld=False)
    BuildRaceCar(Kit, 'Track.CarRed', (230.0, -19.0, TrackTopZ), 0.0, 'RaceCarRed', Rig=False, Weld=False)
    BuildRaceCar(Kit, 'Track.CarBlue', (230.0, -13.0, TrackTopZ), 0.0, 'RaceCarBlue', Rig=False, Weld=False)
    BuildJet(Kit, 'Track.Jet1', (268.0, 31.0, DeckZ), 0.0, Weld=False)
    BuildJet(Kit, 'Track.Jet2', (238.0, 31.5, DeckZ), 0.0, Weld=False)
    BuildJet(Kit, 'Track.Jet3', (40.0, 45.0, DeckZ), math.atan2(0.176, -0.984), Weld=False)
    BuildHelicopter(Kit, 'Track.Heli', (38.0, -27.0, DeckZ), 0.0, Rig=False, Weld=False)
    BuildTractor(Kit, 'Track.Tractor', (172.0, -26.8, DeckZ), 0.15, Rig=False, Weld=False)
    Kit.Weld('Ship.*', 'Track.*')
    Kit.Note('One lap of the smoothed centreline measures %.0f m on a 12 m wide ribbon. The ship, the track '
             'and every parked vehicle are one welded assembly here because that is how the scene is placed: '
             'the standalone parts carry their own rigs and welds.' % Lap)
    return Kit


def BuildDeckRaceCar():
    """The GT race car on its own, rigged: steered front uprights carrying spinning wheels."""
    Kit = Part('DeckRaceCar', 'Deck Race Car',
               'GT-class race car · 4.90 m long over splitter and wing, 2.00 m wide, 1.28 m tall, 2.90 m '
               'wheelbase · lofted body and glasshouse, splitter, dive planes, swan-neck rear wing, diffuser, '
               'slicks on centre-lock discs',
               'A GT race car in racing red with a white roof stripe, standing on slicks with its front wheels '
               'turned slightly into the corner.')
    Tyre = Kit.Parameter('RearTyreWidth', 0.34, 0.26, 0.44, 'width of the rear slicks')
    Splitter = Kit.Parameter('FrontSplitterWidth', 1.86, 1.50, 2.10, 'width of the front splitter')
    BuildRaceCar(Kit, 'Car', (0.0, 0.0, 0.0), 0.0, 'RaceCarRed', Rig=True, Weld=True,
                 TyreParam=Tyre, SplitterParam=Splitter)
    Rolling = Kit.Motion('Rolling Road', 8.0, True, 'wheels turning on the rollers with the steering working')
    for Name in ('WheelFL', 'WheelFR', 'WheelRL', 'WheelRR'):
        Rolling.Track(Name, [(0.0, 0.0), (8.0, 1440.0)])
    for Name in ('SteerL', 'SteerR'):
        Rolling.Track(Name, [(0.0, 0.0), (2.0, 14.0), (4.0, -10.0), (6.0, 6.0), (8.0, 0.0)])
    Kit.Note('The car is authored at rest with its wheels straight; the clip is a rolling-road demonstration, '
             'the same convention the rest of the kit uses for spinning machinery.')
    return Kit


def BuildCarrierFighterJet():
    """The parked carrier fighter on its own, wings folded, gear down, centreline tank fitted."""
    Kit = Part('CarrierFighterJet', 'Carrier Fighter Jet',
               'Carrier-based fighter at rest, wings folded · 18.3 m long, 4.9 m to the tail tops · nine-station '
               'fuselage loft, bubble canopy, wedge intakes, LERX strakes, folded outer wing panels along the '
               'fuselage sides, canted twin tails, twin nozzles, centreline tank, tricycle gear',
               'A naval fighter parked on a flight deck with its outer wing panels folded back along the '
               'fuselage, canopy closed, intakes dark and gear chocked by its own weight.')
    Intake = Kit.Parameter('IntakeWidth', 0.85, 0.60, 1.10, 'width of each intake box')
    Pitot = Kit.Parameter('PitotLength', 0.90, 0.40, 1.60, 'length of the nose pitot probe')
    BuildJet(Kit, 'Jet', (0.0, 0.0, 0.0), 0.0, Weld=True, IntakeParam=Intake, PitotParam=Pitot)
    Kit.Note('Wings folded is the parked state that matters on a carrier deck: the span collapses from 13.6 m '
             'to little more than the fuselage width, and the fold fairings and hinge line are modelled rather '
             'than hidden.')
    return Kit


def BuildDeckTowTractor():
    """The flight-deck tow tractor on its own, rigged wheels and steering."""
    Kit = Part('DeckTowTractor', 'Deck Tow Tractor',
               'Flight-deck tow tractor · 3.6 m body with a converging tow bar, glazed cab on four posts, roof '
               'beacon, fenders, exhaust stack and headlights · rigged steering knuckles and spinning wheels',
               'A low yellow deck tug with an open glazed cab, tow bar reaching forward to its hitch pin and a '
               'amber beacon on the roof.')
    Tyre = Kit.Parameter('RearTyreWidth', 0.26, 0.20, 0.34, 'width of the rear tyres')
    TowBar = Kit.Parameter('TowBarLength', 1.30, 1.00, 1.80, 'length of the tow bar centre section')
    BuildTractor(Kit, 'Tractor', (0.0, 0.0, 0.0), 0.0, Rig=True, Weld=True,
                 RearTyreParam=Tyre, TowBarParam=TowBar)
    Tow = Kit.Motion('Tow Away', 8.0, True, 'tractor driving away with the steering working')
    for Name in ('WheelFL', 'WheelFR', 'WheelRL', 'WheelRR'):
        Tow.Track(Name, [(0.0, 0.0), (8.0, 1080.0)])
    for Name in ('SteerL', 'SteerR'):
        Tow.Track(Name, [(0.0, 0.0), (2.5, 18.0), (5.0, -14.0), (8.0, 0.0)])
    return Kit


def BuildDeckHelicopter():
    """The shipborne helicopter on its own, rotors rigged for a ground-run clip."""
    Kit = Part('DeckHelicopter', 'Deck Helicopter',
               'Shipborne helicopter at rest · 15 m cabin and boom loft, glazed cockpit, engine deck with side '
               'exhausts, four-blade main rotor, tail fin and two-blade tail rotor, sensor ball, rescue hoist, '
               'sponsons and wheeled gear',
               'A grey shipborne helicopter parked on a deck spot, main rotor blades at rest across the mast '
               'and the sensor ball under its nose.')
    Blade = Kit.Parameter('MainBladeLength', 7.6, 6.0, 9.0, 'length of each main rotor blade')
    BuildHelicopter(Kit, 'Heli', (0.0, 0.0, 0.0), 0.0, Rig=True, Weld=True, BladeParam=Blade)
    Run = Kit.Motion('Ground Run', 10.0, True, 'main and tail rotors turning at flight idle')
    Run.Track('MainRotor', [(0.0, 0.0), (10.0, 2880.0)])
    Run.Track('TailRotor', [(0.0, 0.0), (10.0, -13800.0)])
    Kit.Note('The tail rotor turns at 4.8 times main-rotor speed with the opposite sign, which is the gearing '
             'the real gearbox provides; the clip keeps that ratio honest.')
    return Kit


def BuildStartFinishGantry():
    """The start/finish gantry on its own: truss legs and beam, banner face and five-lamp start panel."""
    Kit = Part('StartFinishGantry', 'Start Finish Gantry',
               'Race start gantry · twin truss legs clear of a 12 m track, two-chord beam 6.5 m over the deck, '
               'chevron banner face and a five-lamp start-light panel facing the grid',
               'A yellow truss gantry spanning a race track, its banner striped black and red and its start '
               'lights hanging below the beam over the middle of the road.')
    Span = Kit.Parameter('BeamSpan', 17.4, 14.0, 21.0, 'span of the top beam across the track')
    BuildGantry(Kit, 'Gantry', (0.0, 0.0, 0.0), (1.0, 0.0), SpanParam=Span)
    Kit.Note('The legs stand 8.4 m either side of centre, clear of a 12 m wide circuit; the panel lamps are '
             'emissive geometry, so the sequence they show is the red phase a driver actually sees.')
    return Kit


CarrierRaceTrackBuilders = [
    BuildAircraftCarrier,
    BuildCarrierRaceCircuit,
    BuildDeckRaceCar,
    BuildCarrierFighterJet,
    BuildDeckTowTractor,
    BuildDeckHelicopter,
    BuildStartFinishGantry,
]



