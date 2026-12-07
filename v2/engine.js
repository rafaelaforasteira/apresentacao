/* XINGYU 2027 · motor da apresentação: clique/teclado/toque, passos por slide, efeitos */
(function () {
  var root = document.documentElement, deck = document.getElementById('deck');
  var S = Array.prototype.slice.call(deck.querySelectorAll('.s')), N = S.length;
  var cur = -1, step = 0, bar = document.getElementById('bar');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) root.classList.add('reduce');

  // ---------- escala ----------
  // palco adaptável: 16:9 é a base; telas mais largas (21:9, 32:9) ganham largura,
  // telas mais altas (4:3, retrato) ganham altura — nunca há faixas pretas.
  var DW = 1920, DH = 1080;
  function fit() {
    var ar = innerWidth / innerHeight;
    DW = Math.round(Math.min(4320, Math.max(1920, 1080 * ar)));
    DH = Math.round(Math.max(1080, 1920 / ar));
    var sc = Math.min(innerWidth / DW, innerHeight / DH);
    deck.style.width = DW + 'px'; deck.style.height = DH + 'px';
    deck.style.transform = 'translate(' + (-DW * sc / 2) + 'px,' + (-DH * sc / 2) + 'px) scale(' + sc + ')';
    window.deckScale = sc;
    root.style.setProperty('--dw', DW + 'px'); root.style.setProperty('--dh', DH + 'px');
  }
  window.deckSize = function () { return [DW, DH]; };
  addEventListener('resize', fit); fit();

  // ---------- passos ----------
  function steps(s) { return +(s.getAttribute('data-steps') || 0); }
  function paint() {
    var s = S[cur];
    s.querySelectorAll('[data-step]').forEach(function (el) {
      var on = +el.getAttribute('data-step') <= step;
      if (!on && el.classList.contains('shown') && !fresh) el.classList.add('hid');   // saiu agora: anima a saída (textos divididos)
      if (on || fresh) el.classList.remove('hid');
      el.classList.toggle('shown', on);
    });
    fresh = false;
    var prevStep = s.getAttribute('data-stepn'); s.setAttribute('data-stepn', step);
    // contador: atual (com etapa de animação como decimal) → próximo · total
    // data-cont: o slide continua o número do anterior (ex.: 17.3, 17.4…)
    var P2 = function (n) { return (n < 10 ? '0' : '') + n; }, ns = steps(s);
    var lab = function (i) { var n = 0, off = 0; for (var j = 0; j <= i; j++) { if (j > 0 && S[j].hasAttribute('data-cont')) off += steps(S[j - 1]) + 1; else { n++; off = 0; } } return [n, off]; };
    var L = lab(cur), v = L[1] + step, L2 = cur + 1 < N ? lab(cur + 1) : null;
    var curTxt = P2(L[0]) + (v ? '.' + v : ''), nextTxt = step < ns ? P2(L[0]) + '.' + (v + 1) : (L2 ? P2(L2[0]) + (L2[1] ? '.' + L2[1] : '') : '—');
    var pc = document.getElementById('pgCur'), pn = document.getElementById('pgNext');
    if (pc && pc.textContent !== curTxt) { pc.textContent = curTxt; pc.classList.remove('bump'); void pc.offsetWidth; pc.classList.add('bump'); }
    if (pn) pn.textContent = nextTxt;
    var hk = s.getAttribute('data-hook'); if (hk && window.HOOKS && HOOKS[hk + ':step'] && prevStep !== String(step)) HOOKS[hk + ':step'](s, step, reduce);
    arm();
    bar.style.setProperty('--p', ((cur + (steps(s) ? step / (steps(s) + 1) : 0) + 1) / (window.DECK_TOTAL || N) * 100) + '%');
  }
  // voltando para um slide já em uma etapa (ex.: do 4 para o 3.2): tudo aparece pronto, de uma vez, com um desfoque rápido
  function settle(s) {
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      if (S[cur] !== s || !s.getAnimations) return;
      s.getAnimations({ subtree: true }).forEach(function (a) {
        var tm = a.effect && a.effect.getComputedTiming(); if (!tm || !isFinite(tm.endTime) || a.effect.target === s) return;
        try { a.finish(); } catch (e) {}
      });
      s.animate([{ opacity: 0, filter: 'blur(14px)' }, { opacity: 1, filter: 'blur(0px)' }], { duration: 650, easing: 'cubic-bezier(.2,.75,.15,1)' });
    }); });
  }
  // saída do slide: o slide que sai continua "on" (tudo no lugar) e some junto, com um leve desfoque
  var leaving = null, leaveT = 0, fresh = false;
  function drop(s) { s.classList.remove('on', 'leaving'); FX.stop(s); }
  function go(i, st) {
    if (i < 0 || i >= N) return;
    var back = i !== cur && cur > -1 && st > 0;
    if (i !== cur) {
      if (S[cur]) {
        var o = S[cur]; if (leaving && leaving !== o) drop(leaving);
        clearTimeout(leaveT); leaving = o; o.classList.add('leaving');
        leaveT = setTimeout(function () { if (leaving === o) { drop(o); leaving = null; } }, reduce ? 0 : 620);
      }
      fresh = true;
      var changed = cur > -1;
      if (changed) root.classList.add('moved');   // a partir da 1ª troca, entradas esperam o slide anterior sair
      cur = i; if (S[cur] === leaving) { clearTimeout(leaveT); leaving = null; } S[cur].classList.remove('leaving'); S[cur].classList.add('on'); FX.start(S[cur]);
      // ao entrar de novo num slide já visto, as etapas começam do zero (senão as animações de entrada não se repetem)
      var was = S[cur].querySelectorAll('[data-step].shown');
      if (was.length) { S[cur].classList.add('rst'); was.forEach(function (el) { el.classList.remove('shown', 'hid'); }); void S[cur].offsetWidth; S[cur].classList.remove('rst'); void S[cur].offsetWidth; }
      root.setAttribute('data-bg', S[cur].getAttribute('data-bg') || 'light');
      if (window.rcPlay) rcPlay(S[cur]);
      var hk = S[cur].getAttribute('data-hook'); if (hk && window.HOOKS && HOOKS[hk]) HOOKS[hk](S[cur], reduce);
      if (changed && window.langForSlide) window.langForSlide();
      history.replaceState(null, '', '#' + (cur + 1));
    }
    step = st; paint();
    if (back && !reduce) settle(S[cur]);
  }
  // ---------- trava: só avança quando a animação da etapa atual terminou ----------
  // guarda as animações/transições (finitas) que começam logo depois de cada troca e espera todas acabarem
  var gate = [], gateT = 0;
  function arm() {
    gate = []; gateT = performance.now(); var s = S[cur];
    function grab() {
      if (!document.getAnimations || S[cur] !== s) return;
      document.getAnimations().forEach(function (a) {
        var t = a.effect && a.effect.target; if (!t || !s.contains(t) || gate.indexOf(a) > -1) return;
        var tm = a.effect.getComputedTiming(); if (!isFinite(tm.endTime) || tm.endTime > 12000) return; gate.push(a);
      });
    }
    requestAnimationFrame(function () { requestAnimationFrame(grab); }); setTimeout(grab, 160); setTimeout(grab, 420);
  }
  function busy() {
    if (reduce) return false; if (performance.now() - gateT < 500) return true;
    if (S[cur] && S[cur]._busy) return true;   // animações feitas em JS avisam pelo slide (sl._busy)
    return gate.some(function (a) { return a.playState === 'running' || a.playState === 'pending'; });
  }
  setInterval(function () { root.classList.toggle('busy', busy()); }, 120);
  function next() { if (busy()) return; if (step < steps(S[cur])) { step++; paint(); } else go(cur + 1, 0); }
  function prev() { if (step > 0) { step--; paint(); } else if (cur > 0) go(cur - 1, steps(S[cur - 1])); }
  window.DECK = { next: next, prev: prev, go: go };

  document.getElementById('stage').addEventListener('click', function (e) { (e.clientX < innerWidth * .28 ? prev : next)(); });
  addEventListener('keydown', function (e) {
    var k = e.key;
    if (OV.open) { if (k === 'Escape' || k === 'g' || k === 'G') { e.preventDefault(); OV.close(); } return; }
    if (k === 'g' || k === 'G') { e.preventDefault(); OV.show(); return; }
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].indexOf(k) > -1) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].indexOf(k) > -1) { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0, 0); else if (k === 'End') go(N - 1, 0);
    else if (k === 'f' || k === 'F') full();
  });
  var tx = 0, ty = 0;
  addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : prev)(); }, { passive: true });
  function full() { if (!document.fullscreenElement) root.requestFullscreen && root.requestFullscreen().catch(function () {}); else document.exitFullscreen(); }
  var hb = document.querySelectorAll('#hud button');
  hb = document.querySelectorAll('#hud button:not(#bSnd):not(#bGrid)');
  hb[0].onclick = function (e) { e.stopPropagation(); prev(); }; hb[1].onclick = function (e) { e.stopPropagation(); next(); }; hb[2].onclick = function (e) { e.stopPropagation(); full(); };

  // ================= TODOS OS SLIDES (grade de miniaturas) =================
  // botão no HUD, tecla G ou clique no contador; clicar numa miniatura entra no slide já montado (todas as etapas)
  var OV = (function () {
    var el = null, grid = null, api = { open: false };
    function labOf(i) { var n = 0, off = 0; for (var j = 0; j <= i; j++) { if (j > 0 && S[j].hasAttribute('data-cont')) off += steps(S[j - 1]) + 1; else { n++; off = 0; } } return (n < 10 ? '0' : '') + n + (off ? '.' + off : ''); }
    function thumb(i) {
      var src = S[i], c = src.cloneNode(true), ns = steps(src);
      c.classList.remove('leaving', 'rst'); c.classList.add('on');
      c.setAttribute('data-stepn', ns); c.removeAttribute('data-hook');
      c.querySelectorAll('[data-step]').forEach(function (x) { x.classList.add('shown'); x.classList.remove('hid'); });
      c.querySelectorAll('iframe,script').forEach(function (x) { x.remove(); });
      c.querySelectorAll('[id]').forEach(function (x) { x.removeAttribute('id'); });
      c.querySelectorAll('.on.mm-pop').forEach(function (x) { x.classList.remove('on'); });
      var card = document.createElement('button'); card.className = 'ov-c' + (i === cur ? ' cur' : '');
      card.setAttribute('data-bg', src.getAttribute('data-bg') || 'light');
      var box = document.createElement('div'); box.className = 'ov-t';
      var sc = document.createElement('div'); sc.className = 'ov-sc'; sc.appendChild(c); box.appendChild(sc);
      var lb = document.createElement('span'); lb.className = 'ov-l'; lb.textContent = labOf(i);
      card.appendChild(box); card.appendChild(lb);
      card.addEventListener('click', function (ev) { ev.stopPropagation(); api.close(); jump(i); });
      return card;
    }
    function size() { if (!grid || !grid.firstChild) return; var w = grid.firstChild.querySelector('.ov-t').clientWidth; grid.style.setProperty('--k', w / 1920); }
    api.show = function () {
      if (!el) {
        el = document.createElement('div'); el.id = 'ovw';
        el.innerHTML = '<div class="ov-h"><b>Todos os slides</b><span>G ou Esc para fechar</span><button class="ov-x" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="ov-g"></div>';
        document.body.appendChild(el); grid = el.querySelector('.ov-g');
        el.querySelector('.ov-x').addEventListener('click', function (ev) { ev.stopPropagation(); api.close(); });
        el.addEventListener('click', function (ev) { ev.stopPropagation(); if (ev.target === el) api.close(); });
        addEventListener('resize', size);
      }
      grid.innerHTML = ''; for (var i = 0; i < N; i++) grid.appendChild(thumb(i));
      api.open = true; el.classList.add('on'); size();
      var c = grid.querySelector('.cur'); if (c) c.scrollIntoView({ block: 'center' });
    };
    api.close = function () { if (!el) return; api.open = false; el.classList.remove('on'); setTimeout(function () { if (!api.open) grid.innerHTML = ''; }, 400); };
    return api;
  })();
  // entra no slide com todas as etapas já montadas, sem esperar as animações
  function jump(i) {
    var st = steps(S[i]), willSettle = st > 0 && i !== cur;
    if (i === cur) { step = st; paint(); } else go(i, st);
    if (!willSettle && !reduce) settle(S[cur]);
  }
  document.getElementById('bGrid').onclick = function (e) { e.stopPropagation(); OV.open ? OV.close() : OV.show(); };
  var pgn = document.querySelector('.pgn'); if (pgn) { pgn.style.cursor = 'pointer'; pgn.addEventListener('click', function (e) { e.stopPropagation(); OV.show(); }); }
  DECK.overview = function () { OV.show(); };

  // ================= EFEITOS =================
  var FX = (function () {
    var running = null, raf = 0, mx = 0, my = 0;
    
    var lib = {
      // corredor de luz: lâminas verticais brilhantes nas bordas, centro escuro
      corridor: function (cv) {
        var ctx = cv.getContext('2d'), W, H, glow = document.createElement('canvas'), g = glow.getContext('2d'), n;
        var t0 = performance.now(), born = t0 + 350;
        function setup() { var d = deckSize(); W = cv.width = d[0]; H = cv.height = d[1]; glow.width = W / 4; glow.height = H / 4; n = Math.round(W / 17); }
        setup();
        return function (now) {
          var d = deckSize(); if (d[0] !== W || d[1] !== H) setup();
          var t = (now - t0) / 1000, intro = reduce ? 1 : Math.max(0, Math.min(1, (now - born) / 2600)), ei = 1 - Math.pow(1 - intro, 3);
          ctx.fillStyle = '#060607'; ctx.fillRect(0, 0, W, H);
          var px = mx * 26, py = my * 14;
          for (var i = 0; i < n; i++) {
            var u = (i + .5) / n * 2 - 1, x0 = W / 2 + u * W / 2, dist = Math.abs(x0 - W / 2);
            var a = Math.min(1, dist / 960), edge = dist / (W / 2);          // a: distância do centro (escala 16:9)
            var reveal = Math.max(0, Math.min(1, (ei * 1.35 - (1 - edge)) * 3));
            if (reveal <= 0) continue;
            var b = Math.pow(Math.max(0, (a - .16) / .84), 1.5) * reveal;
            b *= .78 + .22 * Math.sin(t * .9 - i * .28) * Math.sin(t * .37 + i * .11);
            var x = x0 + Math.sign(u) * 38 * a * a + px * a;
            var grow = 1 - Math.pow(1 - reveal, 3);
            var w = 5 + a * 11, h = Math.min(H * 1.04, 1080 * (.42 + .62 * Math.pow(a, 1.25)) + (H - 1080) * a) * (.08 + .92 * grow), y = H / 2 - h / 2 + py * a;
            var gr = ctx.createLinearGradient(0, y, 0, y + h);
            gr.addColorStop(0, 'rgba(249,134,86,0)');
            gr.addColorStop(.28, 'rgba(252,160,118,' + (b * .55) + ')');
            gr.addColorStop(.5, 'rgba(255,214,192,' + (b * .95) + ')');
            gr.addColorStop(.72, 'rgba(249,134,86,' + (b * .5) + ')');
            gr.addColorStop(1, 'rgba(224,104,58,0)');
            ctx.fillStyle = gr; ctx.fillRect(x - w / 2, y, w * .55, h);
            ctx.fillStyle = 'rgba(8,8,10,' + (.55 + .3 * (1 - b)) + ')'; ctx.fillRect(x + w * .05, y, w * .5, h);
          }
          // brilho (bloom)
          g.clearRect(0, 0, glow.width, glow.height); g.drawImage(cv, 0, 0, glow.width, glow.height);
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .9; ctx.filter = 'blur(16px)'; ctx.drawImage(glow, 0, 0, W, H); ctx.filter = 'blur(60px)'; ctx.globalAlpha = .55; ctx.drawImage(glow, 0, 0, W, H); ctx.restore();
          // vinheta central para leitura do título
          var v = ctx.createRadialGradient(W / 2, H / 2, 80, W / 2, H / 2, 700);
          v.addColorStop(0, 'rgba(6,6,7,.92)'); v.addColorStop(.55, 'rgba(6,6,7,.55)'); v.addColorStop(1, 'rgba(6,6,7,0)');
          ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
          var fl = ctx.createLinearGradient(0, H * .78, 0, H); fl.addColorStop(0, 'rgba(6,6,7,0)'); fl.addColorStop(1, 'rgba(6,6,7,.9)');
          ctx.fillStyle = fl; ctx.fillRect(0, H * .78, W, H * .22);
        };
      }
    };
    return {
      start: function (s) {
        var cv = s.querySelector(':scope > canvas.fx'); if (!cv) return;
        var draw = lib[cv.getAttribute('data-fx')](cv), me = s; if (s.id !== 'bg') running = s;
        (function loop(now) { if (me.id !== 'bg' && running !== me) return; draw(now); if (!reduce) requestAnimationFrame(loop); })(performance.now());
      },
      stop: function (s) { if (running === s) { running = null; cancelAnimationFrame(raf); } }
    };
  })();

  // ================= EFEITOS SONOROS (sintetizados, sem arquivos) =================
  // tique de contador suave enquanto o número corre + "plim" discreto quando um valor fecha.
  var SFX = window.SFX = (function () {
    var ctx = null, on = true, last = 0;
    try { on = localStorage.getItem('xy27-snd') !== 'off'; } catch (er) {}
    function ac() {
      if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); }
      if (ctx.state === 'suspended') ctx.resume().catch(function () {});
      return ctx;
    }
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { addEventListener(ev, function () { if (on) ac(); }, { passive: true }); });
    function blip(f, dur, g, type, at) {
      var c = ac(); if (!c || c.state !== 'running') return;
      var t = c.currentTime + (at || 0), o = c.createOscillator(), a = c.createGain(), lp = c.createBiquadFilter();
      o.type = type || 'triangle'; o.frequency.setValueAtTime(f, t);
      lp.type = 'lowpass'; lp.frequency.value = 3800;
      a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .004); a.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(lp); lp.connect(a); a.connect(c.destination); o.start(t); o.stop(t + dur + .02);
    }
    return {
      get on() { return on; },
      set: function (v) { on = v; try { localStorage.setItem('xy27-snd', v ? 'on' : 'off'); } catch (er) {} if (v) ac(); },
      tick: function () { if (!on) return; var n = performance.now(); if (n - last < 48) return; last = n; blip(1650 + Math.random() * 160, .028, .022, 'triangle'); },
      land: function () { if (!on) return; blip(1046, .22, .03, 'sine'); blip(1568, .3, .016, 'sine', .015); },
      // toque curto e macio; n = 0,1,2… sobe de tom (sensação de "carregando"); n < 0 = toque neutro bem discreto
      tok: function (n) { if (!on) return; var f = n < 0 ? 660 : 523.25 * Math.pow(1.2599, n); blip(f, .12, n < 0 ? .014 : .028, 'sine'); blip(f * 2, .06, n < 0 ? .004 : .008, 'sine'); },
      chime: function () { if (!on) return; blip(784, .5, .035, 'sine'); blip(1175, .6, .025, 'sine', .07); blip(1568, .8, .018, 'sine', .14); }
    };
  })();
  var bSnd = document.getElementById('bSnd');
  if (bSnd) {
    var paintSnd = function () { bSnd.setAttribute('aria-pressed', SFX.on ? 'true' : 'false'); bSnd.classList.toggle('off', !SFX.on); };
    bSnd.onclick = function (ev) { ev.stopPropagation(); SFX.set(!SFX.on); paintSnd(); };
    paintSnd();
  }

  // ================= IDIOMAS =================
  var I = window.I18N || {}, langBox = document.getElementById('lang');
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-t]'));
  nodes.forEach(function (el) { el.setAttribute('data-pt', el.innerHTML); });
  // divide textos em letras/palavras para a animação de entrada (refeito a cada troca de idioma)
  function split(el) {
    var mode = el.getAttribute('data-split'), k = 0;
    function wrapText(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var parts = mode === 'words' ? n.textContent.split(/(\s+)/) : Array.from(n.textContent);
          var frag = document.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            if (mode === 'words' && /[\u3000-\u9fff\uf900-\ufaff]/.test(p)) { Array.from(p).forEach(function (c) { var s2 = document.createElement('span'); s2.className = 'ch'; s2.style.setProperty('--k', k++); s2.textContent = c; frag.appendChild(s2); }); return; }
            var s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--k', k++); s.textContent = p; frag.appendChild(s);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1 && !n.classList.contains('ch')) wrapText(n);
      });
    }
    wrapText(el);
    // degradê contínuo por letra (cada letra recebe o trecho certo do degradê da palavra)
    el.querySelectorAll('.grad').forEach(function (g) {
      var w = g.offsetWidth, x0 = g.offsetLeft;
      g.querySelectorAll('.ch').forEach(function (c) { c.classList.add('gch'); c.style.backgroundSize = w + 'px 100%'; c.style.backgroundPosition = -(c.offsetLeft - x0) + 'px 0'; });
    });
  }
  function resplit() { document.querySelectorAll('[data-split]').forEach(split); }
  function setLang(l) {
    if (!I[l] && l !== 'pt') l = 'pt';
    nodes.forEach(function (el) { var k = el.getAttribute('data-t'); el.innerHTML = (l !== 'pt' && I[l][k]) || el.getAttribute('data-pt'); });
    root.setAttribute('lang', (I._html_lang || {})[l] || 'pt-BR'); root.setAttribute('data-lang', l);
    if (langBox) langBox.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === l ? 'true' : 'false'); });
    try { localStorage.setItem('xy27-lang', l); } catch (e) {}
    resplit();
  }
  if (langBox) {
    // Regra: aberta por padrão só no slide 1. Nos demais, fica recolhida no idioma atual;
    // se abrir (entrada da página ou clique), fecha sozinha depois de um tempinho.
    var minT = 0;
    function autoClose(ms) { clearTimeout(minT); if (cur !== 0) minT = setTimeout(function () { langMin(true); }, ms); }
    window.langMin = function (on) {
      if (!langBox.classList.contains('ready')) langBox.classList.add('ready');
      clearTimeout(minT); langBox.classList.toggle('min', on);
    };
    window.langForSlide = function () { if (cur === 0) langMin(false); else langMin(true); };
    langBox.addEventListener('click', function (e) {
      e.stopPropagation();
      if (!langBox.classList.contains('ready')) langBox.classList.add('ready');
      if (langBox.classList.contains('min')) { langMin(false); autoClose(4500); return; }   // fechada: clique abre (e fecha sozinha)
      var b = e.target.closest('button'); if (!b) return;
      setLang(b.getAttribute('data-lang'));
      if (cur !== 0) autoClose(650);                                                       // escolheu: fecha (fora do slide 1)
    });
    langBox.addEventListener('mouseenter', function () { if (!langBox.classList.contains('min')) clearTimeout(minT); });
    langBox.addEventListener('mouseleave', function () { if (!langBox.classList.contains('min') && langBox.classList.contains('ready')) autoClose(2500); });
    setTimeout(function () { langBox.classList.add('ready'); autoClose(900); }, 3300);       // aberta direto num slide do meio: mostra e fecha
    ['mousedown', 'touchstart', 'touchend'].forEach(function (ev) { langBox.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true }); });
  }
  var saved = null; try { saved = localStorage.getItem('xy27-lang'); } catch (e) {}
  var qs = (location.search.match(/lang=(\w+)/) || [])[1];
  setLang(qs || saved || 'pt');
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setLang(root.getAttribute('data-lang')); });
  setTimeout(function () { root.classList.add('booted'); }, 4900);
  window.DECK.lang = setLang;

  // ================= CONTADOR ROLANTE (odômetro contínuo) =================
  // Começa em "0"; casas e pontos surgem conforme o valor cresce. Cada coluna gira pelo valor
  // contínuo da sua casa decimal (unidades rápidas, milhões lentos), com desfoque de movimento.
  var RC = [];
  function rcBuild(el) {
    var to = +el.getAttribute('data-to'), P = String(to).length, html = '';
    for (var p = P - 1; p >= 0; p--) {
      var strip = ''; for (var n = 0; n <= 10; n++) strip += '<i>' + (n % 10) + '</i>';
      html += '<span class="rc-col" data-p="' + p + '"><span class="rc-strip">' + strip + '</span></span>';
      if (p > 0 && p % 3 === 0) html += '<span class="rc-sep" data-p="' + p + '">.</span>';
    }
    el.innerHTML = html;
    var cols = el.querySelectorAll('.rc-col'), seps = el.querySelectorAll('.rc-sep');
    // largura de cada coluna = largura do seu dígito final; degradê contínuo calculado no layout final
    var probe = document.createElement('span'); probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font:inherit;letter-spacing:inherit';
    el.appendChild(probe);
    var tos = String(to), widths = [], x = 0, xs = [];
    function wOf(t) { probe.textContent = t; return probe.getBoundingClientRect().width / (window.deckScale || 1); }
    var em = parseFloat(getComputedStyle(el).fontSize), ls = -.035 * em, k = 0;
    Array.prototype.forEach.call(el.children, function (c) {
      if (c === probe) return;
      if (c.classList.contains('rc-col')) { var w = wOf(tos[k++]); c.style.setProperty('--w', w + 'px'); xs.push([c, x]); x += w + ls; }
      else { x += wOf('.'); }
    });
    el.removeChild(probe);
    xs.forEach(function (a) { a[0].style.setProperty('--gw', x + 'px'); a[0].style.setProperty('--gx', -a[1] + 'px'); });
    return { el: el, to: to, cols: cols, seps: seps, last: [], raf: 0 };
  }
  function rcSet(r, v) {
    var ih = parseFloat(getComputedStyle(r.cols[0]).height);
    Array.prototype.forEach.call(r.cols, function (c, i) {
      var p = +c.getAttribute('data-p'), d = (v / Math.pow(10, p)) % 10;
      c.classList.toggle('on', p === 0 || v >= .9 * Math.pow(10, p));
      var s = c.firstChild; s.style.transform = 'translateY(' + (-d * ih) + 'px)';
      var sp = Math.abs(d - (r.last[i] == null ? d : r.last[i])); if (sp > 5) sp = 10 - sp; r.last[i] = d;
      s.style.filter = sp > .02 ? 'blur(' + Math.min(9, sp * 16).toFixed(1) + 'px)' : 'none';
    });
    Array.prototype.forEach.call(r.seps, function (s) { s.classList.toggle('on', v >= .9 * Math.pow(10, +s.getAttribute('data-p'))); });
  }
  function rcRun(r) {
    cancelAnimationFrame(r.raf); r.last = []; r.el.parentNode.classList.remove('done');
    if (reduce) { rcSet(r, r.to); r.el.parentNode.classList.add('done'); return; }
    rcSet(r, 0);
    var dur = 3400, t0 = performance.now() + 550, mag = Math.log10(r.to + 1);
    (function tick(now) {
      var t = Math.max(0, Math.min(1, (now - t0) / dur));
      // cresce por ordem de grandeza (0 → dezenas → … → milhões): cada casa nova surge em sequência
      var e2 = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      rcSet(r, t === 1 ? r.to : Math.min(r.to, Math.pow(10, mag * e2) - 1));
      if (t < 1) r.raf = requestAnimationFrame(tick); else { rcSet(r, r.to); r.el.parentNode.classList.add('done'); }
    })(performance.now());
  }
  function rcInit() { RC = Array.prototype.map.call(document.querySelectorAll('.rc'), rcBuild); }
  window.rcPlay = function (slide) { RC.forEach(function (r) { if (slide.contains(r.el)) rcRun(r); }); };
  rcInit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { rcInit(); if (S[cur]) rcPlay(S[cur]); });

  FX.start(document.getElementById('bg'));
  var h = parseInt(location.hash.slice(1), 10);
  go(h > 0 && h <= N ? h - 1 : 0, 0);
})();
