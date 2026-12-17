import { CityOptions } from './world/city';
import { HeroProgram } from './world/program';

export type Mode = 'final' | 'build' | 'ruin';

export interface LayerState {
  facade: boolean;
  structure: boolean;
  rebar: boolean;
  mep: boolean;
  interior: boolean;
  context: boolean;
  props: boolean;
  env: boolean;
}

export interface QualityState {
  ao: boolean;
  bloom: boolean;
  shadows: boolean;
  grade: boolean;
}

export interface RuinState {
  damage: number;
  blastX: number;
  blastZ: number;
  blastR: number;
  fire: boolean;
  ash: boolean;
  flora: boolean;
}

export interface AppState {
  mode: Mode;
  progress: number;
  playing: boolean;
  speed: number;
  program: HeroProgram;
  city: CityOptions;
  hour: number;
  azimuth: number;
  ruin: RuinState;
  layers: LayerState;
  quality: QualityState;
  cut: number;
}

export const initialState = (): AppState => ({
  mode: 'final',
  progress: 0.0,
  playing: false,
  speed: 1,
  program: {
    floors: 24,
    width: 38,
    depth: 30,
    facade: 'fin',
    finDepth: 0.55,
    podium: true,
    lounge: true,
    tint: 0,
    seed: 20261217,
  },
  city: { seed: 20261217, blocks: 5, density: 0.7, lod: 'med' },
  hour: 17.4,
  azimuth: 215,
  ruin: { damage: 0.65, blastX: 20, blastZ: -40, blastR: 95, fire: true, ash: true, flora: true },
  layers: {
    facade: true,
    structure: true,
    rebar: false,
    mep: true,
    interior: true,
    context: true,
    props: true,
    env: true,
  },
  quality: { ao: true, bloom: true, shadows: true, grade: true },
  cut: 0,
});

export const STAGES = [
  { at: 0.015, label: 'Site' },
  { at: 0.06, label: 'Excavate' },
  { at: 0.115, label: 'Foundations' },
  { at: 0.17, label: 'Podium' },
  { at: 0.42, label: 'Structure' },
  { at: 0.62, label: 'Facade' },
  { at: 0.74, label: 'Services' },
  { at: 0.82, label: 'Roof' },
  { at: 0.9, label: 'Fit-out' },
  { at: 1.0, label: 'Complete' },
];
