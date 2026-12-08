/* ============================================================
   Autospace vehicle renderer.

   Adapted from the Frontier Vehicle HMI demo (js/car.js): a
   parametrised, resolution-independent vehicle drawn as SVG.
   One paint state drives the hero stage, the mode previews and the
   garage grid — change it once and every view follows, the same
   shared-state model the HMI used.
   ============================================================ */

let uid = 0;

export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const t = amt < 0 ? 0 : 255, p = Math.abs(amt) / 100;
  r = Math.round((t - r) * p + r);
  g = Math.round((t - g) * p + g);
  b = Math.round((t - b) * p + b);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function finishStops(paint) {
  const c = paint.color;
  switch (paint.finish) {
    case 'matte':    return [[0, shade(c, -6)], [46, c], [100, shade(c, -12)]];
    case 'metallic': return [[0, shade(c, 40)], [18, shade(c, 14)], [44, c], [62, shade(c, 30)], [82, shade(c, -8)], [100, shade(c, -22)]];
    case 'pearl':    return [[0, shade(c, 34)], [30, c], [56, shade(c, 46)], [78, shade(c, 12)], [100, shade(c, -10)]];
    default:         return [[0, shade(c, 26)], [34, c], [70, shade(c, -8)], [100, shade(c, -18)]];
  }
}

const BODY = 'M14 134 C13 120 18 110 32 105 C54 97 78 92 96 85 L144 46 C151 38 161 35 174 35 L204 35 C221 35 233 41 241 52 L262 77 C296 83 332 92 352 100 C363 105 367 114 367 126 L367 136 L330 136 A28 28 0 0 0 274 136 L117 136 A28 28 0 0 0 61 136 Z';

function defs(paint) {
  const id = 'v' + (++uid);
  const stops = finishStops(paint).map(([o, col]) => `<stop offset="${o}%" stop-color="${col}"/>`).join('');
  const glass = [
    ['0%', '#dfeef7', '.30'], ['46%', '#93b7c9', '.10'], ['100%', '#101a1f', '.42'],
  ].map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${op}"/>`).join('');
  return {
    id,
    svg: `<defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient>
      <linearGradient id="${id}g" x1="0" y1="0" x2="0.35" y2="1">${glass}</linearGradient>
      <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stop-color="#ffffff" stop-opacity=".16"/>
        <stop offset="42%" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset="100%" stop-color="#ffffff" stop-opacity=".07"/>
      </linearGradient>
      <clipPath id="${id}c"><path d="${BODY}"/></clipPath>
    </defs>`,
  };
}

const WHEEL_F = 89;
const WHEEL_R = 301;

function wheel(cx, paint, opts) {
  const spokes = [90, 162, 234, 306, 18].map((a) => {
    const r = (a * Math.PI) / 180;
    return `<path d="M${(cx + 5.4 * Math.cos(r)).toFixed(1)} ${(130 + 5.4 * Math.sin(r)).toFixed(1)} L${(cx + 14.2 * Math.cos(r)).toFixed(1)} ${(130 + 14.2 * Math.sin(r)).toFixed(1)}" stroke="rgba(236,246,250,.34)" stroke-width="2.7" stroke-linecap="round"/>`;
  }).join('');
  return `<g>
    <circle cx="${cx}" cy="130" r="28" fill="#060708"/>
    <circle cx="${cx}" cy="130" r="28" fill="none" stroke="rgba(255,255,255,.09)" stroke-width="3.4"/>
    <circle cx="${cx}" cy="130" r="24.6" fill="#0b0d0f"/>
    <circle cx="${cx}" cy="130" r="15.6" fill="${opts.rim || '#15181b'}"/>
    <circle cx="${cx}" cy="130" r="15.6" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="1.1"/>
    <circle cx="${cx}" cy="130" r="15.6" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="2.6"/>
    ${spokes}
    <circle cx="${cx}" cy="130" r="4.2" fill="${shade(paint.color, -52)}"/>
    <circle cx="${cx + 10.6}" cy="123.4" r="2.5" fill="#62ff9b" opacity=".8"/>
  </g>`;
}

/* Side elevation. viewBox cropped to the wheels so the car sits flush
   on whatever surface the page gives it. */
export function carSide(paint = { color: '#1a1d21', finish: 'metallic' }, opts = {}) {
  const { id, svg } = defs(paint);
  const rim = opts.rim || '#15181b';
  return `<svg class="v-side" viewBox="0 0 380 161" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Autospace concept vehicle, side profile">${svg}
    <ellipse cx="190" cy="158" rx="150" ry="4.6" fill="rgba(0,0,0,.62)"/>
    <path d="M12 158 H368" stroke="rgba(255,255,255,.09)" stroke-width="1"/>

    <path d="${BODY}" fill="url(#${id})" stroke="rgba(0,0,0,.55)" stroke-width="1.2"/>

    <g clip-path="url(#${id}c)">
      <path d="M32 105 C54 97 78 92 96 85 L144 46 C151 38 161 35 174 35 L204 35 C221 35 233 41 241 52 L262 77 C296 83 332 92 352 100 L367 106 L367 74 L14 74 Z" fill="rgba(255,255,255,.045)"/>
      <path d="${BODY}" fill="url(#${id}s)" opacity=".5"/>
      <path d="M0 138 L380 138 L380 150 L0 150 Z" fill="rgba(0,0,0,.42)"/>
      <path d="M0 118 C60 112 120 110 200 110 C280 110 340 112 380 116 L380 124 L0 128 Z" fill="rgba(0,0,0,.14)"/>
    </g>

    <path d="M96 85 L144 46 C151 38 161 35 174 35 L204 35 C221 35 233 41 241 52 L262 77"
      fill="none" stroke="rgba(255,255,255,.15)" stroke-width="1"/>

    <path d="M151 44.5 C158 39 166 37 176 37 L188 37 L188 79 L129 81 Z" fill="url(#${id}g)"/>
    <path d="M194 37 L204 37 C215 37 225 42 231 50 L243 71.5 L194 76 Z" fill="url(#${id}g)"/>
    <path d="M188 36.5 L194 36.5 L194 77 L188 77 Z" fill="${shade(paint.color, -58)}"/>
    <path d="M129 81 L243 74.5" stroke="rgba(0,0,0,.52)" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M152 44 L177 37.6" stroke="rgba(255,255,255,.28)" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M214 37 L231 50" stroke="rgba(255,255,255,.1)" stroke-width="1"/>

    <path d="M122 85 L122 132" stroke="rgba(0,0,0,.24)" stroke-width="1.2"/>
    <path d="M198 79 L198 132" stroke="rgba(0,0,0,.2)" stroke-width="1.2"/>
    <rect x="169" y="90" width="15" height="4.2" rx="2.1" fill="rgba(0,0,0,.42)"/>

    <path d="M96 86 C140 82 190 79 245 78" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="1"/>
    <path d="M252 78 C296 84 332 92 350 99 L356 110 L252 112 Z" fill="rgba(0,0,0,.13)"/>
    <path d="M352 100 L367 116 L367 136 L348 136 Z" fill="rgba(0,0,0,.14)"/>
    <path d="M17 112 L45 106 L41 122 L16 132 Z" fill="rgba(255,255,255,.035)"/>

    <rect x="19" y="106" width="27" height="6.2" rx="3.1" fill="#f2fcff" opacity=".95"/>
    <rect x="21.5" y="107.3" width="16" height="3.5" rx="1.75" fill="#fff"/>
    <rect x="352" y="108" width="12" height="4.6" rx="2.3" fill="#c8ffdb" opacity=".92"/>

    <path d="M20 121 H66" stroke="${shade(paint.color, -44)}" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
    <path d="M300 122 H342" stroke="${shade(paint.color, -44)}" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>

    ${opts.hero ? `
      <path d="M30 116 H58" stroke="#62ff9b" stroke-width="1.7" stroke-linecap="round" opacity=".8"/>
      <path d="M322 116 H350" stroke="#62ff9b" stroke-width="1.7" stroke-linecap="round" opacity=".8"/>` : ''}
    ${wheel(WHEEL_F, paint, { rim })}
    ${wheel(WHEEL_R, paint, { rim })}
  </svg>`;
}

/* Top-down elevation. viewBox 0 0 220 360 — the perception view from
   the HMI, reused as the circuit map marker and garage thumbnail. */
export function carTop(paint = { color: '#1a1d21', finish: 'metallic' }, opts = {}) {
  const { id, svg } = defs(paint);
  const roof = shade(paint.color, -18);
  const glass = 'rgba(8,14,17,.92)';
  const shell = 'M60 16 Q110 4 160 16 L173 62 Q177 96 175 150 L172 298 Q170 340 148 346 L72 346 Q50 340 48 298 L45 150 Q43 96 47 62 Z';
  const tire = (x, y) => `
    <g>
      <rect x="${x}" y="${y}" width="20" height="52" rx="8" fill="#08090a" stroke="rgba(255,255,255,.07)"/>
      <rect x="${x + 4}" y="${y + 6}" width="12" height="40" rx="5" fill="none" stroke="rgba(255,255,255,.14)"/>
    </g>`;
  return `<svg class="v-top" viewBox="0 0 220 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Autospace vehicle, top view">${svg}
    <ellipse cx="110" cy="182" rx="80" ry="164" fill="rgba(0,0,0,.4)"/>
    ${tire(20, 48)}${tire(180, 48)}${tire(20, 256)}${tire(180, 256)}
    <path d="${shell}" fill="url(#${id})" stroke="rgba(0,0,0,.5)" stroke-width="1.3"/>
    <g clip-path="url(#${id}c)" transform="translate(-30 -60) scale(0.55)">
      <rect x="0" y="0" width="600" height="900" fill="url(#${id}s)" opacity=".35"/>
    </g>
    <path d="M58 72 Q110 61 162 72" stroke="rgba(255,255,255,.1)" fill="none" stroke-width="2"/>
    <rect x="54" y="18" width="26" height="9" rx="4" fill="#f2fcff" opacity=".92"/>
    <rect x="140" y="18" width="26" height="9" rx="4" fill="#f2fcff" opacity=".92"/>
    <path d="M57 98 Q110 84 163 98 L165 130 Q110 117 55 130 Z" fill="${glass}"/>
    <rect x="61" y="136" width="98" height="72" rx="12" fill="${roof}"/>
    <rect x="61" y="136" width="98" height="72" rx="12" fill="none" stroke="rgba(255,255,255,.12)"/>
    <path d="M57 212 Q110 202 163 212 L163 226 Q110 216 57 226 Z" fill="${glass}"/>
    <rect x="58" y="234" width="104" height="102" rx="9" fill="rgba(0,0,0,.2)" stroke="rgba(0,0,0,.3)"/>
    ${[0, 1, 2, 3, 4].map((i) => `<path d="M${74 + i * 18} 240 V330" stroke="rgba(0,0,0,.28)" stroke-width="4"/>`).join('')}
    <rect x="54" y="330" width="22" height="8" rx="3" fill="#c8ffdb" opacity=".72"/>
    <rect x="144" y="330" width="22" height="8" rx="3" fill="#c8ffdb" opacity=".72"/>
    <rect x="66" y="164" width="88" height="16" rx="6" fill="rgba(255,255,255,.05)"/>
  </svg>`;
}

/* Paint catalogue — shared by the hero picker and the game. */
export const PAINTS = [
  { id: 'obsidian', name: 'Obsidian', color: '#1a1d21', finish: 'metallic', rim: '#15181b' },
  { id: 'arctic',   name: 'Arctic',   color: '#c4ccd1', finish: 'metallic', rim: '#2b3238' },
  { id: 'graphite', name: 'Graphite', color: '#4b5359', finish: 'matte',    rim: '#20262b' },
  { id: 'verdant',  name: 'Verdant',  color: '#203c2d', finish: 'metallic', rim: '#122019' },
  { id: 'signal',   name: 'Signal',   color: '#6bff9f', finish: 'pearl',    rim: '#101417' },
];
