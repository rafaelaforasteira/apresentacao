import fs from 'node:fs';
import path from 'node:path';
import { buildSlides, CH, extraCSS, extraCSS2 } from './slides.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'src');
const OUT = path.join(SRC, 'build');
fs.mkdirSync(OUT, { recursive: true });

const font = (file, fam, w, style = 'normal') =>
  `@font-face{font-family:'${fam}';font-style:${style};font-weight:${w};font-display:block;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(SRC, 'fonts', file)).toString('base64')}) format('woff2')}`;
const FONTS = [
  font('space-grotesk-latin-500-normal.woff2', 'Space Grotesk', 500), font('space-grotesk-latin-600-normal.woff2', 'Space Grotesk', 600), font('space-grotesk-latin-700-normal.woff2', 'Space Grotesk', 700),
  font('inter-latin-400-normal.woff2', 'Inter', 400), font('inter-latin-400-italic.woff2', 'Inter', 400, 'italic'), font('inter-latin-500-normal.woff2', 'Inter', 500),
  font('inter-latin-600-normal.woff2', 'Inter', 600), font('inter-latin-700-normal.woff2', 'Inter', 700), font('inter-latin-800-normal.woff2', 'Inter', 800),
].join('\n');
const CSS = fs.readFileSync(path.join(SRC, 'styles.css'), 'utf8') + extraCSS + extraCSS2;

const slides = buildSlides();
const BACK = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8L4 16l8 8M4 16h22"/></svg>';
const pad = n => String(n).padStart(2, '0');
// listas de páginas por formato (o mobile pode dividir uma página em duas)
const pagesFor = fmt => {
  const out = [];
  slides.forEach(s => {
    if (fmt === 'm' && s.m) s.m.forEach((b, k) => out.push({ s, id: k ? s.id + 'b' : s.id, body: b, split: true }));
    else out.push({ s, id: s.id, body: s.body, split: fmt === 'd' && !!s.m });
  });
  return out;
};
const LIST = { m: pagesFor('m'), d: pagesFor('d') };
const num = (fmt, id) => LIST[fmt].findIndex(p => p.id === id) + 1;

function chrome(s, nm, nd, fmt) {
  const ch = CH[s.ch];
  const lab = s.ch ? `${ch.n} · ${ch.short}` : (s.cover ? 'Planejamento estratégico' : 'Sumário');
  const top = `<div class="chrome top"><span class="brand">XINGYU <b>2027</b></span><span class="chlab"><i></i>${lab}</span></div>`;
  const toc = s.id === 'p02' ? '<span>Reestruturação empresarial</span>' : `<a class="toclink" href="#p02">${BACK}<span>Sumário</span></a>`;
  const n = fmt === 'm' ? nm : nd, t = fmt === 'm' ? LIST.m.length : LIST.d.length;
  const bot = `<div class="chrome bot">${toc}<span class="pg" data-m="${nm}" data-d="${nd}"><b>${pad(n)}</b> / ${t}</span></div>`;
  return (s.cover ? '' : top) + bot;
}
const pgrefs = (body, fmt) => body.replace(/\{\{PG:(p\d+)\}\}/g, (_, id) => `<span class="pgref" data-m="${pad(num('m', id))}" data-d="${pad(num('d', id))}">${pad(num(fmt === 'm' ? 'm' : 'd', id))}</span>`);
const sec = (p, id, fmtAttr, nm, nd, fmt) => { const s = p.s;
  return `<section class="slide ${s.light ? 'light' : 'dark'} ${s.opener ? 'opener' : ''}" id="${id}" data-c="${s.c}" data-ch="${s.ch}" data-title="${s.title}"${fmtAttr ? ` data-fmt="${fmtAttr}"` : ''}>${chrome(s, nm, nd, fmt)}${pgrefs(p.body, fmt)}</section>`; };

// ---------- versões de impressão ----------
for (const fmt of ['m', 'd']) {
  const [W, H] = fmt === 'm' ? [1080, 1350] : [1920, 1080];
  const sections = LIST[fmt].map((p, i) => sec(p, p.id, '', fmt === 'm' ? i + 1 : num('m', p.id), fmt === 'd' ? i + 1 : num('d', p.id), fmt)).join('\n');
  const html = `<!doctype html><html lang="pt-BR" class="fmt-${fmt}"><head><meta charset="utf-8"><title>XINGYU 2027 — Reestruturação Empresarial</title>
<style>${FONTS}\n${CSS}
@page{size:${W}px ${H}px;margin:0}
html,body{margin:0;background:#0C0D0F;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.slide{break-after:page;page-break-after:always}
.slide:last-child{break-after:auto}
</style></head><body>${sections}</body></html>`;
  fs.writeFileSync(path.join(OUT, `print-${fmt}.html`), html);
}
// seções da versão interativa (união dos dois formatos)
const total = LIST.d.length;
const isections = [];
slides.forEach(s => {
  if (s.m) {
    isections.push(sec({ s, body: s.body }, s.id + 'd', 'd', 0, num('d', s.id), 'd'));
    s.m.forEach((b, k) => { const id = k ? s.id + 'b' : s.id; isections.push(sec({ s, body: b }, id, 'm', num('m', id), 0, 'm')); });
  } else isections.push(sec({ s, body: s.body }, s.id, '', num('m', s.id), num('d', s.id), 'd'));
});
const sections = isections.join('\n');

// ---------- versão interativa ----------
const chapters = Object.entries(CH).map(([k, c]) => ({ k: +k, ...c }));
const menu = `<div class="menu-list">` + [`<a href="#p01" data-go="p01"><span class="mn">00</span>Capa</a>`, `<a href="#p02" data-go="p02"><span class="mn">··</span>Sumário</a>`]
  .concat(chapters.map(c => `<a href="#${c.start}" data-go="${c.start}" style="--c:var(--${c.c === 'core' ? 'or' : c.c})"><span class="mn">${c.n}</span>${c.name}</a>`)).join('') + `</div>`;
const APP_CSS = `
html,body{margin:0;height:100%;overflow:hidden;background:#050506;font-family:'Inter',Arial,sans-serif}
#stage{position:fixed;inset:0;overflow:hidden;touch-action:pan-y pinch-zoom}
#deck{position:absolute;left:50%;top:50%;transform-origin:0 0}
#deck .slide{position:absolute;left:0;top:0;opacity:0;visibility:hidden;transition:opacity .55s ease, visibility 0s linear .55s}
#deck .slide.active{opacity:1;visibility:visible;transition:opacity .55s ease, visibility 0s}
html.anim .slide .rv{opacity:0;transform:translateY(22px);transition:opacity .6s cubic-bezier(.2,.7,.2,1),transform .6s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--i,0) * 80ms + 120ms)}
html.anim .slide svg .rv{transform:translateY(10px)}
html.anim .slide.active .rv{opacity:1;transform:none}
html.anim .slide .ln{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .9s ease .35s}
html.anim .slide.active .ln{stroke-dashoffset:0}
html.anim .slide .pyr{transform:translateY(26px)}
html.anim .slide.active .pyr{transform:none}
html.anim .cover .art svg,html.anim .slide[data-ch="0"] .art svg{animation:float 9s ease-in-out infinite alternate}
@keyframes float{from{transform:translateY(0) rotate(0)}to{transform:translateY(-14px) rotate(.6deg)}}
#wipe{position:fixed;inset:0;pointer-events:none;z-index:40;transform:translateX(-101%);background:var(--wc,#FF914D)}
html.anim #wipe.go{animation:wipe .7s cubic-bezier(.7,0,.3,1) forwards}
@keyframes wipe{0%{transform:translateX(-101%)}45%{transform:translateX(0)}100%{transform:translateX(101%)}}
#ui{position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;justify-content:space-between;align-items:center;padding:12px 16px calc(12px + env(safe-area-inset-bottom));pointer-events:none;
  background:linear-gradient(transparent,rgba(5,5,6,.75));opacity:.92;transition:opacity .3s}
#ui.idle{opacity:0}
#ui .grp{display:flex;gap:8px;pointer-events:auto;align-items:center}
#ui button{all:unset;cursor:pointer;height:44px;min-width:44px;padding:0 14px;border-radius:12px;display:flex;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;
  background:rgba(21,23,26,.85);border:1px solid rgba(255,255,255,.12);color:#F5F5F2;font-size:14px;font-weight:500;letter-spacing:.02em;backdrop-filter:blur(8px)}
#ui button:hover{border-color:#FF914D}
#ui button:focus-visible{outline:2px solid #FF914D;outline-offset:2px}
#ui button svg{width:18px;height:18px}
#ui .count{color:#B4B7BE;font-size:13px;font-variant-numeric:tabular-nums;padding:0 6px;pointer-events:auto;min-width:60px;text-align:center}
#prog{position:fixed;left:0;top:0;height:3px;background:#FF914D;z-index:60;transition:width .45s ease;width:0}
#menu{position:fixed;inset:0;z-index:70;background:rgba(8,8,10,.94);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s;padding:24px}
#menu.open{opacity:1;visibility:visible;transition:opacity .3s}
.menu-box{width:min(720px,100%);max-height:100%;overflow:auto;color:#fff}
.menu-box h2{font-family:'Space Grotesk';font-size:14px;letter-spacing:.18em;text-transform:uppercase;color:#FF914D;margin:0 0 18px;font-weight:600}
.menu-list a{display:flex;align-items:center;gap:18px;padding:16px 4px;border-top:1px solid rgba(255,255,255,.1);font-family:'Space Grotesk';font-size:clamp(18px,3.2vw,26px);font-weight:500;color:#F5F5F2}
.menu-list a:hover,.menu-list a:focus-visible{color:var(--c,#FF914D);outline:none}
.menu-list .mn{font-weight:700;color:var(--c,#FF914D);width:2.2em;font-size:.9em}
.menu-foot{margin-top:22px;display:flex;flex-wrap:wrap;gap:10px;color:#B4B7BE;font-size:13px}
.menu-foot kbd{font-family:inherit;border:1px solid rgba(255,255,255,.2);border-radius:6px;padding:2px 7px;color:#fff}
#hint{position:fixed;top:14px;right:16px;z-index:55;color:#B4B7BE;font-size:12px;letter-spacing:.08em;opacity:0;transition:opacity .4s;pointer-events:none}
@media (prefers-reduced-motion: reduce){#deck .slide{transition:none!important}}
@media (max-width:640px){#ui button span{display:none}#ui button{padding:0 12px}#ui .grp{gap:6px}#ui{padding-left:10px;padding-right:10px}}
`;
const IC = {
  prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  motion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12c3-6 6-6 9 0s6 6 9 0"/></svg>',
};
const JS = fs.readFileSync(path.join(SRC, 'app.js'), 'utf8');
const app = `<!doctype html><html lang="pt-BR" class="fmt-d anim"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0C0D0F">
<title>XINGYU 2027 — Apresentação Interativa</title>
<style>${FONTS}\n${CSS}\n${APP_CSS}</style></head>
<body>
<div id="prog"></div>
<main id="stage" aria-live="polite"><div id="deck">${sections}</div></main>
<div id="wipe"></div>
<nav id="ui" aria-label="Navegação da apresentação">
  <div class="grp"><button id="bMenu" aria-label="Abrir sumário (M)">${IC.menu}<span>Sumário</span></button></div>
  <div class="grp"><button id="bPrev" aria-label="Página anterior">${IC.prev}</button><span class="count" id="cnt">1</span><button id="bNext" aria-label="Próxima página">${IC.next}</button></div>
  <div class="grp"><button id="bMotion" aria-pressed="false" aria-label="Reduzir animações">${IC.motion}<span class="lbl">Animações</span></button><button id="bFull" aria-label="Modo de apresentação (F)">${IC.full}<span class="lbl">Apresentar</span></button></div>
</nav>
<div id="menu" role="dialog" aria-modal="true" aria-label="Sumário"><div class="menu-box"><h2>XINGYU 2027 · Capítulos</h2>${menu}
<div class="menu-foot"><span><kbd>←</kbd> <kbd>→</kbd> navegar</span><span><kbd>M</kbd> sumário</span><span><kbd>F</kbd> apresentar</span><span><kbd>Esc</kbd> fechar</span><span>No celular: deslize para os lados</span></div></div></div>
<script>${JS}</script>
</body></html>`;
fs.writeFileSync(path.join(OUT, 'interactive.html'), app);
console.log('páginas mobile:', LIST.m.length, '| desktop:', LIST.d.length);
