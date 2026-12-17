import { CityOptions } from './world/city';
import { AppState, LayerState, Mode, QualityState, RuinState, STAGES } from './state';
import { HeroProgram } from './world/program';

export interface UICallbacks {
  program(patch: Partial<HeroProgram>): void;
  city(patch: Partial<CityOptions>): void;
  mode(m: Mode): void;
  sun(hour: number, az: number): void;
  ruin(patch: Partial<RuinState>): void;
  layers(patch: Partial<LayerState>): void;
  quality(patch: Partial<QualityState>): void;
  cut(v: number): void;
  camera(preset: string): void;
  play(): void;
  scrub(p: number): void;
  speed(): void;
  regen(): void;
}

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

function on<T extends HTMLElement>(el: T | null, ev: string, fn: (e: Event) => void) {
  el?.addEventListener(ev, fn);
}

export class UI {
  private speedIdx = 1;
  private speeds = [0.5, 1, 2, 4];
  private idleTimer = 0;

  constructor(private state: AppState, private cb: UICallbacks) {
    this.bind();
    this.buildStageMarks();
    this.sync();
  }

  // ------------------------------------------------------------------ bindings

  private bind() {
    const cb = this.cb;

    document.querySelectorAll<HTMLButtonElement>('#modes button').forEach((b) => {
      on(b, 'click', () => cb.mode(b.dataset.mode as Mode));
    });

    const range = (id: string, fn: (v: number) => void) => {
      const el = $<HTMLInputElement>(id);
      on(el, 'input', () => fn(parseFloat(el.value)));
    };

    range('floors', (v) => cb.program({ floors: v }));
    range('bw', (v) => cb.program({ width: v }));
    range('bd', (v) => cb.program({ depth: v }));
    range('fin', (v) => cb.program({ finDepth: v }));
    range('blocks', (v) => cb.city({ blocks: v }));
    range('dens', (v) => cb.city({ density: v / 100 }));
    range('tod', (v) => cb.sun(v, parseFloat($<HTMLInputElement>('az').value)));
    range('az', (v) => cb.sun(parseFloat($<HTMLInputElement>('tod').value), v));
    range('dmg', (v) => cb.ruin({ damage: v / 100 }));
    range('bx', (v) => cb.ruin({ blastX: v }));
    range('bz', (v) => cb.ruin({ blastZ: v }));
    range('br', (v) => cb.ruin({ blastR: v }));
    range('cut', (v) => cb.cut(v));

    document.querySelectorAll<HTMLButtonElement>('#facadeSeg button').forEach((b) => {
      on(b, 'click', () => cb.program({ facade: b.dataset.facade as HeroProgram['facade'] }));
    });
    document.querySelectorAll<HTMLButtonElement>('#tintSeg button').forEach((b) => {
      on(b, 'click', () => cb.program({ tint: parseInt(b.dataset.tint!, 10) }));
    });
    document.querySelectorAll<HTMLButtonElement>('#lodSeg button').forEach((b) => {
      on(b, 'click', () => cb.city({ lod: b.dataset.lod as CityOptions['lod'] }));
    });

    on($<HTMLInputElement>('podium'), 'change', (e) => cb.program({ podium: (e.target as HTMLInputElement).checked }));
    on($<HTMLInputElement>('lounge'), 'change', (e) => cb.program({ lounge: (e.target as HTMLInputElement).checked }));

    on($<HTMLInputElement>('ao'), 'change', (e) => cb.quality({ ao: (e.target as HTMLInputElement).checked }));
    on($<HTMLInputElement>('bloom'), 'change', (e) => cb.quality({ bloom: (e.target as HTMLInputElement).checked }));
    on($<HTMLInputElement>('shadows'), 'change', (e) => cb.quality({ shadows: (e.target as HTMLInputElement).checked }));
    on($<HTMLInputElement>('gradeOn'), 'change', (e) => cb.quality({ grade: (e.target as HTMLInputElement).checked }));

    on($<HTMLInputElement>('fire'), 'change', (e) => cb.ruin({ fire: (e.target as HTMLInputElement).checked }));
    on($<HTMLInputElement>('ashfall'), 'change', (e) => cb.ruin({ ash: (e.target as HTMLInputElement).checked }));
    on($<HTMLInputElement>('flora'), 'change', (e) => cb.ruin({ flora: (e.target as HTMLInputElement).checked }));

    const layerMap: [string, keyof LayerState][] = [
      ['lyFacade', 'facade'],
      ['lyStructure', 'structure'],
      ['lyRebar', 'rebar'],
      ['lyMep', 'mep'],
      ['lyInterior', 'interior'],
      ['lyContext', 'context'],
      ['lyProps', 'props'],
      ['lyEnv', 'env'],
    ];
    for (const [id, key] of layerMap) {
      on($<HTMLInputElement>(id), 'change', (e) =>
        cb.layers({ [key]: (e.target as HTMLInputElement).checked } as Partial<LayerState>),
      );
    }

    const seedEl = $<HTMLInputElement>('seed');
    on(seedEl, 'change', () => {
      const v = Math.max(1, Math.floor(parseFloat(seedEl.value) || 1));
      seedEl.value = String(v);
      cb.city({ seed: v });
      cb.program({ seed: v });
    });
    on($('seedRnd'), 'click', () => {
      const v = Math.floor(Math.random() * 99999999) + 1;
      this.state.city.seed = v;
      this.state.program.seed = v;
      seedEl.value = String(v);
      cb.regen();
    });

    on($('regen'), 'click', () => cb.regen());

    on($('play'), 'click', () => cb.play());
    on($('speed'), 'click', () => {
      this.speedIdx = (this.speedIdx + 1) % this.speeds.length;
      cb.speed();
    });
    const scrub = $<HTMLInputElement>('scrub');
    on(scrub, 'input', () => cb.scrub(parseInt(scrub.value, 10) / 1000));

    document.querySelectorAll<HTMLButtonElement>('#presets button').forEach((b) => {
      on(b, 'click', () => {
        cb.camera(b.dataset.cam!);
        document.querySelectorAll('#presets button').forEach((x) => x.classList.remove('on'));
        b.classList.add('on');
      });
    });

    on($('togglePanel'), 'click', () => this.togglePanel());

    window.addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        cb.play();
      } else if (e.key === '1') cb.mode('final');
      else if (e.key === '2') cb.mode('build');
      else if (e.key === '3') cb.mode('ruin');
      else if (e.key.toLowerCase() === 'h') this.togglePanel();
      else if (e.key.toLowerCase() === 'l') this.xray();
      else if (e.key.toLowerCase() === 'r') cb.regen();
      else if (e.key === 'Escape') {
        this.state.cut = 0;
        $<HTMLInputElement>('cut').value = '0';
        this.sync();
        cb.cut(0);
      }
    });
  }

  /** X-ray: strip the facade and switch the guts of the building back on. */
  private xray() {
    const on = this.state.layers.facade;
    const patch: Partial<LayerState> = on
      ? { facade: false, structure: true, rebar: true, mep: true, interior: true }
      : { facade: true, rebar: false };
    Object.assign(this.state.layers, patch);
    this.cb.layers(patch);
    this.sync();
  }

  private togglePanel() {
    $('panel').classList.toggle('hide');
  }

  // ------------------------------------------------------------------ stages

  private buildStageMarks() {
    const marks = $('stageMarks');
    const list = $('stageList');
    marks.innerHTML = '';
    list.innerHTML = '';
    for (const s of STAGES) {
      const i = document.createElement('i');
      i.style.left = `${s.at * 100}%`;
      marks.appendChild(i);
      const sp = document.createElement('span');
      sp.textContent = s.label;
      list.appendChild(sp);
    }
  }

  // ------------------------------------------------------------------ sync

  /** Push state into the DOM (used after programmatic changes). */
  sync() {
    const s = this.state;
    const set = (id: string, v: string) => {
      const el = $<HTMLInputElement>(id);
      if (el) el.value = v;
    };
    set('floors', String(s.program.floors));
    set('bw', String(s.program.width));
    set('bd', String(s.program.depth));
    set('fin', String(s.program.finDepth));
    set('blocks', String(s.city.blocks));
    set('dens', String(Math.round(s.city.density * 100)));
    set('seed', String(s.city.seed));
    set('tod', String(s.hour));
    set('az', String(s.azimuth));
    set('dmg', String(Math.round(s.ruin.damage * 100)));
    set('bx', String(Math.round(s.ruin.blastX)));
    set('bz', String(Math.round(s.ruin.blastZ)));
    set('br', String(Math.round(s.ruin.blastR)));
    set('cut', String(s.cut));
    set('scrub', String(Math.round(s.progress * 1000)));

    $('floorsVal').textContent = String(s.program.floors);
    $('bwVal').textContent = String(s.program.width);
    $('bdVal').textContent = String(s.program.depth);
    $('finVal').textContent = s.program.finDepth.toFixed(2);
    $('blocksVal').textContent = String(s.city.blocks);
    $('densVal').textContent = String(Math.round(s.city.density * 100));
    $('dmgVal').textContent = String(Math.round(s.ruin.damage * 100));
    $('bxVal').textContent = String(Math.round(s.ruin.blastX));
    $('bzVal').textContent = String(Math.round(s.ruin.blastZ));
    $('brVal').textContent = String(Math.round(s.ruin.blastR));
    const hh = Math.floor(s.hour) % 24;
    const mm = Math.round((s.hour - Math.floor(s.hour)) * 60);
    $('todVal').textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    $('azVal').textContent = `${Math.round(s.azimuth)}°`;
    $('cutVal').textContent = s.cut > 0 ? `${s.cut}%` : 'off';

    document.querySelectorAll<HTMLButtonElement>('#modes button').forEach((b) => {
      b.classList.toggle('on', b.dataset.mode === s.mode);
    });
    document.querySelectorAll<HTMLButtonElement>('#facadeSeg button').forEach((b) => {
      b.classList.toggle('on', b.dataset.facade === s.program.facade);
    });
    document.querySelectorAll<HTMLButtonElement>('#tintSeg button').forEach((b) => {
      b.classList.toggle('on', parseInt(b.dataset.tint!, 10) === s.program.tint);
    });
    document.querySelectorAll<HTMLButtonElement>('#lodSeg button').forEach((b) => {
      b.classList.toggle('on', b.dataset.lod === s.city.lod);
    });

    const chk = (id: string, v: boolean) => {
      const el = $<HTMLInputElement>(id);
      if (el) el.checked = v;
    };
    chk('podium', s.program.podium);
    chk('lounge', s.program.lounge);
    chk('ao', s.quality.ao);
    chk('bloom', s.quality.bloom);
    chk('shadows', s.quality.shadows);
    chk('gradeOn', s.quality.grade);
    chk('fire', s.ruin.fire);
    chk('ashfall', s.ruin.ash);
    chk('flora', s.ruin.flora);
    chk('lyFacade', s.layers.facade);
    chk('lyStructure', s.layers.structure);
    chk('lyRebar', s.layers.rebar);
    chk('lyMep', s.layers.mep);
    chk('lyInterior', s.layers.interior);
    chk('lyContext', s.layers.context);
    chk('lyProps', s.layers.props);
    chk('lyEnv', s.layers.env);

    this.setSpeedLabel();
    this.setProgress(s.progress, s.playing);
    $('timeline').style.opacity = s.mode === 'build' ? '1' : '0.45';
  }

  private setSpeedLabel() {
    $('speed').textContent = `${this.state.speed}×`;
  }

  nextSpeed(): number {
    this.speedIdx = (this.speedIdx + 1) % this.speeds.length;
    this.state.speed = this.speeds[this.speedIdx];
    this.setSpeedLabel();
    return this.state.speed;
  }

  setProgress(p: number, playing: boolean) {
    const s = this.state;
    s.progress = p;
    s.playing = playing;
    const scrub = $<HTMLInputElement>('scrub');
    if (document.activeElement !== scrub) scrub.value = String(Math.round(p * 1000));
    $('play').textContent = playing ? '❚❚' : '▶';
    const marks = document.querySelectorAll('#stageMarks i');
    const labels = document.querySelectorAll('#stageList span');
    let active = 0;
    STAGES.forEach((st, i) => {
      const passed = p >= st.at - 0.001;
      marks[i]?.classList.toggle('on', passed);
      labels[i]?.classList.toggle('on', passed);
      if (passed) active = i;
    });
    // keep the active stage visible on the timeline
    const stageEl = $('stageName');
    if (stageEl && stageEl.dataset.manual !== '1') {
      stageEl.innerHTML = `<b>${STAGES[active].label}</b> · ${Math.round(p * 100)}%`;
    }
  }

  setStageLabel(html: string) {
    const el = $('stageName');
    el.innerHTML = html;
  }

  setStats(fps: number, tris: number, draws: number) {
    $('fps').textContent = String(Math.round(fps));
    $('tris').textContent = tris > 1e6 ? `${(tris / 1e6).toFixed(2)}M` : `${Math.round(tris / 1000)}k`;
    $('draws').textContent = String(draws);
  }

  setBuildMeta(text: string) {
    $('buildMeta').textContent = text;
  }

  loader(p: number, text: string) {
    $<HTMLElement>('loadbar').style.width = `${Math.round(p * 100)}%`;
    $('loadtext').textContent = text;
  }

  hideLoader() {
    $('loader').classList.add('gone');
  }

  error(msg: string) {
    const el = $('err');
    el.textContent = msg;
    el.classList.add('on');
    this.idleTimer = 1;
  }

  toast(msg: string) {
    const el = $('err');
    el.textContent = msg;
    el.classList.add('on');
    window.clearTimeout(this.idleTimer as unknown as number);
    this.idleTimer = window.setTimeout(() => el.classList.remove('on'), 2600) as unknown as number;
  }
}
