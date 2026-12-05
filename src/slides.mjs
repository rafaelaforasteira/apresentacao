import { C, svg, tlines, cube, cubeStack, rings, radialGlow, arrowHead, pyramid, radialMap, icon, gear, arrowLine } from './svg.mjs';

export const CH = {
  1: { n: '01', name: 'Contexto e direcionamento', short: 'Contexto', c: 'core', start: 'p03' },
  2: { n: '02', name: 'Estruturação financeira', short: 'Financeiro', c: 'fin', start: 'p09' },
  3: { n: '03', name: 'Estruturação organizacional', short: 'Organizacional', c: 'org', start: 'p14' },
  4: { n: '04', name: 'Estruturação operacional', short: 'Operacional', c: 'ope', start: 'p19' },
  5: { n: '05', name: 'Estruturação estratégica', short: 'Estratégico', c: 'est', start: 'p24' },
  6: { n: '06', name: 'Tecnologia e automação', short: 'Tecnologia', c: 'tec', start: 'p34' },
  7: { n: '07', name: 'Metodologia e próximos passos', short: 'Metodologia', c: 'core', start: 'p35' },
};
const f = n => +n.toFixed(1);
const ARW = `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16h21M19 9l7 7-7 7"/></svg>`;
const rv = (h, i) => h.replace(/^<(\w+)/, `<$1 class="rv"${i != null ? ` style="--i:${i}"` : ''}`);

// ---------- componentes ----------
const hd = (kicker, title, { h = 'h2', sub, kh1 } = {}) =>
  `<div class="hd">${kh1 ? `<h1 class="kicker rv">${kicker}</h1>` : `<div class="kicker rv">${kicker}</div>`}<${h} class="t-page rv">${title}</${h}>${sub ? `<p class="t-sub rv ink">${sub}</p>` : ''}</div>`;
const card = (title, text, { n, cls = '', ic, extra = '' } = {}) =>
  `<div class="card rv ${cls}">${ic ? `<div class="ic">${ic}</div>` : ''}${n ? `<div class="n">${n}</div>` : ''}<h3>${title}</h3>${text ? `<p>${text}</p>` : ''}${extra}</div>`;
const flow = (nodes, { hl = [], vm = false, cls = '' } = {}) =>
  `<div class="flow rv ${vm ? 'vm' : ''} ${cls}">` + nodes.map((n, i) => (i ? `<div class="fa">${ARW}</div>` : '') + `<div class="fn ${hl.includes(i) ? 'hl' : ''}">${n}</div>`).join('') + `</div>`;
const note = t => `<p class="t-note rv">${t}</p>`;
const statement = t => `<p class="statement rv">${t}</p>`;
const art = (cls, style, body) => `<div class="art ${cls}" style="${style}">${body}</div>`;
const spine = (items) => `<div class="spine rv">` + items.map((t, i) => `<div class="row"><span class="dot">${String(i + 1).padStart(2, '0')}</span><span class="lb">${t}</span></div>`).join('') + `</div>`;

// ---------- artes ----------
function coverArt() {
  return svg(900, 900, radialGlow(450, 470, 430, C.or, .5) +
    rings(450, 470, 190, 58, 6, '#fff', .16, { i: 2, a0: 200, a1: 300, color: C.or }) +
    cubeStack(450, 320, 84, [3, 2, 1], ['#FF914D', '#D96B32', '#4A2210'], 'rgba(255,214,186,.55)') +
    cube(712, 120, 44, ['rgba(255,145,77,.18)', 'rgba(255,145,77,.06)', 'rgba(255,145,77,.02)'], '#FF914D', 1.4) +
    `<line x1="712" y1="250" x2="712" y2="300" stroke="#FF914D" stroke-opacity=".6" stroke-dasharray="4 6"/>`);
}
function box(x, y, a, b, h, [top, left, right], stroke = 'rgba(255,255,255,.3)') {
  const P0 = [x, y], P1 = [x + .866 * a, y + .5 * a], P2 = [x + .866 * a - .866 * b, y + .5 * a + .5 * b], P3 = [x - .866 * b, y + .5 * b];
  const d = p => [p[0], p[1] + h], s = a => a.map(p => `${f(p[0])},${f(p[1])}`).join(' ');
  return `<polygon points="${s([P3, P2, d(P2), d(P3)])}" fill="${left}" stroke="${stroke}"/><polygon points="${s([P1, P2, d(P2), d(P1)])}" fill="${right}" stroke="${stroke}"/><polygon points="${s([P0, P1, P2, P3])}" fill="${top}" stroke="${stroke}"/>`;
}
function slabs(cx, ybase, sizes, h, tones, stroke) {
  let y = ybase, out = '';
  sizes.forEach((L, k) => {
    if (k) y = y + .5 * (sizes[k - 1] - L) - h;
    out += `<g class="rv" style="--i:${k}">${box(cx, y, L, L, h, tones, stroke)}</g>`;
  });
  return out;
}
const finArt = () => svg(800, 800, radialGlow(400, 430, 400, C.fin[0], .45) + rings(400, 430, 230, 52, 5, '#fff', .14) +
  slabs(400, 300, [340, 280, 220, 160, 100], 46, ['#36D399', '#1E8F65', '#0F4A35'], 'rgba(210,255,235,.55)'));
function orgArt() {
  const cx = 400, cy = 420, col = C.org[0]; let s = radialGlow(cx, cy, 400, col, .4) + rings(cx, cy, 250, 50, 4, '#fff', .12);
  const nodes = [[cx, cy, 30, 1]];
  for (let i = 0; i < 6; i++) { const a = (i * 60 - 90) * Math.PI / 180; nodes.push([cx + 140 * Math.cos(a), cy + 140 * Math.sin(a), 18, i % 2]); }
  for (let i = 0; i < 12; i++) { const a = (i * 30 - 75) * Math.PI / 180; nodes.push([cx + 270 * Math.cos(a), cy + 270 * Math.sin(a), 10, 0]); }
  let l = '';
  for (let i = 1; i <= 6; i++) { l += `<line x1="${cx}" y1="${cy}" x2="${f(nodes[i][0])}" y2="${f(nodes[i][1])}" stroke="${col}" stroke-opacity=".7" stroke-width="1.6"/>`; const nx = nodes[i % 6 + 1]; l += `<line x1="${f(nodes[i][0])}" y1="${f(nodes[i][1])}" x2="${f(nx[0])}" y2="${f(nx[1])}" stroke="${col}" stroke-opacity=".35"/>`; }
  for (let i = 7; i < 19; i++) { const p = nodes[1 + Math.floor((i - 7) / 2)]; l += `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(nodes[i][0])}" y2="${f(nodes[i][1])}" stroke="${col}" stroke-opacity=".3"/>`; }
  s += l + nodes.map(([x, y, r, on]) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${on ? col : C.bg}" stroke="${col}" stroke-width="2"/>`).join('');
  return svg(800, 840, s);
}
function opeArt() {
  const col = C.ope[0];
  let s = radialGlow(400, 420, 400, col, .42) + rings(400, 420, 240, 50, 5, '#fff', .12);
  s += `<g>${gear(330, 330, 150, 12, col, 2.2, 'rgba(167,139,250,.10)')}</g><g>${gear(535, 470, 100, 9, col, 2.2, 'rgba(167,139,250,.06)')}</g>`;
  s += box(260, 560, 90, 90, 70, ['#A78BFA', '#6F51D1', '#302451'], 'rgba(230,220,255,.55)') + box(420, 640, 90, 90, 70, ['#A78BFA', '#6F51D1', '#302451'], 'rgba(230,220,255,.55)') + box(580, 720, 70, 70, 54, ['rgba(167,139,250,.25)', 'rgba(167,139,250,.12)', 'rgba(167,139,250,.05)'], col);
  return svg(800, 880, s);
}
function estArt() {
  const col = C.est[0]; let s = radialGlow(430, 420, 420, col, .45) + rings(430, 430, 240, 52, 5, '#fff', .12);
  const hs = [90, 160, 240, 330, 430];
  hs.forEach((h, i) => { s += `<g class="rv" style="--i:${i}">${box(170 + i * 125, 620 - h + i * 0 - i * 40 + 40, 70, 70, h, ['#60A5FA', '#2F6FBF', '#172F52'], 'rgba(214,232,255,.55)')}</g>`; });
  s += `<path d="M120 700 C 330 640, 520 470, 760 150" fill="none" stroke="${col}" stroke-width="2.4" stroke-dasharray="2 10" stroke-linecap="round"/>` + arrowHead(760, 150, -55, col, 18);
  return svg(860, 860, s);
}
function techNet({ w = 900, h = 760, dark = true, labels = true } = {}) {
  const cx = w / 2, cy = h / 2, col = C.tec[0];
  let s = radialGlow(cx, cy, 380, col, .28);
  const pillars = [['fin', 'FINANCEIRO', -1, -1], ['org', 'ORGANIZACIONAL', 1, -1], ['ope', 'OPERACIONAL', -1, 1], ['est', 'ESTRATÉGICO', 1, 1]];
  // malha de fundo
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const pts = []; for (let i = 0; i < 26; i++) pts.push([40 + rnd() * (w - 80), 40 + rnd() * (h - 80)]);
  pts.forEach((p, i) => { const q = pts[(i * 7 + 3) % pts.length]; s += `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="#fff" stroke-opacity=".06"/>`; });
  pts.forEach(p => { s += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="3" fill="${col}" fill-opacity=".35"/>`; });
  s += rings(cx, cy, 110, 46, 4, col, .3);
  pillars.forEach(([k, name, dx, dy], i) => {
    const x = cx + dx * (w * .33), y = cy + dy * (h * .32), pc = C[k][0];
    s += `<g class="rv" style="--i:${i + 1}"><line class="ln" pathLength="1" x1="${cx}" y1="${cy}" x2="${f(x)}" y2="${f(y)}" stroke="${pc}" stroke-width="2" stroke-opacity=".85"/>`;
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="44" fill="${C.bg}" stroke="${pc}" stroke-width="2.2"/><circle cx="${f(x)}" cy="${f(y)}" r="14" fill="${pc}"/>`;
    if (labels) s += tlines(x, y + (dy > 0 ? 82 : -62), [name], { size: 20, anchor: 'middle', fill: pc, weight: 700, cls: 'sg', ls: 1.5 });
    s += `</g>`;
  });
  s += `<g class="rv" style="--i:0"><circle cx="${cx}" cy="${cy}" r="96" fill="${C.bg}" stroke="${col}" stroke-width="2.2"/><circle cx="${cx}" cy="${cy}" r="80" fill="none" stroke="${col}" stroke-opacity=".35" stroke-dasharray="3 6"/>` +
    tlines(cx, cy - 6, ['TECNOLOGIA', 'E AUTOMAÇÃO'], { size: 19, anchor: 'middle', fill: '#fff', weight: 700, cls: 'sg', ls: 1.2, lh: 1.25 }) + `</g>`;
  return svg(w, h, s);
}
function closeArt() {
  let s = radialGlow(450, 520, 450, C.or, .5) + rings(450, 520, 200, 60, 6, '#fff', .13, { i: 3, a0: 190, a1: 280, color: C.or });
  const hs = [70, 130, 200, 280, 370];
  hs.forEach((h, i) => { s += `<g class="rv" style="--i:${i}">${box(150 + i * 150, 720 - h - i * 42, 84, 84, h, ['#FF914D', '#D96B32', '#4A2210'], 'rgba(255,214,186,.5)')}</g>`; });
  return svg(900, 900, s);
}

// ---------- páginas ----------
export function buildSlides() {
  const S = [];
  const add = (o) => S.push(o);

  // 01 CAPA
  add({ ch: 0, c: 'core', title: 'Capa', cover: true, body: `
    <div class="glow" style="--gx:68%;--gy:30%"></div>
    ${art('only-m', 'right:-70px;top:40px;width:700px;height:700px', coverArt())}
    ${art('only-d', 'right:40px;top:70px;width:940px;height:940px', coverArt())}
    <div class="inner" style="justify-content:flex-end;gap:34px">
      <div class="kicker rv">Planejamento estratégico | 2027</div>
      <h1 class="cover-title rv"><span>XINGYU</span><span class="or">2027</span></h1>
      <div class="cover-rule rv"></div>
      <div class="col" style="gap:18px"><p class="t-sub rv" style="font-weight:700;letter-spacing:.06em">REESTRUTURAÇÃO EMPRESARIAL</p>
      <p class="t-body rv" style="max-width:20em">Construindo a estrutura que sustentará o próximo nível da empresa.</p></div>
    </div>` });

  // 02 SUMÁRIO
  const tocRows = Object.values(CH).map(ch => `<a href="#${ch.start}" style="--c:var(--${ch.c === 'core' ? 'or' : ch.c})"><span class="tn">${ch.n}</span><span class="tt">${ch.name}</span><span class="tp">p. {{PG:${ch.start}}} ${icon.out}</span></a>`).join('');
  add({ ch: 0, c: 'core', title: 'Sumário', body: `
    <div class="glow" style="--gx:10%;--gy:95%"></div>
    <div class="inner"><div class="split" style="--cols:.85fr 1.15fr;align-items:start">
      <div class="col">${hd('Sumário', 'O que vamos construir.', { h: 'h1' })}
        <p class="t-body rv">Da visão macro da empresa ao detalhamento de cada estrutura que sustentará o objetivo de 2027.</p>
        <p class="t-cap rv only-d" style="margin-top:20px">Toque em um capítulo para navegar.</p></div>
      <nav class="toc rv">${tocRows}</nav>
    </div></div>` });

  // 03 OBJETIVO
  add({ ch: 1, c: 'core', title: 'O objetivo', body: `
    <div class="glow" style="--gx:78%;--gy:62%"></div>
    ${art('only-m', 'right:-300px;top:420px;width:1000px;height:1000px', svg(1000, 1000, rings(500, 500, 150, 70, 7, '#fff', .16, { i: 3, a0: 160, a1: 250, color: C.or }) + radialGlow(500, 500, 420, C.or, .35)))}
    ${art('only-d', 'right:-220px;top:-60px;width:1200px;height:1200px', svg(1200, 1200, rings(600, 600, 170, 80, 7, '#fff', .16, { i: 3, a0: 150, a1: 240, color: C.or }) + radialGlow(600, 600, 500, C.or, .35)))}
    <div class="inner">
      ${hd('<span>01 · Contexto e direcionamento</span>', 'Temos um objetivo claro.', { kh1: true })}
      <div class="col grow" style="justify-content:center;gap:28px">
        <span class="tag acc rv">Meta estabelecida · 2027</span>
        <div class="bignum rv"><span class="cur">R$</span><span class="count" data-to="10000000">10.000.000</span></div>
        <p class="t-sub rv" style="max-width:20em">Faturamento anual acumulado até <span class="or">31 de dezembro de 2027.</span></p>
      </div>
      <p class="t-body rv" style="max-width:30em;border-top:1px solid var(--line);padding-top:30px">Mais do que alcançar uma meta financeira, precisamos construir uma empresa capaz de sustentar esse volume de negócios.</p>
    </div>` });

  // 04 DIMENSIONAMENTO
  const seg = (n, on) => `<div class="segbar" style="--n:${n}">${Array.from({ length: n }, (_, i) => `<i class="${i < on ? 'on' : ''}"></i>`).join('')}</div>`;
  const vcard = (label, val, n, cap) => `<div class="card rv vcard"><div class="kicker nb" style="color:var(--mut)">${label}</div><div class="val ink">${val}</div>${seg(n, 1)}<p>${cap}</p></div>`;
  add({ ch: 1, c: 'core', light: true, title: 'Dimensionamento da meta', body: `
    <div class="inner">
      ${hd('Dimensionamento da meta', 'Transformando o objetivo em referências.')}
      <div class="yearbar rv only-d"><div class="yb-top"><span>Ano de 2027</span><b>R$ 10.000.000,00</b></div>${seg(12, 12)}<div class="yb-q"><span>1º trimestre</span><span>2º trimestre</span><span>3º trimestre</span><span>4º trimestre</span></div></div>
      <div class="g m1 d3">
        ${vcard('Média semestral', 'R$ 5.000.000,00', 2, '1 de 2 semestres')}
        ${vcard('Média trimestral', 'R$ 2.500.000,00', 4, '1 de 4 trimestres')}
        ${vcard('Média mensal', 'R$ 833.333,33', 12, '1 de 12 meses')}
      </div>
      <div class="mt-auto">${note('Esses valores representam médias matemáticas. A distribuição real das metas será desenvolvida posteriormente, considerando as características de cada período do ano.')}</div>
    </div>` });

  // 05 CENÁRIO ATUAL
  const prob = [
    [icon.people, 'Liderança e equipes', 'Fragilidades de liderança, qualificação profissional e cultura organizacional.'],
    [icon.factory, 'Fábrica e produtos', 'Problemas relacionados à operação produtiva e aos produtos.'],
    [icon.truck, 'Logística', 'Problemas relacionados aos envios e à entrega dos pedidos.'],
    [icon.process, 'Processos internos', 'Necessidade de maior organização, integração e padronização.'],
    [icon.signal, 'Marketing', 'Dependência excessiva de um canal de geração de demanda.'],
    [icon.target, 'Comercial', 'Dependência de canais específicos e necessidade de qualificação da equipe de vendas.'],
  ];
  add({ ch: 1, c: 'core', title: 'O cenário atual', body: `
    <div class="glow" style="--gx:100%;--gy:0%"></div>
    <div class="inner" style="gap:34px">
      <div class="split" style="--cols:1fr 1fr;flex:none;align-items:end">
        ${hd('Cenário atual', 'O crescimento exige uma base mais sólida.')}
        <p class="t-body rv">Atualmente, a Xingyu apresenta fragilidades estruturais que precisam ser investigadas e corrigidas para que o crescimento aconteça de maneira sustentável.</p>
      </div>
      <div class="g m2 d3 probs">${prob.map(([ic, t, d], i) => card(t, d, { ic, n: String(i + 1).padStart(2, '0') })).join('')}</div>
      <div class="mt-auto">${note('Diagnóstico preliminar baseado nos problemas relatados. Os impactos, as causas e a dimensão de cada problema deverão ser validados durante o SCAN.')}</div>
    </div>` });

  // 06 MUDANÇA DE PERSPECTIVA
  const unstable = svg(220, 200, (() => { let y = 150, o = ''; const L = [40, 70, 100, 130]; L.forEach((l, k) => { if (k) y = y + .5 * (L[k - 1] - l) - 26; o += box(110 + [0, 10, -6, 14][k], y, l, l, 26, ['#E7E3DA', '#CFCAC0', '#AFA89C'], 'rgba(12,13,15,.4)'); }); return o; })());
  const stable = svg(220, 180, cubeStack(110, 40, 34, [3, 2, 1], ['#FF914D', '#D96B32', '#5A2A10'], 'rgba(255,230,210,.7)'));
  add({ ch: 1, c: 'core', light: true, title: 'A mudança de perspectiva', body: `
    <div class="inner"><div class="split" style="--cols:1.05fr .95fr">
      <div class="col">
        ${hd('Mudança de perspectiva', 'Não estamos planejando apenas vendas.')}
        <p class="t-sub rv ink" style="font-weight:700">Estamos reestruturando uma empresa.</p>
        <p class="t-body rv">Aumentar o faturamento sem fortalecer a estrutura empresarial pode ampliar os problemas existentes. O crescimento precisa ser acompanhado de capacidade financeira, organização interna, eficiência operacional e direcionamento estratégico.</p>
      </div>
      <div class="g m2 d1 models">
        <div class="card rv model"><div class="mart">${unstable}</div><div><span class="tag">Risco a evitar</span><h3>Modelo limitado</h3><p>Aumentar campanhas, lançamentos e vendas sem necessariamente fortalecer a estrutura.</p></div></div>
        <div class="card rv model hl"><div class="mart">${stable}</div><div><span class="tag acc">Modelo proposto</span><h3>Base que sustenta o crescimento</h3><p>Construir uma base empresarial capaz de sustentar diferentes estratégias de crescimento.</p></div></div>
      </div>
    </div></div>` });

  // 07 PIRÂMIDE
  const expl = { est: ['Define o direcionamento, a', 'competitividade e o crescimento.'], ope: ['Garante a capacidade de', 'execução e entrega.'], org: ['Estrutura as pessoas, a gestão', 'e as responsabilidades.'], fin: ['Sustenta economicamente', 'a empresa.'] };
  const pD = pyramid({ w: 780, h: 660, x0: 20, y0: 10, gap: 10, sizes: [19, 26, 29, 32] });
  let pDsvg = pD.body;
  pD.bands.forEach((b, i) => {
    const col = C[b.k][0];
    pDsvg += `<g class="rv" style="--i:${4 + (3 - i)}"><line x1="${f(b.xr + 24)}" y1="${f(b.y)}" x2="880" y2="${f(b.y)}" stroke="${col}" stroke-opacity=".6" stroke-dasharray="2 6"/><circle cx="${f(b.xr + 24)}" cy="${f(b.y)}" r="4" fill="${col}"/>` +
      tlines(900, b.y - 16, [b.name], { size: 30, fill: col, weight: 700, cls: 'sg', ls: 1.5 }) + tlines(900, b.y + 24, expl[b.k], { size: 25, fill: C.txd, lh: 1.32 }) + `</g>`;
  });
  const pM = pyramid({ w: 800, h: 470, x0: 56, y0: 10, gap: 9, sizes: [19, 24, 28, 31] });
  const pyrCard = (k) => `<div class="pyr-exp" style="--pc:var(--${k})"><b>${pD.bands.find(b => b.k === k).name}</b><span>${expl[k].join(' ')}</span></div>`;
  add({ ch: 1, c: 'core', title: 'A pirâmide de sustentação', body: `
    <div class="glow" style="--gx:30%;--gy:60%"></div>
    <div class="inner">
      ${hd('Pirâmide de sustentação', 'Toda empresa precisa de uma base.')}
      <div class="svgbox fill only-d">${svg(1340, 680, pDsvg)}</div>
      <div class="svgbox only-m">${svg(912, 470, pM.body)}</div>
      <div class="g m2 only-m pyr-grid">${['est', 'ope', 'org', 'fin'].map(pyrCard).join('')}</div>
      ${note('A pirâmide representa uma lógica de sustentação empresarial, e não uma sequência cronológica rígida.')}
    </div>` });

  // 08 ARQUITETURA
  const P = [['fin', '01', 'Estruturação financeira', 'Como garantimos a viabilidade do negócio?'], ['org', '02', 'Estruturação organizacional', 'Quem faz a empresa funcionar?'], ['ope', '03', 'Estruturação operacional', 'Como a empresa funciona na prática?'], ['est', '04', 'Estruturação estratégica', 'Como a empresa direciona seu crescimento?']];
  add({ ch: 1, c: 'core', title: 'Arquitetura empresarial', body: `
    <div class="glow" style="--gx:50%;--gy:105%"></div>
    <div class="inner">
      <div class="split" style="--cols:1fr 1fr;flex:none;align-items:end">
        ${hd('Arquitetura empresarial', 'Quatro pilares. Uma empresa.')}
        <p class="t-body rv">Estruturas complementares e interdependentes: o avanço de uma depende da solidez das demais.</p>
      </div>
      <div class="pillars rv vcenter"><div class="pl-link"></div><div class="g m2 d4">${P.map(([k, n, t, q]) => `<div class="pillar" style="--pc:var(--${k})"><span class="pn">${n}</span><h3>${t}</h3><p>${q}</p></div>`).join('')}</div></div>
      <div class="rv"><div class="stubs g m2 d4"><i></i><i></i><i></i><i></i></div>
      <div class="tbar"><b>TECNOLOGIA E AUTOMAÇÃO</b><span>Integração, eficiência e inteligência empresarial.</span></div></div>
    </div>` });

  // ---------- aberturas ----------
  const opener = (k, ch, num, title, headline, text, artFn, gpos) => ({
    ch, c: k, opener: true, title, body: `
    <div class="glow" style="--gx:${gpos[0]};--gy:${gpos[1]}"></div>
    ${art('only-m', 'right:-90px;top:110px;width:780px;height:800px', artFn())}
    ${art('only-d', 'right:40px;top:60px;width:900px;height:960px', artFn())}
    <div class="inner">
      <div class="ch-num rv">${num}</div>
      <div class="col mt-auto op-text" style="gap:26px">
        <h1 class="kicker rv">Pilar ${num} · Capítulo ${CH[ch].n}</h1>
        <h2 class="t-impact rv">${title}</h2>
        <p class="t-sub rv ink" style="font-weight:600">${headline}</p>
        <p class="t-body rv">${text}</p>
      </div>
    </div>` });

  // ===== CAPÍTULO 02 — FINANCEIRO =====
  add(opener('fin', 2, '01', 'Estruturação financeira.', 'Crescer com sustentabilidade.', 'A estrutura financeira estabelece as condições econômicas necessárias para sustentar a operação, garantir rentabilidade e permitir que a empresa invista em seu crescimento.', finArt, ['80%', '35%']));

  const finItems = ['Metas de faturamento', 'Precificação', 'Margem de lucro', 'Gestão de custos', 'Fluxo de caixa', 'Orçamento empresarial', 'Investimentos'];
  const mapPage = ({ ch, c, light, kicker, title, text, center, items, rmap, mobileExtra = '' }) => ({
    ch, c, light, title: kicker, body: `
    <div class="glow" style="--gx:75%;--gy:50%"></div>
    <div class="inner"><div class="split" style="--cols:.72fr 1.28fr;--sgap:40px">
      <div class="col">${hd(kicker, title)}<p class="t-body rv">${text}</p></div>
      <div class="svgbox only-d">${radialMap({ center, items, col: C[c][0], dark: !light, ...rmap })}</div>
      <div class="col only-m" style="gap:28px"><div class="hub rv">${center.replace(/\|/g, ' ')}</div>${spine(items.map(s => s.replace(/\|/g, ' ')))}${mobileExtra}</div>
    </div></div>` });
  add(mapPage({ ch: 2, c: 'fin', kicker: 'Mapa financeiro', title: 'O que precisamos estruturar.', text: 'Sete frentes conectadas a um mesmo núcleo: a sustentabilidade financeira da Xingyu.', center: 'SUSTENTABILIDADE|FINANCEIRA', items: ['Metas de|faturamento', 'Precificação', 'Margem de lucro', 'Gestão de custos', 'Fluxo de caixa', 'Orçamento|empresarial', 'Investimentos'], rmap: { w: 1180, h: 760, rx: 420, ry: 290, nodeW: 290, nodeH: 92, fs: 25, cfs: 26, cr: 150 } }));

  add({ ch: 2, c: 'fin', light: true, title: 'Faturamento, preço e rentabilidade', body: `
    <div class="glow"></div>
    <div class="inner">
      ${hd('Faturamento, preço e rentabilidade', 'A base econômica do crescimento.')}
      <div class="g m1 d3 vcenter">
        ${card('Metas de faturamento', 'Definir objetivos anuais, trimestrais e mensais, considerando sazonalidade, capacidade operacional e oportunidades comerciais.', { n: '01', cls: 'big acc-top' })}
        ${card('Precificação', 'Estruturar preços que considerem os custos reais dos produtos, despesas operacionais, competitividade e rentabilidade.', { n: '02', cls: 'big acc-top' })}
        ${card('Margem de lucro', 'Estabelecer parâmetros de lucratividade que permitam à empresa sustentar sua operação e reinvestir no negócio.', { n: '03', cls: 'big acc-top' })}
      </div>
      <div class="mt-auto closing rv"><p class="t-page" style="font-size:calc(var(--fp)*.82)">Faturar mais não significa <span class="ink">necessariamente lucrar mais.</span></p></div>
    </div>` });

  const cashFlow = (w, h) => {
    const cy = h / 2, col = C.fin[0], cx = w / 2;
    return svg(w, h, radialGlow(cx, cy, h * .75, col, .35) +
      `<rect x="10" y="${cy - 46}" width="${w * .24}" height="92" rx="46" fill="${C.bg2}" stroke="rgba(255,255,255,.14)"/>` + tlines(10 + w * .12, cy + 9, ['ENTRADAS'], { size: 25, anchor: 'middle', fill: '#fff', weight: 600, cls: 'sg', ls: 1.5 }) +
      `<rect x="${w - 10 - w * .24}" y="${cy - 46}" width="${w * .24}" height="92" rx="46" fill="${C.bg2}" stroke="rgba(255,255,255,.14)"/>` + tlines(w - 10 - w * .12, cy + 9, ['SAÍDAS'], { size: 25, anchor: 'middle', fill: '#fff', weight: 600, cls: 'sg', ls: 1.5 }) +
      arrowLine(20 + w * .24, cy, cx - h * .36 - 8, cy, col) + arrowLine(cx + h * .36, cy, w - 22 - w * .24, cy, col) +
      `<circle cx="${cx}" cy="${cy}" r="${h * .36}" fill="${C.bg}" stroke="${col}" stroke-width="2.2"/><circle cx="${cx}" cy="${cy}" r="${h * .36 - 14}" fill="none" stroke="${col}" stroke-opacity=".35" stroke-dasharray="3 6"/>` +
      tlines(cx, cy - 6, ['CONTROLE', 'FINANCEIRO'], { size: 21, anchor: 'middle', fill: col, weight: 700, cls: 'sg', ls: 1.2, lh: 1.25 }));
  };
  add({ ch: 2, c: 'fin', title: 'Controle financeiro', body: `
    <div class="glow" style="--gx:75%;--gy:45%"></div>
    <div class="inner"><div class="split" style="--cols:1fr 1fr">
      <div class="col">${hd('Controle financeiro', 'Previsibilidade e controle.')}
        ${card('Gestão de custos', 'Identificar, acompanhar e controlar os custos fixos, variáveis e operacionais da empresa.', { n: '04', cls: 'big' })}
        ${card('Fluxo de caixa', 'Garantir visibilidade e previsibilidade sobre as entradas, saídas e disponibilidade financeira.', { n: '05', cls: 'big' })}
      </div>
      <div class="col" style="gap:48px"><div class="svgbox rv only-d">${cashFlow(900, 360)}</div><div class="svgbox rv only-m">${cashFlow(912, 300)}</div>
        ${statement('Visibilidade financeira permite decisões mais seguras.')}</div>
    </div></div>` });

  const alloc = (w, h, light) => {
    const col = C.fin[0], tc = light ? C.bg : '#fff', areas = ['Estruturação', 'Tecnologia', 'Capacitação', 'Crescimento'];
    const x0 = w * .2, bx = w * .43; let s = `<defs><pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="${col}" stroke-opacity=".55" stroke-width="3"/></pattern></defs>`;
    s += `<rect x="0" y="${h / 2 - 50}" width="${w * .2}" height="100" rx="24" fill="${light ? '#fff' : C.bg2}" stroke="${col}" stroke-width="2"/>` + tlines(w * .1, h / 2 + 8, ['RECURSOS'], { size: 22, anchor: 'middle', fill: light ? C.fin[1] : col, weight: 700, cls: 'sg', ls: 1.4 });
    areas.forEach((a, i) => {
      const y = h * (i + .5) / 4;
      s += `<path class="ln" pathLength="1" d="M${x0} ${h / 2} C ${x0 + 70} ${h / 2}, ${bx - 90} ${y}, ${bx - 12} ${y}" fill="none" stroke="${col}" stroke-width="2"/>` + arrowHead(bx - 6, y, 0, col, 11);
      s += `<rect x="${bx}" y="${y - 32}" width="${w - bx}" height="64" rx="16" fill="url(#hatch)" fill-opacity=".35" stroke="${col}" stroke-opacity=".5" stroke-dasharray="5 6"/>`;
      s += tlines(bx + 26, y + 8, [a.toUpperCase()], { size: 21, fill: tc, weight: 700, cls: 'sg', ls: 1.2 }) + tlines(w - 22, y + 7, ['a definir'], { size: 18, anchor: 'end', fill: light ? C.txl : C.txd, italic: true });
    });
    return svg(w, h, s);
  };
  add({ ch: 2, c: 'fin', light: true, title: 'Orçamento e investimentos', body: `
    <div class="glow"></div>
    <div class="inner"><div class="split" style="--cols:1fr 1fr">
      <div class="col">${hd('Orçamento e investimentos', 'Recursos precisam ter direção.')}
        ${card('Orçamento empresarial', 'Organizar a distribuição dos recursos financeiros entre as áreas da empresa, estabelecendo prioridades e limites.', { n: '06', cls: 'big' })}
        ${card('Investimentos', 'Definir critérios para aplicação dos recursos destinados à estruturação, tecnologia, capacitação e crescimento.', { n: '07', cls: 'big' })}
      </div>
      <div class="col" style="gap:44px"><div class="svgbox rv">${alloc(900, 400, true)}</div>
        <p class="t-cap rv only-d" style="font-style:italic">Diagrama conceitual. A proporção entre as áreas ainda não foi definida.</p>
        ${statement('Cada investimento precisa estar relacionado a uma necessidade empresarial ou oportunidade de crescimento.')}</div>
    </div></div>` });

  // ===== CAPÍTULO 03 — ORGANIZACIONAL =====
  add(opener('org', 3, '02', 'Estruturação organizacional.', 'Empresas são construídas por pessoas.', 'A estrutura organizacional estabelece como a Xingyu será organizada internamente, definindo sua governança, hierarquia, liderança, equipes e cultura empresarial.', orgArt, ['78%', '35%']));

  const group = (label, items, sub) => `<div class="ogroup rv"><div class="og-h"><span class="kicker nb">${label}</span><span class="t-cap">${sub}</span></div><div class="g m1 d${items.length} og-items">${items.map(t => `<div class="og-item"><i></i>${t}</div>`).join('')}</div></div>`;
  add({ ch: 3, c: 'org', title: 'Mapa organizacional', body: `
    <div class="glow" style="--gx:85%;--gy:20%"></div>
    <div class="inner">
      <div class="split" style="--cols:1fr 1fr;flex:none;align-items:end">${hd('Mapa organizacional', 'Quem sustenta a empresa?')}<p class="t-body rv">Sete elementos em dois níveis: quem direciona e o que sustenta a execução.</p></div>
      <div class="col grow" style="justify-content:center;gap:0">
        ${group('Direcionamento', ['Governança', 'Liderança', 'Organograma'], 'Definem decisões, responsabilidades e estrutura.')}
        <div class="og-link rv"><span></span></div>
        ${group('Sustentação da execução', ['Pessoas e equipes', 'Cultura organizacional', 'Capacitação e desenvolvimento', 'Gestão de performance'], 'Garantem que o trabalho aconteça com qualidade.')}
      </div>
    </div>` });

  const levels = (w, h) => {
    const col = C.org[0], dk = C.org[1], rows = [['DIREÇÃO ESTRATÉGICA', .5], ['GESTÃO E COORDENAÇÃO', .72], ['EXECUÇÃO', .94]];
    let s = ''; const rh = h * .22, gap = h * .07, y0 = (h - (3 * rh + 2 * gap)) / 2;
    rows.forEach(([t, k], i) => {
      const ww = w * k * .78, x = (w - ww) / 2, y = y0 + i * (rh + gap);
      s += `<g class="rv" style="--i:${i}"><rect x="${f(x)}" y="${f(y)}" width="${f(ww)}" height="${f(rh)}" rx="18" fill="${i === 0 ? col : '#fff'}" stroke="${col}" stroke-width="2"/>` + tlines(w / 2, y + rh / 2 + 8, [t], { size: 22, anchor: 'middle', fill: dk, weight: 700, cls: 'sg', ls: 1.5 }) + `</g>`;
    });
    s += arrowLine(34, y0 + 10, 34, h - y0 - 10, dk, { w: 2 }) + tlines(56, y0 + 26, ['decisões'], { size: 18, fill: C.txl, italic: true });
    s += arrowLine(w - 34, h - y0 - 10, w - 34, y0 + 10, dk, { w: 2 }) + tlines(w - 56, h - y0 - 14, ['informações'], { size: 18, anchor: 'end', fill: C.txl, italic: true });
    return svg(w, h, s);
  };
  add({ ch: 3, c: 'org', light: true, title: 'Governança e liderança', body: `
    <div class="glow"></div>
    <div class="inner"><div class="split" style="--cols:1fr 1fr">
      <div class="col">${hd('Governança e liderança', 'Decisões precisam ter responsáveis.')}
        ${card('Governança', 'Definir os níveis de autoridade, tomada de decisão, autonomia e responsabilidades empresariais.', { n: '01', cls: 'big' })}
        ${card('Liderança', 'Estruturar lideranças capazes de direcionar equipes, acompanhar resultados, resolver problemas e garantir a execução.', { n: '02', cls: 'big' })}
      </div>
      <div class="col"><div class="svgbox rv">${levels(860, 440)}</div>${note('Níveis ilustrativos. Pessoas, cargos e alçadas de decisão da Xingyu serão definidos após validação.')}</div>
    </div></div>` });

  const orgChart = (w, h) => {
    const col = C.org[0]; let s = radialGlow(w / 2, h * .45, h * .8, col, .25);
    const lv = [[w / 2], [w * .2, w * .5, w * .8], [w * .08, w * .22, w * .36, w * .5, w * .64, w * .78, w * .92]], ys = [h * .14, h * .48, h * .84];
    const par = [null, [0, 0, 0], [0, 0, 1, 1, 1, 2, 2]];
    lv.forEach((xs, k) => xs.forEach((x, i) => {
      if (k) { const px = lv[k - 1][par[k][i]], py = ys[k - 1], my = (py + ys[k]) / 2; s += `<path class="ln" pathLength="1" d="M${f(px)} ${f(py + 26)} V${f(my)} H${f(x)} V${f(ys[k] - 26)}" fill="none" stroke="${col}" stroke-opacity=".6" stroke-width="1.6"/>`; }
    }));
    lv.forEach((xs, k) => xs.forEach(x => { const ww = k === 0 ? 150 : k === 1 ? 130 : 84, hh = k === 2 ? 46 : 54; s += `<rect class="rv" style="--i:${k}" x="${f(x - ww / 2)}" y="${f(ys[k] - hh / 2)}" width="${ww}" height="${hh}" rx="${hh / 2}" fill="${k === 0 ? col : C.bg}" stroke="${col}" stroke-width="1.8"/>`; }));
    return svg(w, h, s);
  };
  add({ ch: 3, c: 'org', title: 'Organograma e equipes', body: `
    <div class="glow" style="--gx:70%;--gy:40%"></div>
    <div class="inner"><div class="split" style="--cols:1fr 1fr">
      <div class="col">${hd('Organograma e equipes', 'Clareza sobre quem faz o quê.')}
        ${card('Organograma', 'Estabelecer a estrutura hierárquica, os departamentos, os cargos e as relações de responsabilidade.', { n: '03', cls: 'big' })}
        ${card('Pessoas e equipes', 'Definir a composição das equipes necessárias para sustentar o funcionamento e o crescimento da empresa.', { n: '04', cls: 'big' })}
      </div>
      <div class="col"><div class="svgbox rv">${orgChart(860, 420)}</div>${note('Representação abstrata. O organograma atual e o futuro da Xingyu serão construídos durante o projeto.')}</div>
    </div></div>` });

  const cycle = (w, h, names, col, dark, { r = null, fs = 20 } = {}) => {
    const cx = w / 2, cy = h / 2, R = r || Math.min(w, h) * .36, n = names.length; let s = '';
    s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${col}" stroke-opacity=".25" stroke-width="1.5"/>`;
    for (let i = 0; i < n; i++) {
      const a0 = (-90 + i * 360 / n + 20) * Math.PI / 180, a1 = (-90 + (i + 1) * 360 / n - 20) * Math.PI / 180;
      s += `<path class="ln" pathLength="1" d="M${f(cx + R * Math.cos(a0))} ${f(cy + R * Math.sin(a0))} A${R} ${R} 0 0 1 ${f(cx + R * Math.cos(a1))} ${f(cy + R * Math.sin(a1))}" fill="none" stroke="${col}" stroke-width="2.4"/>`;
      const ang = (a1 * 180 / Math.PI) + 90; s += arrowHead(cx + R * Math.cos(a1), cy + R * Math.sin(a1), ang, col, 13);
    }
    names.forEach((t, i) => {
      const a = (-90 + i * 360 / n) * Math.PI / 180, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), ww = 236, hh = 64;
      s += `<g class="rv" style="--i:${i}"><rect x="${f(x - ww / 2)}" y="${f(y - hh / 2)}" width="${ww}" height="${hh}" rx="32" fill="${dark ? C.bg : '#fff'}" stroke="${col}" stroke-width="2"/>` + tlines(x, y + fs * .36, [t], { size: fs, anchor: 'middle', fill: dark ? '#fff' : C[col === C.org[0] ? 'org' : 'est'][1], weight: 700, cls: 'sg', ls: 1.2 }) + `</g>`;
    });
    return s;
  };
  add({ ch: 3, c: 'org', light: true, title: 'Cultura e desenvolvimento', body: `
    <div class="glow"></div>
    <div class="inner"><div class="split" style="--cols:1fr 1fr">
      <div class="col" style="gap:24px">${hd('Cultura e desenvolvimento', 'Construindo uma cultura de trabalho.')}
        ${card('Cultura organizacional', 'Definir valores, princípios, comportamentos e padrões profissionais esperados dentro da Xingyu.', { n: '05' })}
        ${card('Capacitação e desenvolvimento', 'Estruturar o desenvolvimento técnico, profissional e comportamental das equipes.', { n: '06' })}
        ${card('Gestão de performance', 'Estabelecer mecanismos de acompanhamento da produtividade, desempenho e resultados individuais e coletivos.', { n: '07' })}
      </div>
      <div class="col" style="gap:36px"><div class="svgbox rv only-d">${svg(820, 400, cycle(820, 400, ['CULTURA', 'CAPACITAÇÃO', 'PERFORMANCE', 'DESENVOLVIMENTO'], C.org[0], false, { r: 158, fs: 20 }))}</div>
        <div class="svgbox rv only-m">${svg(912, 400, cycle(912, 400, ['CULTURA', 'CAPACITAÇÃO', 'PERFORMANCE', 'DESENVOLVIMENTO'], C.org[0], false, { r: 150, fs: 19 }))}</div>
        ${statement('Uma equipe precisa compreender o que se espera dela, possuir condições para executar e receber acompanhamento.')}</div>
    </div></div>` });

  // ===== CAPÍTULO 04 — OPERACIONAL =====
  add(opener('ope', 4, '03', 'Estruturação operacional.', 'Capacidade de entregar o que prometemos.', 'A estrutura operacional organiza os processos, atividades e fluxos necessários para que a Xingyu funcione de maneira eficiente, padronizada e confiável.', opeArt, ['78%', '38%']));

  add({ ch: 4, c: 'ope', title: 'Mapa operacional', body: `
    <div class="glow" style="--gx:85%;--gy:15%"></div>
    <div class="inner">
      <div class="split" style="--cols:1fr 1fr;flex:none;align-items:end">${hd('Mapa operacional', 'O que precisa funcionar.')}<p class="t-body rv">Da produção à experiência do cliente: seis frentes que formam uma única operação.</p></div>
      <div class="col grow" style="justify-content:center;gap:22px">
        <div class="stage-lab rv only-d"><span>Produção</span><span>Entrega</span><span>Experiência</span></div>
        ${flow(['Fábrica e produção', 'Gestão de qualidade', 'Logística e distribuição', 'Atendimento e pós-venda', 'Cliente'], { hl: [4], vm: true, cls: 'opeflow' })}
        <div class="t-cap rv" style="text-transform:uppercase;letter-spacing:.14em;margin-top:18px">Estruturas transversais à operação</div>
        <div class="g m1 d2">
          <div class="tbar rv" style="--tec:var(--ope)"><b>PROCESSOS INTERNOS</b><span>Padronização e integração das atividades.</span></div>
          <div class="tbar rv" style="--tec:var(--ope)"><b>COMUNICAÇÃO BRASIL × CHINA</b><span>Alinhamento entre as duas operações.</span></div>
        </div>
      </div>
    </div>` });

  add({ ch: 4, c: 'ope', light: true, title: 'Fábrica e qualidade', body: `
    <div class="glow"></div>
    <div class="inner">
      ${hd('Fábrica e qualidade', 'A operação começa na origem.')}
      <div class="g m1 d2">
        ${card('Fábrica e produção', 'Estruturar a capacidade produtiva, a disponibilidade dos produtos, o planejamento de produção e a previsibilidade da operação na China.', { n: '01', cls: 'big acc-top' })}
        ${card('Gestão de qualidade', 'Estabelecer padrões de qualidade, conferência dos produtos e mecanismos de prevenção e tratamento de falhas.', { n: '02', cls: 'big acc-top' })}
      </div>
      ${flow(['Produção', 'Conferência', 'Liberação'], { hl: [1], cls: 'bigflow' })}
      <div class="mt-auto">${statement('A qualidade precisa fazer parte do processo, e não apenas da correção de problemas.')}</div>
    </div>` });

  add({ ch: 4, c: 'ope', title: 'Logística e processos', body: `
    <div class="glow" style="--gx:90%;--gy:80%"></div>
    <div class="inner">
      ${hd('Logística e processos', 'Uma operação previsível.')}
      <div class="g m1 d2">
        ${card('Logística e distribuição', 'Organizar os processos de envio, transporte, acompanhamento e entrega dos pedidos aos clientes.', { n: '03', cls: 'big' })}
        ${card('Processos internos', 'Mapear, padronizar e integrar as atividades necessárias ao funcionamento empresarial.', { n: '04', cls: 'big' })}
      </div>
      ${flow(['Fábrica na China', 'Preparação', 'Transporte', 'Cliente no Brasil'], { hl: [0, 3], vm: true, cls: 'bigflow' })}
      <div class="mt-auto">${note('Fluxo conceitual. Prazos, rotas e procedimentos de importação serão levantados durante o diagnóstico.')}</div>
    </div>` });

  const triad = (w, h) => {
    const col = C.ope[0], dk = C.ope[1], cy1 = h * .26, xL = w * .2, xR = w * .8, xC = w / 2, yC = h * .8, r = Math.min(w, h) * .14;
    let s = radialGlow(xC, h * .5, h * .7, col, .18);
    s += `<line x1="${xL + r}" y1="${cy1}" x2="${xR - r}" y2="${cy1}" stroke="${col}" stroke-width="2.4"/>` + arrowHead(xR - r - 2, cy1, 0, col, 14) + arrowHead(xL + r + 2, cy1, 180, col, 14);
    s += tlines(xC, cy1 - 18, ['COMUNICAÇÃO'], { size: 18, anchor: 'middle', fill: C.txl, weight: 600, ls: 1.5 });
    s += arrowLine(xL + r * .5, cy1 + r * .9, xC - r * .8, yC - r * .55, col, { dash: '4 7' }) + arrowLine(xR - r * .5, cy1 + r * .9, xC + r * .8, yC - r * .55, col, { dash: '4 7' });
    const node = (x, y, t, fill, tc) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${col}" stroke-width="2.2"/><circle cx="${x}" cy="${y}" r="${r - 12}" fill="none" stroke="${col}" stroke-opacity=".35"/>` + tlines(x, y + 8, [t], { size: 24, anchor: 'middle', fill: tc, weight: 700, cls: 'sg', ls: 1.5 });
    s += `<g class="rv" style="--i:0">${node(xL, cy1, 'CHINA', '#fff', dk)}</g><g class="rv" style="--i:1">${node(xR, cy1, 'BRASIL', '#fff', dk)}</g><g class="rv" style="--i:2">${node(xC, yC, 'CLIENTE', col, '#fff')}</g>`;
    return svg(w, h, s);
  };
  add({ ch: 4, c: 'ope', light: true, title: 'Integração e experiência', body: `
    <div class="glow"></div>
    <div class="inner"><div class="split" style="--cols:1fr 1fr">
      <div class="col">${hd('Integração e experiência', 'Duas operações. Uma empresa.')}
        ${card('Comunicação Brasil × China', 'Estruturar a comunicação e o alinhamento de informações entre as duas operações, garantindo clareza nas solicitações, decisões, responsabilidades e atualizações.', { n: '05' })}
        ${card('Atendimento e pós-venda', 'Estruturar o suporte ao cliente, o acompanhamento dos pedidos, a resolução de problemas e a experiência de compra.', { n: '06' })}
      </div>
      <div class="col" style="gap:30px"><div class="svgbox rv">${triad(860, 520)}</div><p class="t-cap rv" style="font-style:italic">A integração interna impacta diretamente a experiência do cliente.</p></div>
    </div></div>` });

  // ===== CAPÍTULO 05 — ESTRATÉGICO =====
  add(opener('est', 5, '04', 'Estruturação estratégica.', 'Direcionar o crescimento.', 'A estrutura estratégica estabelece como a Xingyu deseja atuar no mercado, gerar valor, construir demanda, converter oportunidades e desenvolver novas fontes de faturamento.', estArt, ['78%', '32%']));

  const sgroup = (n, label, items, desc, cls = '') => `<div class="card rv sgroup ${cls}"><div class="n">${n}</div><h3>${label}</h3><p>${desc}</p><ul class="blist">${items.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
  add({ ch: 5, c: 'est', title: 'Mapa estratégico', body: `
    <div class="glow" style="--gx:90%;--gy:10%"></div>
    <div class="inner">
      <div class="split" style="--cols:1fr 1fr;flex:none;align-items:end">${hd('Mapa estratégico', 'A arquitetura do crescimento.')}<p class="t-body rv">Oito frentes organizadas em três grupos, apoiadas por uma leitura contínua do mercado.</p></div>
      <div class="g m1 d3 sgroups vcenter">
        ${sgroup('01', 'Base estratégica', ['Posicionamento', 'Modelo de negócio', 'Produtos e portfólio'], 'Quem somos, como geramos valor e o que oferecemos.')}
        ${sgroup('02', 'Geração de receita', ['Marketing e demanda', 'Estratégia comercial', 'Estruturação de funis'], 'Como atraímos, convertemos e desenvolvemos clientes.')}
        ${sgroup('03', 'Inteligência e expansão', ['Inteligência de mercado', 'Expansão e crescimento'], 'Leitura de mercado, oportunidades e crescimento.', 'hl')}
      </div>
      <div class="tbar rv" style="--tec:var(--est)"><b>INTELIGÊNCIA DE MERCADO</b><span>Fonte de informação que apoia todas as decisões estratégicas.</span></div>
    </div>` });

  const venn = (w, h) => {
    const col = C.est[0], dk = C.est[1], r = h * .38, cx = w / 2, cy = h / 2, d = r * .62;
    return svg(w, h, `<circle class="rv" style="--i:0" cx="${cx - d}" cy="${cy}" r="${r}" fill="${col}" fill-opacity=".16" stroke="${col}" stroke-width="2.2"/><circle class="rv" style="--i:1" cx="${cx + d}" cy="${cy}" r="${r}" fill="${col}" fill-opacity=".16" stroke="${col}" stroke-width="2.2"/>` +
      tlines(cx - d - r * .3, cy + 8, ['IDENTIDADE'], { size: 22, anchor: 'middle', fill: dk, weight: 700, cls: 'sg', ls: 1.4 }) + tlines(cx + d + r * .3, cy - 6, ['MODELO DE', 'NEGÓCIO'], { size: 22, anchor: 'middle', fill: dk, weight: 700, cls: 'sg', ls: 1.4, lh: 1.25 }) +
      `<circle cx="${cx}" cy="${cy}" r="26" fill="${col}"/>` + tlines(cx, cy + 9, ['+'], { size: 30, anchor: 'middle', fill: '#fff', weight: 700, cls: 'sg' }));
  };
  add({ ch: 5, c: 'est', light: true, title: 'Posicionamento e modelo de negócio', body: `
    <div class="glow"></div>
    <div class="inner"><div class="split" style="--cols:1fr 1fr">
      <div class="col">${hd('Posicionamento e modelo de negócio', 'Quem somos e como geramos valor?')}
        ${card('Posicionamento', 'Definir como a Xingyu deseja ser percebida no mercado, qual público deseja atender, quais diferenciais pretende construir e qual espaço deseja ocupar.', { n: '01' })}
        ${card('Modelo de negócio', 'Estruturar como a empresa cria, entrega e captura valor, considerando sua operação de fábrica na China e atuação comercial no mercado brasileiro.', { n: '02' })}
      </div>
      <div class="col" style="gap:40px"><div class="svgbox rv">${venn(860, 420)}</div>${statement('Antes de definir como crescer, precisamos compreender qual empresa estamos construindo.')}</div>
    </div></div>` });

  const gem = (x, y, s, col) => `<g stroke="${col}" stroke-width="1.6" fill="none" stroke-linejoin="round"><polygon points="${x - s},${y} ${x - s * .55},${y - s * .55} ${x + s * .55},${y - s * .55} ${x + s},${y} ${x},${y + s * 1.1}"/><path d="M${x - s} ${y}H${x + s}M${x - s * .55} ${y - s * .55}L${x - s * .3} ${y}L${x} ${y + s * 1.1}L${x + s * .3} ${y}L${x + s * .55} ${y - s * .55}M${x - s * .3} ${y}L${x} ${y - s * .55}L${x + s * .3} ${y}"/></g>`;
  const trio = (w, h) => {
    const col = C.est[0], cy = h * .5, xs = [w * .17, w * .5, w * .83], r = Math.min(w * .14, h * .3), names = ['MERCADO', 'PRODUTOS', 'CLIENTES'];
    let s = radialGlow(w / 2, cy, h * .9, col, .25);
    s += `<line x1="${xs[0] + r}" y1="${cy}" x2="${xs[1] - r}" y2="${cy}" stroke="${col}" stroke-width="2.2"/>` + arrowHead(xs[1] - r - 2, cy, 0, col, 13) + arrowHead(xs[0] + r + 2, cy, 180, col, 13);
    s += `<line x1="${xs[1] + r}" y1="${cy}" x2="${xs[2] - r}" y2="${cy}" stroke="${col}" stroke-width="2.2"/>` + arrowHead(xs[2] - r - 2, cy, 0, col, 13) + arrowHead(xs[1] + r + 2, cy, 180, col, 13);
    names.forEach((t, i) => { s += `<g class="rv" style="--i:${i}"><circle cx="${xs[i]}" cy="${cy}" r="${r}" fill="${i === 1 ? col : C.bg}" fill-opacity="${i === 1 ? .2 : 1}" stroke="${col}" stroke-width="2.2"/>${i === 1 ? gem(xs[i], cy - r * .32, r * .3, col) : ''}` + tlines(xs[i], cy + (i === 1 ? r * .45 : 8), [t], { size: 21, anchor: 'middle', fill: '#fff', weight: 700, cls: 'sg', ls: 1.4 }) + `</g>`; });
    return svg(w, h, s);
  };
  add({ ch: 5, c: 'est', title: 'Produtos e inteligência de mercado', body: `
    <div class="glow" style="--gx:75%;--gy:70%"></div>
    <div class="inner">
      ${hd('Produtos e inteligência de mercado', 'O produto precisa acompanhar o mercado.')}
      <div class="g m1 d2">
        ${card('Produtos e portfólio', 'Estruturar categorias, coleções, mix de produtos, diferenciais, disponibilidade e oportunidades de desenvolvimento comercial.', { n: '03', cls: 'big' })}
        ${card('Inteligência de mercado', 'Compreender o comportamento dos clientes, concorrentes, tendências, necessidades e oportunidades de mercado.', { n: '05', cls: 'big' })}
      </div>
      <div class="svgbox fill rv only-d">${trio(1400, 300)}</div>
      <div class="svgbox fill rv only-m">${trio(912, 320)}</div>
    </div>` });

  add(mapPage({ ch: 5, c: 'est', light: true, kicker: 'Marketing e demanda', title: 'A demanda precisa ser contínua.', text: 'Construir uma estrutura de marketing capaz de atrair novos públicos, fortalecer o posicionamento e gerar oportunidades comerciais durante todo o ano.', center: 'GERAÇÃO|DE DEMANDA', items: ['Posicionamento|e comunicação', 'Conteúdo|orgânico', 'Aquisição|paga', 'Construção|de audiência', 'Diversificação|de canais', 'Geração contínua|de oportunidades'], rmap: { w: 1180, h: 700, rx: 410, ry: 255, nodeW: 300, nodeH: 92, fs: 24, cfs: 25, cr: 135 } }));
  // destaque e nota adicionados na página de marketing
  S[S.length - 1].body = S[S.length - 1].body.replace('<p class="t-body rv">Construir', '<p class="t-body rv">Construir').replace(/(<div class="col"><div class="hd">[\s\S]*?<\/p>)(<\/div>)/, `$1${statement('REDUZIR A DEPENDÊNCIA DE UM ÚNICO CANAL.')}${note('Os canais que receberão investimento serão definidos após a validação estratégica.')}$2`);

  const stages = (w, h) => {
    const col = C.est[0], names = ['DEMANDA', 'OPORTUNIDADE', 'CONVERSÃO', 'FATURAMENTO'], n = 4, gw = w / n; let s = '';
    names.forEach((t, i) => {
      const h1 = h * (1 - i * .16), h2 = h * (1 - (i + 1) * .16), x = i * gw, cy = h / 2;
      s += `<g class="rv" style="--i:${i}"><polygon points="${f(x + 4)},${f(cy - h1 / 2)} ${f(x + gw - 4)},${f(cy - h2 / 2)} ${f(x + gw - 4)},${f(cy + h2 / 2)} ${f(x + 4)},${f(cy + h1 / 2)}" fill="${col}" fill-opacity="${f(.12 + i * .14)}" stroke="${col}" stroke-width="1.6"/>` +
        tlines(x + gw / 2, cy + 7, [t], { size: Math.min(20, gw / 8.2), anchor: 'middle', fill: '#fff', weight: 700, cls: 'sg', ls: 1 }) + `</g>`;
    });
    return svg(w, h, s);
  };
  add({ ch: 5, c: 'est', title: 'Estratégia comercial', body: `
    <div class="glow" style="--gx:80%;--gy:20%"></div>
    <div class="inner"><div class="split" style="--cols:1fr 1fr">
      <div class="col">${hd('Estratégia comercial', 'Transformar oportunidades em faturamento.')}
        <p class="t-body rv">Estruturar os canais, processos comerciais, modelos de relacionamento e mecanismos de conversão necessários para gerar vendas de maneira consistente.</p>
        <div class="chips rv">${['Estrutura comercial', 'Canais de venda', 'Prospecção ativa', 'Qualificação de oportunidades', 'Conversão', 'Relacionamento comercial', 'Recompra'].map(c => `<span class="chip acc">${c}</span>`).join('')}</div>
      </div>
      <div class="col" style="gap:44px"><div class="svgbox rv only-d">${stages(860, 300)}</div><div class="svgbox rv only-m">${stages(912, 230)}</div>${statement('Marketing e comercial precisam funcionar como estruturas integradas.')}</div>
    </div></div>` });

  const funRing = (w, h, { fs = 22 } = {}) => {
    const col = C.est[0], cx = w / 2, cy = h / 2, R = Math.min(w, h) * .36, r = R * .6, names = ['AQUISIÇÃO', 'RECUPERAÇÃO', 'RETENÇÃO', 'EXPANSÃO'], ops = [.95, .7, .5, .32];
    let s = radialGlow(cx, cy, R * 1.5, col, .3);
    for (let i = 0; i < 4; i++) {
      const a0 = (-90 + i * 90 + 3) * Math.PI / 180, a1 = (-90 + (i + 1) * 90 - 3) * Math.PI / 180;
      const P = (rr, a) => `${f(cx + rr * Math.cos(a))} ${f(cy + rr * Math.sin(a))}`;
      s += `<g class="rv" style="--i:${i}"><path d="M${P(R, a0)} A${R} ${R} 0 0 1 ${P(R, a1)} L${P(r, a1)} A${r} ${r} 0 0 0 ${P(r, a0)} Z" fill="${col}" fill-opacity="${ops[i]}" stroke="${C.bg}" stroke-width="2"/>`;
      const am = (a0 + a1) / 2, tx = cx + (R + r) / 2 * Math.cos(am), ty = cy + (R + r) / 2 * Math.sin(am);
      s += tlines(tx, ty + fs * .55, [String(i + 1).padStart(2, '0')], { size: fs * 1.6, anchor: 'middle', fill: i < 2 ? C.bg : '#fff', weight: 700, cls: 'sg' }) + `</g>`;
      const lx = cx + (R + 34) * Math.cos(am), ly = cy + (R + 34) * Math.sin(am);
      s += tlines(lx, ly + (Math.sin(am) > 0 ? fs : 0), [names[i]], { size: fs * .8, anchor: Math.cos(am) > 0 ? 'start' : 'end', fill: col, weight: 700, cls: 'sg', ls: 1.2 });
    }
    s += `<circle cx="${cx}" cy="${cy}" r="${r - 18}" fill="${C.bg}" stroke="${col}" stroke-opacity=".4"/>` + tlines(cx, cy - 4, ['BASE DE', 'CLIENTES'], { size: fs * .9, anchor: 'middle', fill: '#fff', weight: 700, cls: 'sg', ls: 1.2, lh: 1.25 });
    s += `<circle cx="${cx}" cy="${cy}" r="${R + 16}" fill="none" stroke="${col}" stroke-opacity=".35" stroke-dasharray="2 8"/>`;
    return svg(w, h, s);
  };
  const fcard = (n, t, d) => `<div class="card rv fcard"><div class="n">${n}</div><h3>${t}</h3><p>${d}</p></div>`;
  add({ ch: 5, c: 'est', title: 'Estruturação de funis', body: `
    <div class="glow" style="--gx:75%;--gy:50%"></div>
    <div class="inner"><div class="split" style="--cols:1.05fr .95fr">
      <div class="col" style="gap:30px">${hd('Estruturação de funis', 'Quatro motores de faturamento.')}
        <div class="g m2 d2">${fcard('01', 'Aquisição', 'Conquistar novos clientes.')}${fcard('02', 'Recuperação', 'Recuperar oportunidades que não foram convertidas.')}${fcard('03', 'Retenção', 'Estimular recompra e fidelização.')}${fcard('04', 'Expansão', 'Aumentar o faturamento gerado pela base de clientes.')}</div>
        <p class="t-body rv only-d">Não basta conquistar novos clientes. Precisamos recuperar oportunidades, desenvolver relacionamentos e aumentar o valor gerado pela base existente.</p>
      </div>
      <div class="col" style="gap:30px"><div class="svgbox rv only-d">${funRing(760, 760)}</div><div class="svgbox rv only-m">${funRing(912, 470, { fs: 20 })}</div>
      <p class="t-body rv only-m">Não basta conquistar novos clientes. Precisamos recuperar oportunidades, desenvolver relacionamentos e aumentar o valor gerado pela base existente.</p></div>
    </div></div>` });

  const acq = ['Lançamento', 'Perpétuo', 'Venda direta', 'Prospecção ativa', 'Conteúdo orgânico', 'Indicação', 'Influenciadores', 'Parcerias B2B', 'Eventos e feiras', 'Marketplaces'];
  add({ ch: 5, c: 'est', light: true, title: 'Funis de aquisição', body: `
    <div class="glow"></div>
    <div class="inner">
      <div class="split" style="--cols:1fr 1fr;flex:none;align-items:end">${hd('01 · Aquisição', 'Diversificar as fontes de novos clientes.')}${statement('LANÇAMENTOS COMO ESTRATÉGIA, NÃO COMO DEPENDÊNCIA EXCLUSIVA.')}</div>
      <div class="acq rv vcenter"><div class="hub acq-hub">Aquisição</div>
        <div class="g m2 d5 acq-grid">${acq.map((a, i) => `<div class="acq-card"><span>${String(i + 1).padStart(2, '0')}</span><small>Funil de</small><b>${a.charAt(0).toLowerCase() + a.slice(1)}</b></div>`).join('')}</div></div>
      <div class="mt-auto">${note('Essas frentes representam possibilidades de desenvolvimento, e não decisões definitivas de implantação.')}</div>
    </div>` });

  const life = (n, t, items, i) => `<div class="card rv life" style="--i:${i}"><div class="life-h"><span class="n">${n}</span><h3>${t}</h3></div><ul class="blist g m2 d1">${items.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
  add({ ch: 5, c: 'est', title: 'Recuperação, retenção e expansão', body: `
    <div class="glow" style="--gx:50%;--gy:100%"></div>
    <div class="inner">
      <div class="split" style="--cols:1fr 1fr;flex:none;align-items:end">${hd('Ciclo de vida do cliente', 'O crescimento também está na base existente.')}<p class="t-body rv only-d">Três motores que desenvolvem o valor de cada relacionamento ao longo do tempo.</p></div>
      <div class="lifeflow vcenter">
        ${life('02', 'Recuperação', ['Carrinhos abandonados', 'Pagamentos pendentes', 'Leads não convertidos', 'Negociações perdidas'], 0)}
        <div class="fa rv">${ARW}</div>
        ${life('03', 'Retenção', ['Onboarding de clientes', 'Pós-venda', 'Recompra', 'Reposição de estoque', 'Fidelização', 'Reativação de clientes inativos'], 1)}
        <div class="fa rv">${ARW}</div>
        ${life('04', 'Expansão', ['Upsell', 'Cross-sell', 'Aumento da frequência de compra', 'Desenvolvimento de grandes contas'], 2)}
      </div>
    </div>` });

  const branches = (w, h, light) => {
    const col = C.est[0], tc = light ? C.est[1] : '#fff', items = ['Novos canais comerciais', 'Novos públicos', 'Novos mercados', 'Novas fontes de faturamento', 'Desenvolvimento da base de clientes', 'Ampliação da capacidade empresarial'];
    const pw = w * .62, ph = 66, tx = 16, x0 = 70, step = (w - x0 - pw - 4) / 5, ys = items.map((_, i) => h - 60 - i * ((h - 110) / 5));
    let s = `<line x1="${tx}" y1="${h - 6}" x2="${tx}" y2="${f(ys[5])}" stroke="${col}" stroke-width="2.4"/>`;
    items.forEach((t, i) => { const x = x0 + i * step, y = ys[i];
      s += `<g class="rv" style="--i:${i}"><path class="ln" pathLength="1" d="M${tx} ${f(y)} H${f(x)}" stroke="${col}" stroke-width="2" fill="none"/><circle cx="${tx}" cy="${f(y)}" r="7" fill="${col}"/>` +
        `<rect x="${f(x)}" y="${f(y - ph / 2)}" width="${f(pw)}" height="${ph}" rx="${ph / 2}" fill="${light ? '#fff' : C.bg2}" stroke="${col}" stroke-opacity="${.35 + i * .12}" stroke-width="2"/>` +
        tlines(x + 30, y + 9, [t], { size: 25, fill: tc, weight: 600, cls: 'sg' }) + `</g>`; });
    s += arrowHead(tx, ys[5] - 30, -90, col, 16) + `<line x1="${tx}" y1="${f(ys[5])}" x2="${tx}" y2="${f(ys[5] - 22)}" stroke="${col}" stroke-width="2.4"/>`;
    return svg(w, h, s);
  };
  add({ ch: 5, c: 'est', light: true, title: 'Expansão e crescimento', body: `
    <div class="glow"></div>
    <div class="inner"><div class="split" style="--cols:.85fr 1.15fr">
      <div class="col">${hd('Expansão e crescimento', 'Construindo novos caminhos de receita.')}
        <p class="t-body rv">A expansão empresarial deve acontecer a partir de oportunidades validadas, capacidade operacional e viabilidade financeira.</p>
        ${note('Possibilidades de desenvolvimento. Nenhuma iniciativa está aprovada antes da análise.')}</div>
      <div class="svgbox rv only-d">${branches(1000, 660, true)}</div>
      <div class="svgbox rv only-m">${branches(912, 560, true)}</div>
    </div></div>` });

  // ===== CAPÍTULO 06 — TECNOLOGIA =====
  add({ ch: 6, c: 'tec', title: 'Tecnologia e automação', body: `
    <div class="glow" style="--gx:72%;--gy:50%"></div>
    <div class="inner"><div class="split" style="--cols:.95fr 1.05fr">
      <div class="col">${hd('<span>06 · Infraestrutura transversal</span>', 'Tecnologia conecta toda a empresa.', { kh1: true })}
        <p class="t-body rv">A tecnologia e a automação devem funcionar como uma infraestrutura transversal, integrando informações, sistemas, processos e pessoas.</p>
        <div class="g m2 d2 techfronts rv">${['Integração de sistemas', 'Centralização de informações', 'Automação de processos', 'Gestão de dados', 'Indicadores empresariais', 'Apoio à tomada de decisão'].map(t => `<div class="tf"><i></i>${t}</div>`).join('')}</div>
        <p class="t-cap rv only-d" style="font-style:italic">Nenhuma ferramenta específica está definida como obrigatória nesta etapa.</p>
      </div>
      <div class="svgbox rv only-d">${techNet({ w: 900, h: 760 })}</div>
      <div class="svgbox rv only-m">${techNet({ w: 912, h: 420 })}</div>
    </div></div>` });

  // ===== CAPÍTULO 07 — METODOLOGIA =====
  const steps = [['SCAN', 'Diagnóstico completo da empresa e identificação dos problemas.'], ['CONSOLIDAÇÃO OPERACIONAL', 'Organização das informações, evidências e problemas identificados.'], ['MAPEAMENTO', 'Identificação dos gargalos, causas e dependências entre as estruturas empresariais.'], ['BRAINSTORM ESTRATÉGICO', 'Construção e avaliação das possíveis soluções.'], ['PLANEJAMENTO', 'Definição de prioridades, metas, projetos, responsabilidades e cronogramas.'], ['START', 'Implementação das estruturas e estratégias aprovadas.'], ['LOOP', 'Acompanhamento, análise de resultados e melhoria contínua.']];
  const track = on => `<div class="track rv">${steps.map((_, i) => `<span class="${on.includes(i) ? 'on' : ''}"></span>`).join('')}</div>`;
  const stepEl = (i) => `<div class="step rv ${i === 6 ? 'loop' : ''}"><span class="sn">${String(i + 1).padStart(2, '0')}</span><div><h3>${steps[i][0]}</h3><p>${steps[i][1]}</p></div></div>`;
  add({ ch: 7, c: 'core', title: 'Metodologia de reestruturação', body: `
    <div class="glow" style="--gx:95%;--gy:5%"></div>
    <div class="inner">
      <div class="split" style="--cols:1fr 1fr;flex:none;align-items:end">${hd('<span>07 · Metodologia de reestruturação</span>', 'Transformando estrutura em realidade.', { kh1: true, sub: 'Método NLP — Next Level Pro.' })}<div class="col rv only-d" style="gap:16px"><span class="t-cap" style="letter-spacing:.14em;text-transform:uppercase">Etapas 01 a 04 · Entender</span>${track([0, 1, 2, 3])}</div></div>
      <div class="only-m">${track([0, 1, 2, 3])}</div>
      <div class="steps g m1 d4 grow">${[0, 1, 2, 3].map(stepEl).join('')}</div>
    </div>` });

  const loopSvg = (w, h) => {
    const col = C.or; let s = radialGlow(w / 2, h / 2, h * .8, col, .25);
    s += `<path class="ln" pathLength="1" d="M${w * .86} ${h * .5} A${w * .36} ${h * .4} 0 1 1 ${w * .5} ${h * .1}" fill="none" stroke="${col}" stroke-width="3"/>` + arrowHead(w * .5 + 2, h * .1, 0, col, 16);
    s += `<circle cx="${w * .5}" cy="${h * .5}" r="${h * .2}" fill="${C.bg}" stroke="${col}" stroke-width="2"/>` + tlines(w * .5, h * .5 + 12, ['LOOP'], { size: 34, anchor: 'middle', fill: col, weight: 700, cls: 'sg', ls: 2 });
    s += tlines(w * .5, h * .1 - 22, ['novo ciclo de SCAN'], { size: 19, anchor: 'middle', fill: C.txd, italic: true });
    return svg(w, h, s);
  };
  add({ ch: 7, c: 'core', title: 'Metodologia — execução e melhoria contínua', body: `
    <div class="glow" style="--gx:85%;--gy:60%"></div>
    <div class="inner"><div class="split" style="--cols:1.1fr .9fr">
      <div class="col">${hd('Metodologia · Etapas 05 a 07', 'Do plano à melhoria contínua.')}${track([4, 5, 6])}
        <div class="steps">${[4, 5, 6].map(stepEl).join('')}</div></div>
      <div class="col" style="gap:30px"><div class="svgbox rv only-d">${loopSvg(680, 560)}</div><div class="svgbox rv only-m">${loopSvg(912, 250)}</div>
        <p class="t-cap rv">O LOOP funciona como mecanismo de retroalimentação: os resultados acompanhados orientam novos diagnósticos e ajustes.</p></div>
    </div></div>` });

  const nexts = ['Alinhar a visão empresarial para 2027.', 'Validar os quatro pilares de reestruturação.', 'Iniciar o diagnóstico aprofundado da Xingyu.', 'Identificar as prioridades e oportunidades de melhoria.', 'Desenvolver o planejamento de implementação.', 'Acompanhar a evolução dos resultados.'];
  add({ ch: 7, c: 'core', light: true, title: 'Próximos passos', body: `
    <div class="glow"></div>
    <div class="inner"><div class="split" style="--cols:.8fr 1.2fr">
      <div class="col">${hd('Próximos passos', 'O próximo nível começa pela estrutura.')}<p class="t-body rv only-d">Seis movimentos para transformar esta arquitetura em um plano de implementação.</p></div>
      <div class="nexts rv">${nexts.map((t, i) => `<div class="nx"><span>${String(i + 1).padStart(2, '0')}</span><p>${t}</p></div>`).join('')}</div>
    </div></div>` });

  add({ ch: 7, c: 'core', title: 'Encerramento', closing: true, body: `
    <div class="glow" style="--gx:78%;--gy:70%"></div>
    ${art('only-m', 'right:-120px;bottom:120px;width:860px;height:860px', closeArt())}
    ${art('only-d', 'right:30px;top:80px;width:900px;height:900px', closeArt())}
    <div class="inner" style="justify-content:space-between">
      <div class="kicker rv">XINGYU 2027</div>
      <div class="col close-text" style="gap:40px">
        <p class="t-sub rv" style="color:var(--txd)">Não queremos apenas que a Xingyu fature R$ 10 milhões.</p>
        <p class="t-impact rv close-big">Queremos construir uma empresa capaz de <span class="or">alcançar e sustentar</span> esse nível de faturamento.</p>
      </div>
    </div>` });

  const slabsLight = () => slabs(210, 60, [240, 190, 140, 90], 34, ['#36D399', '#21A777', '#123E30'], 'rgba(255,255,255,.6)');
  // ================= VERSÕES MOBILE DIVIDIDAS =================
  const M = (idx, ...parts) => { S[idx].m = parts.map((p, k) => `<div class="glow" style="--gx:${k ? '15%' : '85%'};--gy:${k ? '90%' : '10%'}"></div><div class="inner">${p}</div>`); };
  const two = (k, n) => `${k} <span class="part">${n}/2</span>`;
  // p04 — dimensionamento (compacto)
  // p05 — cenário
  const probRow = ([ic, t, d], i) => `<div class="card rv prow"><div class="ic">${ic}</div><div><h3>${t}</h3><p>${d}</p></div><span class="n">${String(i + 1).padStart(2, '0')}</span></div>`;
  M(4, `${hd(two('Cenário atual', 1), 'O crescimento exige uma base mais sólida.')}<p class="t-body rv">Atualmente, a Xingyu apresenta fragilidades estruturais que precisam ser investigadas e corrigidas para que o crescimento aconteça de maneira sustentável.</p><div class="g m1">${prob.slice(0, 3).map(probRow).join('')}</div>`,
    `${hd(two('Cenário atual', 2), 'Onde estão as fragilidades.')}<div class="g m1">${prob.slice(3).map((p, i) => probRow(p, i + 3)).join('')}</div><div class="mt-auto">${note('Diagnóstico preliminar baseado nos problemas relatados. Os impactos, as causas e a dimensão de cada problema deverão ser validados durante o SCAN.')}</div>`);
  // p11 — base econômica
  M(10, `${hd(two('Faturamento, preço e rentabilidade', 1), 'A base econômica do crescimento.')}<div class="g m1">
        ${card('Metas de faturamento', 'Definir objetivos anuais, trimestrais e mensais, considerando sazonalidade, capacidade operacional e oportunidades comerciais.', { n: '01', cls: 'acc-top' })}
        ${card('Precificação', 'Estruturar preços que considerem os custos reais dos produtos, despesas operacionais, competitividade e rentabilidade.', { n: '02', cls: 'acc-top' })}
        ${card('Margem de lucro', 'Estabelecer parâmetros de lucratividade que permitam à empresa sustentar sua operação e reinvestir no negócio.', { n: '03', cls: 'acc-top' })}</div>`,
    `<div class="kicker rv">${two('Faturamento, preço e rentabilidade', 2)}</div><div class="col grow" style="justify-content:center;gap:44px"><div class="svgbox rv" style="width:420px">${svg(420, 300, slabsLight())}</div><p class="t-impact rv">Faturar mais não significa <span class="ink">necessariamente lucrar mais.</span></p></div>`);
  // p12 — controle
  M(11, `${hd(two('Controle financeiro', 1), 'Previsibilidade e controle.')}
        ${card('Gestão de custos', 'Identificar, acompanhar e controlar os custos fixos, variáveis e operacionais da empresa.', { n: '04', cls: 'big' })}
        ${card('Fluxo de caixa', 'Garantir visibilidade e previsibilidade sobre as entradas, saídas e disponibilidade financeira.', { n: '05', cls: 'big' })}`,
    `${hd(two('Controle financeiro', 2), 'Entradas, controle e saídas.')}<div class="col grow" style="justify-content:center;gap:56px"><div class="svgbox rv">${cashFlow(740, 280)}</div>${statement('Visibilidade financeira permite decisões mais seguras.')}</div>`);
  // p13 — orçamento
  M(12, `${hd(two('Orçamento e investimentos', 1), 'Recursos precisam ter direção.')}
        ${card('Orçamento empresarial', 'Organizar a distribuição dos recursos financeiros entre as áreas da empresa, estabelecendo prioridades e limites.', { n: '06', cls: 'big' })}
        ${card('Investimentos', 'Definir critérios para aplicação dos recursos destinados à estruturação, tecnologia, capacitação e crescimento.', { n: '07', cls: 'big' })}`,
    `${hd(two('Orçamento e investimentos', 2), 'Alocação com critério.')}<div class="col grow" style="justify-content:center;gap:40px"><div class="svgbox rv">${alloc(720, 350, true)}</div>${note('Diagrama conceitual. A proporção entre as áreas ainda não foi definida.')}</div>${statement('Cada investimento precisa estar relacionado a uma necessidade empresarial ou oportunidade de crescimento.')}`);
  // p16 — governança
  M(15, `${hd(two('Governança e liderança', 1), 'Decisões precisam ter responsáveis.')}
        ${card('Governança', 'Definir os níveis de autoridade, tomada de decisão, autonomia e responsabilidades empresariais.', { n: '01', cls: 'big' })}
        ${card('Liderança', 'Estruturar lideranças capazes de direcionar equipes, acompanhar resultados, resolver problemas e garantir a execução.', { n: '02', cls: 'big' })}`,
    `${hd(two('Governança e liderança', 2), 'Níveis de decisão.')}<div class="col grow" style="justify-content:center"><div class="svgbox rv">${levels(700, 450)}</div></div>${note('Níveis ilustrativos. Pessoas, cargos e alçadas de decisão da Xingyu serão definidos após validação.')}`);
  // p17 — organograma
  M(16, `${hd(two('Organograma e equipes', 1), 'Clareza sobre quem faz o quê.')}
        ${card('Organograma', 'Estabelecer a estrutura hierárquica, os departamentos, os cargos e as relações de responsabilidade.', { n: '03', cls: 'big' })}
        ${card('Pessoas e equipes', 'Definir a composição das equipes necessárias para sustentar o funcionamento e o crescimento da empresa.', { n: '04', cls: 'big' })}`,
    `${hd(two('Organograma e equipes', 2), 'Uma estrutura a ser desenhada.')}<div class="col grow" style="justify-content:center"><div class="svgbox rv">${orgChart(912, 520)}</div></div>${note('Representação abstrata. O organograma atual e o futuro da Xingyu serão construídos durante o projeto.')}`);
  // p18 — cultura
  M(17, `${hd(two('Cultura e desenvolvimento', 1), 'Construindo uma cultura de trabalho.')}
        ${card('Cultura organizacional', 'Definir valores, princípios, comportamentos e padrões profissionais esperados dentro da Xingyu.', { n: '05', cls: '' })}
        ${card('Capacitação e desenvolvimento', 'Estruturar o desenvolvimento técnico, profissional e comportamental das equipes.', { n: '06', cls: '' })}
        ${card('Gestão de performance', 'Estabelecer mecanismos de acompanhamento da produtividade, desempenho e resultados individuais e coletivos.', { n: '07', cls: '' })}`,
    `${hd(two('Cultura e desenvolvimento', 2), 'Um ciclo contínuo.')}<div class="col grow" style="justify-content:center"><div class="svgbox rv">${svg(740, 500, cycle(740, 500, ['CULTURA', 'CAPACITAÇÃO', 'PERFORMANCE', 'DESENVOLVIMENTO'], C.org[0], false, { r: 185, fs: 20 }))}</div></div>${statement('Uma equipe precisa compreender o que se espera dela, possuir condições para executar e receber acompanhamento.')}`);
  // p22 — logística
  M(21, `${hd(two('Logística e processos', 1), 'Uma operação previsível.')}
        ${card('Logística e distribuição', 'Organizar os processos de envio, transporte, acompanhamento e entrega dos pedidos aos clientes.', { n: '03', cls: 'big' })}
        ${card('Processos internos', 'Mapear, padronizar e integrar as atividades necessárias ao funcionamento empresarial.', { n: '04', cls: 'big' })}`,
    `${hd(two('Logística e processos', 2), 'Da fábrica ao cliente.')}<div class="col grow" style="justify-content:center">${flow(['Fábrica na China', 'Preparação', 'Transporte', 'Cliente no Brasil'], { hl: [0, 3], vm: true })}</div>${note('Fluxo conceitual. Prazos, rotas e procedimentos de importação serão levantados durante o diagnóstico.')}`);
  // p23 — integração
  M(22, `${hd(two('Integração e experiência', 1), 'Duas operações. Uma empresa.')}
        ${card('Comunicação Brasil × China', 'Estruturar a comunicação e o alinhamento de informações entre as duas operações, garantindo clareza nas solicitações, decisões, responsabilidades e atualizações.', { n: '05', cls: 'big' })}
        ${card('Atendimento e pós-venda', 'Estruturar o suporte ao cliente, o acompanhamento dos pedidos, a resolução de problemas e a experiência de compra.', { n: '06', cls: 'big' })}`,
    `${hd(two('Integração e experiência', 2), 'China, Brasil e cliente.')}<div class="col grow" style="justify-content:center"><div class="svgbox rv">${triad(700, 500)}</div></div>${statement('A integração interna impacta diretamente a experiência do cliente.')}`);
  // p25 — mapa estratégico
  M(24, `${hd(two('Mapa estratégico', 1), 'A arquitetura do crescimento.')}<p class="t-body rv">Oito frentes organizadas em três grupos, apoiadas por uma leitura contínua do mercado.</p>
        ${sgroup('01', 'Base estratégica', ['Posicionamento', 'Modelo de negócio', 'Produtos e portfólio'], 'Quem somos, como geramos valor e o que oferecemos.')}
        ${sgroup('02', 'Geração de receita', ['Marketing e demanda', 'Estratégia comercial', 'Estruturação de funis'], 'Como atraímos, convertemos e desenvolvemos clientes.')}`,
    `${hd(two('Mapa estratégico', 2), 'Inteligência que orienta o crescimento.')}
        ${sgroup('03', 'Inteligência e expansão', ['Inteligência de mercado', 'Expansão e crescimento'], 'Leitura de mercado, oportunidades e crescimento.', 'hl')}
        <div class="tbar rv" style="--tec:var(--est)"><b>INTELIGÊNCIA DE MERCADO</b><span>Fonte de informação que apoia todas as decisões estratégicas.</span></div>`);
  // p26 — posicionamento
  M(25, `${hd(two('Posicionamento e modelo de negócio', 1), 'Quem somos e como geramos valor?')}
        ${card('Posicionamento', 'Definir como a Xingyu deseja ser percebida no mercado, qual público deseja atender, quais diferenciais pretende construir e qual espaço deseja ocupar.', { n: '01', cls: 'big' })}
        ${card('Modelo de negócio', 'Estruturar como a empresa cria, entrega e captura valor, considerando sua operação de fábrica na China e atuação comercial no mercado brasileiro.', { n: '02', cls: 'big' })}`,
    `${hd(two('Posicionamento e modelo de negócio', 2), 'Identidade + modelo de negócio.')}<div class="col grow" style="justify-content:center"><div class="svgbox rv">${venn(720, 400)}</div></div>${statement('Antes de definir como crescer, precisamos compreender qual empresa estamos construindo.')}`);
  // p28 — marketing
  M(27, `${hd(two('Marketing e demanda', 1), 'A demanda precisa ser contínua.')}<p class="t-body rv">Construir uma estrutura de marketing capaz de atrair novos públicos, fortalecer o posicionamento e gerar oportunidades comerciais durante todo o ano.</p>
        <div class="col grow" style="justify-content:center">${statement('REDUZIR A DEPENDÊNCIA DE UM ÚNICO CANAL.')}</div>${note('Os canais que receberão investimento serão definidos após a validação estratégica.')}`,
    `${hd(two('Marketing e demanda', 2), 'Um núcleo, múltiplas frentes.')}<div class="hub rv">Geração de demanda</div>${spine(['Posicionamento e comunicação', 'Conteúdo orgânico', 'Aquisição paga', 'Construção de audiência', 'Diversificação de canais', 'Geração contínua de oportunidades'])}`);
  // p30 — funis
  M(29, `${hd(two('Estruturação de funis', 1), 'Quatro motores de faturamento.')}<div class="svgbox rv">${funRing(912, 560, { fs: 22 })}</div><p class="t-body rv">Não basta conquistar novos clientes. Precisamos recuperar oportunidades, desenvolver relacionamentos e aumentar o valor gerado pela base existente.</p>`,
    `${hd(two('Estruturação de funis', 2), 'Um ciclo integrado.')}<div class="g m1">${fcard('01', 'Aquisição', 'Conquistar novos clientes.')}${fcard('02', 'Recuperação', 'Recuperar oportunidades que não foram convertidas.')}${fcard('03', 'Retenção', 'Estimular recompra e fidelização.')}${fcard('04', 'Expansão', 'Aumentar o faturamento gerado pela base de clientes.')}</div>`);

  S.forEach((s, i) => { s.id = 'p' + String(i + 1).padStart(2, '0'); });
  return S;
}

export const extraCSS = `
.segbar{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:6px;height:14px}
.segbar i{border-radius:4px;background:var(--line)}
.segbar i.on{background:var(--or)}
.vcard .val{font-size:calc(var(--fs)*1.6)}
.fmt-d .vcard .val{font-size:56px}
.vcard p{text-transform:uppercase;letter-spacing:.12em;font-size:calc(var(--fc)*.85)}
.yearbar{display:flex;flex-direction:column;gap:16px;padding:30px var(--pad);border-radius:var(--rad);background:var(--bg);color:#fff}
.yearbar .segbar{height:20px}.yearbar .segbar i{background:var(--or)}
.yb-top{display:flex;justify-content:space-between;align-items:baseline;font-size:var(--fc);text-transform:uppercase;letter-spacing:.14em;color:var(--txd)}
.yb-top b{font-family:var(--sg);font-size:calc(var(--fs)*1.1);color:#fff;letter-spacing:-.01em}
.yb-q{display:grid;grid-template-columns:repeat(4,1fr);font-size:calc(var(--fc)*.8);color:var(--txd);letter-spacing:.08em;text-transform:uppercase}
.fmt-m .probs .card{padding:28px;gap:10px}.fmt-m .probs .card h3{font-size:28px}.fmt-m .probs .card p{font-size:24px}
.probs .card .ic{width:46px;height:46px}.probs .card .n{position:absolute;top:28px;right:30px;color:var(--mut)}
.models .model{display:flex;gap:28px;align-items:center}
.fmt-m .models .model{flex-direction:column;align-items:flex-start;gap:18px}
.models .mart{flex:none;width:200px}.fmt-m .models .mart{width:180px}
.models .model>div:last-child{display:flex;flex-direction:column;gap:12px}
.pyr-grid{gap:20px}
.pyr-exp{border-left:4px solid var(--pc);padding:6px 0 6px 22px;display:flex;flex-direction:column;gap:6px}
.pyr-exp b{font-family:var(--sg);font-size:24px;letter-spacing:.08em;color:var(--pc)}
.pyr-exp span{font-size:24px;color:var(--txd);line-height:1.38}
.pl-link{position:absolute;left:6%;right:6%;top:50%;border-top:1.5px dashed rgba(255,255,255,.22)}
.fmt-m .pl-link{left:50%;right:auto;top:6%;bottom:6%;border-top:none;border-left:1.5px dashed rgba(255,255,255,.22)}
.pillars .g{position:relative}
.fmt-m .pillar{padding:30px}.fmt-m .pillar h3{font-size:30px}
.op-text .t-body{max-width:28em}
.fmt-d .op-text{max-width:860px}
.fmt-m .op-text .t-impact{font-size:92px}
.ogroup{display:flex;flex-direction:column;gap:20px;padding:var(--pad);border-radius:var(--rad);border:1px solid var(--line);background:var(--card)}
.ogroup:first-child{border-color:color-mix(in srgb,var(--acc) 55%,transparent);background:color-mix(in srgb,var(--acc) 7%,var(--card))}
.og-h{display:flex;justify-content:space-between;align-items:baseline;gap:20px;flex-wrap:wrap}
.og-h .kicker{color:var(--ink);font-size:calc(var(--fc)*1.05)}
.og-item{display:flex;align-items:center;gap:16px;padding:22px 24px;border-radius:18px;background:var(--bg);border:1px solid var(--line);font-family:var(--sg);font-weight:600;font-size:calc(var(--fct)*.9);line-height:1.15}
.og-item i{flex:none;width:12px;height:12px;border-radius:50%;background:var(--acc)}
.ogroup:last-child .og-item i{background:transparent;border:2px solid var(--acc)}
.fmt-m .og-items{grid-template-columns:1fr 1fr}
.og-link{height:56px;display:flex;justify-content:center}.og-link span{border-left:2px dashed var(--acc);opacity:.6}
.stage-lab{display:grid;grid-template-columns:2fr 1fr 2fr;font-size:var(--fc);letter-spacing:.16em;text-transform:uppercase;color:var(--ink);font-weight:600}
.stage-lab span{border-top:2px solid color-mix(in srgb,var(--acc) 60%,transparent);padding-top:12px;margin-right:40px}
.fmt-m .opeflow .fn{padding:20px}
.opeflow .fn:last-child{border-radius:99px}
.sgroup .n{font-size:calc(var(--fc)*.95)}
.sgroup .blist li{font-family:var(--sg);font-weight:600;color:inherit;font-size:calc(var(--fct)*.85)}
.fmt-m .sgroup{padding:28px}.fmt-m .sgroups{gap:18px}
.fcard{gap:8px}.fcard h3{text-transform:uppercase;letter-spacing:.06em;font-size:calc(var(--fct)*.85)}
.fmt-m .fcard{padding:26px}
.acq{display:flex;flex-direction:column;align-items:center;gap:0;position:relative}
.acq-hub{width:max-content;padding:22px 64px;font-size:calc(var(--fc)*1.15);position:relative;z-index:1}
.acq-grid{width:100%;margin-top:0;padding-top:46px;position:relative;border-top:1.5px solid color-mix(in srgb,var(--acc) 50%,transparent);gap:18px;margin-top:-1px}
.acq::after{content:"";position:absolute;left:50%;top:60px;height:46px;border-left:1.5px solid color-mix(in srgb,var(--acc) 50%,transparent)}
.acq-card{background:#fff;border:1px solid var(--line);border-radius:22px;padding:22px 24px;display:flex;flex-direction:column;gap:2px;position:relative}
.acq-card span{position:absolute;top:18px;right:20px;font-family:var(--sg);font-size:calc(var(--fc)*.8);color:var(--estD);opacity:.55;font-weight:600}
.acq-card small{font-size:calc(var(--fc)*.85);color:var(--mut)}
.acq-card b{font-family:var(--sg);font-weight:600;font-size:calc(var(--fct)*.85);color:var(--bg);line-height:1.15}
.lifeflow{display:flex;align-items:stretch;gap:0;flex:1;min-height:0}
.fmt-m .lifeflow{flex-direction:column}
.lifeflow .card{flex:1}
.lifeflow .fa{flex:none;width:64px;display:flex;align-items:center;justify-content:center;color:var(--acc)}
.lifeflow .fa svg{width:34px;height:34px}
.fmt-m .lifeflow .fa{width:auto;height:44px}.fmt-m .lifeflow .fa svg{transform:rotate(90deg)}
.fmt-m .lifeflow .card{flex:none;padding:28px;gap:16px}
.life-h{display:flex;align-items:baseline;gap:18px}
.life-h h3{text-transform:uppercase;letter-spacing:.06em}
.life .blist{gap:14px 26px}
.fmt-d .life .blist li{font-size:calc(var(--fb)*.9)}
.techfronts{gap:14px}
.tf{display:flex;align-items:center;gap:14px;padding:18px 20px;border:1px solid var(--line);border-radius:16px;background:var(--card);font-size:calc(var(--fc)*1.02);font-weight:500;line-height:1.25}
.tf i{flex:none;width:10px;height:10px;transform:rotate(45deg);border:2px solid var(--tec)}
.steps.g{gap:20px}
.fmt-d .steps.g .step{padding:34px}
.step.loop{border-color:color-mix(in srgb,var(--or) 55%,transparent);background:color-mix(in srgb,var(--or) 8%,var(--card))}
.nexts{display:flex;flex-direction:column}
.nx{display:grid;grid-template-columns:auto 1fr;gap:30px;align-items:center;padding:26px 0;border-top:1px solid var(--line)}
.nx:last-child{border-bottom:1px solid var(--line)}
.nx span{font-family:var(--sg);font-weight:700;font-size:calc(var(--fs)*1.1);color:var(--cu);width:1.6em}
.nx p{font-family:var(--sg);font-weight:500;font-size:var(--fct);line-height:1.25}
.close-big{max-width:15em}
.fmt-m .close-big{font-size:86px}
.fmt-d .close-big{font-size:92px;max-width:13em}
.closing{border-top:1px solid var(--line);padding-top:36px}
.fmt-m .split>.col.only-m{display:flex}
`;
export const extraCSS2 = `
.part{display:inline-block;margin-left:10px;padding:3px 12px;border-radius:99px;border:1px solid currentColor;font-size:.8em;letter-spacing:.08em;opacity:.8}
.prow{display:grid;grid-template-columns:auto 1fr;gap:26px;align-items:start;padding:28px 30px}
.prow .ic{width:50px;height:50px;margin-top:4px}
.prow h3{margin-bottom:8px}
.prow .n{position:absolute;top:26px;right:28px;color:var(--mut)}
.fmt-m .vcard{padding:28px 32px;gap:12px}
.fmt-m .vcard .val{font-size:58px}
.fmt-m .models .mart{width:150px}
.fmt-m .models .model{gap:12px;padding:30px}
.og-link{height:40px}
.fmt-m .og-item{padding:18px 20px;font-size:26px}
.fmt-m .opeflow .fn{padding:13px 18px;font-size:23px}
.fmt-m .opeflow .fa{height:34px}
.fmt-m .acq-card{padding:16px 20px}
.fmt-m .acq-card span{display:none}
.fmt-m .acq-card small{display:none}
.fmt-m .acq-card b::before{content:"Funil de ";font-weight:500;color:var(--mut)}
.fmt-m .acq-grid{gap:14px;padding-top:36px}
.fmt-m .lifeflow .fa{display:none}
.fmt-m .lifeflow{gap:20px}
.fmt-m .life .blist{display:grid;grid-template-columns:1fr 1fr}
.fmt-d .steps.d4 .step{grid-template-columns:1fr;align-content:start;gap:22px;padding:38px 32px}
.fmt-d .steps.d4 .step .sn{font-size:72px}
.fmt-d .steps.d4 .step p{font-size:var(--fb)}
`;
