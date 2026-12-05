// Geradores de geometria vetorial (SVG) — XINGYU 2027
export const C = {
  or:'#FF914D', cu:'#D96B32', bg:'#0C0D0F', bg2:'#15171A', gr:'#22252A', ice:'#F5F5F2', txd:'#B4B7BE', txl:'#50545B',
  fin:['#36D399','#123E30','#D1FAE5','#21A777'], org:['#F5C451','#4D3915','#FEF3C7','#C99A2E'],
  ope:['#A78BFA','#302451','#EDE9FE','#7C5FE0'], est:['#60A5FA','#172F52','#DBEAFE','#3B7FD6'],
  tec:['#BFC7D5','#272D37','#E5E7EB','#8E97A8'], core:['#FF914D','#5A2A10','#FFE3D1','#D96B32'],
};
const f = n => +n.toFixed(1);
const pts = a => a.map(p => `${f(p[0])},${f(p[1])}`).join(' ');
let uid = 0; const id = p => `${p}${++uid}`;

export function svg(w, h, body, cls = '') {
  return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">${body}</svg>`;
}
export function tlines(x, y, lines, { size = 20, lh = 1.3, anchor = 'start', fill = '#fff', weight = 400, cls = '', ls = 0, italic = false } = {}) {
  const ts = lines.map((l, i) => `<tspan x="${f(x)}" dy="${i ? f(size * lh) : 0}">${l}</tspan>`).join('');
  return `<text class="${cls}" x="${f(x)}" y="${f(y)}" font-size="${size}" text-anchor="${anchor}" fill="${fill}" font-weight="${weight}"${ls ? ` letter-spacing="${ls}"` : ''}${italic ? ' font-style="italic"' : ''}>${ts}</text>`;
}
// ---- cubo isométrico ----
export function cube(x, y, s, [top, left, right], stroke = 'rgba(255,255,255,.35)', sw = 1) {
  const a = 0.866 * s, b = 0.5 * s;
  const T = [[x, y], [x + a, y + b], [x, y + s], [x - a, y + b]];
  const L = [[x - a, y + b], [x, y + s], [x, y + 2 * s], [x - a, y + b + s]];
  const R = [[x, y + s], [x + a, y + b], [x + a, y + b + s], [x, y + 2 * s]];
  return `<g><polygon points="${pts(L)}" fill="${left}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/><polygon points="${pts(R)}" fill="${right}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/><polygon points="${pts(T)}" fill="${top}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/></g>`;
}
// pilha em degraus (pirâmide de cubos)
export function cubeStack(cx, cy, s, levels, tones, stroke) {
  const items = [];
  levels.forEach((n, k) => {
    const off = (levels[0] - n) / 2;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) items.push({ i: i + off, j: j + off, k });
  });
  items.sort((p, q) => p.k - q.k || (p.i + p.j) - (q.i + q.j) || p.i - q.i);
  return items.map(({ i, j, k }) => cube(cx + (i - j) * 0.866 * s, cy + (i + j) * 0.5 * s - k * s, s, tones, stroke)).join('');
}
export function rings(cx, cy, r0, step, n, color = '#fff', op = .09, accent) {
  let s = '';
  for (let i = 0; i < n; i++) s += `<circle cx="${cx}" cy="${cy}" r="${r0 + i * step}" fill="none" stroke="${color}" stroke-opacity="${f(op * (1 - i / (n + 1)))}" stroke-width="1.2"/>`;
  if (accent) {
    const r = r0 + accent.i * step, a0 = accent.a0 * Math.PI / 180, a1 = accent.a1 * Math.PI / 180;
    s += `<path d="M${f(cx + r * Math.cos(a0))} ${f(cy + r * Math.sin(a0))} A${r} ${r} 0 0 1 ${f(cx + r * Math.cos(a1))} ${f(cy + r * Math.sin(a1))}" fill="none" stroke="${accent.color}" stroke-width="${accent.w || 3}" stroke-linecap="round" class="ln" pathLength="1"/>`;
    s += `<circle cx="${f(cx + r * Math.cos(a1))}" cy="${f(cy + r * Math.sin(a1))}" r="7" fill="${accent.color}"/>`;
  }
  return s;
}
export function radialGlow(cx, cy, r, color, op = .55) {
  const g = id('rg');
  return `<defs><radialGradient id="${g}"><stop offset="0" stop-color="${color}" stop-opacity="${op}"/><stop offset=".45" stop-color="${color}" stop-opacity="${f(op * .28)}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${g})"/>`;
}
export function arrowHead(x, y, ang, col, s = 12) {
  const a = ang * Math.PI / 180, b = 2.6;
  return `<polygon points="${pts([[x, y], [x - s * Math.cos(a - .45), y - s * Math.sin(a - .45)], [x - s * Math.cos(a + .45), y - s * Math.sin(a + .45)]])}" fill="${col}"/>`;
}

// ---- pirâmide verdadeira (4 camadas, face dupla) ----
export function pyramid({ w = 700, h = 600, x0 = 0, y0 = 0, gap = 8, labels = true, sizes = [17, 21, 24, 26], textCol } = {}) {
  const layers = [['est', 'ESTRATÉGICA'], ['ope', 'OPERACIONAL'], ['org', 'ORGANIZACIONAL'], ['fin', 'FINANCEIRA']];
  const ax = x0 + w / 2, ay = y0, hw = y => (w / 2) * (y - y0) / h;
  const bh = (h - 3 * gap) / 4; let s = '';
  layers.forEach(([k, name], i) => {
    const y1 = y0 + i * (bh + gap), y2 = y1 + bh, a = hw(y1), b = hw(y2);
    const [main, dark, , shade] = C[k];
    const left = i === 0 ? [[ax, y1], [ax, y2], [ax - b, y2]] : [[ax - a, y1], [ax, y1], [ax, y2], [ax - b, y2]];
    const right = i === 0 ? [[ax, y1], [ax + b, y2], [ax, y2]] : [[ax, y1], [ax + a, y1], [ax + b, y2], [ax, y2]];
    const order = 3 - i;
    s += `<g class="rv pyr" style="--i:${order}"><polygon points="${pts(left)}" fill="${main}"/><polygon points="${pts(right)}" fill="${shade}"/>`;
    s += `<line x1="${f(ax - a)}" y1="${f(y1)}" x2="${f(ax + a)}" y2="${f(y1)}" stroke="rgba(255,255,255,.55)" stroke-width="1"/>`;
    if (labels && i > 0) {
      const fs = sizes[i];
      s += `<text class="sg" x="${f(ax)}" y="${f(i === 0 ? y2 - bh * .22 : (y1 + y2) / 2 + fs * .36)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${textCol || dark}" letter-spacing="1.5">${name}</text>`;
    }
    s += `</g>`;
  });
  return { body: s, bands: layers.map((l, i) => { const y1 = y0 + i * (bh + gap); return { k: l[0], name: l[1], y: y1 + bh / 2, xr: ax + hw(y1 + bh / 2) }; }) };
}

// ---- mapa radial (núcleo + n nós) ----
export function radialMap({ w = 1100, h = 700, center, items, col, dark = true, nodeW = 250, nodeH = 84, rx = 400, ry = 255, cr = 132, fs = 21, cfs = 23, start = -90 }) {
  const cx = w / 2, cy = h / 2, n = items.length; let lines = '', nodes = '';
  const bg = dark ? C.bg2 : '#FFFFFF', tc = dark ? '#FFFFFF' : C.bg, stroke = dark ? 'rgba(255,255,255,.12)' : 'rgba(12,13,15,.14)';
  items.forEach((it, i) => {
    const a = (start + i * 360 / n) * Math.PI / 180, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    const ex = cx + cr * Math.cos(a), ey = cy + cr * Math.sin(a);
    lines += `<line class="ln rv" style="--i:${i + 1}" x1="${f(ex)}" y1="${f(ey)}" x2="${f(x)}" y2="${f(y)}" stroke="${col}" stroke-opacity=".55" stroke-width="1.6" pathLength="1"/>`;
    const L = it.split('|');
    nodes += `<g class="rv" style="--i:${i + 2}"><rect x="${f(x - nodeW / 2)}" y="${f(y - nodeH / 2)}" width="${nodeW}" height="${nodeH}" rx="${nodeH / 2}" fill="${bg}" stroke="${stroke}"/>`;
    nodes += `<circle cx="${f(x - nodeW / 2 + nodeH / 2)}" cy="${f(y)}" r="${f(nodeH * .3)}" fill="none" stroke="${col}" stroke-width="1.4"/>`;
    nodes += tlines(x - nodeW / 2 + nodeH / 2, y + fs * .34, [String(i + 1).padStart(2, '0')], { size: fs * .8, anchor: 'middle', fill: col, weight: 600, cls: 'sg' });
    nodes += tlines(x - nodeW / 2 + nodeH * .95, y - (L.length - 1) * fs * .62 + fs * .34, L, { size: fs, fill: tc, weight: 500, cls: 'sg', lh: 1.2 }) + `</g>`;
  });
  const CL = center.split('|');
  const core = `<g class="rv" style="--i:0">${radialGlow(cx, cy, cr * 2.1, col, .35)}<circle cx="${cx}" cy="${cy}" r="${cr}" fill="${dark ? C.bg : '#fff'}" stroke="${col}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${cr - 14}" fill="none" stroke="${col}" stroke-opacity=".35"/>` +
    tlines(cx, cy - (CL.length - 1) * cfs * .6 + cfs * .35, CL, { size: cfs, anchor: 'middle', fill: dark ? col : C.bg, weight: 700, cls: 'sg', ls: 1.2, lh: 1.2 }) + `</g>`;
  return svg(w, h, lines + core + nodes);
}

// ---- ícones minimalistas (linha) ----
const I = (d) => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const icon = {
  people: I('<circle cx="17" cy="16" r="6"/><circle cx="33" cy="18" r="5"/><path d="M6 38c1-7 6-11 11-11s10 4 11 11"/><path d="M28 30c2-2 3.5-3 5-3 4 0 8 3 9 9"/>'),
  factory: I('<path d="M6 40V22l10 6v-6l10 6v-6l10 6V8h6v32z"/><path d="M14 34h4M24 34h4M34 34h4"/>'),
  truck: I('<path d="M4 12h24v20H4z"/><path d="M28 18h9l7 8v6H28"/><circle cx="12" cy="36" r="4"/><circle cx="36" cy="36" r="4"/>'),
  process: I('<rect x="5" y="6" width="14" height="10" rx="3"/><rect x="29" y="19" width="14" height="10" rx="3"/><rect x="5" y="32" width="14" height="10" rx="3"/><path d="M19 11h5v13h5M24 24v13h-5"/>'),
  signal: I('<path d="M8 30V18l22-9v30L8 30z"/><path d="M8 30l3 10h6l-2-9"/><path d="M36 17c2 2 3 4.5 3 7s-1 5-3 7"/>'),
  target: I('<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="10"/><circle cx="24" cy="24" r="3"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6"/>'),
  arrow: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16h21M19 9l7 7-7 7"/></svg>',
  back: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8L4 16l8 8M4 16h22"/></svg>',
  out: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 22L22 10M12 10h10v10"/></svg>',
};

// ---- engrenagem ----
export function gear(cx, cy, r, teeth, stroke, sw = 2, fill = 'none') {
  const ri = r * .8, n = teeth * 2; let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2, rr = (Math.floor(i / 2) % 2 === 0) ? r : ri;
    d += (i ? 'L' : 'M') + f(cx + rr * Math.cos(a)) + ' ' + f(cy + rr * Math.sin(a));
  }
  return `<path d="${d}Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="${f(r * .32)}" fill="none" stroke="${stroke}" stroke-width="${sw}"/>`;
}
// ---- seta curva/reta ----
export function arrowLine(x1, y1, x2, y2, col, { w = 2, dash = '', head = true } = {}) {
  const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return (dash ? `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${col}" stroke-width="${w}" stroke-dasharray="${dash}"/>` : `<line class="ln" pathLength="1" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${col}" stroke-width="${w}"/>`) + (head ? arrowHead(x2, y2, ang, col) : '');
}
