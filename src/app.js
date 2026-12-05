(function () {
  var root = document.documentElement;
  var deck = document.getElementById('deck');
  var all = Array.prototype.slice.call(deck.querySelectorAll('.slide'));
  var slides = [], total = 0, cur = -1, fmt = '';
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function setList() {
    var keepId = slides[cur] ? slides[cur].id.replace(/[bd]$/, '') : null;
    if (slides[cur]) slides[cur].classList.remove('active');
    slides = all.filter(function (s) { var f = s.getAttribute('data-fmt'); return !f || f === fmt; });
    total = slides.length; cur = -1;
    all.forEach(function (s) { s.querySelectorAll('.pg').forEach(function (p) { var n = +p.getAttribute('data-' + fmt); if (n) p.innerHTML = '<b>' + pad(n) + '</b> / ' + total; }); });
    deck.querySelectorAll('.pgref').forEach(function (r) { r.textContent = r.getAttribute('data-' + fmt); });
    return keepId;
  }
  var prog = document.getElementById('prog'), cnt = document.getElementById('cnt');
  var menu = document.getElementById('menu'), ui = document.getElementById('ui'), wipe = document.getElementById('wipe');
  var bMotion = document.getElementById('bMotion');
  var COLORS = { core: '#FF914D', fin: '#36D399', org: '#F5C451', ope: '#A78BFA', est: '#60A5FA', tec: '#BFC7D5' };

  // ----- preferência de movimento -----
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  try { var saved = localStorage.getItem('xy27-motion'); if (saved) reduce = saved === 'off'; } catch (e) {}
  function applyMotion() {
    root.classList.toggle('anim', !reduce);
    bMotion.setAttribute('aria-pressed', reduce ? 'true' : 'false');
    bMotion.querySelector('.lbl').textContent = reduce ? 'Animações: off' : 'Animações';
  }
  applyMotion();
  bMotion.addEventListener('click', function () { reduce = !reduce; try { localStorage.setItem('xy27-motion', reduce ? 'off' : 'on'); } catch (e) {} applyMotion(); runCounters(slides[cur]); });

  // ordem de revelação
  all.forEach(function (s) {
    var k = 0;
    s.querySelectorAll('.rv').forEach(function (el) { if (!el.style.getPropertyValue('--i')) el.style.setProperty('--i', Math.min(k++, 14)); });
  });

  // ----- formato e escala -----
  function layout() {
    var vw = window.innerWidth, vh = window.innerHeight;
    var nf = vw / vh < 1.05 ? 'm' : 'd';
    if (nf !== fmt) {
      fmt = nf; root.classList.remove('fmt-m', 'fmt-d'); root.classList.add('fmt-' + fmt);
      var keep = setList();
      if (keep) { var j = byId(keep); go(j >= 0 ? j : 0, true); }
    }
    var W = fmt === 'm' ? 1080 : 1920, H = fmt === 'm' ? 1350 : 1080;
    var pad = vw < 700 ? 0 : 24, bar = vw < 700 ? 64 : 0;
    var sc = Math.min((vw - pad * 2) / W, (vh - pad * 2 - bar) / H);
    deck.style.width = W + 'px'; deck.style.height = H + 'px';
    deck.style.transform = 'translate(' + (-W * sc / 2) + 'px,' + (-(H * sc) / 2 - bar / 2) + 'px) scale(' + sc + ')';
  }
  window.addEventListener('resize', layout);

  // ----- contadores -----
  function fmtBR(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function runCounters(s) {
    if (!s) return;
    s.querySelectorAll('.count').forEach(function (el) {
      var to = +el.getAttribute('data-to');
      if (reduce) { el.textContent = fmtBR(to); return; }
      var t0 = null, dur = 1600;
      el.textContent = '0';
      function step(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmtBR(to * e);
        if (p < 1 && slides[cur] === s) requestAnimationFrame(step); else el.textContent = fmtBR(to);
      }
      setTimeout(function () { requestAnimationFrame(step); }, 350);
    });
  }

  // ----- navegação -----
  function go(i, fromHash) {
    i = Math.max(0, Math.min(total - 1, i));
    if (i === cur) return;
    var next = slides[i], prev = slides[cur];
    var chChange = prev && next.getAttribute('data-ch') !== prev.getAttribute('data-ch') && next.classList.contains('opener');
    if (chChange && !reduce) {
      wipe.style.setProperty('--wc', COLORS[next.getAttribute('data-c')] || '#FF914D');
      wipe.classList.remove('go'); void wipe.offsetWidth; wipe.classList.add('go');
      setTimeout(function () { swap(prev, next); }, 300);
    } else swap(prev, next);
    cur = i;
    prog.style.width = ((i + 1) / total * 100) + '%';
    cnt.textContent = (i + 1) + ' / ' + total;
    if (!fromHash) history.replaceState(null, '', '#' + next.id);
    document.title = 'XINGYU 2027 — ' + next.getAttribute('data-title');
  }
  function swap(prev, next) {
    if (prev) prev.classList.remove('active');
    next.classList.add('active');
    runCounters(next);
  }
  function byId(id) {
    for (var i = 0; i < total; i++) if (slides[i].id === id) return i;
    for (i = 0; i < total; i++) if (slides[i].id === id + 'd' || slides[i].id.replace(/[bd]$/, '') === id.replace(/[bd]$/, '')) return i;
    return -1;
  }
  function nextS() { go(cur + 1); } function prevS() { go(cur - 1); }

  document.getElementById('bNext').addEventListener('click', nextS);
  document.getElementById('bPrev').addEventListener('click', prevS);
  document.getElementById('bMenu').addEventListener('click', function () { toggleMenu(true); });
  document.getElementById('bFull').addEventListener('click', toggleFull);
  menu.addEventListener('click', function (e) { if (e.target === menu) toggleMenu(false); });

  function toggleMenu(open) {
    menu.classList.toggle('open', open);
    if (open) { var a = menu.querySelector('a'); a && a.focus(); }
  }
  function toggleFull() {
    var d = document;
    if (!d.fullscreenElement && root.requestFullscreen) root.requestFullscreen().catch(function () {});
    else if (d.exitFullscreen) d.exitFullscreen();
  }

  // links internos (#pNN)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#p"]');
    if (!a) return;
    var idx = byId(a.getAttribute('href').slice(1));
    if (idx >= 0) { e.preventDefault(); toggleMenu(false); go(idx); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key;
    if (menu.classList.contains('open')) { if (k === 'Escape' || k === 'm' || k === 'M') toggleMenu(false); return; }
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === ' ' || k === 'Enter') { e.preventDefault(); nextS(); }
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || k === 'Backspace') { e.preventDefault(); prevS(); }
    else if (k === 'Home') go(0); else if (k === 'End') go(total - 1);
    else if (k === 'm' || k === 'M') toggleMenu(true);
    else if (k === 'f' || k === 'F') toggleFull();
  });

  // toque e gestos
  var sx = 0, sy = 0, st = 0;
  var stage = document.getElementById('stage');
  stage.addEventListener('touchstart', function (e) { var t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) { dx < 0 ? nextS() : prevS(); }
    else if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && Date.now() - st < 300) {
      if (e.target.closest && e.target.closest('a')) return;
      t.clientX > window.innerWidth * .35 ? nextS() : prevS();
    }
  }, { passive: true });
  // roda do mouse (com trava)
  var wl = 0;
  stage.addEventListener('wheel', function (e) { var n = Date.now(); if (n - wl < 650 || Math.abs(e.deltaY) < 25) return; wl = n; e.deltaY > 0 ? nextS() : prevS(); }, { passive: true });

  // interface discreta
  var idleT; function wake() { ui.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(function () { if (!menu.classList.contains('open')) ui.classList.add('idle'); }, 3200); }
  ['mousemove', 'touchstart', 'keydown'].forEach(function (ev) { window.addEventListener(ev, wake, { passive: true }); });

  window.addEventListener('hashchange', function () { var i = byId(location.hash.slice(1)); if (i >= 0) go(i, true); });

  layout();
  var start = byId(location.hash.slice(1));
  go(start >= 0 ? start : 0, true);
  wake();
})();
