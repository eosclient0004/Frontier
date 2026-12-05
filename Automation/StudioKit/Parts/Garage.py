#==========================================================================================================================================
#                                                              GARAGE.PY
#==========================================================================================================================================
# 🔧 Garage and workshop equipment — the machines and furniture a working garage is dressed with, modelled from
#    manufacturer dimensions. Metres, Z up, +x forward (the way the tool points).
#
#      * CordlessDrill       — 18 V pistol-grip drill/driver (Bosch GSB 18V-65 class: 175 mm head length,
#                              209 mm tall on its pack, 13 mm keyless chuck), standing on its battery.
#      * HydraulicFloorJack  — 2-tonne low-profile trolley jack (445 mm chassis, Ø45 mm saddle, 127–330 mm lift).
#      * JackStandPair       — ratchet stands with serrated bars and toothed saddles.
#      * GasCylinderTrolley  — twin 50 L bottles (Ø229 mm × 1.45 m) on a dual cylinder cart with safety chains.
#      * RollingToolCabinet  — 36 × 18 in roll cabinet, six drawers, the top one open with tools laid out.
#      * Workbench           — 1.8 m heavy bench with a blue engineer's vice, drawer bank and lower shelf.
#      * TyreCarouselRack    — manual rotating carousel storing car tyres upright on pegged tiers.
#      * HighBayLight        — finned UFO LED high-bay pendant for the workshop ceiling.
#
#    Every mechanism that moves on the real thing gets a live parameter here too: bit length, saddle height,
#    stand height, bottle spacing, drawer slide, vice jaw opening, carousel level count, pendant drop.

import math

from Assembly import Part, RoundedRectangle
from Geometry import Add, Cross, Frame, FrameAt, Normalize, Scale
from Parts.Common import FilletRing, Knurl, Lathe, PowerCable, RoundedLathe


#------------------------------------------------------------------------------------------------------------------------
#                                                     CORDLESS DRILL
#------------------------------------------------------------------------------------------------------------------------

def BuildCordlessDrill():
    Kit = Part(
        'CordlessDrill',
        'Cordless Drill Driver',
        '18 V pistol-grip drill/driver · 13 mm keyless chuck · knurled torque collar · battery-pack foot',
        '18 V cordless drill driver standing on its battery pack, bit fitted.')

    BitLength = Kit.Parameter('Drill.BitLength', 0.055, 0.025, 0.095, 'bit length seated in the chuck')

    #-- battery pack: the foot the tool stands on, release buttons proud of both cheeks, charge gauge at the rear
    Kit.Block('Drill.Battery', 'MattPlastic', FrameAt((0.002, 0.0, 0.0)), 0.076, 0.058, 0.052, Round=0.006)
    Kit.Block('Drill.BatteryFoot', 'MattPlastic', FrameAt((0.002, 0.0, 0.050)), 0.068, 0.050, 0.014, Round=0.004)
    for Side in (-1.0, 1.0):
        Kit.Block('Drill.BatteryButton%s' % ('L' if Side < 0 else 'R'), 'AnodizedBlack',
                  FrameAt((0.022, Side * 0.0285, 0.034)), 0.020, 0.005, 0.014, Round=0.002)
    Kit.Block('Drill.ChargeGauge', 'ScreenPanel', FrameAt((-0.0365, 0.0, 0.014)), 0.003, 0.030, 0.010, Round=0.001)

    #-- pistol grip: lofted along a spine tilted 12° back from vertical, rubber cheek panels proud of both faces
    GripAxis = Normalize((-0.21, 0.0, 1.0))
    GripX = Normalize(Cross((0.0, 1.0, 0.0), GripAxis))
    GripFrame = Frame((0.014, 0.0, 0.060), GripX, (0.0, 1.0, 0.0), GripAxis)
    Kit.Loft('Drill.Grip', 'CobaltBlue', GripFrame, [
        (RoundedRectangle(0.042, 0.036, 0.010), 0.000),
        (RoundedRectangle(0.040, 0.034, 0.009), 0.012),
        (RoundedRectangle(0.038, 0.033, 0.009), 0.055),
        (RoundedRectangle(0.041, 0.035, 0.009), 0.098),
        (RoundedRectangle(0.041, 0.035, 0.009), 0.112),
    ], ArcSegments=8)
    for Side in (-1.0, 1.0):
        Kit.Block('Drill.GripPanel%s' % ('L' if Side < 0 else 'R'), 'GripRubber',
                  GripFrame.ShiftedLocal((0.0, Side * 0.0165, 0.018)), 0.030, 0.005, 0.062, Round=0.002)
    Kit.Block('Drill.WorkLight', 'LampEmissive', FrameAt((0.027, 0.0, 0.078)), 0.010, 0.020, 0.014, Round=0.002)

    #-- barrel: lofted motor housing along +x, rear cap, side vents, top speed switch
    BodyFrame = Frame((-0.055, 0.0, 0.163), (0.0, 1.0, 0.0), (0.0, 0.0, 1.0), (1.0, 0.0, 0.0))
    Kit.Loft('Drill.Barrel', 'CobaltBlue', BodyFrame, [
        (RoundedRectangle(0.048, 0.052, 0.010), 0.000),
        (RoundedRectangle(0.056, 0.060, 0.010), 0.010),
        (RoundedRectangle(0.056, 0.060, 0.010), 0.085),
        (RoundedRectangle(0.052, 0.056, 0.010), 0.110),
        (RoundedRectangle(0.048, 0.052, 0.010), 0.128),
    ], ArcSegments=8)
    Kit.Cylinder('Drill.RearCap', 'AnodizedBlack', FrameAt((-0.063, 0.0, 0.163), (1.0, 0.0, 0.0)),
                 0.0235, 0.010, Segments=28)
    Kit.Cylinder('Drill.RearCapPlate', 'MattPlastic', FrameAt((-0.065, 0.0, 0.163), (1.0, 0.0, 0.0)),
                 0.0130, 0.012, Segments=24)
    for Side in (-1.0, 1.0):
        for Index, Zo in enumerate((-0.012, 0.0, 0.012)):
            Kit.Block('Drill.Vent%s%d' % ('L' if Side < 0 else 'R', Index), 'AnodizedBlack',
                      FrameAt((-0.038, Side * 0.0275, 0.163 + Zo)), 0.030, 0.004, 0.005, Round=0.001)
    Kit.Block('Drill.SpeedSwitch', 'AnodizedBlack', FrameAt((-0.028, 0.0, 0.189)), 0.024, 0.016, 0.007, Round=0.002)

    #-- gearbox nose, fillet bead, inner barrel, knurled torque collar, keyless chuck, bit
    Kit.Cylinder('Drill.Gearbox', 'AnodizedBlack', FrameAt((0.068, 0.0, 0.163), (1.0, 0.0, 0.0)),
                 0.0255, 0.034, Segments=32)
    FilletRing(Kit, 'Drill.GearboxBead', (0.0985, 0.0, 0.163), (1.0, 0.0, 0.0), 0.0255, 0.0023, 'AnodizedBlack', 32)
    Kit.Revolve('Drill.InnerBarrel', 'BrushedSteel', FrameAt((0.098, 0.0, 0.163), (1.0, 0.0, 0.0)),
                Lathe([(0.0, 0.0), (0.0215, 0.0), (0.0215, 0.020), (0.0130, 0.028), (0.0, 0.028)]), 32)
    Knurl(Kit, 'Drill.Collar', (0.102, 0.0, 0.163), (1.0, 0.0, 0.0), 0.0275, 0.026, 24, 0.0016,
          'AnodizedBlack', Bore=0.0215)
    Kit.Revolve('Drill.Chuck', 'MachinedAlloy', FrameAt((0.126, 0.0, 0.163), (1.0, 0.0, 0.0)),
                RoundedLathe([(0.004, 0.000), (0.0140, 0.001), (0.0195, 0.004), (0.0210, 0.010),
                              (0.0200, 0.020), (0.0160, 0.028), (0.0125, 0.032), (0.004, 0.032)], 0.0012), 28)
    Length = BitLength.Current
    Kit.Revolve('Drill.Bit', 'MachinedAlloy', FrameAt((0.150, 0.0, 0.163), (1.0, 0.0, 0.0)),
                Lathe([(0.0, 0.0), (0.0032, 0.0), (0.0032, Length - 0.010), (0.0006, Length), (0.0, Length)]), 16)

    #-- trigger hanging below the barrel ahead of the grip, direction button through the body above it
    Kit.Block('Drill.Trigger', 'AnodizedBlack', FrameAt((0.030, 0.0, 0.120)), 0.014, 0.016, 0.026, Round=0.003)
    Kit.Cylinder('Drill.DirectionButton', 'AnodizedBlack', FrameAt((0.018, -0.029, 0.142), (0.0, 1.0, 0.0)),
                 0.0045, 0.058, Segments=16)

    #-- one tool, one weld group: every solid is part of the same moulded/driven assembly
    Kit.Weld('Drill.*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                                     HYDRAULIC FLOOR JACK
#------------------------------------------------------------------------------------------------------------------------

def BuildHydraulicFloorJack():
    Kit = Part(
        'HydraulicFloorJack',
        'Hydraulic Trolley Jack',
        '2-tonne low-profile trolley jack · Ø48 mm serrated saddle · chrome ram · swivel rear casters',
        '2-tonne hydraulic trolley floor jack with the arm raised part-way, handle fitted.')

    SaddleHeight = Kit.Parameter('Jack.SaddleHeight', 0.250, 0.160, 0.320, 'saddle face height above the floor')
    Pivot = (-0.085, 0.0, 0.152)
    SaddleAlong = 0.325
    SaddleOff = 0.049

    def ArmAngle(Height):
        Lo, Hi = -0.20, 0.65
        for _ in range(40):
            Mid = 0.5 * (Lo + Hi)
            Z = Pivot[2] + SaddleAlong * math.sin(Mid) + SaddleOff * math.cos(Mid)
            if Z < Height:
                Lo = Mid
            else:
                Hi = Mid
        return 0.5 * (Lo + Hi)

    Theta = ArmAngle(SaddleHeight.Current)
    Along = (math.cos(Theta), 0.0, math.sin(Theta))            # arm direction, pivot to saddle
    Up = (-math.sin(Theta), 0.0, math.cos(Theta))              # arm top normal
    ArmFrame = Frame(Pivot, (0.0, 1.0, 0.0), Up, Along)

    #-- chassis: formed-steel channel lofted along +x, brand plates proud of both cheeks
    ChassisFrame = Frame((-0.150, 0.0, 0.085), (0.0, 1.0, 0.0), (0.0, 0.0, 1.0), (1.0, 0.0, 0.0))
    Kit.Loft('Jack.Chassis', 'SignalRed', ChassisFrame, [
        (RoundedRectangle(0.180, 0.090, 0.012), 0.000),
        (RoundedRectangle(0.200, 0.110, 0.012), 0.050),
        (RoundedRectangle(0.205, 0.115, 0.012), 0.280),
        (RoundedRectangle(0.195, 0.100, 0.012), 0.340),
        (RoundedRectangle(0.165, 0.082, 0.012), 0.370),
    ], ArcSegments=8)
    for Side in (-1.0, 1.0):
        Kit.Block('Jack.BrandPlate%s' % ('L' if Side < 0 else 'R'), 'AnodizedBlack',
                  FrameAt((0.020, Side * 0.1015, 0.062)), 0.170, 0.004, 0.042, Round=0.001)

    #-- front wheels on stub axles out of the chassis cheeks
    for Side in (-1.0, 1.0):
        Tag = 'L' if Side < 0 else 'R'
        Y0 = 0.0985 if Side > 0 else -0.1285
        Kit.Cylinder('Jack.Wheel%s' % Tag, 'GripRubber', FrameAt((0.160, Y0, 0.0425), (0.0, 1.0, 0.0)),
                     0.0425, 0.030, Segments=28)
        Kit.Cylinder('Jack.WheelHub%s' % Tag, 'MachinedAlloy',
                     FrameAt((0.160, Y0 - 0.002 if Side > 0 else Y0 + 0.002, 0.0425), (0.0, 1.0, 0.0)),
                     0.019, 0.034, Segments=20)
        Kit.Cylinder('Jack.Axle%s' % Tag, 'BrushedSteel',
                     FrameAt((0.160, 0.060 if Side > 0 else -0.130, 0.0425), (0.0, 1.0, 0.0)),
                     0.0105, 0.070, Segments=16)

    #-- rear swivel casters: race under the chassis, trailing fork, wheel on its own axle
    for Side in (-1.0, 1.0):
        Tag = 'L' if Side < 0 else 'R'
        Cy = Side * 0.072
        Kit.Cylinder('Jack.CasterRace%s' % Tag, 'AnodizedBlack', FrameAt((-0.115, Cy, 0.030)),
                     0.023, 0.016, Segments=20)
        for FS in (-1.0, 1.0):
            Kit.Block('Jack.CasterFork%s%s' % (Tag, 'L' if FS < 0 else 'R'), 'AnodizedBlack',
                      FrameAt((-0.128, Cy + FS * 0.0145, 0.008)), 0.055, 0.006, 0.048, Round=0.002)
        Kit.Cylinder('Jack.CasterWheel%s' % Tag, 'GripRubber',
                     FrameAt((-0.132, Cy - 0.0115, 0.030), (0.0, 1.0, 0.0)), 0.030, 0.023, Segments=24)
        Kit.Cylinder('Jack.CasterAxle%s' % Tag, 'BrushedSteel',
                     FrameAt((-0.132, Cy - 0.0175, 0.030), (0.0, 1.0, 0.0)), 0.008, 0.035, Segments=12)

    #-- pivot cheeks on the chassis deck, pin through cheeks and arm with cap heads proud outside
    for Side in (-1.0, 1.0):
        Kit.Block('Jack.Cheek%s' % ('L' if Side < 0 else 'R'), 'SignalRed',
                  FrameAt((-0.085, Side * 0.055, 0.110)), 0.100, 0.012, 0.065, Round=0.004)
    Kit.Cylinder('Jack.PivotPin', 'BrushedSteel', FrameAt((Pivot[0], -0.065, Pivot[2]), (0.0, 1.0, 0.0)),
                 0.015, 0.130, Segments=20)
    Kit.Cylinder('Jack.PivotCapR', 'AnodizedBlack', FrameAt((-0.085, 0.061, 0.152), (0.0, 1.0, 0.0)),
                 0.021, 0.008, Segments=20)
    Kit.Cylinder('Jack.PivotCapL', 'AnodizedBlack', FrameAt((-0.085, -0.069, 0.152), (0.0, 1.0, 0.0)),
                 0.021, 0.008, Segments=20)

    #-- lifting arm: beam from behind the pivot to the saddle stem, stiffening rib along its top
    Kit.Block('Jack.Arm', 'SignalRed', ArmFrame.ShiftedLocal((0.0, 0.0, -0.030)), 0.085, 0.045, 0.370, Round=0.006)
    Kit.Block('Jack.ArmTail', 'SignalRed', ArmFrame.ShiftedLocal((0.0, 0.0, -0.045)), 0.080, 0.040, 0.045, Round=0.005)
    Kit.Block('Jack.ArmRib', 'SignalRed', ArmFrame.ShiftedLocal((0.0, 0.0245, 0.020)), 0.050, 0.006, 0.260, Round=0.002)

    #-- saddle: stem out of the arm end, serrated disc on top (cross-hatched with proud dark bars)
    Kit.Cylinder('Jack.SaddleStem', 'AnodizedBlack',
                 FrameAt(ArmFrame.Place((0.0, 0.010, SaddleAlong)), Up), 0.013, 0.028, Segments=20)
    Kit.Cylinder('Jack.Saddle', 'BrushedSteel',
                 FrameAt(ArmFrame.Place((0.0, 0.036, SaddleAlong)), Up), 0.024, 0.012, Segments=28)
    GrooveFrame = Frame(ArmFrame.Place((0.0, 0.0475, SaddleAlong)), (0.0, -1.0, 0.0), Along, Up)
    for Index, Off in enumerate((-0.009, 0.0, 0.009)):
        Kit.Block('Jack.SaddleGrooveA%d' % Index, 'AnodizedBlack',
                  GrooveFrame.ShiftedLocal((0.0, Off, -0.001)), 0.036, 0.0035, 0.0025, Round=0.0005)
        Kit.Block('Jack.SaddleGrooveB%d' % Index, 'AnodizedBlack',
                  GrooveFrame.ShiftedLocal((Off, 0.0, -0.001)), 0.0035, 0.036, 0.0025, Round=0.0005)

    #-- hydraulic ram: barrel between chassis lugs, chrome rod into the arm underside
    RamBase = (-0.020, 0.0, 0.150)
    RamTop = ArmFrame.Place((0.0, -0.0225, 0.240))
    RamDir = Normalize((RamTop[0] - RamBase[0], RamTop[1] - RamBase[1], RamTop[2] - RamBase[2]))
    RamSpan = math.sqrt(sum((RamTop[Axis] - RamBase[Axis]) ** 2 for Axis in range(3)))
    for Side in (-1.0, 1.0):
        Kit.Block('Jack.RamLug%s' % ('L' if Side < 0 else 'R'), 'SignalRed',
                  FrameAt((-0.020, Side * 0.032, 0.132)), 0.055, 0.010, 0.050, Round=0.003)
    Kit.Cylinder('Jack.RamBarrel', 'AnodizedBlack', FrameAt(RamBase, RamDir), 0.021, 0.55 * RamSpan, Segments=24)
    Kit.Cylinder('Jack.RamFoot', 'AnodizedBlack', FrameAt(RamBase, RamDir), 0.024, 0.014, Segments=24)
    Kit.Cylinder('Jack.RamRod', 'PolishedChrome',
                 FrameAt(Add(RamBase, Scale(RamDir, 0.50 * RamSpan)), RamDir), 0.0125, 0.50 * RamSpan + 0.030, Segments=20)

    #-- pump cylinder on the rear deck, handle socket, long handle with foam grip
    Kit.Cylinder('Jack.Pump', 'AnodizedBlack', FrameAt((-0.1475, 0.0, 0.142), (1.0, 0.0, 0.0)),
                 0.016, 0.045, Segments=20)
    HandleDir = Normalize((-0.616, 0.0, 0.788))
    Kit.Cylinder('Jack.HandleSocket', 'AnodizedBlack', FrameAt((-0.135, 0.0, 0.150), HandleDir),
                 0.019, 0.080, Segments=20)
    HandleStart = (-0.140, 0.0, 0.155)
    Kit.Cylinder('Jack.Handle', 'BrushedSteel', FrameAt(HandleStart, HandleDir), 0.0135, 0.420, Segments=20)
    Kit.Cylinder('Jack.HandleGrip', 'GripRubber',
                 FrameAt(Add(HandleStart, Scale(HandleDir, 0.285)), HandleDir), 0.0175, 0.135, Segments=20)
    Kit.Cylinder('Jack.HandleCollar', 'AnodizedBlack',
                 FrameAt(Add(HandleStart, Scale(HandleDir, 0.278)), HandleDir), 0.0185, 0.012, Segments=20)

    #-- one machine, one weld group
    Kit.Weld('Jack.*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                                       JACK STAND PAIR
#------------------------------------------------------------------------------------------------------------------------

def BuildJackStandPair():
    Kit = Part(
        'JackStandPair',
        'Ratchet Jack Stands (Pair)',
        '3-tonne ratchet stands · serrated bar · toothed saddle · release lever',
        'A matched pair of 3-tonne ratchet jack stands.')

    Height = Kit.Parameter('Stand.Height', 0.300, 0.270, 0.420, 'saddle height above the floor')
    Top = Height.Current

    for Tag, Cx in (('L', -0.1005), ('R', 0.1005)):
        P = 'Stand%s.' % Tag

        #-- base plate and cast hub the column rises from
        Kit.Block(P + 'Base', 'AnodizedBlue', FrameAt((Cx, 0.0, 0.0)), 0.200, 0.200, 0.016, Round=0.008)
        Kit.Revolve(P + 'Hub', 'AnodizedBlue', FrameAt((Cx, 0.0, 0.010)),
                    Lathe([(0.0, 0.0), (0.062, 0.0), (0.058, 0.014), (0.040, 0.052), (0.0, 0.052)]), 28)
        Kit.Cylinder(P + 'Column', 'AnodizedBlue', FrameAt((Cx, 0.0, 0.040)), 0.031, 0.150, Segments=28)
        FilletRing(Kit, P + 'ColumnBead', (Cx, 0.0, 0.058), (0.0, 0.0, 1.0), 0.031, 0.005, 'AnodizedBlue', 28)
        Kit.Cylinder(P + 'Collar', 'AnodizedBlack', FrameAt((Cx, 0.0, 0.162)), 0.035, 0.028, Segments=28)

        #-- ratchet bar sliding out of the column, teeth proud of its front face
        Kit.Block(P + 'Bar', 'BrushedSteel', FrameAt((Cx, 0.0, 0.080)), 0.042, 0.028, Top - 0.028 - 0.080, Round=0.002)
        Tooth = 0
        Z = 0.135
        while Z < Top - 0.045:
            Kit.Block(P + 'Tooth%d' % Tooth, 'BrushedSteel', FrameAt((Cx + 0.022, 0.0, Z)),
                      0.006, 0.028, 0.009, Round=0.001)
            Tooth += 1
            Z += 0.020

        #-- pawl pin through the column, release lever angled out and down on the +y side
        Kit.Block(P + 'Pawl', 'AnodizedBlack', FrameAt((Cx + 0.033, 0.0, 0.144)), 0.014, 0.030, 0.022, Round=0.002)
        Kit.Cylinder(P + 'PawlPin', 'BrushedSteel', FrameAt((Cx, -0.050, 0.155), (0.0, 1.0, 0.0)),
                     0.0075, 0.100, Segments=16)
        Kit.Cylinder(P + 'PawlPinCap', 'AnodizedBlack', FrameAt((Cx, 0.048, 0.155), (0.0, 1.0, 0.0)),
                     0.011, 0.006, Segments=16)
        LeverStart = (Cx, 0.045, 0.155)
        LeverDir = Normalize((0.0, 0.80, -0.50))
        LeverLen = 0.094
        Kit.Cylinder(P + 'Lever', 'AnodizedBlack', FrameAt(LeverStart, LeverDir), 0.0065, LeverLen, Segments=14)
        Kit.Cylinder(P + 'LeverGrip', 'GripRubber',
                     FrameAt(Add(LeverStart, Scale(LeverDir, LeverLen - 0.045)), LeverDir), 0.0095, 0.045, Segments=14)

        #-- saddle: block on the bar, cross plate, four teeth tilted out at the ends
        Kit.Block(P + 'SaddleBlock', 'MachinedAlloy', FrameAt((Cx, 0.0, Top - 0.028)), 0.058, 0.058, 0.018, Round=0.003)
        Kit.Block(P + 'SaddleCrossX', 'MachinedAlloy', FrameAt((Cx, 0.0, Top - 0.012)), 0.076, 0.022, 0.010, Round=0.002)
        Kit.Block(P + 'SaddleCrossY', 'MachinedAlloy', FrameAt((Cx, 0.0, Top - 0.012)), 0.022, 0.076, 0.010, Round=0.002)
        for Index, (Sx, Sy) in enumerate(((1.0, 0.0), (-1.0, 0.0), (0.0, 1.0), (0.0, -1.0))):
            Base = (Cx + Sx * 0.030, Sy * 0.030, Top - 0.006)
            Direction = Normalize((Sx * 0.64, Sy * 0.64, 0.77))
            Kit.Cylinder(P + 'SaddleTooth%d' % Index, 'BrushedSteel', FrameAt(Base, Direction),
                         0.0065, 0.016, Segments=12)

        Kit.Weld(P + '*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                                    GAS CYLINDER TROLLEY
#------------------------------------------------------------------------------------------------------------------------

def BuildGasCylinderTrolley():
    Kit = Part(
        'GasCylinderTrolley',
        'Twin Gas Cylinder Trolley',
        'Twin 50 L bottles (Ø229 mm × 1.45 m) on a dual cart · safety chains · regulator with twin gauges',
        'Dual gas cylinder trolley: oxygen and acetylene bottles chained to the frame, regulator and hose fitted.')

    Spacing = Kit.Parameter('Trolley.BottleSpacing', 0.255, 0.235, 0.300, 'centre distance between the two bottles')
    S = Spacing.Current
    Base = 0.075                      # bottle feet stand on the cart plate
    FrameMat = 'PowderCoatBlack'

    #-- cart: toe plate, front feet with rubber pads, uprights, crossbars, loop handle with foam grip
    Kit.Block('Trolley.Plate', FrameMat, FrameAt((-0.020, 0.0, 0.060)), 0.480, 0.580, 0.015, Round=0.004)
    for Side in (-1.0, 1.0):
        Tag = 'L' if Side < 0 else 'R'
        Kit.Block('Trolley.Foot%s' % Tag, FrameMat, FrameAt((0.170, Side * 0.240, 0.0)), 0.070, 0.060, 0.062, Round=0.003)
        Kit.Block('Trolley.FootPad%s' % Tag, 'GripRubber', FrameAt((0.170, Side * 0.240, 0.0)), 0.078, 0.068, 0.008, Round=0.002)
        Kit.Cylinder('Trolley.Upright%s' % Tag, FrameMat, FrameAt((-0.170, Side * 0.260, Base)), 0.016, 1.305, Segments=20)
        Kit.Revolve('Trolley.HandleCorner%s' % Tag, FrameMat, FrameAt((-0.170, Side * 0.260, 1.380 - 0.0165)),
                    Lathe([(0.0165 * math.sin(math.pi * Step / 10), 0.0165 * (1.0 - math.cos(math.pi * Step / 10)))
                           for Step in range(11)]), 20)
    Kit.Cylinder('Trolley.HandleBar', FrameMat, FrameAt((-0.170, -0.260, 1.380), (0.0, 1.0, 0.0)),
                 0.016, 0.520, Segments=20)
    Kit.Cylinder('Trolley.HandleGrip', 'GripRubber', FrameAt((-0.170, -0.150, 1.380), (0.0, 1.0, 0.0)),
                 0.0195, 0.300, Segments=20)
    for Index, Z in enumerate((0.600, 1.100)):
        Kit.Cylinder('Trolley.Crossbar%d' % Index, FrameMat, FrameAt((-0.170, -0.270, Z), (0.0, 1.0, 0.0)),
                     0.014, 0.540, Segments=16)

    #-- axle and wheels: Ø200 mm rubber tyres on alloy hubs, caps outside
    Kit.Cylinder('Trolley.Axle', 'BrushedSteel', FrameAt((-0.160, -0.315, 0.100), (0.0, 1.0, 0.0)),
                 0.014, 0.630, Segments=16)
    for Side in (-1.0, 1.0):
        Tag = 'L' if Side < 0 else 'R'
        Y0 = -0.321 if Side < 0 else 0.279
        Kit.Cylinder('Trolley.Wheel%s' % Tag, 'GripRubber', FrameAt((-0.160, Y0, 0.100), (0.0, 1.0, 0.0)),
                     0.100, 0.042, Segments=36)
        Kit.Cylinder('Trolley.WheelHub%s' % Tag, 'MachinedAlloy',
                     FrameAt((-0.160, Side * 0.300 - 0.024, 0.100), (0.0, 1.0, 0.0)),
                     0.045, 0.048, Segments=24)

    #-- safety chains: two sagging runs from upright to upright behind the bottles
    for Index, Z in enumerate((0.650, 1.150)):
        Points = [(-0.170, -0.282, Z), (-0.174, -0.225, Z - 0.004), (-0.132, -0.5 * S, Z - 0.012),
                  (-0.128, 0.0, Z - 0.012), (-0.132, 0.5 * S, Z - 0.012), (-0.174, 0.225, Z - 0.004),
                  (-0.170, 0.282, Z)]
        Kit.Pipe('Trolley.Chain%d' % Index, 'AnodizedBlack', Points, 0.005, Segments=10)

    #-- the bottles: foot ring, straight body, domed shoulder, neck — then band, valve and handwheel
    BottleProfile = [(0.0, 0.0), (0.088, 0.0), (0.096, 0.006), (0.096, 0.022), (0.108, 0.030), (0.1145, 0.055),
                     (0.1145, 1.150), (0.112, 1.190), (0.104, 1.235), (0.090, 1.270), (0.070, 1.300),
                     (0.048, 1.322), (0.030, 1.338), (0.028, 1.360), (0.0, 1.360)]
    for Tag, Y, BodyMat, BandMat in (('Oxygen', -0.5 * S, 'ContainerGreen', 'SignFace'),
                                     ('Acetylene', 0.5 * S, 'ContainerOxide', 'AnodizedBlack')):
        Kit.Revolve('Trolley.%sBottle' % Tag, BodyMat, FrameAt((0.0, Y, Base)), Lathe(BottleProfile), 40)
        Kit.Cylinder('Trolley.%sBand' % Tag, BandMat, FrameAt((0.0, Y, Base + 1.105)), 0.1158, 0.070, Segments=40)
        Kit.Cylinder('Trolley.%sValve' % Tag, 'TurnedBrass', FrameAt((0.0, Y, Base + 1.352)), 0.0185, 0.040, Segments=20)
        Kit.Cylinder('Trolley.%sBonnet' % Tag, 'TurnedBrass', FrameAt((0.0, Y, Base + 1.390)), 0.013, 0.014, Segments=16)
        WheelCentre = (0.0, Y, Base + 1.410)
        Kit.Cylinder('Trolley.%sWheelHub' % Tag, 'TurnedBrass', FrameAt((0.0, Y, Base + 1.398)), 0.009, 0.018, Segments=14)
        Kit.Revolve('Trolley.%sHandwheel' % Tag, 'AnodizedBlack', FrameAt((0.0, Y, Base + 1.410 - 0.0042)),
                    Lathe([(0.0235 + 0.0042 * math.sin(math.pi * Step / 8), 0.0042 * (1.0 - math.cos(math.pi * Step / 8)))
                           for Step in range(9)] +
                          [(0.0235 - 0.0042 * math.sin(math.pi * Step / 8), 0.0084 - 0.0042 * (1.0 - math.cos(math.pi * Step / 8)))
                           for Step in range(9)]), 28)
        for Index, Angle in enumerate((0.0, math.pi / 3.0, 2.0 * math.pi / 3.0)):
            CA, SA = math.cos(Angle), math.sin(Angle)
            SpokeFrame = Frame(WheelCentre, (CA, SA, 0.0), (-SA, CA, 0.0), (0.0, 0.0, 1.0))
            Kit.Block('Trolley.%sSpoke%d' % (Tag, Index), 'AnodizedBlack', SpokeFrame, 0.044, 0.005, 0.0035, Round=0.001)

    #-- oxygen regulator: brass body on the outlet boss, twin gauges flanking it, adjustment knob on top
    Y = -0.5 * S
    Kit.Cylinder('Trolley.RegulatorInlet', 'TurnedBrass', FrameAt((0.0, Y, Base + 1.371), (1.0, 0.0, 0.0)),
                 0.010, 0.035, Segments=14)
    Kit.Block('Trolley.Regulator', 'TurnedBrass', FrameAt((0.052, Y, Base + 1.340)), 0.048, 0.052, 0.062, Round=0.004)
    for Index, Side in enumerate((-1.0, 1.0)):
        Kit.Cylinder('Trolley.Gauge%d' % Index, 'AnodizedBlack',
                     FrameAt((0.072, Y + Side * 0.0235, Base + 1.378), (1.0, 0.0, 0.0)), 0.0195, 0.016, Segments=24)
        Kit.Cylinder('Trolley.GaugeFace%d' % Index, 'SignFace',
                     FrameAt((0.088, Y + Side * 0.0235, Base + 1.378), (1.0, 0.0, 0.0)), 0.0155, 0.0035, Segments=24)
    Kit.Cylinder('Trolley.RegulatorStem', 'TurnedBrass', FrameAt((0.052, Y, Base + 1.400)), 0.0075, 0.016, Segments=12)
    Kit.Cylinder('Trolley.RegulatorKnob', 'AnodizedBlack', FrameAt((0.052, Y, Base + 1.412)), 0.0165, 0.016, Segments=20)
    Kit.Cylinder('Trolley.RegulatorKnobTop', 'AnodizedBlack', FrameAt((0.052, Y, Base + 1.426)), 0.013, 0.005, Segments=20)
    Kit.Cylinder('Trolley.HoseBarb', 'TurnedBrass', FrameAt((0.074, Y, Base + 1.352), (1.0, 0.0, 0.0)),
                 0.0065, 0.030, Segments=12)
    Kit.Prism('Trolley.HoseNut', 'TurnedBrass', FrameAt((0.080, Y, Base + 1.352), (1.0, 0.0, 0.0)),
              0.011, 6, 0.010)
    PowerCable(Kit, 'Trolley.Hose', (0.100, Y, Base + 1.352), (0.520, -0.480, 0.0), Sag=0.55, Radius=0.0055,
               Material='ContainerGreen')

    #-- acetylene cap hanging by its chain from the neck, valve closed and capped for storage
    Y = 0.5 * S
    Kit.Cylinder('Trolley.Cap', 'ContainerOxide', FrameAt((0.062, Y, Base + 1.275)), 0.031, 0.105, Segments=24)
    Kit.Cylinder('Trolley.CapTop', 'ContainerOxide', FrameAt((0.062, Y, Base + 1.376)), 0.020, 0.010, Segments=16)
    Kit.Pipe('Trolley.CapChain', 'AnodizedBlack',
             [(0.016, Y, Base + 1.368), (0.040, Y, Base + 1.360), (0.058, Y, Base + 1.380)], 0.0032, Segments=8)

    #-- one cart, one weld group
    Kit.Weld('Trolley.*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                                     ROLLING TOOL CABINET
#------------------------------------------------------------------------------------------------------------------------

def BuildRollingToolCabinet():
    Kit = Part(
        'RollingToolCabinet',
        'Rolling Tool Cabinet',
        '36 × 18 in roll cabinet · six drawers, top one open · wrenches, hammer, pliers and tape laid out',
        'Rolling tool cabinet with the top drawer open and tools laid out on the mat.')

    DrawerOpen = Kit.Parameter('Cabinet.DrawerOpen', 0.240, 0.0, 0.380, 'top drawer slide extension')
    Open = DrawerOpen.Current
    MatTop = 1.006

    def YawFrame(Origin, YawDeg):
        A = math.radians(YawDeg)
        return Frame(Origin, (math.cos(A), math.sin(A), 0.0), (-math.sin(A), math.cos(A), 0.0), (0.0, 0.0, 1.0))

    #-- casters: mounting plate, swivel race, fork cheeks trailing the wheel, alloy hub
    for Cx in (-0.390, 0.390):
        for Cy in (-0.165, 0.165):
            Tag = '%s%s' % ('L' if Cx < 0 else 'R', 'B' if Cy < 0 else 'F')
            Kit.Block('Cabinet.CasterPlate' + Tag, 'MachinedAlloy', FrameAt((Cx, Cy, 0.150)), 0.090, 0.070, 0.008, Round=0.002)
            Kit.Cylinder('Cabinet.CasterRace' + Tag, 'AnodizedBlack', FrameAt((Cx, Cy, 0.134)), 0.026, 0.016, Segments=20)
            Wx = Cx - 0.018
            for FS in (-1.0, 1.0):
                Kit.Block('Cabinet.CasterFork%s%s' % (Tag, 'L' if FS < 0 else 'R'), 'AnodizedBlack',
                          FrameAt((Wx, Cy + FS * 0.019, 0.045)), 0.075, 0.006, 0.100, Round=0.002)
            Kit.Cylinder('Cabinet.CasterWheel' + Tag, 'GripRubber', FrameAt((Wx, Cy - 0.016, 0.0635), (0.0, 1.0, 0.0)),
                         0.0635, 0.032, Segments=32)
            Kit.Cylinder('Cabinet.CasterHub' + Tag, 'MachinedAlloy', FrameAt((Wx, Cy - 0.018, 0.0635), (0.0, 1.0, 0.0)),
                         0.020, 0.036, Segments=20)

    #-- carcass: bottom, sides, back, top and the divider the top drawer slides on
    Kit.Block('Cabinet.Bottom', 'SignalRed', FrameAt((0.0, 0.0, 0.153)), 0.930, 0.460, 0.020, Round=0.004)
    Kit.Block('Cabinet.Top', 'SignalRed', FrameAt((0.0, 0.0, 0.980)), 0.930, 0.460, 0.020, Round=0.004)
    Kit.Block('Cabinet.Mat', 'GripRubber', FrameAt((0.0, 0.0, 1.000)), 0.900, 0.430, 0.006, Round=0.002)
    for Side in (-1.0, 1.0):
        Kit.Block('Cabinet.Side%s' % ('L' if Side < 0 else 'R'), 'SignalRed',
                  FrameAt((Side * 0.455, 0.0, 0.173)), 0.020, 0.460, 0.807, Round=0.003)
    Kit.Block('Cabinet.Back', 'SignalRed', FrameAt((0.0, -0.220, 0.173)), 0.890, 0.020, 0.807, Round=0.003)
    Kit.Block('Cabinet.Divider', 'AnodizedBlack', FrameAt((0.0, 0.0, 0.878)), 0.890, 0.440, 0.012, Round=0.002)
    for Side in (-1.0, 1.0):
        Kit.Block('Cabinet.Bumper%s' % ('L' if Side < 0 else 'R'), 'GripRubber',
                  FrameAt((Side * 0.4525, 0.2175, 0.185)), 0.030, 0.030, 0.780, Round=0.004)

    #-- tubular push handle on the right flank, bent corners swept as a pipe
    HandlePoints = [(0.465, -0.110, 0.920), (0.500, -0.110, 0.920), (0.532, -0.096, 0.920), (0.545, -0.065, 0.920),
                    (0.545, 0.065, 0.920), (0.532, 0.096, 0.920), (0.500, 0.110, 0.920), (0.465, 0.110, 0.920)]
    Kit.Pipe('Cabinet.PushHandle', 'BrushedSteel', HandlePoints, 0.014, Segments=14)
    for Side in (-1.0, 1.0):
        Kit.Cylinder('Cabinet.HandleMount%s' % ('B' if Side < 0 else 'F'), 'AnodizedBlack',
                     FrameAt((0.450, Side * 0.110, 0.920), (1.0, 0.0, 0.0)), 0.019, 0.035, Segments=16)

    #-- drawer fronts with aluminium pulls; the top drawer is a tray slid out on its rails
    FrontHeights = [0.095, 0.095, 0.120, 0.120, 0.160, 0.180]
    ZTop = 0.978
    for Index, H in enumerate(FrontHeights):
        Z0 = ZTop - H
        YFront = 0.232 + (Open if Index == 0 else 0.0)
        Kit.Block('Cabinet.DrawerFront%d' % Index, 'SignalRed', FrameAt((0.0, YFront, Z0)), 0.860, 0.020, H, Round=0.003)
        Kit.Block('Cabinet.DrawerPull%d' % Index, 'SatinAluminium',
                  FrameAt((0.0, YFront + 0.011, Z0 + H * 0.5 - 0.011)), 0.440, 0.014, 0.022, Round=0.002)
        if Index > 0:
            Kit.Block('Cabinet.DrawerBox%d' % Index, 'GalvanisedSteel',
                      FrameAt((0.0, 0.0225, Z0 + 0.010)), 0.892, 0.405, H - 0.020, Round=0.002)
        ZTop = Z0 - 0.0066
    Kit.Block('Cabinet.BrandPlate', 'AnodizedBlack', FrameAt((-0.250, 0.244 + Open, 0.916)), 0.160, 0.004, 0.028, Round=0.001)
    Kit.Cylinder('Cabinet.Lock', 'BrushedSteel', FrameAt((0.360, 0.238 + Open, 0.9305), (0.0, 1.0, 0.0)),
                 0.008, 0.010, Segments=16)

    TrayY = 0.021 + Open
    Kit.Block('Cabinet.TrayBottom', 'GalvanisedSteel', FrameAt((0.0, TrayY, 0.890)), 0.840, 0.400, 0.008, Round=0.002)
    for Side in (-1.0, 1.0):
        Kit.Block('Cabinet.TraySide%s' % ('L' if Side < 0 else 'R'), 'GalvanisedSteel',
                  FrameAt((Side * 0.416, TrayY, 0.898)), 0.008, 0.402, 0.055, Round=0.002)
    Kit.Block('Cabinet.TrayBack', 'GalvanisedSteel', FrameAt((0.0, -0.176 + Open, 0.898)), 0.840, 0.008, 0.055, Round=0.002)
    for Side in (-1.0, 1.0):
        SlideLen = Open + 0.06
        Kit.Block('Cabinet.Slide%s' % ('L' if Side < 0 else 'R'), 'BrushedSteel',
                  FrameAt((Side * 0.422, Open * 0.5 - 0.13, 0.916)), 0.014, SlideLen, 0.018, Round=0.001)

    #-- tools laid out on the mat: combination wrenches graduated, ball-peen hammer, pliers, tape measure
    def Wrench(Caption, Origin, Yaw, Length):
        F = YawFrame(Origin, Yaw)
        Kit.Cylinder(Caption + '.Ring', 'BrushedSteel', FrameAt(F.Place((0.018, 0.0, 0.0))), 0.0175, 0.007,
                     Inner=0.0095, Segments=24)
        Kit.Block(Caption + '.Shaft', 'BrushedSteel', F.ShiftedLocal((Length * 0.5, 0.0, 0.0)),
                  Length - 0.040, 0.015, 0.007, Round=0.003)
        Kit.Cylinder(Caption + '.JawHub', 'BrushedSteel', FrameAt(F.Place((Length - 0.020, 0.0, 0.0))), 0.0105, 0.007,
                     Segments=20)
        for S in (-1.0, 1.0):
            A = math.radians(Yaw + S * 32.0)
            Centre = F.Place((Length - 0.014, S * 0.006, 0.0))
            PF = Frame(Centre, (math.cos(A), math.sin(A), 0.0), (-math.sin(A), math.cos(A), 0.0), (0.0, 0.0, 1.0))
            Kit.Block(Caption + ('.ProngL' if S < 0 else '.ProngR'), 'BrushedSteel', PF, 0.024, 0.0075, 0.007, Round=0.002)

    Wrench('Cabinet.WrenchBig', (-0.300, 0.090, MatTop), -8.0, 0.210)
    Wrench('Cabinet.WrenchMid', (-0.280, 0.015, MatTop), 3.0, 0.190)
    Wrench('Cabinet.WrenchSmall', (-0.320, -0.060, MatTop), 12.0, 0.170)

    HF = YawFrame((0.130, -0.110, MatTop + 0.0145), -24.0)
    Kit.Revolve('Cabinet.HammerHandle', 'Plywood', FrameAt(HF.Origin, HF.XAxis),
                Lathe([(0.0, 0.0), (0.011, 0.004), (0.0125, 0.100), (0.0135, 0.220), (0.0145, 0.300),
                       (0.013, 0.315), (0.0, 0.315)]), 20)
    HeadCentre = HF.Place((0.298, 0.0, 0.0))
    Kit.Cylinder('Cabinet.HammerHead', 'BrushedSteel', FrameAt(HF.Place((0.298, -0.050, 0.0)), HF.YAxis), 0.0135, 0.100,
                 Segments=20)
    Kit.Revolve('Cabinet.HammerBall', 'BrushedSteel', FrameAt(HF.Place((0.298, 0.044, 0.0)), HF.YAxis),
                Lathe([(0.0135 * math.sin(math.pi * Step / 10), 0.0135 * (1.0 - math.cos(math.pi * Step / 10)))
                       for Step in range(11)]), 20)
    Kit.Cylinder('Cabinet.HammerFace', 'BrushedSteel', FrameAt(HF.Place((0.298, -0.058, 0.0)), HF.YAxis),
                 0.0145, 0.008, Segments=20)

    PF0 = YawFrame((0.020, 0.110, MatTop + 0.006), 15.0)
    for Index, (Sign, Zo) in enumerate(((1.0, 0.0), (-1.0, 0.004))):
        JawF = YawFrame(PF0.Place((0.030, Sign * 0.007, Zo)), 15.0 + Sign * 6.0)
        Kit.Block('Cabinet.PlierJaw%d' % Index, 'BrushedSteel', JawF.ShiftedLocal((0.0, 0.0, -0.0055)),
                  0.062, 0.015, 0.011, Round=0.002)
        GripF = YawFrame(PF0.Place((0.118, -Sign * 0.015, Zo)), 15.0 - Sign * 13.0)
        Kit.Block('Cabinet.PlierHandle%d' % Index, 'AnodizedBlack', GripF.ShiftedLocal((0.0, 0.0, -0.006)),
                  0.112, 0.014, 0.012, Round=0.003)
        Kit.Block('Cabinet.PlierGrip%d' % Index, 'GripRubber', GripF.ShiftedLocal((0.028, 0.0, -0.0075)),
                  0.058, 0.018, 0.015, Round=0.004)
    Kit.Cylinder('Cabinet.PlierPivot', 'BrushedSteel', FrameAt(PF0.Place((0.064, 0.0, -0.006))), 0.010, 0.022, Segments=18)

    Kit.Block('Cabinet.TapeBoot', 'GripRubber', FrameAt((0.335, 0.105, MatTop)), 0.076, 0.040, 0.014, Round=0.003)
    Kit.Block('Cabinet.TapeBody', 'CraneYellow', FrameAt((0.335, 0.105, MatTop + 0.010)), 0.072, 0.036, 0.056, Round=0.008)
    Kit.Cylinder('Cabinet.TapeLabel', 'AnodizedBlack', FrameAt((0.335, 0.1225, MatTop + 0.038), (0.0, 1.0, 0.0)),
                 0.019, 0.0035, Segments=24)
    Kit.Block('Cabinet.TapeBlade', 'BrushedSteel', FrameAt((0.335, 0.125, MatTop + 0.0015)), 0.019, 0.038, 0.0015, Round=0.0005)

    #-- in the open drawer: three screwdrivers, a socket rail with six sockets, loose hex bolts
    def Screwdriver(Caption, Origin, HandleMat):
        Kit.Revolve(Caption + '.Handle', HandleMat, FrameAt(Origin, (1.0, 0.0, 0.0)),
                    Lathe([(0.0, 0.0), (0.0105, 0.001), (0.0145, 0.018), (0.0155, 0.045), (0.0135, 0.072),
                           (0.0085, 0.090), (0.0075, 0.096), (0.0, 0.096)]), 20)
        Kit.Cylinder(Caption + '.Shaft', 'BrushedSteel', FrameAt(Add(Origin, (0.090, 0.0, 0.0)), (1.0, 0.0, 0.0)),
                     0.0035, 0.115, Segments=12)
        Kit.Revolve(Caption + '.Tip', 'BrushedSteel', FrameAt(Add(Origin, (0.200, 0.0, 0.0)), (1.0, 0.0, 0.0)),
                    Lathe([(0.0035, 0.0), (0.0008, 0.012), (0.0, 0.012)]), 12)

    Screwdriver('Cabinet.ScrewRed', (-0.300, TrayY - 0.090, 0.9135), 'SignalRed')
    Screwdriver('Cabinet.ScrewBlue', (-0.285, TrayY - 0.030, 0.9135), 'CobaltBlue')
    Screwdriver('Cabinet.ScrewBlack', (-0.300, TrayY + 0.030, 0.9135), 'AnodizedBlack')
    Kit.Block('Cabinet.SocketRail', 'BrushedSteel', FrameAt((-0.130, TrayY + 0.115, 0.898)), 0.240, 0.020, 0.008, Round=0.001)
    for Index, R in enumerate((0.0085, 0.0095, 0.0105, 0.0115, 0.0125, 0.0135)):
        Kit.Cylinder('Cabinet.Socket%d' % Index, 'MachinedAlloy',
                     FrameAt((-0.220 + Index * 0.036, TrayY + 0.115, 0.906)), R, 0.024, Segments=18)
    for Index, (Bx, By) in enumerate(((0.180, -0.070), (0.215, -0.045), (0.195, -0.015))):
        Kit.Prism('Cabinet.Bolt%d' % Index, 'BrushedSteel', FrameAt((Bx, TrayY + By, 0.898)), 0.0075, 6, 0.007)

    #-- one cabinet, one weld group
    Kit.Weld('Cabinet.*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                                       WORKBENCH
#------------------------------------------------------------------------------------------------------------------------

def BuildWorkbench():
    Kit = Part(
        'Workbench',
        'Heavy Workbench',
        '1.8 m steel-frame bench · plywood top · drawer bank · blue engineer’s vice with live jaw opening',
        'Heavy workshop bench with a bench vice, drawer bank and shelf stores.')

    JawOpening = Kit.Parameter('Vice.JawOpening', 0.055, 0.0, 0.120, 'distance between the vice jaw faces')
    Opening = JawOpening.Current
    Top = 0.900

    #-- top slab with a steel strip along the front edge, tube legs on rubber pads, stretchers, shelf
    Kit.Block('Bench.Top', 'Plywood', FrameAt((0.0, 0.0, 0.850)), 1.800, 0.750, 0.050, Round=0.004)
    Kit.Block('Bench.TopStrip', 'AnodizedBlack', FrameAt((0.0, 0.3735, 0.855)), 1.800, 0.005, 0.040, Round=0.001)
    for Sx in (-1.0, 1.0):
        for Sy in (-1.0, 1.0):
            Tag = '%s%s' % ('L' if Sx < 0 else 'R', 'B' if Sy < 0 else 'F')
            Kit.Block('Bench.Leg' + Tag, 'PowderCoatBlack', FrameAt((Sx * 0.800, Sy * 0.300, 0.020)), 0.060, 0.060, 0.830, Round=0.003)
            Kit.Block('Bench.FootPad' + Tag, 'GripRubber', FrameAt((Sx * 0.800, Sy * 0.300, 0.0)), 0.095, 0.095, 0.020, Round=0.003)
    for Sy in (-1.0, 1.0):
        Kit.Block('Bench.Stretcher%s' % ('B' if Sy < 0 else 'F'), 'PowderCoatBlack',
                  FrameAt((0.0, Sy * 0.300, 0.180)), 1.600, 0.040, 0.080, Round=0.002)
    for Sx in (-1.0, 1.0):
        Kit.Block('Bench.StretcherSide%s' % ('L' if Sx < 0 else 'R'), 'PowderCoatBlack',
                  FrameAt((Sx * 0.800, 0.0, 0.180)), 0.040, 0.560, 0.080, Round=0.002)
    Kit.Block('Bench.Shelf', 'Plywood', FrameAt((0.0, 0.0, 0.260)), 1.640, 0.630, 0.030, Round=0.002)

    #-- drawer bank under the right end of the top
    Kit.Block('Bench.DrawerHousing', 'PowderCoatGrey', FrameAt((0.500, 0.0, 0.600)), 0.640, 0.660, 0.250, Round=0.004)
    for Index, Z0 in enumerate((0.615, 0.726)):
        Kit.Block('Bench.DrawerFront%d' % Index, 'AnodizedBlack', FrameAt((0.500, 0.327, Z0)), 0.560, 0.018, 0.105, Round=0.002)
        Kit.Block('Bench.DrawerPull%d' % Index, 'SatinAluminium', FrameAt((0.500, 0.337, Z0 + 0.0415)), 0.360, 0.012, 0.020, Round=0.002)

    #-- shelf stores: an open crate with a gear blank and shaft, two oil bottles, a red toolbox
    Kit.Block('Bench.CrateBottom', 'GalvanisedSteel', FrameAt((-0.450, 0.0, 0.290)), 0.460, 0.320, 0.012, Round=0.002)
    for Sy in (-1.0, 1.0):
        Kit.Block('Bench.CrateSide%s' % ('B' if Sy < 0 else 'F'), 'GalvanisedSteel',
                  FrameAt((-0.450, Sy * 0.156, 0.302)), 0.460, 0.008, 0.150, Round=0.001)
    for Sx in (-1.0, 1.0):
        Kit.Block('Bench.CrateEnd%s' % ('L' if Sx < 0 else 'R'), 'GalvanisedSteel',
                  FrameAt((-0.450 + Sx * 0.226, 0.0, 0.302)), 0.008, 0.304, 0.150, Round=0.001)
    Kit.Cylinder('Bench.CrateGear', 'AnodizedBlack', FrameAt((-0.500, 0.040, 0.302)), 0.055, 0.035, Segments=24)
    Kit.Cylinder('Bench.CrateShaft', 'BrushedSteel', FrameAt((-0.550, -0.050, 0.316), (1.0, 0.0, 0.0)), 0.014, 0.200, Segments=16)
    for Index, (Bx, By, Mat) in enumerate(((0.300, 0.180, 'CobaltBlue'), (0.385, -0.140, 'SignalRed'))):
        Kit.Revolve('Bench.OilBottle%d' % Index, Mat, FrameAt((Bx, By, 0.290)),
                    Lathe([(0.0, 0.0), (0.034, 0.0), (0.034, 0.125), (0.026, 0.150), (0.011, 0.160),
                           (0.011, 0.175), (0.0, 0.175)]), 24)
        Kit.Cylinder('Bench.OilBottleCap%d' % Index, 'AnodizedBlack', FrameAt((Bx, By, 0.460)), 0.013, 0.018, Segments=16)
    Kit.Block('Bench.ShelfToolbox', 'SignalRed', FrameAt((0.520, 0.100, 0.290)), 0.440, 0.210, 0.165, Round=0.008)
    Kit.Block('Bench.ShelfToolboxLid', 'SignalRed', FrameAt((0.520, 0.100, 0.452)), 0.460, 0.230, 0.035, Round=0.008)
    Kit.Pipe('Bench.ShelfToolboxHandle', 'BrushedSteel',
             [(0.400, 0.100, 0.487), (0.420, 0.100, 0.520), (0.460, 0.100, 0.538), (0.580, 0.100, 0.538),
              (0.620, 0.100, 0.520), (0.640, 0.100, 0.487)], 0.009, Segments=12)
    for Sx in (-1.0, 1.0):
        Kit.Block('Bench.ShelfToolboxLatch%s' % ('L' if Sx < 0 else 'R'), 'AnodizedBlack',
                  FrameAt((0.520 + Sx * 0.130, 0.206, 0.440)), 0.035, 0.006, 0.030, Round=0.001)

    #-- engineer's vice at the left corner: swivel base, fixed jaw, sliding jaw on the screw, T-handle
    Vx, Vy = -0.720, 0.180
    Kit.Cylinder('Bench.ViceSwivel', 'AnodizedBlue', FrameAt((Vx, Vy, Top)), 0.080, 0.018, Segments=28)
    Kit.Block('Bench.ViceFlange', 'AnodizedBlue', FrameAt((Vx, Vy, Top + 0.018)), 0.170, 0.120, 0.025, Round=0.004)
    for Sx in (-1.0, 1.0):
        for Sy in (-1.0, 1.0):
            Kit.Prism('Bench.ViceBolt%s%s' % ('L' if Sx < 0 else 'R', 'B' if Sy < 0 else 'F'), 'BrushedSteel',
                      FrameAt((Vx + Sx * 0.062, Vy + Sy * 0.042, Top + 0.043)), 0.008, 6, 0.010)
    Kit.Block('Bench.ViceBody', 'AnodizedBlue', FrameAt((-0.600, Vy, 0.950)), 0.360, 0.090, 0.070, Round=0.004)
    Kit.Block('Bench.ViceFixedJaw', 'AnodizedBlue', FrameAt((-0.740, Vy, 0.943)), 0.070, 0.130, 0.117, Round=0.004)
    Kit.Block('Bench.ViceFixedFace', 'BrushedSteel', FrameAt((-0.701, Vy, 1.015)), 0.008, 0.125, 0.045, Round=0.001)
    Kit.Block('Bench.ViceAnvil', 'MachinedAlloy', FrameAt((-0.7525, Vy, 1.059)), 0.045, 0.100, 0.006, Round=0.001)
    FaceX = -0.697 + Opening
    Kit.Block('Bench.ViceSlidingJaw', 'AnodizedBlue', FrameAt((FaceX + 0.0275, Vy, 0.960)), 0.055, 0.125, 0.100, Round=0.004)
    Kit.Block('Bench.ViceSlidingFace', 'BrushedSteel', FrameAt((FaceX + 0.004, Vy, 1.015)), 0.008, 0.125, 0.045, Round=0.001)
    Kit.Cylinder('Bench.ViceScrew', 'BrushedSteel', FrameAt((FaceX + 0.055, Vy, 0.985), (1.0, 0.0, 0.0)),
                 0.011, -0.390 - (FaceX + 0.055), Segments=16)
    Kit.Cylinder('Bench.ViceHub', 'AnodizedBlue', FrameAt((-0.428, Vy, 0.985), (1.0, 0.0, 0.0)), 0.027, 0.055, Segments=24)
    Kit.Cylinder('Bench.ViceHandleBar', 'BrushedSteel', FrameAt((-0.395, Vy - 0.120, 0.985), (0.0, 1.0, 0.0)),
                 0.007, 0.240, Segments=14)
    for Index, Sy in enumerate((-1.0, 1.0)):
        Kit.Revolve('Bench.ViceHandleBall%d' % Index, 'AnodizedBlack',
                    FrameAt((-0.395, Vy + Sy * 0.120 - 0.0115, 0.985), (0.0, 1.0, 0.0)),
                    Lathe([(0.0115 * math.sin(math.pi * Step / 10), 0.0115 * (1.0 - math.cos(math.pi * Step / 10)))
                           for Step in range(11)]), 18)

    #-- on the top: a gear blank with cut teeth, a pump oil can, a steel rule
    Kit.Cylinder('Bench.GearBlank', 'MachinedAlloy', FrameAt((0.150, -0.120, Top)), 0.042, 0.016, Segments=32)
    Kit.Cylinder('Bench.GearHub', 'MachinedAlloy', FrameAt((0.150, -0.120, Top)), 0.016, 0.024, Segments=20)
    for Index in range(12):
        A = Index * math.pi / 6.0
        TF = Frame((0.150 + 0.047 * math.cos(A), -0.120 + 0.047 * math.sin(A), Top),
                   (math.cos(A), math.sin(A), 0.0), (-math.sin(A), math.cos(A), 0.0), (0.0, 0.0, 1.0))
        Kit.Block('Bench.GearTooth%d' % Index, 'MachinedAlloy', TF, 0.013, 0.012, 0.016, Round=0.001)
    Kit.Revolve('Bench.OilCan', 'SignalRed', FrameAt((0.450, 0.150, Top)),
                Lathe([(0.0, 0.0), (0.032, 0.0), (0.036, 0.010), (0.036, 0.070), (0.028, 0.095),
                       (0.012, 0.110), (0.010, 0.115), (0.0, 0.115)]), 28)
    Kit.Cylinder('Bench.OilCanSpout', 'BrushedSteel', FrameAt((0.450, 0.150, Top + 0.105), Normalize((0.5, 0.0, 0.866))),
                 0.004, 0.090, Segments=12)
    Kit.Block('Bench.SteelRule', 'BrushedSteel', FrameAt((0.020, 0.240, Top)), 0.300, 0.025, 0.0015, Round=0.0005)

    #-- one bench, one weld group
    Kit.Weld('Bench.*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                                     TYRE CAROUSEL RACK
#------------------------------------------------------------------------------------------------------------------------

def BuildTyreCarouselRack():
    Kit = Part(
        'TyreCarouselRack',
        'Rotating Tyre Carousel Rack',
        'Manual rotating carousel · tyres stored upright on pegged tiers · alloy rims with lug nuts',
        'Rotating tyre storage carousel with car tyres on three pegged tiers.')

    Levels = int(round(Kit.Parameter('Carousel.Levels', 3.0, 2.0, 4.0, 'number of rotating tiers').Current))
    Pitch = 0.700
    FirstTop = 0.160
    MastTop = FirstTop + (Levels - 1) * Pitch + 0.720
    TyreR = 0.317
    RingR = 0.600

    #-- base: foot ring, plinth disc, bearing race, mast flange and mast
    Kit.Cylinder('Carousel.BaseRing', 'PowderCoatGrey', FrameAt((0.0, 0.0, 0.0)), 0.780, 0.030, Segments=48)
    Kit.Cylinder('Carousel.BaseDisc', 'PowderCoatGrey', FrameAt((0.0, 0.0, 0.030)), 0.720, 0.055, Segments=48)
    Kit.Revolve('Carousel.BaseRace', 'MachinedAlloy', FrameAt((0.0, 0.0, 0.085)),
                Lathe([(0.280, 0.0), (0.320, 0.0), (0.330, 0.010), (0.320, 0.020), (0.280, 0.020), (0.280, 0.0)]), 40)
    Kit.Cylinder('Carousel.MastFlange', 'PowderCoatGrey', FrameAt((0.0, 0.0, 0.085)), 0.110, 0.025, Segments=32)
    Kit.Cylinder('Carousel.Mast', 'PowderCoatGrey', FrameAt((0.0, 0.0, 0.085)), 0.055, MastTop - 0.085, Segments=32)
    Kit.Cylinder('Carousel.MastCap', 'AnodizedBlack', FrameAt((0.0, 0.0, MastTop)), 0.085, 0.030, Segments=28)
    Kit.Revolve('Carousel.Finial', 'AnodizedBlack', FrameAt((0.0, 0.0, MastTop + 0.030)),
                Lathe([(0.034 * math.sin(math.pi * Step / 10), 0.034 * (1.0 - math.cos(math.pi * Step / 10)))
                       for Step in range(11)]), 24)
    Kit.Weld('Carousel.Base*', 'Carousel.Mast*', 'Carousel.Finial')

    #-- tyre and rim profiles, shared by every wheel on the rack (205/55 R16 class: Ø634 mm)
    TyreProfile = [(0.200, -0.085), (0.255, -0.100), (0.300, -0.096), (0.316, -0.060), (0.317, 0.000),
                   (0.316, 0.060), (0.300, 0.096), (0.255, 0.100), (0.200, 0.085), (0.200, -0.085)]
    RimProfile = [(0.0, 0.085), (0.150, 0.085), (0.185, 0.082), (0.201, 0.060), (0.201, -0.060),
                  (0.185, -0.080), (0.150, -0.055), (0.0, -0.055)]
    Offsets = (0.0, 24.0, 48.0, 12.0)

    for Level in range(Levels):
        Tag = 'Carousel.Tier%d.' % (Level + 1)
        DiscTop = FirstTop + Level * Pitch
        Offset = math.radians(Offsets[Level % len(Offsets)])

        Kit.Cylinder(Tag + 'Disc', 'PowderCoatGrey', FrameAt((0.0, 0.0, DiscTop - 0.035)), 0.640, 0.035, Inner=0.0555, Segments=48)
        Kit.Cylinder(Tag + 'Hub', 'AnodizedBlack', FrameAt((0.0, 0.0, DiscTop - 0.035)), 0.085, 0.100, Inner=0.0555, Segments=28)

        #-- retaining pegs between the tyres, ball caps on top
        for K in range(5):
            A = Offset + math.radians((K + 0.5) * 72.0)
            Px, Py = RingR * math.cos(A), RingR * math.sin(A)
            Kit.Cylinder(Tag + 'Peg%d' % K, 'MachinedAlloy', FrameAt((Px, Py, DiscTop - 0.010)), 0.016, 0.350, Segments=16)
            Kit.Cylinder(Tag + 'PegFoot%d' % K, 'MachinedAlloy', FrameAt((Px, Py, DiscTop - 0.002)), 0.027, 0.014, Segments=18)
            Kit.Revolve(Tag + 'PegCap%d' % K, 'MachinedAlloy', FrameAt((Px, Py, DiscTop + 0.324)),
                        Lathe([(0.016 * math.sin(math.pi * Step / 8), 0.016 * (1.0 - math.cos(math.pi * Step / 8)))
                               for Step in range(9)]), 16)

        #-- five wheels standing upright, faces out, each on its own radial axis
        for K in range(5):
            A = Offset + math.radians(K * 72.0)
            Radial = (math.cos(A), math.sin(A), 0.0)
            Centre = (RingR * math.cos(A), RingR * math.sin(A), DiscTop + TyreR - 0.004)
            TF = FrameAt(Centre, Radial)
            W = Tag + 'Tyre%d' % K
            Kit.Revolve(W, 'GripRubber', TF, Lathe(TyreProfile), 36)
            Kit.Revolve(W + 'Rim', 'SatinAluminium', TF, Lathe(RimProfile), 32)
            Kit.Cylinder(W + 'Face', 'MachinedAlloy', FrameAt(TF.Place((0.0, 0.0, 0.085)), Radial), 0.165, 0.008, Segments=32)
            Kit.Cylinder(W + 'Cap', 'AnodizedBlack', FrameAt(TF.Place((0.0, 0.0, 0.093)), Radial), 0.028, 0.006, Segments=20)
            for Lug in range(5):
                LA = Lug * 2.0 * math.pi / 5.0 + 0.3
                Kit.Cylinder(W + 'Lug%d' % Lug, 'BrushedSteel',
                             FrameAt(TF.Place((0.055 * math.cos(LA), 0.055 * math.sin(LA), 0.090)), Radial),
                             0.011, 0.008, Segments=6)

        #-- push handle on the top tier only, so the rack can be spun by hand
        if Level == Levels - 1:
            Hz = DiscTop + 0.030
            Kit.Cylinder(Tag + 'Handle', 'MachinedAlloy', FrameAt((0.060, 0.0, Hz), (1.0, 0.0, 0.0)), 0.014, 0.250, Segments=16)
            Kit.Cylinder(Tag + 'HandleGrip', 'GripRubber', FrameAt((0.170, 0.0, Hz), (1.0, 0.0, 0.0)), 0.0175, 0.150, Segments=16)
            Kit.Revolve(Tag + 'HandleBall', 'AnodizedBlack', FrameAt((0.310, 0.0, Hz), (1.0, 0.0, 0.0)),
                        Lathe([(0.0175 * math.sin(math.pi * Step / 10), 0.0175 * (1.0 - math.cos(math.pi * Step / 10)))
                               for Step in range(11)]), 18)

        Kit.Weld(Tag + '*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                                     INDUSTRIAL HIGH-BAY LIGHT
#------------------------------------------------------------------------------------------------------------------------

def BuildHighBayLight():
    Kit = Part(
        'HighBayLight',
        'LED High-Bay Pendant',
        'Finned UFO high-bay luminaire · opal diffuser · stem suspension with safety cable',
        'Industrial LED high-bay pendant light for the workshop ceiling.')

    Drop = Kit.Parameter('HighBay.Drop', 0.850, 0.400, 1.600, 'stem drop from the driver housing to the ceiling canopy')

    #-- opal diffuser lens, domed, its underside on the z = 0 plane like every hanging fitting in the kit
    Kit.Revolve('HighBay.Lens', 'OpalDiffuser', FrameAt((0.0, 0.0, 0.0)),
                Lathe([(0.0, 0.002), (0.120, 0.0), (0.148, 0.004), (0.150, 0.012), (0.150, 0.026), (0.0, 0.026)]), 40)

    #-- finned heatsink housing: the ribs are steps in the lathe profile, not separate solids
    HousingProfile = [(0.150, 0.020), (0.172, 0.028), (0.182, 0.034), (0.174, 0.040), (0.182, 0.046),
                      (0.174, 0.052), (0.182, 0.058), (0.174, 0.064), (0.182, 0.070), (0.174, 0.076),
                      (0.182, 0.082), (0.174, 0.088), (0.180, 0.096), (0.168, 0.115), (0.140, 0.138),
                      (0.095, 0.156), (0.062, 0.166), (0.062, 0.182), (0.0, 0.182)]
    Kit.Revolve('HighBay.Housing', 'AnodizedBlack', FrameAt((0.0, 0.0, 0.0)), Lathe(HousingProfile), 44)

    #-- driver drum on top, cable gland on its flank, stem and safety cable up to the ceiling canopy
    Kit.Cylinder('HighBay.Driver', 'AnodizedBlack', FrameAt((0.0, 0.0, 0.175)), 0.055, 0.045, Segments=28)
    Kit.Cylinder('HighBay.DriverLid', 'AnodizedBlack', FrameAt((0.0, 0.0, 0.218)), 0.062, 0.010, Segments=28)
    Kit.Cylinder('HighBay.Gland', 'BrushedSteel', FrameAt((0.050, 0.0, 0.192), (1.0, 0.0, 0.0)), 0.011, 0.028, Segments=16)
    StemTop = 0.210 + Drop.Current
    Kit.Cylinder('HighBay.Stem', 'AnodizedBlack', FrameAt((0.0, 0.0, 0.210)), 0.016, Drop.Current, Segments=20)
    Kit.Cylinder('HighBay.SafetyCable', 'BrushedSteel', FrameAt((0.028, 0.0, 0.225)), 0.004, StemTop - 0.225, Segments=10)
    Kit.Revolve('HighBay.Canopy', 'AnodizedBlack', FrameAt((0.0, 0.0, StemTop - 0.012)),
                Lathe([(0.020, 0.0), (0.075, 0.012), (0.085, 0.030), (0.085, 0.042), (0.0, 0.042)]), 32)
    Kit.Cylinder('HighBay.CeilingPlate', 'AnodizedBlack', FrameAt((0.0, 0.0, StemTop + 0.030)), 0.085, 0.006, Segments=32)

    #-- one fitting, one weld group
    Kit.Weld('HighBay.*')
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                     RECTANGULAR CAROUSELS ROTATING ABOUT X
#------------------------------------------------------------------------------------------------------------------------
#    The round carousel above spins about Z. These two spin about a horizontal X axle instead, inside rectangular
#    frames: the vertical chain carousel (carriers on front and back chain runs between top and bottom sprocket
#    shafts, Vidir pattern) and the horizontal-axle rotor (four cradle arms on one shaft between portal frames).
#    Tyres are the 205/55 R16 class scaled to 87% (Ø552 mm) so three fit a carrier/row.

_TYRE_PROFILE = [(0.200, -0.085), (0.255, -0.100), (0.300, -0.096), (0.316, -0.060), (0.317, 0.000),
                 (0.316, 0.060), (0.300, 0.096), (0.255, 0.100), (0.200, 0.085), (0.200, -0.085)]
_RIM_PROFILE = [(0.0, 0.085), (0.150, 0.085), (0.185, 0.082), (0.201, 0.060), (0.201, -0.060),
                (0.185, -0.080), (0.150, -0.055), (0.0, -0.055)]


def _Wheel(Kit, Prefix, TF, S):
    """📝 One tyre on its rim, face out along TF's Z: rubber, alloy rim, face plate, centre cap, five lug nuts."""
    Kit.Revolve(Prefix, 'GripRubber', TF, Lathe([(R * S, A * S) for R, A in _TYRE_PROFILE]), 36)
    Kit.Revolve(Prefix + '.Rim', 'SatinAluminium', TF, Lathe([(R * S, A * S) for R, A in _RIM_PROFILE]), 32)
    Kit.Cylinder(Prefix + '.Face', 'MachinedAlloy', FrameAt(TF.Place((0.0, 0.0, 0.085 * S)), TF.ZAxis),
                 0.165 * S, 0.008, Segments=32)
    Kit.Cylinder(Prefix + '.Cap', 'AnodizedBlack', FrameAt(TF.Place((0.0, 0.0, 0.093 * S)), TF.ZAxis),
                 0.028 * S, 0.006, Segments=20)
    for Lug in range(5):
        LA = Lug * 2.0 * math.pi / 5.0 + 0.3
        Kit.Cylinder(Prefix + '.Lug%d' % Lug, 'BrushedSteel',
                     FrameAt(TF.Place((0.055 * S * math.cos(LA), 0.055 * S * math.sin(LA), 0.090 * S)), TF.ZAxis),
                     0.011 * S, 0.008, Segments=6)


def BuildVerticalTyreCarousel():
    Kit = Part(
        'VerticalTyreCarousel',
        'Vertical Chain Tyre Carousel',
        'Rectangular portal frame · carriers on front and back chain runs about horizontal X shafts · cradle pipes',
        'Vertical tyre carousel: three carriers per run, tyres upright in cradle pipes between sprocket shafts.')

    S = 0.87
    F = 'CarouselV.Frame.'
    R = 'CarouselV.Rotor.'

    #-- rectangular portal frame: corner posts, top/bottom rails, side mid rails, bearing beams
    for Sx in (-1.0, 1.0):
        for Sy in (-1.0, 1.0):
            Tag = '%s%s' % ('L' if Sx < 0 else 'R', 'B' if Sy < 0 else 'F')
            Kit.Block(F + 'Post' + Tag, 'PowderCoatGrey', FrameAt((Sx * 1.100, Sy * 0.550, 0.020)), 0.080, 0.080, 2.580, Round=0.004)
            Kit.Block(F + 'Foot' + Tag, 'GripRubber', FrameAt((Sx * 1.100, Sy * 0.550, 0.0)), 0.150, 0.150, 0.020, Round=0.003)
    for Sy in (-1.0, 1.0):
        Tag = 'B' if Sy < 0 else 'F'
        Kit.Block(F + 'TopRailX' + Tag, 'PowderCoatGrey', FrameAt((0.0, Sy * 0.550, 2.510)), 2.280, 0.070, 0.090, Round=0.003)
        Kit.Block(F + 'BottomRailX' + Tag, 'PowderCoatGrey', FrameAt((0.0, Sy * 0.550, 0.100)), 2.280, 0.070, 0.090, Round=0.003)
    for Sx in (-1.0, 1.0):
        Tag = 'L' if Sx < 0 else 'R'
        Kit.Block(F + 'TopRailY' + Tag, 'PowderCoatGrey', FrameAt((Sx * 1.100, 0.0, 2.510)), 0.070, 1.180, 0.090, Round=0.003)
        Kit.Block(F + 'BottomRailY' + Tag, 'PowderCoatGrey', FrameAt((Sx * 1.100, 0.0, 0.100)), 0.070, 1.180, 0.090, Round=0.003)
        Kit.Block(F + 'MidRailY' + Tag, 'PowderCoatGrey', FrameAt((Sx * 1.100, 0.0, 1.260)), 0.070, 1.180, 0.080, Round=0.003)
        Kit.Block(F + 'BearingBeamLow' + Tag, 'PowderCoatGrey', FrameAt((Sx * 1.100, 0.0, 0.220)), 0.090, 1.180, 0.100, Round=0.003)
        Kit.Block(F + 'BearingBeamHigh' + Tag, 'PowderCoatGrey', FrameAt((Sx * 1.100, 0.0, 2.360)), 0.090, 1.180, 0.100, Round=0.003)
        for Zi, Z in enumerate((0.350, 2.300)):
            Kit.Cylinder(F + 'Bearing%s%d' % (Tag, Zi), 'AnodizedBlack',
                         FrameAt((Sx * 1.100 - 0.040, 0.0, Z), (1.0, 0.0, 0.0)), 0.080, 0.080, Inner=0.046, Segments=24)

    #-- drive: gearbox and motor hung on the +x end of the top shaft, torque arm up to the top rail
    Kit.Block(F + 'Gearbox', 'AnodizedBlack', FrameAt((1.220, 0.0, 2.200)), 0.160, 0.200, 0.200, Round=0.006)
    Kit.Block(F + 'TorqueArm', 'AnodizedBlack', FrameAt((1.180, 0.0, 2.400)), 0.240, 0.060, 0.200, Round=0.003)
    Kit.Cylinder(F + 'Motor', 'AnodizedBlack', FrameAt((1.300, 0.0, 2.300), (1.0, 0.0, 0.0)), 0.072, 0.240, Segments=24)
    Kit.Cylinder(F + 'MotorCap', 'AnodizedBlack', FrameAt((1.540, 0.0, 2.300), (1.0, 0.0, 0.0)), 0.055, 0.025, Segments=20)
    Kit.Weld(F + '*')

    #-- rotor: two sprocket shafts, four sprockets, front and back chain runs
    for Zi, Z in enumerate((0.350, 2.300)):
        Kit.Cylinder(R + 'Shaft%d' % Zi, 'BrushedSteel', FrameAt((-1.140, 0.0, Z), (1.0, 0.0, 0.0)), 0.045, 2.280, Segments=20)
        for Sx in (-1.0, 1.0):
            Tag = 'L' if Sx < 0 else 'R'
            Kit.Cylinder(R + 'Sprocket%s%d' % (Tag, Zi), 'AnodizedBlack',
                         FrameAt((Sx * 0.950 - 0.016, 0.0, Z), (1.0, 0.0, 0.0)), 0.280, 0.032, Segments=36)
            Kit.Cylinder(R + 'SprocketHub%s%d' % (Tag, Zi), 'MachinedAlloy',
                         FrameAt((Sx * 0.950 - 0.028, 0.0, Z), (1.0, 0.0, 0.0)), 0.080, 0.056, Segments=20)
    for Sx in (-1.0, 1.0):
        for Sy in (-1.0, 1.0):
            Tag = '%s%s' % ('L' if Sx < 0 else 'R', 'B' if Sy < 0 else 'F')
            Kit.Block(R + 'Chain' + Tag, 'AnodizedBlack', FrameAt((Sx * 0.950, Sy * 0.280, 0.350)), 0.035, 0.028, 1.950, Round=0.002)

    #-- carriers: cradle pipes tangent to the tread, top limiter bar, end brackets to the chains, three wheels
    for Run, Sg in (('F', 1.0), ('B', -1.0)):
        Yc = Sg * 0.420
        for Ci, Zc in enumerate((0.700, 1.320, 1.940)):
            C = R + 'Carrier%s%d.' % (Run, Ci)
            for Pi, Dy in enumerate((-0.205, 0.205)):
                Kit.Cylinder(C + 'Pipe%d' % Pi, 'MachinedAlloy',
                             FrameAt((-0.940, Yc + Dy, Zc - 0.205), (1.0, 0.0, 0.0)), 0.021, 1.880, Segments=16)
            Kit.Cylinder(C + 'Limiter', 'MachinedAlloy', FrameAt((-0.940, Yc, Zc + 0.290), (1.0, 0.0, 0.0)),
                         0.018, 1.880, Segments=14)
            for Sx in (-1.0, 1.0):
                Tag = 'L' if Sx < 0 else 'R'
                Kit.Block(C + 'Bracket' + Tag, 'AnodizedBlack', FrameAt((Sx * 0.920, Yc, Zc - 0.250)), 0.040, 0.540, 0.360, Round=0.003)
                Kit.Block(C + 'Cheek' + Tag, 'AnodizedBlack', FrameAt((Sx * 0.920, Yc, Zc + 0.100)), 0.040, 0.100, 0.200, Round=0.002)
            for Ti, Tx in enumerate((-0.570, 0.0, 0.570)):
                _Wheel(Kit, C + 'Tyre%d' % Ti, FrameAt((Tx, Yc, Zc), (0.0, Sg, 0.0)), S)

    Kit.Weld(R + '*')
    return Kit


def BuildHorizontalAxleTyreCarousel():
    Kit = Part(
        'HorizontalAxleTyreCarousel',
        'Horizontal-Axle Tyre Carousel',
        'Rectangular portal frames · four cradle arms on one horizontal X shaft · tyres captive in pipe cradles',
        'Horizontal-axle tyre carousel: four rotating cradle arms between rectangular portal frames.')

    S = 0.87
    AxleZ = 1.300
    F = 'Ferris.Frame.'
    R = 'Ferris.Rotor.'

    #-- two rectangular portal frames joined by top and bottom side rails
    for Sx in (-1.0, 1.0):
        Tag = 'L' if Sx < 0 else 'R'
        Kit.Block(F + 'FootRail' + Tag, 'PowderCoatGrey', FrameAt((Sx * 1.050, 0.0, 0.0)), 0.140, 1.500, 0.060, Round=0.003)
        Kit.Block(F + 'TopCrossbar' + Tag, 'PowderCoatGrey', FrameAt((Sx * 1.050, 0.0, 2.470)), 0.090, 1.330, 0.090, Round=0.003)
        Kit.Block(F + 'BearingBeam' + Tag, 'PowderCoatGrey', FrameAt((Sx * 1.050, 0.0, 1.180)), 0.100, 1.330, 0.120, Round=0.003)
        Kit.Cylinder(F + 'Bearing' + Tag, 'AnodizedBlack', FrameAt((Sx * 1.050 - 0.040, 0.0, AxleZ), (1.0, 0.0, 0.0)),
                     0.075, 0.080, Inner=0.036, Segments=24)
        for Sy in (-1.0, 1.0):
            Kit.Block(F + 'Post%s%s' % (Tag, 'B' if Sy < 0 else 'F'), 'PowderCoatGrey',
                      FrameAt((Sx * 1.050, Sy * 0.620, 0.060)), 0.090, 0.090, 2.500, Round=0.004)
    for Sy in (-1.0, 1.0):
        Tag = 'B' if Sy < 0 else 'F'
        Kit.Block(F + 'TopRail' + Tag, 'PowderCoatGrey', FrameAt((0.0, Sy * 0.620, 2.470)), 2.190, 0.070, 0.090, Round=0.003)
        Kit.Block(F + 'BottomRail' + Tag, 'PowderCoatGrey', FrameAt((0.0, Sy * 0.620, 0.060)), 2.190, 0.070, 0.090, Round=0.003)
    Kit.Weld(F + '*')

    #-- rotor: shaft with end caps, bored hub tube, four diagonal cradle arms
    Kit.Cylinder(R + 'Axle', 'BrushedSteel', FrameAt((-1.160, 0.0, AxleZ), (1.0, 0.0, 0.0)), 0.035, 2.320, Segments=20)
    Kit.Cylinder(R + 'AxleCapR', 'AnodizedBlack', FrameAt((1.160, 0.0, AxleZ), (1.0, 0.0, 0.0)), 0.052, 0.018, Segments=20)
    Kit.Cylinder(R + 'AxleCapL', 'AnodizedBlack', FrameAt((-1.178, 0.0, AxleZ), (1.0, 0.0, 0.0)), 0.052, 0.018, Segments=20)
    Kit.Cylinder(R + 'Hub', 'PowderCoatGrey', FrameAt((-0.920, 0.0, AxleZ), (1.0, 0.0, 0.0)), 0.075, 1.840, Inner=0.036, Segments=28)

    Rc = 1.020
    for Ai, Deg in enumerate((45.0, 135.0, 225.0, 315.0)):
        Phi = math.radians(Deg)
        Radial = (0.0, math.sin(Phi), math.cos(Phi))
        Tang = (0.0, math.cos(Phi), -math.sin(Phi))
        AF = Frame((0.0, 0.0, AxleZ), (1.0, 0.0, 0.0), Tang, Radial)
        C = R + 'Arm%d.' % Ai
        Kit.Block(C + 'Spoke', 'PowderCoatGrey', AF.ShiftedLocal((0.0, 0.0, 0.060)), 0.100, 0.070, 0.640, Round=0.004)
        Kit.Cylinder(C + 'Crossbar', 'MachinedAlloy', FrameAt(AF.Place((-0.880, 0.0, 0.700)), (1.0, 0.0, 0.0)),
                     0.024, 1.760, Segments=16)
        for Sx in (-1.0, 1.0):
            Kit.Cylinder(C + 'CrossbarBoss%s' % ('L' if Sx < 0 else 'R'), 'MachinedAlloy',
                         FrameAt(AF.Place((Sx * 0.800 - 0.070, 0.0, 0.700)), (1.0, 0.0, 0.0)),
                         0.050, 0.140, Segments=20)
        for Sx in (-1.0, 1.0):
            Kit.Block(C + 'Plate%s' % ('L' if Sx < 0 else 'R'), 'PowderCoatGrey',
                      AF.ShiftedLocal((Sx * 0.800, 0.0, 0.660)), 0.040, 0.560, 0.700, Round=0.004)
        for Pi, Dy in enumerate((-0.205, 0.205)):
            Kit.Cylinder(C + 'Pipe%d' % Pi, 'MachinedAlloy', FrameAt(AF.Place((-0.820, Dy, Rc - 0.205)), (1.0, 0.0, 0.0)),
                         0.021, 1.640, Segments=16)
        Kit.Cylinder(C + 'TopPipe', 'MachinedAlloy', FrameAt(AF.Place((-0.820, 0.0, Rc + 0.290)), (1.0, 0.0, 0.0)),
                     0.021, 1.640, Segments=16)
        for Ti, Tx in enumerate((-0.570, 0.0, 0.570)):
            _Wheel(Kit, C + 'Tyre%d' % Ti, FrameAt(AF.Place((Tx, 0.0, Rc)), (1.0, 0.0, 0.0)), S)

    Kit.Weld(R + '*')
    return Kit
