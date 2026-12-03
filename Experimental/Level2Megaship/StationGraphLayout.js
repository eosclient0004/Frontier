/*==========================================================================================================================================
  LEVEL 2 — MASSIVE BRANCHING SPACE STATION & MEGASHIP TOPOLOGY GRAPH (~1,440m LONG × 290m WIDE, >2.6 KM NAVIGABLE TRACKS!)
  Single source of truth shared by:
    1. ProceduralMegashipGenerator.js (builds every corridor segment, T-junction chamber, Hangar, Engine Bay, Panoramic Gallery, Lab Wing & Airlock)
    2. MegashipChaosSim.js (drives 12 branching AI racers across real splits & T-junctions, bounds 64 tumbling cargo crates inside real sectors,
       and maps physical wing impact points for realistic rigid-body torque!)
==========================================================================================================================================*/

export const STATION_NODES = {
  hangar_south: { id: "hangar_south", x: 0, y: 0, z: -610, w: 72, h: 30, zone: "hangar", label: "AFT HANGAR" },
  j_aft_split: { id: "j_aft_split", x: 0, y: 0, z: -440, w: 54, h: 24, zone: "junction", label: "T-JUNCTION A1 · 3-WAY SPLIT" },

  // Three Parallel Aft-Mid Wings (Port Cargo, Central Spine, Starboard Colossal Engine Bay!)
  cargo_south: { id: "cargo_south", x: -115, y: 0, z: -440, w: 28, h: 16, zone: "industrial", label: "PORT CARGO ENTRY" },
  cargo_mid: { id: "cargo_mid", x: -115, y: 0, z: -240, w: 30, h: 16, zone: "junction", label: "CARGO CROSS T-JUNCTION" },
  cargo_north: { id: "cargo_north", x: -115, y: 0, z: -60, w: 28, h: 16, zone: "industrial", label: "PORT CARGO EXIT" },

  spine_mid: { id: "spine_mid", x: 0, y: 0, z: -240, w: 32, h: 16, zone: "junction", label: "SPINE CROSS-JUNCTION" },

  engine_south: { id: "engine_south", x: 115, y: 0, z: -440, w: 46, h: 30, zone: "engine", label: "ENGINE BAY SOUTH" },
  engine_mid: { id: "engine_mid", x: 115, y: 0, z: -240, w: 56, h: 34, zone: "engine", label: "FUSION REACTOR CORE" },
  engine_north: { id: "engine_north", x: 115, y: 0, z: -60, w: 46, h: 30, zone: "engine", label: "ENGINE BAY NORTH" },

  // Central 4-Way Command Nexus Plaza
  j_nexus: { id: "j_nexus", x: 0, y: 0, z: -60, w: 68, h: 26, zone: "nexus", label: "COMMAND NEXUS · 4-WAY HUB" },

  // Split Port & Starboard Panoramic Observation Galleries (Glass Viewports Out to Atmosphere / Earth / Space!)
  obs_port_south: { id: "obs_port_south", x: -85, y: 0, z: -60, w: 28, h: 16, zone: "panoramic", label: "PORT OBSERVATION" },
  obs_port_mid: { id: "obs_port_mid", x: -85, y: 0, z: 75, w: 28, h: 16, zone: "panoramic", label: "PORT GLASS CROSS" },
  obs_port_north: { id: "obs_port_north", x: -85, y: 0, z: 200, w: 28, h: 16, zone: "panoramic", label: "PORT OBS EXIT" },

  obs_stbd_south: { id: "obs_stbd_south", x: 85, y: 0, z: -60, w: 28, h: 16, zone: "panoramic", label: "STARBOARD OBSERVATION" },
  obs_stbd_mid: { id: "obs_stbd_mid", x: 85, y: 0, z: 75, w: 28, h: 16, zone: "panoramic", label: "STARBOARD BREACH DECK" },
  obs_stbd_north: { id: "obs_stbd_north", x: 85, y: 0, z: 200, w: 28, h: 16, zone: "panoramic", label: "STARBOARD OBS EXIT" },

  j_obs_merge: { id: "j_obs_merge", x: 0, y: 0, z: 200, w: 50, h: 20, zone: "junction", label: "T-JUNCTION B2 · BRIDGE ENTRY" },

  // Exposed Fracturing / Detaching / Swinging Transfer Spine Bridge!
  bridge_mid: { id: "bridge_mid", x: 0, y: 0, z: 300, w: 26, h: 15, zone: "connector", label: "TRANSFER BRIDGE" },
  j_lab_split: { id: "j_lab_split", x: 0, y: 0, z: 400, w: 48, h: 18, zone: "junction", label: "T-JUNCTION C1 · LAB SPLIT" },

  // Split Forward White/Black Biomedical & Zero-G Lab Corridors
  lab_port_south: { id: "lab_port_south", x: -72, y: 0, z: 400, w: 24, h: 14, zone: "lab", label: "PORT BIO-LAB" },
  lab_port_north: { id: "lab_port_north", x: -72, y: 0, z: 620, w: 24, h: 14, zone: "lab", label: "PORT LAB EXIT" },

  lab_stbd_south: { id: "lab_stbd_south", x: 72, y: 0, z: 400, w: 24, h: 14, zone: "lab", label: "STARBOARD ZERO-G LAB" },
  lab_stbd_north: { id: "lab_stbd_north", x: 72, y: 0, z: 620, w: 24, h: 14, zone: "lab", label: "STARBOARD LAB EXIT" },

  j_lab_merge: { id: "j_lab_merge", x: 0, y: 0, z: 620, w: 50, h: 20, zone: "junction", label: "T-JUNCTION C2 · ESCAPE" },
  escape_bay: { id: "escape_bay", x: 0, y: 0, z: 790, w: 66, h: 28, zone: "escape", label: "FORWARD ESCAPE LAUNCH BAY" },
};

// Directed + Cross-Passable Corridor Segments (every edge generates a high-detail 3D sector corridor!)
export const STATION_SEGMENTS = [
  // Aft Hangar Bay -> 3-Way Split
  { id: "seg_hangar", from: "hangar_south", to: "j_aft_split", width: 68, height: 30, zone: "hangar", airlockAt: 0.92 },

  // Aft 3-Way Split lateral feed arms
  { id: "seg_split_port", from: "j_aft_split", to: "cargo_south", width: 24, height: 15, zone: "industrial", airlockAt: 0.45 },
  { id: "seg_split_stbd", from: "j_aft_split", to: "engine_south", width: 28, height: 18, zone: "engine", airlockAt: 0.45 },

  // Port Industrial Cargo Wing (Northbound)
  { id: "seg_cargo_1", from: "cargo_south", to: "cargo_mid", width: 24, height: 15, zone: "industrial", airlockAt: null },
  { id: "seg_cargo_2", from: "cargo_mid", to: "cargo_north", width: 24, height: 15, zone: "industrial", airlockAt: 0.72 },
  { id: "seg_cargo_merge", from: "cargo_north", to: "j_nexus", width: 24, height: 15, zone: "industrial", airlockAt: null },

  // Central Spine Tunnel (Northbound)
  { id: "seg_spine_1", from: "j_aft_split", to: "spine_mid", width: 24, height: 15, zone: "industrial", airlockAt: 0.5 },
  { id: "seg_spine_2", from: "spine_mid", to: "j_nexus", width: 24, height: 15, zone: "industrial", airlockAt: null },

  // Mid-Wing T-Junction Cross Passages (Cargo <-> Spine <-> Engine Bay!)
  { id: "seg_cross_west", from: "cargo_mid", to: "spine_mid", width: 20, height: 14, zone: "industrial", airlockAt: 0.5, bidirectional: true },
  { id: "seg_cross_east", from: "spine_mid", to: "engine_mid", width: 22, height: 16, zone: "engine", airlockAt: 0.5, bidirectional: true },

  // Starboard Colossal Fusion Engine Bay!
  { id: "seg_engine_1", from: "engine_south", to: "engine_mid", width: 52, height: 34, zone: "engine", airlockAt: null },
  { id: "seg_engine_2", from: "engine_mid", to: "engine_north", width: 52, height: 34, zone: "engine", airlockAt: null },
  { id: "seg_engine_merge", from: "engine_north", to: "j_nexus", width: 28, height: 18, zone: "engine", airlockAt: 0.45 },

  // Central Command Nexus -> Split Panoramic Observation Galleries!
  { id: "seg_obs_split_l", from: "j_nexus", to: "obs_port_south", width: 24, height: 15, zone: "panoramic", airlockAt: null },
  { id: "seg_obs_split_r", from: "j_nexus", to: "obs_stbd_south", width: 24, height: 15, zone: "panoramic", airlockAt: null },

  { id: "seg_obs_l1", from: "obs_port_south", to: "obs_port_mid", width: 26, height: 16, zone: "panoramic", windowSide: "left", airlockAt: null },
  { id: "seg_obs_l2", from: "obs_port_mid", to: "obs_port_north", width: 26, height: 16, zone: "panoramic", windowSide: "left", airlockAt: null },
  { id: "seg_obs_l_merge", from: "obs_port_north", to: "j_obs_merge", width: 24, height: 15, zone: "panoramic", airlockAt: 0.5 },

  { id: "seg_obs_r1", from: "obs_stbd_south", to: "obs_stbd_mid", width: 26, height: 16, zone: "panoramic", windowSide: "right", breachable: true, airlockAt: null },
  { id: "seg_obs_r2", from: "obs_stbd_mid", to: "obs_stbd_north", width: 26, height: 16, zone: "panoramic", windowSide: "right", airlockAt: null },
  { id: "seg_obs_r_merge", from: "obs_stbd_north", to: "j_obs_merge", width: 24, height: 15, zone: "panoramic", airlockAt: 0.5 },

  // Panoramic Cross-Atrium Skybridge linking Port & Starboard Observation Decks!
  { id: "seg_obs_cross", from: "obs_port_mid", to: "obs_stbd_mid", width: 20, height: 14, zone: "panoramic", windowSide: "both", airlockAt: null, bidirectional: true },

  // Exposed Fracturing / Detaching & Swinging Transfer Bridge!
  { id: "seg_bridge_detach", from: "j_obs_merge", to: "bridge_mid", width: 24, height: 15, zone: "connector", dynamicRole: "detach", airlockAt: null },
  { id: "seg_bridge_swing", from: "bridge_mid", to: "j_lab_split", width: 24, height: 15, zone: "connector", dynamicRole: "swing", airlockAt: null },

  // Split Forward White/Black Lab Corridors!
  { id: "seg_lab_split_l", from: "j_lab_split", to: "lab_port_south", width: 22, height: 14, zone: "lab", airlockAt: 0.55 },
  { id: "seg_lab_split_r", from: "j_lab_split", to: "lab_stbd_south", width: 22, height: 14, zone: "lab", airlockAt: 0.55 },
  { id: "seg_lab_l", from: "lab_port_south", to: "lab_port_north", width: 22, height: 14, zone: "lab", airlockAt: null },
  { id: "seg_lab_r", from: "lab_stbd_south", to: "lab_stbd_north", width: 22, height: 14, zone: "lab", airlockAt: null },
  { id: "seg_lab_merge_l", from: "lab_port_north", to: "j_lab_merge", width: 22, height: 14, zone: "lab", airlockAt: null },
  { id: "seg_lab_merge_r", from: "lab_stbd_north", to: "j_lab_merge", width: 22, height: 14, zone: "lab", airlockAt: null },

  // Forward Escape Launch Bay (open to plunging atmosphere/space!)
  { id: "seg_escape", from: "j_lab_merge", to: "escape_bay", width: 62, height: 28, zone: "escape", airlockAt: 0.14 },
];

// Build adjacency map for branching AI racer pathfinding!
export function buildNavigationAdjacency() {
  const adj = {};
  for (const id of Object.keys(STATION_NODES)) adj[id] = [];
  for (const seg of STATION_SEGMENTS) {
    adj[seg.from].push({ to: seg.to, seg });
    if (seg.bidirectional) {
      adj[seg.to].push({ to: seg.from, seg, reversed: true });
    }
  }
  return adj;
}

// Physical Wing/Hull Impact Hitboxes (used by real 6-DOF rigid-body collision torque!)
export const HULL_IMPACT_ZONES = [
  { id: "port_cargo_wing", name: "Port Cargo Wing", x: -125, y: 6, z: -240 },
  { id: "starboard_engine_bay", name: "Starboard Engine Nacelle", x: 132, y: 12, z: -260 },
  { id: "port_observation_deck", name: "Port Observation Hull", x: -96, y: 8, z: 75 },
  { id: "starboard_observation_deck", name: "Starboard Observation Hull", x: 96, y: 8, z: 75 },
  { id: "forward_lab_port", name: "Forward Port Lab Ring", x: -80, y: 5, z: 510 },
  { id: "forward_lab_stbd", name: "Forward Starboard Lab Ring", x: 80, y: 5, z: 510 },
  { id: "aft_hangar_keel", name: "Aft Hangar Keel", x: 0, y: -18, z: -530 },
];
