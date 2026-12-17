import {
  Color,
  DoubleSide,
  FrontSide,
  Material,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  NoColorSpace,
  Texture,
  Vector2,
} from 'three';
import { getTextures, Textures } from './textures';
import { applyFX, FxFlags } from './fx';

/**
 * PBR material library.
 *
 * Materials are generated twice: once for the hero tower (full damage + section
 * cut) and once for the context city (static geometry, no construction reveal).
 * Both share the baked texture set, so the cost is a couple of dozen shader
 * programs rather than any additional memory.
 */

export interface MatSet {
  [key: string]: Material;
  concrete: MeshStandardMaterial;
  concreteDark: MeshStandardMaterial;
  concreteLight: MeshStandardMaterial;
  slab: MeshStandardMaterial;
  plaster: MeshStandardMaterial;
  ceiling: MeshStandardMaterial;
  terrazzo: MeshStandardMaterial;
  marble: MeshStandardMaterial;
  wood: MeshStandardMaterial;
  woodDark: MeshStandardMaterial;
  metal: MeshStandardMaterial;
  metalDark: MeshStandardMaterial;
  metalBronze: MeshStandardMaterial;
  steel: MeshStandardMaterial;
  rebar: MeshStandardMaterial;
  glass: MeshPhysicalMaterial;
  glassClear: MeshPhysicalMaterial;
  glassSpandrel: MeshPhysicalMaterial;
  glassFrosted: MeshPhysicalMaterial;
  asphalt: MeshStandardMaterial;
  paving: MeshStandardMaterial;
  sidewalk: MeshStandardMaterial;
  curb: MeshStandardMaterial;
  grass: MeshStandardMaterial;
  dirt: MeshStandardMaterial;
  rubble: MeshStandardMaterial;
  gravel: MeshStandardMaterial;
  paint: MeshStandardMaterial;
  rubber: MeshStandardMaterial;
  pipeRed: MeshStandardMaterial;
  pipeBlue: MeshStandardMaterial;
  pipeGrey: MeshStandardMaterial;
  pipeCopper: MeshStandardMaterial;
  pipeYellow: MeshStandardMaterial;
  conduit: MeshStandardMaterial;
  duct: MeshStandardMaterial;
  insulation: MeshStandardMaterial;
  lampWarm: MeshStandardMaterial;
  lampCool: MeshStandardMaterial;
  screen: MeshStandardMaterial;
  formwork: MeshStandardMaterial;
  safety: MeshStandardMaterial;
  safetyY: MeshStandardMaterial;
  scaffolding: MeshStandardMaterial;
  netting: MeshBasicMaterial;
  foliage: MeshStandardMaterial;
  foliageDry: MeshStandardMaterial;
  bark: MeshStandardMaterial;
  carPaintA: MeshStandardMaterial;
  carPaintB: MeshStandardMaterial;
  carPaintC: MeshStandardMaterial;
  carGlass: MeshPhysicalMaterial;
  water: MeshPhysicalMaterial;
  fireGlow: MeshBasicMaterial;
  smoke: MeshBasicMaterial;
  roadMark: MeshStandardMaterial;
  rustSteel: MeshStandardMaterial;
}

type Variant = 'hero' | 'context' | 'prop';

function texOr(t: Textures, k: keyof Textures): Texture | undefined {
  return t[k]?.map;
}
function roughOr(t: Textures, k: keyof Textures): Texture | undefined {
  return t[k]?.roughnessMap;
}
function normOr(t: Textures, k: keyof Textures): Texture | undefined {
  return t[k]?.normalMap;
}

function mkStd(o: ConstructorParameters<typeof MeshStandardMaterial>[0]): MeshStandardMaterial {
  return new MeshStandardMaterial(o);
}

function cloneColor(m: MeshStandardMaterial, hex: number) {
  const c = m.clone();
  c.color = new Color(hex);
  return c;
}

export class MaterialLibrary {
  readonly hero: MatSet;
  readonly context: MatSet;
  readonly prop: MatSet;
  readonly textures: Textures;
  /** Emissive materials we dim/brighten with time of day. */
  readonly lamps: { mat: MeshStandardMaterial; base: number; night: number }[] = [];

  constructor() {
    this.textures = getTextures();
    this.hero = this.build('hero');
    this.context = this.build('context');
    this.prop = this.build('prop');
  }

  private build(v: Variant): MatSet {
    const t = this.textures;
    const isHero = v === 'hero';
    const isProp = v === 'prop';
    const staticGeo = v !== 'hero';

    const baseDamage: FxFlags = {
      ash: true,
      char: true,
      static: staticGeo,
      cut: isHero,
      ruinCut: isHero,
    };
    const facadeFx: FxFlags = { ...baseDamage, knockout: true, windows: true };
    const concreteFx: FxFlags = { ...baseDamage, spall: isHero };

    const concreteMap = texOr(t, 'concrete');
    const concreteRough = roughOr(t, 'concrete');
    const concreteNormal = normOr(t, 'concrete');
    const concrete = applyFX(
      mkStd({
        map: concreteMap,
        roughnessMap: concreteRough,
        normalMap: concreteNormal,
        normalScale: new Vector2(0.55, 0.55),
        color: 0xffffff,
        roughness: 0.92,
        metalness: 0.0,
        envMapIntensity: 0.7,
      }),
      concreteFx,
    );
    concrete.normalMap!.colorSpace = NoColorSpace;

    const concreteDark = applyFX(
      mkStd({
        map: concreteMap,
        roughnessMap: concreteRough,
        normalMap: concreteNormal,
        color: 0x9a9a96,
        roughness: 0.95,
        metalness: 0,
        envMapIntensity: 0.55,
      }),
      concreteFx,
    );
    const concreteLight = applyFX(
      mkStd({
        map: concreteMap,
        roughnessMap: concreteRough,
        normalMap: concreteNormal,
        color: 0xc6c4bd,
        roughness: 0.85,
        metalness: 0,
        envMapIntensity: 0.75,
      }),
      concreteFx,
    );
    const slab = applyFX(
      mkStd({
        map: concreteMap,
        roughnessMap: concreteRough,
        color: 0xa8a7a1,
        roughness: 0.88,
        metalness: 0.02,
        envMapIntensity: 0.6,
      }),
      concreteFx,
    );
    const plaster = applyFX(
      mkStd({ color: 0xd7d5cf, roughness: 0.88, metalness: 0, envMapIntensity: 0.6 }),
      { ...baseDamage, spall: false, char: false },
    );
    const ceiling = applyFX(
      mkStd({ map: texOr(t, 'ceiling'), color: 0xe4e2dc, roughness: 0.94, metalness: 0 }),
      { ash: true, static: staticGeo, char: false },
    );
    const terrazzo = applyFX(
      mkStd({ map: texOr(t, 'terrazzo'), roughnessMap: roughOr(t, 'terrazzo'), normalMap: normOr(t, 'terrazzo'), roughness: 0.35, metalness: 0.05, envMapIntensity: 0.9 }),
      { ash: true, char: false, static: staticGeo },
    );
    const marble = applyFX(
      mkStd({ map: texOr(t, 'marble'), roughnessMap: roughOr(t, 'marble'), normalMap: normOr(t, 'marble'), roughness: 0.3, metalness: 0.05, envMapIntensity: 1.0 }),
      { ash: true, char: false, static: staticGeo },
    );
    const wood = applyFX(
      mkStd({ map: texOr(t, 'wood'), roughnessMap: roughOr(t, 'wood'), normalMap: normOr(t, 'wood'), roughness: 0.55, metalness: 0.02, envMapIntensity: 0.7 }),
      { ash: true, char: false, static: staticGeo },
    );
    const woodDark = applyFX(
      mkStd({ map: texOr(t, 'wood'), roughnessMap: roughOr(t, 'wood'), normalMap: normOr(t, 'wood'), color: 0x6b4a33, roughness: 0.6, metalness: 0.02, envMapIntensity: 0.6 }),
      { ash: true, char: false, static: staticGeo },
    );

    const metal = applyFX(
      mkStd({
        map: texOr(t, 'brushed'),
        roughnessMap: roughOr(t, 'brushed'),
        normalMap: normOr(t, 'brushed'),
        color: 0xb9bcc0,
        roughness: 0.32,
        metalness: 0.92,
        envMapIntensity: 1.15,
      }),
      { ...baseDamage, metal: true, spall: false },
    );
    const metalDark = applyFX(
      mkStd({
        map: texOr(t, 'brushed'),
        roughnessMap: roughOr(t, 'brushed'),
        color: 0x3b3d40,
        roughness: 0.34,
        metalness: 0.9,
        envMapIntensity: 1.0,
      }),
      { ...baseDamage, metal: true, spall: false },
    );
    const metalBronze = applyFX(
      mkStd({ color: 0x6a5340, roughness: 0.38, metalness: 0.88, envMapIntensity: 1.0 }),
      { ...baseDamage, metal: true, spall: false },
    );
    const steel = applyFX(
      mkStd({ color: 0x8e949a, roughness: 0.5, metalness: 0.85, envMapIntensity: 0.95 }),
      { ...baseDamage, metal: true, spall: false },
    );
    const rebar = applyFX(
      mkStd({
        map: texOr(t, 'rust'),
        roughnessMap: roughOr(t, 'rust'),
        normalMap: normOr(t, 'rust'),
        color: 0xc4a48e,
        roughness: 0.82,
        metalness: 0.55,
        envMapIntensity: 0.6,
      }),
      { ash: true, char: true, static: staticGeo, metal: true, ruinCut: isHero, fadeOnBuild: isHero },
    );
    const rustSteel = applyFX(
      mkStd({ map: texOr(t, 'rust'), roughnessMap: roughOr(t, 'rust'), normalMap: normOr(t, 'rust'), roughness: 0.85, metalness: 0.4, envMapIntensity: 0.6 }),
      { ash: true, char: true, static: staticGeo, metal: true },
    );

    const glass = applyFX(
      new MeshPhysicalMaterial({
        color: 0x1b2a33,
        metalness: 0.62,
        roughness: 0.055,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
        envMapIntensity: 1.55,
        transparent: true,
        opacity: 0.93,
        side: FrontSide,
        depthWrite: true,
      }),
      facadeFx,
    );
    const glassClear = applyFX(
      new MeshPhysicalMaterial({
        color: 0xbfd8d8,
        metalness: 0.15,
        roughness: 0.04,
        envMapIntensity: 1.3,
        transparent: true,
        opacity: 0.18,
        side: DoubleSide,
        depthWrite: false,
      }),
      { ...facadeFx, windows: false },
    );
    const glassSpandrel = applyFX(
      new MeshPhysicalMaterial({
        color: 0x191d20,
        metalness: 0.75,
        roughness: 0.16,
        clearcoat: 0.6,
        envMapIntensity: 1.1,
      }),
      { ...facadeFx, windows: false },
    );
    const glassFrosted = applyFX(
      new MeshPhysicalMaterial({
        color: 0xd3e0e2,
        metalness: 0.1,
        roughness: 0.42,
        transparent: true,
        opacity: 0.55,
        side: DoubleSide,
        envMapIntensity: 0.9,
        depthWrite: false,
      }),
      { ash: true, static: staticGeo },
    );

    const asphalt = applyFX(
      mkStd({ map: texOr(t, 'asphalt'), roughnessMap: roughOr(t, 'asphalt'), normalMap: normOr(t, 'asphalt'), roughness: 0.86, metalness: 0.05, envMapIntensity: 0.5 }),
      { ash: true, char: true, static: true },
    );
    const paving = applyFX(
      mkStd({ map: texOr(t, 'paving'), roughnessMap: roughOr(t, 'paving'), normalMap: normOr(t, 'paving'), roughness: 0.72, metalness: 0.02, envMapIntensity: 0.6 }),
      { ash: true, static: true },
    );
    const sidewalk = applyFX(
      mkStd({ map: texOr(t, 'sidewalk'), roughnessMap: roughOr(t, 'sidewalk'), normalMap: normOr(t, 'sidewalk'), color: 0xb4b1a9, roughness: 0.75, metalness: 0.02, envMapIntensity: 0.6 }),
      { ash: true, static: true },
    );
    const curb = applyFX(
      mkStd({ map: concreteMap, color: 0xb6b4ad, roughness: 0.8, metalness: 0 }),
      { ash: true, static: true },
    );
    const grass = applyFX(
      mkStd({ map: texOr(t, 'grass'), roughnessMap: roughOr(t, 'grass'), normalMap: normOr(t, 'grass'), normalScale: new Vector2(0.6, 0.6), roughness: 0.95, metalness: 0, envMapIntensity: 0.4 }),
      { ash: true, static: true },
    );
    const dirt = applyFX(
      mkStd({ map: texOr(t, 'dirt'), roughnessMap: roughOr(t, 'dirt'), normalMap: normOr(t, 'dirt'), roughness: 0.98, metalness: 0, envMapIntensity: 0.35 }),
      { ash: true, static: true },
    );
    const rubbleMat = applyFX(
      mkStd({ map: texOr(t, 'rubble'), roughnessMap: roughOr(t, 'rubble'), normalMap: normOr(t, 'rubble'), normalScale: new Vector2(1.1, 1.1), roughness: 0.96, metalness: 0.02, envMapIntensity: 0.4 }),
      { ash: true, char: true, static: true },
    );
    const gravel = applyFX(
      mkStd({ map: texOr(t, 'rubble'), color: 0x9a948a, roughness: 0.97, metalness: 0.02 }),
      { ash: true, static: true },
    );
    const paint = applyFX(mkStd({ color: 0xe8e6de, roughness: 0.6, metalness: 0 }), { static: true, ash: true });
    const roadMark = applyFX(mkStd({ color: 0xd9d6c9, roughness: 0.55, metalness: 0 }), { static: true, ash: true });
    const rubber = applyFX(mkStd({ color: 0x17181a, roughness: 0.9, metalness: 0.05 }), { static: true, ash: true });

    const pipeRed = applyFX(mkStd({ color: 0x9a2b22, roughness: 0.42, metalness: 0.55, envMapIntensity: 0.9 }), { metal: true, static: staticGeo, ash: true, char: true });
    const pipeBlue = applyFX(mkStd({ color: 0x2b5f8a, roughness: 0.4, metalness: 0.6, envMapIntensity: 0.9 }), { metal: true, static: staticGeo, ash: true, char: true });
    const pipeGrey = applyFX(mkStd({ color: 0x6b7076, roughness: 0.45, metalness: 0.7, envMapIntensity: 0.8 }), { metal: true, static: staticGeo, ash: true, char: true });
    const pipeCopper = applyFX(mkStd({ color: 0x9a6440, roughness: 0.32, metalness: 0.9, envMapIntensity: 1.0 }), { metal: true, static: staticGeo, ash: true, char: true });
    const pipeYellow = applyFX(mkStd({ color: 0xbf9230, roughness: 0.45, metalness: 0.5 }), { metal: true, static: staticGeo, ash: true });
    const conduit = applyFX(mkStd({ color: 0x8b8f93, roughness: 0.5, metalness: 0.7 }), { metal: true, static: staticGeo, ash: true });
    const duct = applyFX(mkStd({ color: 0xa6acae, roughness: 0.38, metalness: 0.8, envMapIntensity: 0.9 }), { metal: true, static: staticGeo, ash: true, char: true });
    const insulation = applyFX(mkStd({ color: 0xbfc3c0, roughness: 0.9, metalness: 0.0 }), { ash: true, static: staticGeo });

    const lampWarm = mkStd({ color: 0x2a241c, emissive: new Color(0xffbb73), emissiveIntensity: 3.4, roughness: 0.5 });
    const lampCool = mkStd({ color: 0x1e2528, emissive: new Color(0xcfe6ff), emissiveIntensity: 2.6, roughness: 0.5 });
    const screen = mkStd({ color: 0x0c1114, emissive: new Color(0x6fb4d8), emissiveIntensity: 1.1, roughness: 0.25, metalness: 0.2 });
    this.lamps.push({ mat: lampWarm, base: 3.4, night: 2.2 });
    this.lamps.push({ mat: lampCool, base: 2.6, night: 1.4 });

    const formwork = applyFX(mkStd({ color: 0x8a8f94, roughness: 0.8, metalness: 0.05 }), { static: true, ash: true });
    const safety = applyFX(mkStd({ color: 0xd2531f, roughness: 0.7, metalness: 0.05 }), { static: true, ash: true });
    const safetyY = applyFX(mkStd({ color: 0xd4a72a, roughness: 0.65, metalness: 0.1 }), { static: true, ash: true });
    const scaffolding = applyFX(mkStd({ color: 0x8d9298, roughness: 0.55, metalness: 0.75 }), { static: true, ash: true });
    const netting = new MeshBasicMaterial({ color: 0x4c6a55, transparent: true, opacity: 0.34, side: DoubleSide, depthWrite: false });

    const foliage = applyFX(
      mkStd({ color: 0x3d5a33, roughness: 0.9, metalness: 0, flatShading: false }),
      { ash: true, static: true },
    );
    const foliageDry = applyFX(
      mkStd({ color: 0x5c5733, roughness: 0.92, metalness: 0 }),
      { ash: true, static: true },
    );
    const bark = applyFX(mkStd({ color: 0x3a3029, roughness: 0.95, metalness: 0 }), { ash: true, static: true });

    const carPaintA = applyFX(new MeshPhysicalMaterial({ color: 0xe6e6e2, metalness: 0.7, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.1 }), { static: true, ash: true });
    const carPaintB = applyFX(new MeshPhysicalMaterial({ color: 0x15181b, metalness: 0.75, roughness: 0.22, clearcoat: 1, envMapIntensity: 1.1 }), { static: true, ash: true });
    const carPaintC = applyFX(new MeshPhysicalMaterial({ color: 0x7a2320, metalness: 0.7, roughness: 0.26, clearcoat: 1, envMapIntensity: 1.1 }), { static: true, ash: true });
    const carGlass = new MeshPhysicalMaterial({ color: 0x0d1418, metalness: 0.8, roughness: 0.08, envMapIntensity: 1.2 });

    const water = new MeshPhysicalMaterial({
      color: 0x16333c,
      metalness: 0.1,
      roughness: 0.04,
      transparent: true,
      opacity: 0.86,
      envMapIntensity: 1.4,
    });

    const fireGlow = new MeshBasicMaterial({ color: new Color(3.2, 1.15, 0.32), transparent: true, opacity: 0.85, blending: 1, depthWrite: false });
    const smoke = new MeshBasicMaterial({ map: texOr(t, 'smoke'), transparent: true, opacity: 0.0, depthWrite: false, side: DoubleSide, color: 0x6b6862 });

    // tint variants are produced by cloning so per-building palettes stay cheap
    const set: MatSet = {
      concrete,
      concreteDark,
      concreteLight,
      slab,
      plaster,
      ceiling,
      terrazzo,
      marble,
      wood,
      woodDark,
      metal,
      metalDark,
      metalBronze,
      steel,
      rebar,
      glass,
      glassClear,
      glassSpandrel,
      glassFrosted,
      asphalt,
      paving,
      sidewalk,
      curb,
      grass,
      dirt,
      rubble: rubbleMat,
      gravel,
      paint,
      rubber,
      pipeRed,
      pipeBlue,
      pipeGrey,
      pipeCopper,
      pipeYellow,
      conduit,
      duct,
      insulation,
      lampWarm,
      lampCool,
      screen,
      formwork,
      safety,
      safetyY,
      scaffolding,
      netting,
      foliage,
      foliageDry,
      bark,
      carPaintA,
      carPaintB,
      carPaintC,
      carGlass,
      water,
      fireGlow,
      smoke,
      roadMark,
      rustSteel,
    };
    void isProp;
    return set;
  }

  /** Apply a window-tint palette to the hero glass. */
  setTint(i: number) {
    const tints = [0x1b2a33, 0x223029, 0x2e2820, 0x282b34];
    const c = new Color(tints[i] ?? tints[0]);
    this.hero.glass.color.copy(c);
    this.hero.glassSpandrel.color.copy(c).multiplyScalar(0.65);
    this.context.glass.color.copy(c).multiplyScalar(0.92);
  }

  updateNight(night: number) {
    for (const l of this.lamps) l.mat.emissiveIntensity = l.base * (0.35 + night * l.night);
  }

  dispose() {
    const seen = new Set<Material>();
    for (const set of [this.hero, this.context, this.prop]) {
      for (const m of Object.values(set)) {
        if (seen.has(m)) continue;
        seen.add(m);
        m.dispose();
      }
    }
  }
}
