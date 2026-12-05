import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import path from 'node:path';
import fs from 'node:fs';

const SRC = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.join(SRC, 'build');
const FINAL = path.resolve(SRC, '..');
const args = process.argv.slice(2);
const only = args.find(a => a.startsWith('--fmt='))?.split('=')[1];
const pdf = args.includes('--pdf');
const shots = args.includes('--shots');
const pick = args.find(a => a.startsWith('--pages='))?.split('=')[1]?.split(',');

const browser = await chromium.launch();
for (const fmt of only ? [only] : ['m', 'd']) {
  const [W, H] = fmt === 'm' ? [1080, 1350] : [1920, 1080];
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(OUT, `print-${fmt}.html`));
  await page.evaluate(() => document.fonts.ready);
  // verificação de estouro
  const issues = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('.slide').forEach(s => {
      const inner = s.querySelector('.inner'); if (!inner) return;
      const ib = inner.getBoundingClientRect(), sb = s.getBoundingClientRect();
      let maxB = 0, maxR = 0, who = '';
      inner.querySelectorAll('*').forEach(el => {
        if (el.closest('svg') && el.tagName !== 'svg') return;
        const st = getComputedStyle(el); if (st.display === 'none' || st.position === 'absolute') return;
        const r = el.getBoundingClientRect(); if (!r.width && !r.height) return;
        if (r.bottom > maxB) { maxB = r.bottom; who = el.className?.baseVal ?? el.className; }
        if (r.right > maxR) maxR = r.right;
      });
      const ob = Math.round(maxB - ib.bottom), orr = Math.round(maxR - ib.right);
      if (ob > 2 || orr > 2) out.push(`${s.id}: overflow bottom ${ob}px right ${orr}px (${String(who).slice(0, 40)})`);
      else out.push(`${s.id}: ok (folga ${Math.round(ib.bottom - maxB)}px)`);
    });
    return out;
  });
  console.log(`--- ${fmt} ---\n` + issues.join('\n'));
  if (shots) {
    const dir = path.join(OUT, `shots-${fmt}`); fs.mkdirSync(dir, { recursive: true });
    const ids = await page.$$eval('.slide', ss => ss.map(s => s.id));
    for (const id of ids) {
      if (pick && !pick.includes(id)) continue;
      await page.locator('#' + id).screenshot({ path: path.join(dir, `${id}.png`) });
    }
  }
  if (pdf) {
    const name = fmt === 'm' ? 'XINGYU 2027 — Reestruturação Empresarial — Mobile.pdf' : 'XINGYU 2027 — Reestruturação Empresarial — Apresentação.pdf';
    await page.emulateMedia({ media: 'print' });
    await page.pdf({ path: path.join(FINAL, name), width: `${W}px`, height: `${H}px`, printBackground: true, preferCSSPageSize: true, outline: true, tagged: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    console.log('PDF:', name, (fs.statSync(path.join(FINAL, name)).size / 1e6).toFixed(2) + ' MB');
  }
  await page.close();
}
await browser.close();
