// Uji headless label tingkat dan pemilihan kode acak. Jalankan: node tools/check-tingkat.js
// (butuh playwright-core + Chrome; CHROME_PATH=/jalur/chrome; SHOT_DIR opsional). Tidak ada di `npm test`. Exit 1 bila gagal.
'use strict';
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
let bad = 0;
const T = (name, ok, info) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'GAGAL'} ${name}${info !== undefined ? ' ' + JSON.stringify(info) : ''}`); };
(async () => {
  const browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--no-sandbox'] });
  const pg = await browser.newPage({ viewport: { width: 360, height: 740 } });
  const errs = []; pg.on('pageerror', (e) => errs.push(e.message));
  await pg.goto(pathToFileURL(path.join(__dirname, '..', 'index.html')).href);
  await pg.evaluate(() => { setWelcomed(); go('levels'); });
  if (process.env.SHOT_DIR) { await pg.waitForTimeout(300); await pg.screenshot({ path: path.join(process.env.SHOT_DIR, 'tingkat.png') }); }
  const tags = () => pg.evaluate(() => [...document.querySelectorAll('#levelList .tier')].map((e) => e.textContent));
  const want = await pg.evaluate(() => MAIN_IDX.map((i) => DIFF_NAME[TIERS[LEVELS[i].id].level]));
  T('mode acak: 40 kartu berlabel sesuai target', JSON.stringify(await tags()) === JSON.stringify(want));
  T('kartu tidak melebar di 360 px', await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await pg.evaluate(() => { SET.random = false; renderLevels(); });
  const fix = await pg.evaluate(() => MAIN_IDX.map((i) => DIFF_NAME[measure(LEVELS[i]).level]));
  T('clue tetap: label sesuai hasil ukur clue tetap', JSON.stringify(await tags()) === JSON.stringify(fix));

  const r = await pg.evaluate(() => {
    SET.random = true; const o = { n: 0, bad: [], ms: [], pool: 0 };
    for (const i of [...MAIN_IDX, ...SPECIAL_IDX]) for (let k = 0; k < 5; k++) {
      const t0 = performance.now(); startLevel(i, undefined, true); o.ms.push(performance.now() - t0); o.n++;
      const t = TIERS[S.lv.id]; if (measure(S.lv).level !== t.level || !$('sheet').textContent.includes('tingkat ' + DIFF_NAME[t.level])) o.bad.push([S.lv.id, S.code]);
      if (t.codes.includes(S.code)) o.pool++;
    }
    o.ms.sort((a, b) => a - b); return { ...o, ms: { p50: Math.round(o.ms[o.ms.length >> 1]), max: Math.round(o.ms[o.ms.length - 1]) } };
  });
  T('mode acak: setiap permainan baru sesuai target, intro menulis tingkatnya', !r.bad.length, r);
  const slow = await pg.evaluate(() => { const D = Date.now; let t = D(); Date.now = () => (t += 1000); const o = MAIN_IDX.map((i) => { const x = pickCase(i); return measure({ ...LEVELS[i], people: x.g.people }).level === TIERS[LEVELS[i].id].level; }); Date.now = D; return o.every(Boolean); });
  T('perangkat sangat lambat: kode cadangan tetap sesuai target', slow);
  const old = await pg.evaluate(() => MAIN_IDX.every((i) => [100000, 123456, 999999].every((c) => { startLevel(i, c); const g = generateCase(LEVELS[i], c); return S.code === c && JSON.stringify(S.lv.people) === JSON.stringify(g.people) && $('sheet').textContent.includes('tingkat ' + DIFF_NAME[measure(S.lv).level]); })));
  T('kode dari teman dipakai apa adanya, dengan tingkat sebenarnya', old);
  T('tanpa error JS', !errs.length, errs);
  await browser.close();
  console.log(bad ? `${bad} gagal.` : 'Semua lulus.');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
