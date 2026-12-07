import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const D = path.dirname(fileURLToPath(import.meta.url));
const TOTAL = 28;
const f = (file, fam, w, st = 'normal') => `@font-face{font-family:'${fam}';font-style:${st};font-weight:${w};font-display:block;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(D, 'fonts', file)).toString('base64')}) format('woff2')}`;
const FONTS = [['space-grotesk', 'Space Grotesk', [300, 400, 500, 600, 700]], ['inter', 'Inter', [300, 400, 500, 600, 700, 800]]]
  .flatMap(([k, fam, ws]) => ws.map(w => f(`${k}-latin-${w}-normal.woff2`, fam, w))).join('\n') + f('inter-latin-400-italic.woff2', 'Inter', 400, 'italic');
const CH = [['visao', 'Visão'], ['pilares', 'Pilares'], ['fin', 'Financeiro'], ['org', 'Organizacional'], ['ope', 'Operacional'], ['est', 'Estratégico'], ['tec', 'Tecnologia'], ['met', 'Método']];
const LOGO = `<svg viewBox="0 0 32 32" fill="none"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE2C4"/><stop offset=".5" stop-color="#FF914D"/><stop offset="1" stop-color="#D96B32"/></linearGradient></defs><path d="M16 2l12 9-12 19L4 11z" stroke="url(#lg)" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 11h24M11 11l5 19 5-19M10 11l6-9 6 9" stroke="url(#lg)" stroke-width="1" stroke-linejoin="round" opacity=".8"/></svg>`;
const BR = JSON.parse(fs.readFileSync(path.join(D, 'brand', 'paths.json'), 'utf8'));
const MARK = (cls = '') => `<svg class="${cls}" viewBox="0 0 958 584"><path fill="currentColor" fill-rule="evenodd" d="${BR.mark}"/></svg>`;
const WORD = (cls = '') => `<svg class="${cls}" viewBox="0 0 816 132"><path fill="currentColor" fill-rule="evenodd" d="${BR.word}"/></svg>`;
const FLAGS = JSON.parse(fs.readFileSync(path.join(D, 'brand', 'flags.json'), 'utf8'));
// cada bandeira usada na página ganha ids próprios (gradiente/recorte); ids repetidos fazem as bandeiras sumirem
let FLAGN = 0;
const FLAG = k => { const n = ++FLAGN; return FLAGS[k].replace(/id="(\w+)"/g, (_, i) => 'id="' + i + n + '"').replace(/url\(#(\w+)\)/g, (_, i) => 'url(#' + i + n + ')'); };
const files = fs.readdirSync(path.join(D, 'slides')).filter(x => /^s\d+[a-z]?\.html$/.test(x)).sort();
const slides = files.map((file, i) => {
  let h = fs.readFileSync(path.join(D, 'slides', file), 'utf8');
  const ch = (h.match(/data-ch="(\w+)"/) || [])[1];
  return h.replace('{{FRAME}}', '').replace('{{FOOT}}', '').replace(/\{\{MARK:(\w*)\}\}/g, (_, c) => MARK(c)).replace(/\{\{WORD:(\w*)\}\}/g, (_, c) => WORD(c)).replace(/\{\{FLAG:(\w+)\}\}/g, (_, k) => FLAG(k).replace('class="flag"', 'class="flag-i"')).replace(/\{\{IMG:(\w+)\}\}/g, (_, k) => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(D, 'team', k + '.jpg')).toString('base64'));
}).join('\n');
const BG = `<div id="bg"><canvas class="fx" data-fx="corridor"></canvas>
<div class="glass"></div></div>`;
const I18N = JSON.parse(fs.readFileSync(path.join(D, 'i18n.json'), 'utf8'));
const LANGUI = `<div id="lang" role="group" aria-label="Idioma / 语言">${I18N._langs.map(([k, l, t]) => `<button data-lang="${k}" title="${t}">${FLAG(k)}<span>${l}</span></button>`).join('')}</div>`;
const CJK = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;700&family=Noto+Sans+TC:wght@300;400;500;700&display=swap" rel="stylesheet">`;
const I18NJS = `window.I18N=${JSON.stringify(I18N)};window.DECK_TOTAL=${TOTAL};`;
const CHROME = `<div class="frame"><div class="logo">${MARK('lm')}</div></div><div class="foot"><span></span><span class="pgn" title="Atual → Próximo · Total"><b id="pgCur">01</b><span class="pg-arr"><svg viewBox="0 0 24 12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h20M16 1.5L21 6l-5 4.5"/></svg></span><span id="pgNext">02</span><i></i><span class="pg-tot">${TOTAL}</span></span></div>`;
const ICO = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>XINGYU 2027 — Planejamento &amp; Reestruturação</title>${CJK}<style>${FONTS}\n${fs.readFileSync(path.join(D, 'deck.css'), 'utf8')}</style></head>
<body><div id="bar"><i></i></div><main id="stage"><div id="deck">${BG}${slides}${CHROME}${LANGUI}</div></main>
<div id="hud"><button id="bGrid" aria-label="Todos os slides" title="Todos os slides (G)">${ICO('<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>')}</button><button aria-label="Anterior">${ICO('<path d="M15 6l-6 6 6 6"/>')}</button><button aria-label="Próximo">${ICO('<path d="M9 6l6 6-6 6"/>')}</button><button id="bSnd" aria-label="Som" aria-pressed="true">${ICO('<path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w1" d="M16.5 8.5a5 5 0 0 1 0 7"/><path class="w2" d="M19 6a8.5 8.5 0 0 1 0 12"/>')}</button><button aria-label="Tela cheia">${ICO('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>')}</button></div>
<script>${I18NJS}${fs.readFileSync(path.join(D, 'engine.js'), 'utf8')}</script></body></html>`;
const out = path.join(D, '..', 'XINGYU 2027 — Apresentação V2.html');
fs.writeFileSync(out, html); console.log('slides:', files.length, '→', out);
const art = `<title>XINGYU 2027 Apresentação</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n${CJK}\n<style>${FONTS}\n${fs.readFileSync(path.join(D, 'deck.css'), 'utf8')}\nhtml,body{margin:0!important;padding:0!important;background:#060607}</style>\n<div id="bar"><i></i></div><main id="stage"><div id="deck">${BG}${slides}${CHROME}${LANGUI}</div></main>\n<div id="hud"><button id="bGrid" aria-label="Todos os slides" title="Todos os slides (G)">${ICO('<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>')}</button><button aria-label="Anterior">${ICO('<path d="M15 6l-6 6 6 6"/>')}</button><button aria-label="Próximo">${ICO('<path d="M9 6l6 6-6 6"/>')}</button><button id="bSnd" aria-label="Som" aria-pressed="true">${ICO('<path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w1" d="M16.5 8.5a5 5 0 0 1 0 7"/><path class="w2" d="M19 6a8.5 8.5 0 0 1 0 12"/>')}</button><button aria-label="Tela cheia">${ICO('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>')}</button></div>\n<script>{${I18NJS}${fs.readFileSync(path.join(D, 'engine.js'), 'utf8')}}</script>`;
fs.writeFileSync(path.join(D, 'artifact.html'), art);
