/*============================================================================================================================================
                                                            VESSELSHOWCASE.JS
============================================================================================================================================*/
// 🧩 Interactive 3D maritime vessel design showcase on animated ocean water with fleet comparison, atmosphere presets, and Frontier OBJ export.

import * as THREE from '../ParticleEditor/Vendor/three.esm.min.js';
import { OrbitControls } from '../ParticleEditor/Vendor/orbit-controls.esm.min.js';
import { ConstructVesselMaterialSet } from './VesselMaterials.js';
import { ConstructOceanEnvironment, EvaluateVesselBuoyancy, OceanAtmospheres } from './OceanOptics.js';
import {
    ConstructAgeOfSailFrigate,
    ConstructOceanLiner,
    ConstructPolarResearchVessel,
    ConstructStealthFrigate
} from './VesselDesigns.js';
import { SerializeVesselToObj } from './HullLoftBuilder.js';

const ViewportHost = document.getElementById('ViewportHost');
const VesselButtons = document.getElementById('VesselButtons');
const CameraButtons = document.getElementById('CameraButtons');
const AtmosphereButtons = document.getElementById('AtmosphereButtons');
const SeaStateRange = document.getElementById('SeaStateRange');
const SeaStateLabel = document.getElementById('SeaStateLabel');
const PauseButton = document.getElementById('PauseButton');
const WireframeButton = document.getElementById('WireframeButton');
const ExportObjButton = document.getElementById('ExportObjButton');
const ExportPngButton = document.getElementById('ExportPngButton');
const SpecTitle = document.getElementById('SpecTitle');
const SpecClass = document.getElementById('SpecClass');
const SpecEra = document.getElementById('SpecEra');
const SpecDimensions = document.getElementById('SpecDimensions');
const SpecSummary = document.getElementById('SpecSummary');

// Renderer configured for crisp linear PBR + ACES filmic tone mapping
const Renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: true });
Renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
Renderer.setSize(window.innerWidth, window.innerHeight);
Renderer.toneMapping = THREE.ACESFilmicToneMapping;
Renderer.toneMappingExposure = 1.06;
Renderer.shadowMap.enabled = true;
Renderer.shadowMap.type = THREE.PCFSoftShadowMap;
ViewportHost.appendChild(Renderer.domElement);

const Scene = new THREE.Scene();
const Camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.5, 4200);
const Controls = new OrbitControls(Camera, Renderer.domElement);
Controls.enableDamping = true;
Controls.dampingFactor = 0.06;
Controls.maxPolarAngle = Math.PI * 0.492; // Stay above water surface
Controls.minDistance = 14;
Controls.maxDistance = 420;

const Materials = ConstructVesselMaterialSet();
const Ocean = ConstructOceanEnvironment(Scene, Renderer);

// Construct all 4 distinct naval vessels
const Vessels = [
    ConstructAgeOfSailFrigate(Materials),
    ConstructOceanLiner(Materials),
    ConstructPolarResearchVessel(Materials),
    ConstructStealthFrigate(Materials)
];

// Fleet formation world offsets so all 4 ships sail side-by-side cleanly without overlap
const FleetOffsets = [
    { X: -92, Z: 22 },   // HMS Sovereign (54m)
    { X: -26, Z: -6 },   // SS Meridian (148m)
    { X: 44, Z: 16 },    // RV Borealis (94m)
    { X: 102, Z: -4 }    // F-114 Peregrine (118m)
];

const FleetCameraRig = {
    Hero: { Pos: [152, 48, 178], Target: [6, 10, 6] },
    BowLow: { Pos: [12, 16, 198], Target: [6, 12, 12] },
    Broadside: { Pos: [248, 42, 16], Target: [6, 12, 6] },
    Stern: { Pos: [-136, 44, -172], Target: [6, 10, 4] },
    Detail: { Pos: [68, 92, 128], Target: [6, 8, 6] }
};

for (const V of Vessels)
{
    V.BaseX = 0;
    V.BaseZ = 0;
    V.Root.visible = false;
    Scene.add(V.Root);
}

// Runtime view configuration
let ActiveMode = 'Frigate'; // 'Frigate' | 'OceanLiner' | 'PolarVessel' | 'StealthFrigate' | 'Fleet'
let ActiveAtmosphere = 'GoldenHour';
let ActiveCameraPreset = 'Hero';
let SeaState = 0.36;
let MotionPaused = false;
let WireframeEnabled = false;
let ElapsedSeconds = 0;
let LastStamp = performance.now();

// Smooth camera transition targets
const DesiredCamPos = new THREE.Vector3(46, 19, 44);
const DesiredCamTarget = new THREE.Vector3(0, 12, 2);
let CameraTransitionAlpha = 1.0;

Controls.addEventListener('start', () =>
{
    CameraTransitionAlpha = 1.0; // Manual user orbit immediately takes ownership
});

function FindActiveVessel()
{
    return Vessels.find(V => V.Key === ActiveMode) || null;
}

function ApplyCameraPreset(PresetKey, Immediate = false)
{
    ActiveCameraPreset = PresetKey;
    const Vessel = FindActiveVessel();
    const Rig = Vessel ? Vessel.CameraRig : FleetCameraRig;
    const Shot = Rig[PresetKey] || Rig.Hero;

    DesiredCamPos.set(Shot.Pos[0], Shot.Pos[1], Shot.Pos[2]);
    DesiredCamTarget.set(Shot.Target[0], Shot.Target[1], Shot.Target[2]);

    if (Immediate)
    {
        Camera.position.copy(DesiredCamPos);
        Controls.target.copy(DesiredCamTarget);
        Controls.update();
        CameraTransitionAlpha = 1.0;
    }
    else
    {
        CameraTransitionAlpha = 0.0;
    }
    RefreshButtonHighlights();
}

function SelectVesselMode(ModeKey, ImmediateCamera = false)
{
    ActiveMode = ModeKey;
    if (ModeKey === 'Fleet')
    {
        for (let I = 0; I < Vessels.length; I++)
        {
            Vessels[I].Root.visible = true;
            Vessels[I].BaseX = FleetOffsets[I].X;
            Vessels[I].BaseZ = FleetOffsets[I].Z;
        }
        SpecTitle.textContent = 'Full Fleet Formation (4 Classes)';
        SpecClass.textContent = 'Historic Sail · Classic Liner · Polar Science · Stealth Naval';
        SpecEra.textContent = '1795 – 2026 Side-by-Side Scale Comparison';
        SpecDimensions.textContent = '54 m to 148 m LOA · Live Buoyancy & Kelvin Wakes';
        SpecSummary.textContent = 'Compare hull proportions, silhouettes, and naval architecture across all four non-blocky lofted ship classes sailing together on the live ocean.';
        ExportObjButton.textContent = 'Export Fleet .OBJ';
        Ocean.FitShadowFrustum(158);
    }
    else
    {
        for (const V of Vessels)
        {
            const Selected = V.Key === ModeKey;
            V.Root.visible = Selected;
            V.BaseX = 0;
            V.BaseZ = 0;
        }
        const Current = FindActiveVessel();
        if (Current)
        {
            SpecTitle.textContent = Current.Name;
            SpecClass.textContent = Current.ClassLabel;
            SpecEra.textContent = Current.Era;
            SpecDimensions.textContent = `LOA ${Current.Length} m · Beam ${Current.Beam} m · Draft ${Current.Draft} m`;
            SpecSummary.textContent = Current.Summary;
            ExportObjButton.textContent = `Export ${Current.Name.split(' ')[1]} .OBJ`;
            Ocean.FitShadowFrustum(Math.max(46, Current.Length * 0.62));
        }
    }
    ApplyCameraPreset(ActiveCameraPreset, ImmediateCamera);
    RefreshButtonHighlights();
}

function SelectAtmosphere(PresetKey)
{
    ActiveAtmosphere = PresetKey;
    Ocean.ApplyAtmosphere(PresetKey, Materials.CabinGlowMaterials);
    RefreshButtonHighlights();
}

function ToggleWireframe(Forced = null)
{
    WireframeEnabled = Forced !== null ? Boolean(Forced) : !WireframeEnabled;
    for (const MatKey of Object.keys(Materials))
    {
        if (Materials[MatKey] && 'wireframe' in Materials[MatKey])
        {
            Materials[MatKey].wireframe = WireframeEnabled;
        }
    }
    WireframeButton.classList.toggle('IsActive', WireframeEnabled);
}

function RefreshButtonHighlights()
{
    for (const Btn of VesselButtons.querySelectorAll('button'))
    {
        Btn.classList.toggle('IsActive', Btn.dataset.mode === ActiveMode);
    }
    for (const Btn of CameraButtons.querySelectorAll('button'))
    {
        Btn.classList.toggle('IsActive', Btn.dataset.shot === ActiveCameraPreset);
    }
    for (const Btn of AtmosphereButtons.querySelectorAll('button'))
    {
        Btn.classList.toggle('IsActive', Btn.dataset.atmo === ActiveAtmosphere);
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                                  CONTROL WIRING
//------------------------------------------------------------------------------------------------------------------------

const VesselEntries = [
    { Key: 'Frigate', Label: '1 · Sailing Frigate', Sub: '54m Historic' },
    { Key: 'OceanLiner', Label: '2 · Ocean Liner', Sub: '148m Classic' },
    { Key: 'PolarVessel', Label: '3 · Polar Research', Sub: '94m X-Bow' },
    { Key: 'StealthFrigate', Label: '4 · Stealth Frigate', Sub: '118m Naval' },
    { Key: 'Fleet', Label: '5 · All 4 Fleet', Sub: 'Compare All' }
];

for (const Entry of VesselEntries)
{
    const Btn = document.createElement('button');
    Btn.type = 'button';
    Btn.dataset.mode = Entry.Key;
    Btn.innerHTML = `<span class="BtnMain">${Entry.Label}</span><span class="BtnSub">${Entry.Sub}</span>`;
    Btn.addEventListener('click', () => SelectVesselMode(Entry.Key, false));
    VesselButtons.appendChild(Btn);
}

const ShotEntries = [
    ['Hero', 'Hero 3/4'],
    ['BowLow', 'Bow Low'],
    ['Broadside', 'Broadside'],
    ['Stern', 'Stern'],
    ['Detail', 'Detail']
];
for (const [Key, Label] of ShotEntries)
{
    const Btn = document.createElement('button');
    Btn.type = 'button';
    Btn.dataset.shot = Key;
    Btn.textContent = Label;
    Btn.addEventListener('click', () => ApplyCameraPreset(Key, false));
    CameraButtons.appendChild(Btn);
}

for (const [Key, Preset] of Object.entries(OceanAtmospheres))
{
    const Btn = document.createElement('button');
    Btn.type = 'button';
    Btn.dataset.atmo = Key;
    Btn.textContent = Preset.Label;
    Btn.addEventListener('click', () => SelectAtmosphere(Key));
    AtmosphereButtons.appendChild(Btn);
}

SeaStateRange.addEventListener('input', () =>
{
    SeaState = Number(SeaStateRange.value);
    const Desc = SeaState < 0.2 ? 'Calm' : (SeaState < 0.55 ? 'Moderate Swell' : 'Heavy Atlantic');
    SeaStateLabel.textContent = `${Desc} (${Math.round(SeaState * 100)}%)`;
});

PauseButton.addEventListener('click', () =>
{
    MotionPaused = !MotionPaused;
    PauseButton.textContent = MotionPaused ? 'Resume Ocean' : 'Pause Ocean';
    PauseButton.classList.toggle('IsActive', MotionPaused);
});

WireframeButton.addEventListener('click', () => ToggleWireframe());

ExportObjButton.addEventListener('click', () =>
{
    const Target = FindActiveVessel();
    const ExportRoot = Target ? Target.Root : Scene;
    const Title = Target ? Target.Name : 'Frontier_Fleet';
    const ObjText = SerializeVesselToObj(ExportRoot, Title);
    const BlobObj = new Blob([ObjText], { type: 'text/plain;charset=utf-8' });
    const Url = URL.createObjectURL(BlobObj);
    const Link = document.createElement('a');
    Link.href = Url;
    Link.download = `${Title.replace(/\s+/g, '_')}.obj`;
    Link.click();
    setTimeout(() => URL.revokeObjectURL(Url), 1500);
});

ExportPngButton.addEventListener('click', () =>
{
    Renderer.render(Scene, Camera);
    const Link = document.createElement('a');
    Link.href = Renderer.domElement.toDataURL('image/png');
    Link.download = `Frontier_${ActiveMode}_${ActiveCameraPreset}.png`;
    Link.click();
});

window.addEventListener('keydown', Ev =>
{
    if (Ev.key === '1') SelectVesselMode('Frigate', false);
    else if (Ev.key === '2') SelectVesselMode('OceanLiner', false);
    else if (Ev.key === '3') SelectVesselMode('PolarVessel', false);
    else if (Ev.key === '4') SelectVesselMode('StealthFrigate', false);
    else if (Ev.key === '5') SelectVesselMode('Fleet', false);
    else if (Ev.key === ' ') { Ev.preventDefault(); PauseButton.click(); }
    else if (Ev.key.toLowerCase() === 'w') ToggleWireframe();
});

window.addEventListener('resize', () =>
{
    Camera.aspect = window.innerWidth / window.innerHeight;
    Camera.updateProjectionMatrix();
    Renderer.setSize(window.innerWidth, window.innerHeight);
});

//------------------------------------------------------------------------------------------------------------------------
//                                                  SIMULATION LOOP
//------------------------------------------------------------------------------------------------------------------------

function StepScene(DeltaSeconds)
{
    if (!MotionPaused)
    {
        ElapsedSeconds += DeltaSeconds;
    }

    if (CameraTransitionAlpha < 1.0)
    {
        CameraTransitionAlpha = Math.min(1.0, CameraTransitionAlpha + DeltaSeconds * 2.4);
        const Ease = 1 - Math.pow(1 - CameraTransitionAlpha, 3);
        Camera.position.lerp(DesiredCamPos, Ease * 0.22);
        Controls.target.lerp(DesiredCamTarget, Ease * 0.22);
    }

    const WakeList = [];
    for (const V of Vessels)
    {
        if (!V.Root.visible) continue;
        const Buoy = EvaluateVesselBuoyancy(V.BaseX, V.BaseZ, V.Length * 0.5, V.Beam * 0.5, ElapsedSeconds, SeaState);
        V.Root.position.set(V.BaseX, Buoy.Heave, V.BaseZ);
        V.Root.rotation.set(Buoy.Pitch, 0, Buoy.Roll);

        // Rotate radar scanners on modern ships
        V.Root.traverse(Part =>
        {
            if (Part.userData && Part.userData.SpinSpeed)
            {
                Part.rotation.y += Part.userData.SpinSpeed * DeltaSeconds * (MotionPaused ? 0 : 1);
            }
        });

        WakeList.push({ X: V.BaseX, Z: V.BaseZ, HalfLength: V.Length * 0.5, HalfBeam: V.Beam * 0.5 });
    }

    Ocean.AdvanceOcean(ElapsedSeconds, SeaState, Controls.target, WakeList);
    Controls.update();
    Renderer.render(Scene, Camera);
}

let RenderLoopEnabled = true;

function RunLoop(Now)
{
    if (!RenderLoopEnabled) return;
    const Delta = Math.min(0.05, Math.max(0.001, (Now - LastStamp) * 0.001));
    LastStamp = Now;
    StepScene(Delta);
    requestAnimationFrame(RunLoop);
}

// Initialize default scene & expose deterministic verification handle
SelectAtmosphere('GoldenHour');
SelectVesselMode('Frigate', true);
StepScene(0.016);
requestAnimationFrame(RunLoop);

window.__VesselShowcase = {
    SelectVesselMode: (ModeKey) => { SelectVesselMode(ModeKey, true); StepScene(0.016); },
    ApplyCameraPreset: (ShotKey) => { ApplyCameraPreset(ShotKey, true); StepScene(0.016); },
    SelectAtmosphere: (AtmoKey) => { SelectAtmosphere(AtmoKey); StepScene(0.016); },
    AssignSeaState: (Val) => { SeaState = Val; StepScene(0.016); },
    ToggleWireframe: (Enabled) => { ToggleWireframe(Enabled); StepScene(0.016); },
    ToggleRenderLoop: (Enabled) => { RenderLoopEnabled = Boolean(Enabled); if (RenderLoopEnabled) { LastStamp = performance.now(); requestAnimationFrame(RunLoop); } },
    RenderOnce: () => { StepScene(0.016); },
    CaptureCanvasPng: () => { StepScene(0.016); return Renderer.domElement.toDataURL('image/png'); },
    SerializeActiveObj: () =>
    {
        const Target = FindActiveVessel();
        return SerializeVesselToObj(Target ? Target.Root : Scene, Target ? Target.Name : 'Fleet');
    },
    InspectSummary: () =>
    {
        const Stats = {};
        for (const V of Vessels)
        {
            let Tris = 0;
            V.Root.traverse(Part =>
            {
                if (Part.isMesh && Part.geometry)
                {
                    const Count = Part.geometry.index ? Part.geometry.index.count / 3 : Part.geometry.attributes.position.count / 3;
                    Tris += Part.isInstancedMesh ? Count * Part.count : Count;
                }
            });
            Stats[V.Key] = { Name: V.Name, Length: V.Length, Beam: V.Beam, Triangles: Math.round(Tris) };
        }
        return { ActiveMode, ActiveAtmosphere, ActiveCameraPreset, Vessels: Stats };
    }
};
