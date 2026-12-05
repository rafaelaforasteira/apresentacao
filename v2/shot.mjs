import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const n = process.argv[2] || '1', wait = +(process.argv[3] || 3500);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('file:///home/user/xingyu-2027/' + encodeURIComponent('XINGYU 2027 — Apresentação V2.html') + '#' + n);
await p.mouse.move(1100, 500); await p.waitForTimeout(wait);
const st = +(process.argv[4] || 0); for (let i = 0; i < st; i++) { await p.keyboard.press('ArrowRight'); await p.waitForTimeout(1100); }
await p.screenshot({ path: `/home/user/xingyu-2027/v2/preview-s${String(n).padStart(2, '0')}${st ? '-' + st : ''}.png` });
console.log('erros:', errs.length ? errs : 'nenhum'); await b.close();
