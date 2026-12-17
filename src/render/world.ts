import {
  ACESFilmicToneMapping,
  Color,
  DirectionalLight,
  FogExp2,
  HemisphereLight,
  MathUtils,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  Vector3,
  WebGLRenderer,
  ShaderMaterial,
  SRGBColorSpace,
  Vector2,
  WebGLRenderTarget,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { clamp, damp, lerp, smoothstep } from '../core/rng';
import { fx } from './fx';

/** Colour grading + lens finish, applied in display space after tone mapping. */
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uSat: { value: 1.06 },
    uCon: { value: 1.045 },
    uGrain: { value: 0.028 },
    uVig: { value: 0.42 },
    uWarm: { value: 0.5 },
    uRes: { value: [1920, 1080] },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime, uSat, uCon, uGrain, uVig, uWarm;
    uniform vec2 uRes;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453123); }
    void main(){
      vec2 uv = vUv;
      vec2 d = uv - 0.5;
      float r2 = dot(d, d);
      float ca = 0.0016 * r2;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + d * ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - d * ca).b;

      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(lum), col, uSat);
      col = (col - 0.5) * uCon + 0.5;

      // split tone: cool shadows, warm highlights
      col.r += uWarm * 0.018 * lum;
      col.g += uWarm * 0.008 * lum;
      col.b += (1.0 - uWarm) * 0.006 + 0.012 * (1.0 - lum);

      float vig = smoothstep(0.08, 0.92, r2 * 1.55);
      col *= 1.0 - uVig * vig;

      float g = hash(floor(uv * uRes) + floor(uTime * 24.0)) - 0.5;
      col += g * uGrain;

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `,
};

export interface SunState {
  hour: number;
  azimuth: number;
  elevation: number;
  night: number;
  mood: 'day' | 'ruin';
}

export class RenderSystem {
  readonly renderer: WebGLRenderer;
  readonly scene = new Scene();
  readonly camera: PerspectiveCamera;
  readonly controls: OrbitControls;
  readonly sun = new DirectionalLight(0xffe9cf, 3.2);
  readonly hemi = new HemisphereLight(0xa8c6dd, 0x30302c, 0.55);
  readonly sky: Sky;
  private envSky: Sky;
  private pmrem: PMREMGenerator;
  private envRT: WebGLRenderTarget | null = null;
  private envScene = new Scene();
  private composer: EffectComposer;
  private renderPass: RenderPass;
  private bloomPass: UnrealBloomPass;
  private gtaoPass: GTAOPass;
  private smaaPass: SMAAPass;
  private outputPass: OutputPass;
  private gradePass: ShaderPass;
  private lastEnvUpdate = -1;
  private envDirty = true;
  private clock = 0;
  sunState: SunState = { hour: 17.4, azimuth: 215, elevation: 10, night: 0, mood: 'day' };

  // camera animation
  private fly: { from: Vector3; to: Vector3; tFrom: Vector3; tTo: Vector3; t: number; dur: number } | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
      stencil: false,
      logarithmicDepthBuffer: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.98;
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFSoftShadowMap;

    this.scene.fog = new FogExp2(0xb5c6d2, 0.00105);
    this.scene.background = null;

    this.camera = new PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.4, 6000);
    this.camera.position.set(165, 95, 185);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.055;
    this.controls.maxPolarAngle = Math.PI * 0.497;
    this.controls.minDistance = 6;
    this.controls.maxDistance = 620;
    this.controls.zoomSpeed = 0.85;
    this.controls.rotateSpeed = 0.62;
    this.controls.panSpeed = 0.7;
    this.controls.target.set(0, 44, 0);

    // ---------------------------------------------------------------- lighting
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(4096, 4096);
    this.sun.shadow.camera.left = -150;
    this.sun.shadow.camera.right = 150;
    this.sun.shadow.camera.top = 170;
    this.sun.shadow.camera.bottom = -110;
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 900;
    this.sun.shadow.bias = -0.00035;
    this.sun.shadow.normalBias = 0.32;
    this.sun.shadow.radius = 2;
    this.scene.add(this.sun);
    this.scene.add(this.sun.target);
    this.scene.add(this.hemi);

    // ------------------------------------------------------------------- sky
    this.sky = new Sky();
    this.sky.scale.setScalar(3000);
    this.sky.material.uniforms.turbidity.value = 5.2;
    this.sky.material.uniforms.rayleigh.value = 1.6;
    this.sky.material.uniforms.mieCoefficient.value = 0.005;
    this.sky.material.uniforms.mieDirectionalG.value = 0.82;
    (this.sky.material as ShaderMaterial).depthWrite = false;
    this.scene.add(this.sky);

    this.envSky = new Sky();
    this.envSky.scale.setScalar(1000);
    this.envScene.add(this.envSky);
    this.pmrem = new PMREMGenerator(this.renderer);
    this.pmrem.compileEquirectangularShader();

    // --------------------------------------------------------------- post fx
    const w = window.innerWidth, h = window.innerHeight;
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(this.renderPass);

    this.gtaoPass = new GTAOPass(this.scene, this.camera, w, h);
    this.gtaoPass.output = GTAOPass.OUTPUT.Default;
    this.gtaoPass.blendIntensity = 1.0;
    this.gtaoPass.updateGtaoMaterial({ radius: 1.4, distanceExponent: 1.2, thickness: 2.0, scale: 1.0, samples: 12 });
    this.gtaoPass.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
    this.composer.addPass(this.gtaoPass);

    this.bloomPass = new UnrealBloomPass(new Vector2(w, h), 0.34, 0.62, 0.95);
    this.composer.addPass(this.bloomPass);

    this.smaaPass = new SMAAPass();
    this.composer.addPass(this.smaaPass);

    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);

    this.gradePass = new ShaderPass(GradeShader);
    this.gradePass.renderToScreen = true;
    (this.gradePass.uniforms.uRes.value as number[])[0] = w;
    (this.gradePass.uniforms.uRes.value as number[])[1] = h;
    this.composer.addPass(this.gradePass);

    this.setSize(w, h);
    this.updateSun(this.sunState.hour, this.sunState.azimuth);
    window.addEventListener('resize', () => this.setSize(window.innerWidth, window.innerHeight));
  }

  // ------------------------------------------------------------------ sun / mood

  setMood(mood: 'day' | 'ruin') {
    this.sunState.mood = mood;
    this.envDirty = true;
  }

  updateSun(hour: number, azimuthDeg: number) {
    const elevation = Math.sin(((hour - 6) / 12) * Math.PI) * 68;
    const az = MathUtils.degToRad(azimuthDeg);
    const el = MathUtils.degToRad(elevation);
    const dir = new Vector3(
      Math.cos(el) * Math.sin(az),
      Math.sin(el),
      Math.cos(el) * Math.cos(az),
    ).normalize();

    const sun = this.sun;
    sun.position.copy(dir).multiplyScalar(430);
    sun.target.position.set(0, 20, 0);
    sun.target.updateMatrixWorld();

    const ruin = this.sunState.mood === 'ruin';
    const dayness = smoothstep(-5, 14, elevation);
    const night = clamp(1 - smoothstep(-6, 5, elevation), 0, 1);

    const warm = 1 - smoothstep(2, 34, elevation);
    const c = new Color().setRGB(1, lerp(0.97, 0.63, warm), lerp(0.94, 0.38, warm));
    if (ruin) {
      c.lerp(new Color(0.62, 0.52, 0.44), 0.62);
      sun.intensity = (0.25 + dayness * 1.15) * 0.72;
      this.hemi.intensity = 0.42 + dayness * 0.35;
      this.hemi.color.setHex(0xa89484);
      this.hemi.groundColor.setHex(0x2a2622);
      this.renderer.toneMappingExposure = 1.02;
    } else {
      sun.intensity = 0.25 + dayness * 3.15;
      this.hemi.intensity = 0.30 + dayness * 0.55;
      this.hemi.color.setHex(0xa8c6dd);
      this.hemi.groundColor.setHex(0x32302a);
      this.renderer.toneMappingExposure = 1.02;
    }
    sun.color.copy(c);

    // Sky turbidity/rayleigh tuned for the time of day
    const sky = this.sky.material.uniforms;
    const env = this.envSky.material.uniforms;
    for (const u of [sky, env]) {
      u.turbidity.value = ruin ? 16 : lerp(3.2, 7.5, warm);
      u.rayleigh.value = ruin ? 2.6 : lerp(1.0, 2.9, warm);
      u.mieCoefficient.value = ruin ? 0.021 : lerp(0.003, 0.008, warm);
      u.mieDirectionalG.value = 0.82;
      u.sunPosition.value.copy(dir);
    }

    // Fog
    const fog = this.scene.fog as FogExp2;
    const fogDay = new Color(0xbcccd6);
    const fogWarm = new Color(0xd2ab86);
    const fogDusk = new Color(0x6d6a74);
    const fogRuin = new Color(0x8a7a6b);
    const fogColor = new Color();
    if (ruin) fogColor.copy(fogRuin).lerp(new Color(0x413a35), night * 0.7);
    else {
      fogColor.copy(fogDay).lerp(fogWarm, warm * (1 - night));
      fogColor.lerp(fogDusk, night * 0.85);
    }
    fog.color.copy(fogColor);
    fog.density = ruin ? 0.0026 : lerp(0.0010, 0.0017, night * 0.7 + warm * 0.25);

    this.sunState.hour = hour;
    this.sunState.azimuth = azimuthDeg;
    this.sunState.elevation = elevation;
    this.sunState.night = night;
    fx.uNight.value = night;

    this.envDirty = true;
  }

  private refreshEnv() {
    if (!this.envDirty) return;
    const t = performance.now();
    if (t - this.lastEnvUpdate < 90) return;
    this.lastEnvUpdate = t;
    this.envDirty = false;
    if (this.envRT) this.envRT.dispose();
    this.envRT = this.pmrem.fromScene(this.envScene, 0.04, 0.1, 2000);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = this.sunState.mood === 'ruin' ? 0.5 : 0.9;
  }

  // ------------------------------------------------------------------ post

  setQuality(opts: { ao?: boolean; bloom?: boolean; shadows?: boolean; grade?: boolean }) {
    if (opts.ao !== undefined) this.gtaoPass.enabled = opts.ao;
    if (opts.bloom !== undefined) this.bloomPass.enabled = opts.bloom;
    if (opts.grade !== undefined) this.gradePass.enabled = opts.grade;
    if (opts.shadows !== undefined) {
      this.sun.castShadow = opts.shadows;
      this.renderer.shadowMap.enabled = opts.shadows;
      this.renderer.shadowMap.needsUpdate = true;
    }
  }

  setBloom(strength: number) {
    this.bloomPass.strength = strength;
  }

  setSize(w: number, h: number) {
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    this.renderer.setSize(w, h);
    this.composer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    this.composer.setSize(w, h);
    (this.gradePass.uniforms.uRes.value as number[])[0] = w;
    (this.gradePass.uniforms.uRes.value as number[])[1] = h;
  }

  flyTo(position: Vector3, target: Vector3, dur = 1.1) {
    this.fly = {
      from: this.camera.position.clone(),
      to: position.clone(),
      tFrom: this.controls.target.clone(),
      tTo: target.clone(),
      t: 0,
      dur,
    };
  }

  update(dt: number) {
    this.clock += dt;
    fx.uTime.value = this.clock;
    this.gradePass.uniforms.uTime.value = this.clock;
    this.refreshEnv();

    if (this.fly) {
      this.fly.t += dt / this.fly.dur;
      const k = clamp(this.fly.t, 0, 1);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      this.camera.position.lerpVectors(this.fly.from, this.fly.to, e);
      this.controls.target.lerpVectors(this.fly.tFrom, this.fly.tTo, e);
      if (k >= 1) this.fly = null;
    }
    this.controls.update();
  }

  private composerBroken = false;

  render() {
    if (!this.composerBroken) {
      try {
        this.composer.render();
        return;
      } catch (e) {
        // A post-processing pass failing must never leave a black screen behind.
        this.composerBroken = true;
        console.error('[render] post-processing disabled after error', e);
      }
    }
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.pmrem.dispose();
    this.envRT?.dispose();
    this.renderer.dispose();
  }
}
