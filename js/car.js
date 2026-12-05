// ============================================================
// Parametrised vehicle renderer (SVG).
// Paint + Configurator feed this one renderer, exactly like the C++ build
// will feed one 3D scene. Change paint/config anywhere -> every view updates.
// ============================================================
import { S } from './state.js';

let uid = 0;
export function shade(hex, amt) { // amt -100..100
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const t = amt < 0 ? 0 : 255, p = Math.abs(amt) / 100;
  r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function finishStops(paint) {
  const c = paint.color;
  switch (paint.finish) {
    case 'matte':    return [[0, shade(c, -4)], [50, c], [100, shade(c, -8)]];
    case 'metallic': return [[0, shade(c, 38)], [28, c], [52, shade(c, 58)], [74, shade(c, -14)], [100, shade(c, 16)]];
    case 'chrome':   return [[0, '#ffffff'], [22, shade(c, 55)], [45, c], [62, '#f4f7f9'], [80, shade(c, -26)], [100, shade(c, 30)]];
    case 'pearl':    return [[0, shade(c, 30)], [35, c], [58, '#f6e8ff'], [78, shade(c, 18)], [100, c]];
    default:         return [[0, shade(c, 26)], [42, c], [78, shade(c, -10)], [100, shade(c, -20)]];
  }
}

function defs(paint) {
  const id = 'g' + (++uid);
  const stops = finishStops(paint).map(([o, col]) => `<stop offset="${o}%" stop-color="${col}"/>`).join('');
  return { id, svg: `<defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient>
    <clipPath id="${id}c"><path d="M60 16 Q110 4 160 16 L173 62 Q177 96 175 150 L172 298 Q170 340 148 346 L72 346 Q50 340 48 298 L45 150 Q43 96 47 62 Z"/></clipPath>
  </defs>` };
}

/** Top-down pickup (like the perception reference). opts: {locked, hoodOpen, tailgateOpen, rws} */
export function carTop(paint = S.paint, cfg = S.config, opts = {}) {
  const { id, svg } = defs(paint);
  const roof = paint.twoTone ? paint.roofColor : shade(paint.color, -14);
  const glass = '#0c1014';
  const lift = Math.max(-3, Math.min(4, -(cfg.rideHeight || 0) * 0.04));
  const stripe = paint.stripe === 'centre'
    ? `<g clip-path="url(#${id}c)"><rect x="99" y="0" width="22" height="352" fill="${opts.stripeColor || '#ff6b1a'}" opacity=".92"/></g>` : '';
  const carbon = paint.stripe === 'carbon'
    ? `<g clip-path="url(#${id}c)"><rect x="45" y="8" width="130" height="74" fill="#14171b"/><path d="M45 30h130M45 52h130M45 74h130" stroke="#262b32" stroke-width="3"/></g>` : '';
  const hl = opts.hoodOpen ? `<rect x="52" y="14" width="116" height="52" rx="10" fill="none" stroke="#ff3b47" stroke-width="3"/>` : '';
  const tg = opts.tailgateOpen ? `<rect x="54" y="316" width="112" height="26" rx="6" fill="#ff3b47" opacity=".85"/>` : '';
  const wheel = (x, y, steerAngle = 0) => `
    <g transform="rotate(${steerAngle} ${x + 10} ${y + 26})">
      <rect x="${x}" y="${y}" width="20" height="52" rx="8" fill="${paint.wheel}" stroke="rgba(0,0,0,.55)"/>
      <rect x="${x + 4}" y="${y + 6}" width="12" height="40" rx="5" fill="none" stroke="rgba(255,255,255,.22)"/>
    </g>`;
  const rwsCol = opts.rws ? '#ff6b1a' : 'none';
  return `<svg viewBox="0 0 220 360" xmlns="http://www.w3.org/2000/svg">${svg}
    <ellipse cx="110" cy="182" rx="86" ry="172" fill="rgba(0,0,0,.45)"/>
    <g transform="translate(0 ${lift})">
      ${wheel(20, 48, opts.steer || 0)}${wheel(180, 48, opts.steer || 0)}
      ${wheel(20, 256, opts.rws === 'AUTO' ? -(opts.steer || 0) * 0.5 : 0)}${wheel(180, 256, opts.rws === 'AUTO' ? -(opts.steer || 0) * 0.5 : 0)}
      <path d="M60 16 Q110 4 160 16 L173 62 Q177 96 175 150 L172 298 Q170 340 148 346 L72 346 Q50 340 48 298 L45 150 Q43 96 47 62 Z" fill="url(#${id})" stroke="rgba(0,0,0,.4)" stroke-width="1.5"/>
      ${carbon}${stripe}
      <path d="M58 72 Q110 62 162 72" stroke="rgba(0,0,0,.3)" fill="none" stroke-width="2"/>
      <rect x="54" y="18" width="26" height="9" rx="4" fill="#cfe9ff" opacity=".95"/>
      <rect x="140" y="18" width="26" height="9" rx="4" fill="#cfe9ff" opacity=".95"/>
      <path d="M57 98 Q110 84 163 98 L165 130 Q110 117 55 130 Z" fill="${glass}" opacity=".94"/>
      <rect x="61" y="136" width="98" height="72" rx="12" fill="${roof}"/>
      <rect x="61" y="136" width="98" height="72" rx="12" fill="none" stroke="rgba(255,255,255,.14)"/>
      <rect x="69" y="144" width="82" height="24" rx="8" fill="rgba(255,255,255,.07)"/>
      <path d="M57 212 Q110 202 163 212 L163 226 Q110 216 57 226 Z" fill="${glass}" opacity=".9"/>
      <rect x="30" y="112" width="14" height="8" rx="3.5" fill="${shade(paint.color, -8)}"/>
      <rect x="176" y="112" width="14" height="8" rx="3.5" fill="${shade(paint.color, -8)}"/>
      <rect x="58" y="234" width="104" height="102" rx="9" fill="rgba(0,0,0,.24)" stroke="rgba(0,0,0,.35)"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${74 + i * 18} 240 V330" stroke="rgba(0,0,0,.35)" stroke-width="4"/>`).join('')}
      <rect x="54" y="330" width="22" height="8" rx="3" fill="#ff3b47" opacity=".8"/>
      <rect x="144" y="330" width="22" height="8" rx="3" fill="#ff3b47" opacity=".8"/>
      ${hl}${tg}
      ${opts.rws ? `<path d="M20 282 h180" stroke="${rwsCol}" stroke-width="1.5" stroke-dasharray="5 5" opacity=".7"/>` : ''}
    </g></svg>`;
}

/** Side-profile pickup. opts: {hoodOpen, tailgateOpen} */
export function carSide(paint = S.paint, cfg = S.config, opts = {}) {
  const { id, svg } = defs(paint);
  const glass = '#0d1116';
  const liftY = -Math.max(-30, Math.min(60, cfg.rideHeight || 0)) * 0.28;
  const roof = paint.twoTone ? paint.roofColor : shade(paint.color, -12);
  const stripeSvg = paint.stripe === 'sweep'
    ? `<path d="M24 118 L356 104 L356 118 L24 132 Z" fill="${opts.stripeColor || '#ff6b1a'}" opacity=".9"/>`
    : paint.stripe === 'centre'
      ? `<path d="M26 96 L120 84 L128 96 L30 108 Z" fill="#ff6b1a" opacity=".85"/>` : '';
  const carbon = paint.stripe === 'carbon'
    ? `<path d="M26 98 Q30 84 56 80 L98 74 L104 92 L30 110 Z" fill="#14171b"/><path d="M34 96 L100 82M38 104 L102 90" stroke="#2a3038" stroke-width="2.5"/>` : '';
  const wheel = cx => `<g>
      <circle cx="${cx}" cy="132" r="27" fill="#121417" stroke="#000"/>
      <circle cx="${cx}" cy="132" r="27" fill="none" stroke="rgba(255,255,255,.13)" stroke-width="2"/>
      <circle cx="${cx}" cy="132" r="14" fill="${paint.wheel}" stroke="rgba(255,255,255,.25)"/>
      <circle cx="${cx}" cy="132" r="4.5" fill="#0c0e10"/>
      ${[0, 72, 144, 216, 288].map(a => `<path d="M${cx} 132 L${cx + 12 * Math.cos(a * Math.PI / 180)} ${132 + 12 * Math.sin(a * Math.PI / 180)}" stroke="rgba(255,255,255,.35)" stroke-width="2.4"/>`).join('')}
    </g>`;
  return `<svg viewBox="0 0 380 172" xmlns="http://www.w3.org/2000/svg">${svg}
    <ellipse cx="190" cy="162" rx="172" ry="8" fill="rgba(0,0,0,.5)"/>
    <path d="M8 160 H372" stroke="rgba(255,255,255,.18)" stroke-width="1.5"/>
    <g transform="translate(0 ${liftY})">
      <path d="M20 130 L26 98 Q30 83 57 79 L97 73 L118 40 Q127 27 147 27 L213 27 Q234 27 249 46 L269 72 L320 78 Q353 82 357 104 L359 130 L334 130 A33 33 0 0 0 268 130 L111 130 A33 33 0 0 0 45 130 Z"
        fill="url(#${id})" stroke="rgba(0,0,0,.45)" stroke-width="1.5"/>
      ${carbon}
      <path d="M126 39 L147 39 L147 71 L107 73 Z" fill="${glass}"/>
      <path d="M156 39 L210 39 Q223 39 233 52 L247 71 L156 71 Z" fill="${glass}"/>
      <path d="M118 40 Q127 29 147 29 L213 29 Q232 29 247 46 L252 54 L112 54 Z" fill="${roof}" opacity="${paint.twoTone ? '1' : '0'}"/>
      <path d="M147 39 V71M156 39 V71" stroke="rgba(0,0,0,.4)" stroke-width="2"/>
      <path d="M97 73 L118 40 M269 72 L249 46" stroke="rgba(0,0,0,.3)" stroke-width="1.5"/>
      <path d="M160 84 h26 M160 84 v34 M186 84 v34 M269 78 v52" stroke="rgba(0,0,0,.28)" fill="none" stroke-width="1.6"/>
      <rect x="168" y="90" width="12" height="4" rx="2" fill="rgba(0,0,0,.5)"/>
      <path d="M269 78 L320 84 L322 130 L269 130 Z" fill="rgba(0,0,0,.13)"/>
      <path d="M322 84 L357 104 L359 130 L322 130 Z" fill="rgba(0,0,0,.08)"/>
      <rect x="23" y="94" width="20" height="9" rx="3" fill="#cfe9ff"/>
      <rect x="348" y="100" width="10" height="12" rx="3" fill="#ff3b47"/>
      <path d="M26 122 h330" stroke="rgba(0,0,0,.35)" stroke-width="2"/>
      ${stripeSvg}
      ${opts.hoodOpen ? `<path d="M26 98 Q30 83 57 79 L97 73 L92 60 Q50 66 30 78 Q20 86 26 98Z" fill="#ff3b47" opacity=".9"/>` : ''}
      ${opts.tailgateOpen ? `<path d="M322 84 L357 104 L359 130 L330 130 Z" fill="#ff3b47" opacity=".75"/>` : ''}
    </g>
    ${wheel(78)}${wheel(301)}
  </svg>`;
}
