// ---------------------------------------------------------------------------
// species.js — the five library specimens.
//
// Body profiles are in units of standard length (u = 0 snout -> 1 peduncle),
// taken from the reference photographs and species descriptions:
//   clownfish  : ovate, laterally compressed, rounded fins, three white bars
//   yellow tang: deep disc body, pointed snout, tall continuous dorsal/anal
//   betta      : slender, upturned mouth, enormous flowing unpaired fins
//   puffer     : globose, blunt, big eyes, fins set far back, spines
//   mahi-mahi  : fusiform, steep forehead, long dorsal sail, lunate tail
// ---------------------------------------------------------------------------
import { makeShape, createVerticalFin, createCaudalFin, createPairedFin, bump } from './geometry.js';

const S = (def) => makeShape(def);

const CLOWNFISH = {
  id: 'clownfish',
  name: 'Ocellaris Clownfish',
  latin: 'Amphiprion ocellaris',
  length: 1.12,
  shape: S({
    top: [[0, 0.016], [0.03, 0.058], [0.07, 0.112], [0.13, 0.158], [0.22, 0.183], [0.35, 0.19], [0.5, 0.18], [0.64, 0.152], [0.78, 0.105], [0.9, 0.055], [1, 0.028]],
    bottom: [[0, -0.032], [0.04, -0.092], [0.1, -0.145], [0.2, -0.185], [0.34, -0.196], [0.5, -0.188], [0.64, -0.158], [0.78, -0.112], [0.9, -0.055], [1, -0.028]],
    width: [[0, 0.012], [0.06, 0.045], [0.14, 0.072], [0.3, 0.086], [0.5, 0.08], [0.68, 0.062], [0.82, 0.038], [0.93, 0.018], [1, 0.011]],
    roundY: 1.0,
    roundZ: 0.86,
  }),
  material: { roughness: 0.4, metalness: 0.03, clearcoat: 0.55, clearcoatRoughness: 0.3, sheen: 0.35, sheenColor: '#ffd9b0', normalScale: 0.5, envMapIntensity: 0.9 },
  swim: { amp: 0.05, freq: 2.5, waveLen: 1.2, envPow: 2.7, finFlutter: 0.008, finRate: 3.0, flareGain: 0.14, caustic: 0.6 },
  eyes: [{ t: 0.103, elevation: 0.615, radius: 0.044, iris: '#c9a02c', irisInner: '#7a5a12', limbus: '#17100c' }],
  eyeRim: '#b64a18',
  mouth: { radius: 0.021, tube: 0.009, y: -0.014, tilt: 0.06, lip: '#c2541a', inside: '#30100a' },
  caudal: { halfHeight: 0.115, peduncle: 0.032, len: 0.185, notch: 0.0, round: 0.038, arc: 0.06, style: 'caudal' },
  vertical: [
    { name: 'dorsal', side: 1, t0: 0.24, t1: 0.885, height: (u) => 0.048 + 0.062 * bump(u, 0.75) * (0.72 + 0.28 * Math.sin(u * Math.PI)), sweep: () => 0.008, style: 'dorsal' },
    { name: 'anal', side: -1, t0: 0.45, t1: 0.885, height: (u) => 0.045 + 0.048 * bump(u, 0.8), sweep: () => 0.006, style: 'anal' },
  ],
  paired: [
    { name: 'pectoralL', side: -1, t: 0.245, elevation: 0.36, chord: 0.085, span: 0.155, droop: 0.012, sweep: 0.045, style: 'pectoral', flap: { amp: 0.85, rate: 4.2 } },
    { name: 'pectoralR', side: 1, t: 0.245, elevation: 0.36, chord: 0.085, span: 0.155, droop: 0.012, sweep: 0.045, style: 'pectoral', flap: { amp: 0.85, rate: 4.2 } },
    { name: 'pelvicL', side: -1, t: 0.40, elevation: 0.10, chord: 0.038, span: 0.07, droop: 0.045, sweep: 0.012, style: 'pelvic' },
    { name: 'pelvicR', side: 1, t: 0.40, elevation: 0.10, chord: 0.038, span: 0.07, droop: 0.045, sweep: 0.012, style: 'pelvic' },
  ],
  finStyles: {
    dorsal: { base: ['#f4762a', '#e0621c'], tip: ['#1a0d07', '#0e0705'], tipStart: 0.74, tipPower: 2.2, rays: 34, rayDark: 0.28, alpha: 0.99, edgeFade: 0.18, fineRays: 0, membraneNoise: 0.05 },
    anal: { base: ['#f4762a', '#e0621c'], tip: ['#1a0d07', '#0e0705'], tipStart: 0.74, tipPower: 2.2, rays: 30, rayDark: 0.28, alpha: 0.99, edgeFade: 0.18, fineRays: 0 },
    caudal: { base: ['#f3731f', '#e2631b'], tip: ['#2a1408', '#120a04'], tipStart: 0.72, tipPower: 2.0, rays: 34, rayDark: 0.26, alpha: 0.99, edgeFade: 0.3, fineRays: 0, membraneNoise: 0.06 },
    pectoral: { base: ['#f88a3c', '#e0621c'], tip: ['#ffc48c', '#e88a4a'], tipStart: 0.35, rays: 18, rayDark: 0.22, alpha: 0.88, edgeFade: 0.35, translucency: 0.18, fineRays: 0 },
    pelvic: { base: ['#f4762a', '#d9510f'], tip: ['#e8681f', '#c24a10'], tipStart: 0.35, rays: 12, rayDark: 0.25, alpha: 0.9, edgeFade: 0.3 },
  },
  pectoralRest: -0.25,
  pectoralDihedral: -0.5,
  behavior: { keep: 'anemone' },
};

const TANG = {
  id: 'yellowTang',
  name: 'Yellow Tang',
  latin: 'Zebrasoma flavescens',
  length: 1.62,
  shape: S({
    top: [[0, 0.042], [0.02, 0.082], [0.05, 0.128], [0.1, 0.18], [0.18, 0.222], [0.3, 0.248], [0.45, 0.252], [0.6, 0.232], [0.74, 0.185], [0.86, 0.12], [0.94, 0.055], [1, 0.032]],
    bottom: [[0, -0.045], [0.03, -0.095], [0.07, -0.15], [0.13, -0.20], [0.22, -0.24], [0.34, -0.272], [0.47, -0.281], [0.6, -0.26], [0.74, -0.205], [0.86, -0.13], [0.94, -0.06], [1, -0.032]],
    width: [[0, 0.014], [0.03, 0.024], [0.08, 0.034], [0.2, 0.042], [0.34, 0.046], [0.55, 0.042], [0.74, 0.028], [0.88, 0.015], [1, 0.009]],
    roundY: 1.0,
    roundZ: 0.8,
  }),
  material: { roughness: 0.34, metalness: 0.05, clearcoat: 0.6, clearcoatRoughness: 0.25, sheen: 0.3, sheenColor: '#fff2a8', normalScale: 0.38, envMapIntensity: 1.0 },
  swim: { amp: 0.038, freq: 2.0, waveLen: 1.15, envPow: 2.9, finFlutter: 0.006, finRate: 2.1, flareGain: 0.12, caustic: 0.6 },
  eyes: [{ t: 0.076, elevation: 0.66, radius: 0.043, iris: '#b98f22', irisInner: '#6d4d0c', limbus: '#140f08' }],
  eyeRim: '#c9a316',
  mouth: { radius: 0.018, tube: 0.010, y: 0.004, tilt: 0.1, lip: '#d6c684', inside: '#3b2c0a' },
  caudal: { halfHeight: 0.082, peduncle: 0.03, len: 0.155, notch: 0.0, round: 0.008, arc: 0.08, style: 'caudal' },
  vertical: [
    { name: 'dorsal', side: 1, t0: 0.14, t1: 0.925, height: (u) => 0.022 + 0.155 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.92)), 0.55), sweep: () => 0.012, style: 'dorsal' },
    { name: 'anal', side: -1, t0: 0.22, t1: 0.925, height: (u) => 0.022 + 0.16 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.9)), 0.55), sweep: () => 0.012, style: 'anal' },
  ],
  paired: [
    { name: 'pectoralL', side: -1, t: 0.215, elevation: 0.38, chord: 0.058, span: 0.10, droop: 0.006, sweep: 0.03, style: 'pectoral', flap: { amp: 1.0, rate: 3.6 } },
    { name: 'pectoralR', side: 1, t: 0.215, elevation: 0.38, chord: 0.058, span: 0.10, droop: 0.006, sweep: 0.03, style: 'pectoral', flap: { amp: 1.0, rate: 3.6 } },
    { name: 'pelvicL', side: -1, t: 0.42, elevation: 0.075, chord: 0.03, span: 0.05, droop: 0.04, sweep: 0.01, style: 'pelvic' },
    { name: 'pelvicR', side: 1, t: 0.42, elevation: 0.075, chord: 0.03, span: 0.05, droop: 0.04, sweep: 0.01, style: 'pelvic' },
  ],
  finStyles: {
    dorsal: { base: ['#ffd21e', '#eebc16'], tip: ['#f7c81c', '#e6ae14'], tipStart: 0.55, rays: 40, rayDark: 0.3, alpha: 1.0, edgeFade: 0.3, fineRays: 0, membraneNoise: 0.04 },
    anal: { base: ['#ffd21e', '#eebc16'], tip: ['#f7c81c', '#e6ae14'], tipStart: 0.55, rays: 36, rayDark: 0.3, alpha: 1.0, edgeFade: 0.3 },
    caudal: { base: ['#ffd51f', '#f5bf18'], tip: ['#ffe884', '#f2cc30'], tipStart: 0.5, rays: 26, rayDark: 0.28, alpha: 1.0, edgeFade: 0.3 },
    pectoral: { base: ['#f7c81c', '#e8b414'], tip: ['#ffdf5a', '#f2c822'], tipStart: 0.35, rays: 16, rayDark: 0.22, alpha: 0.9, edgeFade: 0.3, translucency: 0.15 },
    pelvic: { base: ['#ffdc38', '#f3c41e'], tip: ['#fff2ad', '#fbe88a'], rays: 10, rayDark: 0.25, alpha: 0.95, edgeFade: 0.2 },
  },
  pectoralRest: -0.2,
  pectoralDihedral: -0.55,
  scalpel: { t: 0.945, elevation: 0.52, size: 0.035 },
  behavior: { keep: 'reef' },
};

const BETTA = {
  id: 'betta',
  name: 'Siamese Fighting Fish',
  latin: 'Betta splendens',
  length: 0.98,
  shape: S({
    top: [[0, 0.02], [0.05, 0.066], [0.12, 0.098], [0.25, 0.113], [0.42, 0.114], [0.58, 0.1], [0.72, 0.078], [0.86, 0.05], [1, 0.028]],
    bottom: [[0, -0.048], [0.06, -0.092], [0.15, -0.122], [0.3, -0.138], [0.48, -0.135], [0.64, -0.115], [0.8, -0.078], [0.92, -0.04], [1, -0.026]],
    width: [[0, 0.014], [0.08, 0.04], [0.24, 0.052], [0.46, 0.05], [0.68, 0.038], [0.86, 0.022], [1, 0.011]],
    roundY: 1.0,
    roundZ: 0.86,
  }),
  material: { roughness: 0.26, metalness: 0.22, clearcoat: 0.75, clearcoatRoughness: 0.16, sheen: 0.45, sheenColor: '#b7f4ff', iridescence: 0.65, normalScale: 0.62, envMapIntensity: 1.15, finRoughness: 0.32, finClearcoat: 0.3 },
  swim: { amp: 0.052, freq: 1.15, waveLen: 0.85, envPow: 1.35, finFlutter: 0.022, finRate: 1.15, flareGain: 0.22, caustic: 0.5 },
  eyes: [{ t: 0.096, elevation: 0.63, radius: 0.041, iris: '#b98a2a', irisInner: '#5c3d0a', limbus: '#0d0a08' }],
  eyeRim: '#4b4a35',
  mouth: { radius: 0.022, tube: 0.008, y: 0.016, tilt: -0.42, lip: '#6d5b3e', inside: '#2a160c' },
  caudal: { halfHeight: 0.265, peduncle: 0.055, len: 0.30, notch: 0.0, round: 0.0, moon: true, arc: 0.0, style: 'caudal' },
  vertical: [
    { name: 'dorsal', side: 1, t0: 0.29, t1: 0.86, height: (u) => 0.025 + 0.175 * Math.pow(bump(u, 0.85), 0.5), sweep: (u) => 0.035 + 0.06 * u, style: 'dorsal' },
    { name: 'anal', side: -1, t0: 0.26, t1: 0.93, height: (u) => 0.03 + 0.195 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.84)), 0.45), sweep: (u) => 0.025 + 0.06 * u, style: 'anal' },
  ],
  paired: [
    { name: 'pectoralL', side: -1, t: 0.2, elevation: 0.44, chord: 0.038, span: 0.075, droop: 0.0, sweep: 0.02, style: 'pectoral', flap: { amp: 0.55, rate: 2.4 } },
    { name: 'pectoralR', side: 1, t: 0.2, elevation: 0.44, chord: 0.038, span: 0.075, droop: 0.0, sweep: 0.02, style: 'pectoral', flap: { amp: 0.55, rate: 2.4 } },
    { name: 'pelvicL', side: -1, t: 0.33, elevation: 0.09, chord: 0.022, span: 0.20, droop: 0.16, sweep: 0.02, style: 'pelvic' },
    { name: 'pelvicR', side: 1, t: 0.33, elevation: 0.09, chord: 0.022, span: 0.20, droop: 0.16, sweep: 0.02, style: 'pelvic' },
  ],
  finStyles: {
    dorsal: { base: ['#265f86', '#163f5c'], tip: ['#5aa8c9', '#2b7096'], tipStart: 0.62, tipPower: 1.6, rays: 24, rayDark: 0.42, alpha: 0.88, edgeFade: 0.2, translucency: 0.14, fineRays: 0, iridescent: ['#bfefff', 0.12] },
    anal: { base: ['#9a3a2f', '#6f241d'], tip: ['#2b74a0', '#1a4f70'], tipStart: 0.34, tipPower: 1.1, rays: 34, rayDark: 0.38, alpha: 0.9, edgeFade: 0.22, translucency: 0.14, iridescent: ['#3fa7cf', 0.12] },
    caudal: { base: ['#a8352a', '#7d241e'], tip: ['#3f93b8', '#205b7e'], tipStart: 0.4, tipPower: 1.3, rays: 40, rayDark: 0.36, alpha: 0.9, edgeFade: 0.2, translucency: 0.14, iridescent: ['#8fd6e8', 0.14], stripes: { count: 16, color: '#245f86', width: 0.22, dir: 'v' } },
    pectoral: { base: ['#c9d9c8', '#9fb8a8'], tip: ['#e8f2f2', '#c8e0e2'], rays: 12, rayDark: 0.3, alpha: 0.55, edgeFade: 0.4, translucency: 0.55 },
    pelvic: { base: ['#a8443a', '#8a2c25'], tip: ['#c9553f', '#a8332a'], rays: 8, rayDark: 0.4, alpha: 0.75, edgeFade: 0.35, translucency: 0.25 },
  },
  pectoralRest: -0.15,
  pectoralDihedral: -0.5,
  behavior: { keep: 'surface' },
};

const PUFFER = {
  id: 'puffer',
  name: 'Long-spine Porcupinefish',
  latin: 'Diodon holocanthus',
  length: 1.55,
  shape: S({
    top: [[0, 0.045], [0.04, 0.12], [0.12, 0.19], [0.24, 0.235], [0.4, 0.25], [0.58, 0.24], [0.74, 0.21], [0.86, 0.15], [0.94, 0.085], [1, 0.045]],
    bottom: [[0, -0.05], [0.05, -0.135], [0.14, -0.205], [0.3, -0.25], [0.5, -0.255], [0.66, -0.235], [0.8, -0.185], [0.9, -0.11], [1, -0.045]],
    width: [[0, 0.02], [0.05, 0.085], [0.14, 0.16], [0.3, 0.205], [0.5, 0.212], [0.68, 0.19], [0.82, 0.135], [0.92, 0.07], [1, 0.032]],
    roundY: 0.95,
    roundZ: 0.95,
  }),
  material: { roughness: 0.54, metalness: 0.0, clearcoat: 0.35, clearcoatRoughness: 0.45, sheen: 0.2, sheenColor: '#ffe9c0', normalScale: 0.7, envMapIntensity: 0.75, finRoughness: 0.5 },
  swim: { amp: 0.022, freq: 1.6, waveLen: 0.95, envPow: 2.3, finFlutter: 0.012, finRate: 4.2, flareGain: 0.1, caustic: 0.5 },
  eyes: [{ t: 0.168, elevation: 0.60, radius: 0.066, iris: '#c9a83a', irisInner: '#6f5514', limbus: '#120d08' }],
  eyeRim: '#9c8b5c',
  mouth: { radius: 0.055, tube: 0.030, y: 0.0, tilt: 0.04, lip: '#b7a678', inside: '#6b3a24', open: 0.4 },
  caudal: { halfHeight: 0.098, peduncle: 0.03, len: 0.155, notch: 0.0, round: 0.032, arc: 0.12, style: 'caudal' },
  vertical: [
    { name: 'dorsal', side: 1, t0: 0.77, t1: 0.905, height: (u) => 0.028 + 0.078 * bump(u, 0.65), sweep: () => 0.028, style: 'dorsal' },
    { name: 'anal', side: -1, t0: 0.745, t1: 0.895, height: (u) => 0.028 + 0.075 * bump(u, 0.65), sweep: () => 0.028, style: 'anal' },
  ],
  paired: [
    { name: 'pectoralL', side: -1, t: 0.315, elevation: 0.36, chord: 0.10, span: 0.17, droop: 0.0, sweep: 0.05, style: 'pectoral', flap: { amp: 1.15, rate: 4.6 } },
    { name: 'pectoralR', side: 1, t: 0.315, elevation: 0.36, chord: 0.10, span: 0.17, droop: 0.0, sweep: 0.05, style: 'pectoral', flap: { amp: 1.15, rate: 4.6 } },
  ],
  finStyles: {
    dorsal: { base: ['#d8cba6', '#b9a97e'], tip: ['#f2ecd8', '#d8cfae'], rays: 16, rayDark: 0.35, alpha: 0.95, edgeFade: 0.25, translucency: 0.1 },
    anal: { base: ['#d8cba6', '#b9a97e'], tip: ['#f2ecd8', '#d8cfae'], rays: 16, rayDark: 0.35, alpha: 0.95, edgeFade: 0.25, translucency: 0.1 },
    caudal: { base: ['#d8cba6', '#b9a97e'], tip: ['#f4eedc', '#dcd3b4'], rays: 18, rayDark: 0.35, alpha: 0.97, edgeFade: 0.3 },
    pectoral: { base: ['#e6dcbc', '#c9bb92'], tip: ['#fbf6e6', '#e4dcc0'], rays: 18, rayDark: 0.4, alpha: 0.85, edgeFade: 0.3, translucency: 0.15 },
    pelvic: { base: ['#d8cba6', '#b9a97e'], tip: ['#f2ecd8', '#d8cfae'], rays: 8, rayDark: 0.3, alpha: 0.9 },
  },
  pectoralRest: -0.1,
  pectoralDihedral: -0.6,
  spines: { count: 190 },
  inflate: { scaleY: 1.5, scaleZ: 1.5, scaleX: 0.94, spineErect: 1.5 },
  behavior: { keep: 'reefFloor' },
};

const MAHI = {
  id: 'mahi',
  name: 'Mahi-mahi',
  latin: 'Coryphaena hippurus',
  length: 3.35,
  shape: S({
    top: [[0, 0.03], [0.03, 0.085], [0.07, 0.118], [0.14, 0.135], [0.26, 0.138], [0.4, 0.128], [0.55, 0.11], [0.7, 0.085], [0.84, 0.052], [1, 0.026]],
    bottom: [[0, -0.058], [0.04, -0.1], [0.12, -0.128], [0.26, -0.135], [0.42, -0.123], [0.6, -0.1], [0.76, -0.068], [0.9, -0.038], [1, -0.024]],
    width: [[0, 0.018], [0.08, 0.052], [0.24, 0.066], [0.44, 0.06], [0.64, 0.043], [0.82, 0.025], [1, 0.01]],
    roundY: 1.0,
    roundZ: 0.9,
  }),
  material: { roughness: 0.24, metalness: 0.18, clearcoat: 0.85, clearcoatRoughness: 0.14, sheen: 0.5, sheenColor: '#9ff0e0', iridescence: 0.45, normalScale: 0.3, envMapIntensity: 1.25, finRoughness: 0.38 },
  swim: { amp: 0.058, freq: 2.9, waveLen: 1.05, envPow: 3.1, finFlutter: 0.009, finRate: 3.4, flareGain: 0.12, caustic: 0.65 },
  eyes: [{ t: 0.090, elevation: 0.585, radius: 0.028, iris: '#c8b25a', irisInner: '#6b5a12', limbus: '#0e0c08' }],
  eyeRim: '#78854a',
  mouth: { radius: 0.038, tube: 0.012, y: 0.008, tilt: 0.02, lip: '#7c8a4a', inside: '#1c2413' },
  caudal: { halfHeight: 0.215, peduncle: 0.028, len: 0.295, notch: 0.155, round: 0.012, arc: 0.02, style: 'caudal' },
  vertical: [
    { name: 'dorsal', side: 1, t0: 0.055, t1: 0.905, height: (u) => 0.018 + 0.175 * Math.pow(1 - u, 1.7) + 0.012 * Math.sin(u * 9.0), sweep: () => 0.01, style: 'dorsal' },
    { name: 'anal', side: -1, t0: 0.52, t1: 0.905, height: (u) => 0.016 + 0.055 * Math.pow(Math.sin(Math.PI * u * 0.92), 0.4), sweep: () => 0.01, style: 'anal' },
  ],
  paired: [
    { name: 'pectoralL', side: -1, t: 0.21, elevation: 0.43, chord: 0.05, span: 0.15, droop: 0.01, sweep: 0.075, style: 'pectoral', flap: { amp: 0.5, rate: 2.0 } },
    { name: 'pectoralR', side: 1, t: 0.21, elevation: 0.43, chord: 0.05, span: 0.15, droop: 0.01, sweep: 0.075, style: 'pectoral', flap: { amp: 0.5, rate: 2.0 } },
    { name: 'pelvicL', side: -1, t: 0.36, elevation: 0.1, chord: 0.02, span: 0.11, droop: 0.02, sweep: 0.02, style: 'pelvic' },
    { name: 'pelvicR', side: 1, t: 0.36, elevation: 0.1, chord: 0.02, span: 0.11, droop: 0.02, sweep: 0.02, style: 'pelvic' },
  ],
  finStyles: {
    dorsal: { base: ['#14495c', '#0c3040'], tip: ['#2b8497', '#17516b'], tipStart: 0.4, rays: 60, rayDark: 0.35, alpha: 0.97, edgeFade: 0.2, translucency: 0.1, iridescent: ['#4fc0c8', 0.16] },
    anal: { base: ['#d8b83a', '#b99a26'], tip: ['#f2d860', '#d9bc32'], rays: 26, rayDark: 0.4, alpha: 0.97, edgeFade: 0.18 },
    caudal: { base: ['#e0c33f', '#c2a327'], tip: ['#fff0a0', '#f2d24e'], rays: 28, rayDark: 0.32, alpha: 0.98, edgeFade: 0.25 },
    pectoral: { base: ['#2a6f9c', '#1d5378'], tip: ['#4fa8c9', '#2a7fa6'], rays: 16, rayDark: 0.35, alpha: 0.9, edgeFade: 0.3, iridescent: ['#6fd8e8', 0.2] },
    pelvic: { base: ['#2a6f9c', '#1d5378'], tip: ['#5fb2cc', '#2f87a8'], rays: 10, rayDark: 0.3, alpha: 0.92, edgeFade: 0.25 },
  },
  pectoralRest: -0.05,
  pectoralDihedral: -0.555,
  behavior: { keep: 'open' },
};

export const SPECIES_DEFS = { clownfish: CLOWNFISH, yellowTang: TANG, betta: BETTA, puffer: PUFFER, mahi: MAHI };
export const SPECIES_ORDER = ['clownfish', 'yellowTang', 'betta', 'puffer', 'mahi'];

const cache = new Map();

/** Build (and cache) all geometry for a species. */
export function buildSpeciesGeometry(id) {
  if (cache.has(id)) return cache.get(id);
  const def = SPECIES_DEFS[id];
  if (!def) throw new Error('unknown species: ' + id);
  const shape = def.shape;
  const caudalGeo = createCaudalFin(shape, {
    halfHeight: def.caudal.halfHeight,
    peduncle: def.caudal.peduncle,
    len: def.caudal.len,
    notch: def.caudal.notch,
    round: def.caudal.round || 0,
    moon: def.caudal.moon || false,
    arc: def.caudal.arc,
    segments: 26,
    strips: 26,
  });
  const verticals = def.vertical.map((v) => ({
    name: v.name,
    style: v.style,
    geo: createVerticalFin(shape, {
      side: v.side,
      t0: v.t0,
      t1: v.t1,
      height: v.height,
      sweep: v.sweep,
      segments: v.name === 'dorsal' && id === 'mahi' ? 44 : 26,
      strips: 22,
    }),
  }));
  const paired = def.paired.map((p) => {
    const { geo, pivot } = createPairedFin(shape, p);
    return { ...p, geo, pivot };
  });
  const built = { def, shape, caudalGeo, verticals, paired };
  cache.set(id, built);
  return built;
}
