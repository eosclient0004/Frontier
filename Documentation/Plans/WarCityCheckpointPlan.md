# War-city runner: checkpoint asset study

## Direction

A free-route vehicle runner through a bomb-damaged city, not a closed racing circuit. Players choose gaps between wrecks, rubble and large armed machines that impede progress. The four supplied images inform the silhouette: low armored spider platforms, asymmetric heavy weapons, sensor clusters, articulated leg assemblies and layered military finishes. Weapons are fictional visual game assets.

## Work in this change

- `Automation/StudioKit/Parts/CheckpointMecha.py` authors an original four-legged SolidArc mechanical study with twin six-tube missile pods, cannon, optics, hydraulic elements, armour and a six-link rig.
- `Content/SolidArc/StudioKit/SpiderCheckpoint.solidarc` is its editable CAD document. `Content/Geometry/StudioKit/SpiderCheckpoint.glb` includes the 12-second `Checkpoint Scan` animation; the OBJ is a static Z-up export. The GLB is Y-up, in metres, with the forward direction +X. It can be inspected in the Studio Kit viewer by selecting **Spider Checkpoint** under Mecha.
- `Content/Geometry/StudioKit/Previews/SpiderCheckpoint.png` is a software-rendered still of the actual mesh, not a target-quality render.
- The build pipeline validates the SolidArc document, rig limits, closed individual solids and sampled floor bounds. Two targeted unit tests verify document export, sampled poses and the GLB animation channels.

## Honest status

**This is an early mechanical study, not the requested finished level or AAA-quality asset.** The current asset has flat procedural finishes and visibly simple forms, no UV textures, battle damage, detailed manufacturing surfaces, proper walking cycle or verified mechanical clearances. The legs perform a small bracing sweep and slide rather than planting their feet. It is not placed in a level, and its animation has not been connected to the Frontier runtime. The asset is not yet a checkpoint: no collision, player slowdown, target acquisition, missile behavior or gameplay logic exists. There is no second mech design or completed war-city runner in this change.

The repository already contains `Engine/GeometricRaster/GlobalIllumination/ApocalypticCityBuilder.cpp`, including an existing fractured-city scene, wrecks and a scripted vehicle course. It is a starting point to evaluate, **not** an assertion that it meets the requested open-route runner or visual fidelity; its existing automatic course needs replacement or adaptation and its visuals and performance need direct review. Its geometry includes procedural boxes, so it must not be presented as the requested high-fidelity environment without substantial asset replacement. The current engine glTF interchange must also be evaluated for complete multi-primitive, hierarchy, material and animation support before relying on the GLB in a runtime scene.

## Remaining production work

1. Replace the study's simplified surfaces with production-quality mech designs, including a distinct biped or heavy platform; add convincing articulated mechanisms, authored weathered PBR materials, decals, damage and appropriately optimized LODs.
2. Build physically credible rigged idle, scanning, bracing and locomotion clips, with foot contact and joint-clearance review. Integrate playback and instance transforms in the engine; validate in the actual renderer.
3. Author or obtain appropriately licensed, high-fidelity fractured buildings, debris, road surfaces and varied rusted overturned vehicles. Include exposed floors, rebar, irregular fracture surfaces and material variation. Validate collision and sightlines, not just appearance.
4. Design an open street network with multiple readable routes around checkpoints; implement vehicle handling, physical obstacles, checkpoint behaviors, telegraphs and fair counterplay. No closed track or forced spline driving.
5. Measure streaming, draw cost, memory and physics budgets on target hardware; perform screenshot and playable-build review before claiming final visual quality.

## Verification performed

`python3 Automation/StudioKit/BuildStudioKit.py --only SpiderCheckpoint` passed document, closed-solid, sampled floor and rig validation (145 bodies, 19,294 triangles, six links, one clip). `python3 -m unittest discover -s Automation/StudioKit/tests -p 'test_checkpoint_mecha.py' -v` passed two tests. A software preview was rendered and inspected; it confirms the study is substantially below the requested visual bar. No Frontier build, in-engine render, live collision or gameplay test was performed here.
