#==========================================================================================================================================
#                                                        CHECKPOINTMECHA.PY
#==========================================================================================================================================
# Spider checkpoint study, authored in metres, Z up, with the weapon axis facing +X.
# The source is an original interpretation of the supplied reference images, not a copy of any one design.

from Assembly import Part
from Geometry import FloorFrame
from Parts.Armour import Antenna, GunTube, Headlamp
from Parts.Robots import Barrel, BoltRing, Casting, Conduit, Slab, Spindle

Sand = 'DesertSand'
Shade = 'DesertShadow'
Dark = 'RobotGraphite'
Steel = 'TrackSteel'


def MissilePod(Kit, Side):
    """Armoured missile canister, forward-facing with six individually recessed launch tubes."""
    Y = Side * 1.12
    Casting(Kit, 'PodShell%s' % Side, Sand, (-0.68, Y, 2.92), (0.64, Y, 2.92),
            (0.78, 0.74), (0.70, 0.70), Round=0.06)
    Barrel(Kit, 'PodFace%s' % Side, Dark, (0.68, Y, 2.92), (1, 0, 0), 0.49, 0.13, Segments=8)
    for Row in range(3):
        for Column in range(2):
            Centre = (0.76, Y + (Column - 0.5) * 0.27, 2.92 + (Row - 1) * 0.25)
            Barrel(Kit, 'LaunchRim%s%d%d' % (Side, Row, Column), Steel, Centre,
                   (1, 0, 0), 0.115, 0.075, Bore=0.082, Segments=20)
            Barrel(Kit, 'LaunchWell%s%d%d' % (Side, Row, Column), Dark,
                   (Centre[0] - 0.03, Centre[1], Centre[2]), (1, 0, 0), 0.081, 0.02, Segments=16)
    for Index in range(3):
        Slab(Kit, 'PodStrap%s%d' % (Side, Index), Shade, (-0.5 + Index * 0.47, Y, 3.31),
             0.10, 0.78, 0.05, 0.01)


def SpiderLeg(Kit, Label, Fore, Side):
    """Jointed splayed leg with a tapered casting, piston, layered plates and broad road foot."""
    Root = (Fore * 1.06, Side * 0.94, 1.94)
    Knee = (Fore * 1.98, Side * 2.00, 1.30)
    Foot = (Fore * 2.55, Side * 2.63, 0.22)
    Axis = (0, 1, 0)
    Barrel(Kit, Label + 'RootPin', Dark, Root, Axis, 0.32, 0.38, Segments=24)
    Kit.Joint(Label, Root, (0, 0, 1), Limits=(-7, 7), Note='Small bracing sweep; not a walking cycle')
    with Kit.On(Label):
        Barrel(Kit, Label + 'RootCollar', Steel, Root, Axis, 0.39, 0.44, Bore=0.325, Segments=24)
        Casting(Kit, Label + 'UpperCasting', Sand, Root, Knee, (0.66, 0.58), (0.49, 0.45), Round=0.07)
        Barrel(Kit, Label + 'Knee', Dark, Knee, Axis, 0.33, 0.54, Segments=24)
        Barrel(Kit, Label + 'KneeRim', Steel, Knee, Axis, 0.39, 0.57, Bore=0.335, Segments=24)
        Casting(Kit, Label + 'LowerCasting', Shade, Knee, Foot, (0.52, 0.47), (0.39, 0.38), Round=0.05)
        Casting(Kit, Label + 'Armour', Sand,
                (Fore * 2.08, Side * 2.14, 1.18), (Fore * 2.43, Side * 2.51, 0.40),
                (0.57, 0.53), (0.44, 0.45), Round=0.04)
        Casting(Kit, Label + 'Hydraulic', Steel,
                (Fore * 1.19, Side * 1.18, 1.73), (Fore * 2.27, Side * 2.29, 0.61),
                (0.13, 0.13), (0.10, 0.10), Round=0.02)
        Slab(Kit, Label + 'Foot', Dark, (Foot[0], Foot[1], 0.12), 0.92, 0.68, 0.24, 0.10)
        for Index in range(3):
            Slab(Kit, Label + 'Tread%d' % Index, Steel,
                 (Foot[0] + (Index - 1) * 0.25, Foot[1], 0.035), 0.14, 0.69, 0.07, 0.025)
        Conduit(Kit, Label + 'Power', [Root, (Fore * 1.35, Side * 1.25, 1.95),
                                       (Fore * 1.78, Side * 1.75, 1.45)], Radius=0.052, Rings=5)
        BoltRing(Kit, Label + 'Bolts', Steel, (Knee[0], Knee[1] + Side * 0.30, Knee[2]),
                 (0, Side, 0), 0.26, 8, Head=0.032, Thick=0.018)
    return Label


def BuildSpiderCheckpoint():
    Kit = Part('SpiderCheckpoint', 'Spider Checkpoint',
               'Heavy quadruped roadblock with traversing weapons and a slow bracing motion.',
               'SolidArc source and animated glTF mechanical study')
    # Main frame uses overlapping cast sections, armor, grilles, bolts and external mechanical fittings.
    Casting(Kit, 'ArmouredHull', Sand, (-1.35, 0, 1.95), (1.22, 0, 1.95),
            (1.65, 1.72), (1.20, 1.58), Round=0.13, Waist=(0.50, 1.92, 1.98))
    Casting(Kit, 'LowerHull', Dark, (-1.0, 0, 1.35), (1.05, 0, 1.35),
            (0.80, 1.18), (0.70, 1.15), Round=0.10)
    for Side in (-1, 1):
        Slab(Kit, 'Flank%s' % Side, Shade, (0, Side * 0.97, 1.98), 2.05, 0.13, 0.56, 0.04)
        for Index in range(6):
            Slab(Kit, 'Vent%s%d' % (Side, Index), Dark, (-0.75 + Index * 0.27, Side * 1.05, 2.00),
                 0.12, 0.06, 0.34, 0.015)
        Headlamp(Kit, 'Lamp%s' % Side, (1.18, Side * 0.49, 1.86), (1, 0, 0), 0.12)
        Antenna(Kit, 'Aerial%s' % Side, (-1.0, Side * 0.62, 2.60), 0.8)
    LegNames = []
    for Fore, FrontName in ((1, 'Front'), (-1, 'Rear')):
        for Side, SideName in ((1, 'Left'), (-1, 'Right')):
            LegNames.append(SpiderLeg(Kit, FrontName + SideName, Fore, Side))
    Barrel(Kit, 'TurretRace', Steel, (0, 0, 2.55), (0, 0, 1), 0.66, 0.16, Segments=32)
    Kit.Joint('Turret', (0, 0, 2.62), (0, 0, 1), Limits=(-38, 38), Note='Checkpoint scan')
    with Kit.On('Turret'):
        Casting(Kit, 'TurretShell', Sand, (-0.95, 0, 2.84), (0.85, 0, 2.84),
                (0.59, 1.26), (0.48, 1.05), Round=0.10)
        for Side in (-1, 1):
            MissilePod(Kit, Side)
        Barrel(Kit, 'OpticHousing', Dark, (0.90, 0, 2.91), (1, 0, 0), 0.22, 0.22, Segments=24)
        Barrel(Kit, 'OpticGlass', 'SensorGlass', (1.03, 0, 2.91), (1, 0, 0), 0.15, 0.04, Segments=24)
        Kit.Joint('Cannon', (0.72, 0, 2.50), (0, -1, 0), Parent='Turret', Limits=(-8, 12), Note='Gun elevation')
        with Kit.On('Cannon'):
            GunTube(Kit, 'Cannon', (0.72, 0, 2.50), 1.75, 0.11, Brake=True)
    Scan = Kit.Motion('Checkpoint Scan', 12.0, True, 'Traverse the turret, elevate the cannon and brace the legs.')
    Scan.Track('Turret', [(0, 0), (3, 30), (6, 30), (9, -30), (12, 0)])
    Scan.Track('Cannon', [(0, 0), (3, 6), (6, 2), (9, -4), (12, 0)])
    for Index, Name in enumerate(LegNames):
        Angle = 3 if Index % 2 else -3
        Scan.Track(Name, [(0, 0), (3, Angle), (6, 0), (9, -Angle), (12, 0)])
    Kit.Note('Reference-inspired asset study. No weapons, collisions, physics or AI are implemented by this mesh.')
    return Kit
