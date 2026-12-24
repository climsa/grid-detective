// Uji headless alibi (tuduhan salah) dan rahasia pelaku (kasus selesai) di semua kasus. Jalankan: node tools/check-cerita.js
// (butuh playwright-core + Chrome; CHROME_PATH=/jalur/chrome; SHOT_DIR opsional). Tidak ada di `npm test`. Exit 1 bila gagal.
'use strict';
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');

let bad = 0;
const T = (name, ok, info) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'GAGAL'} ${name}${!ok ? ' ' + JSON.stringify(info) : ''}`); };
(async () => {
  const browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--no-sandbox'] });
  const pg = await browser.newPage({ viewport: { width: 360, height: 640 } });
  const errs = []; pg.on('pageerror', (e) => errs.push(e.message));
  await pg.goto(pathToFileURL(path.join(__dirname, '..', 'index.html')).href);
  const shot = (n) => process.env.SHOT_DIR && pg.screenshot({ path: path.join(process.env.SHOT_DIR, n + '.png') });
  for (const random of [false, true]) {
    const r = await pg.evaluate((rnd) => {
      welcomed = true; SET.random = rnd; go('game', true);
      const out = { wrong: 0, solved: 0, bad: [] }, cap = (s) => s[0].toUpperCase() + s.slice(1);
      const wide = () => $('sheet').scrollWidth > $('sheet').clientWidth + 1;
      LEVELS.forEach((lv, i) => {
        startLevel(i, rnd ? 100000 + i * 7919 : undefined, true); startPlay(); S.pos = JSON.parse(JSON.stringify(S.sol.pos));
        const all = S.lv.people.filter((p) => !p.victim), m = S.sol.murderer;
        for (const p of all.filter((x) => x.id !== m)) {
          verdict(p.id); out.wrong++;
          const box = $('sheet').querySelector('.story'), t = $('sheet').textContent, w = p.story && `Alibi ${p.name}, sebelum kejadian: ${cap(p.story.alibi)}`;
          if ((w ? !box || box.textContent !== w : !!box) || /undefined|null/.test(t) || wide()) out.bad.push([lv.id, p.id, t]);
          if (all.some((x) => x.story && t.includes(cap(x.story.rahasia)))) out.bad.push([lv.id, p.id, 'rahasia bocor saat tuduhan salah']);
        }
        const p = all.find((x) => x.id === m); verdict(m); out.solved++;
        const box = $('sheet').querySelector('.story'), t = $('sheet').textContent, w = p.story && `Rahasia ${p.name}: ${cap(p.story.rahasia)}`;
        if ((w ? !box || box.textContent !== w : !!box) || /undefined|null/.test(t) || wide()) out.bad.push([lv.id, m, t]);
      });
      return out;
    }, random);
    T(`${random ? 'mode acak' : 'clue tetap'}: ${r.wrong} tuduhan salah dan ${r.solved} kasus selesai menampilkan teks yang benar`, !r.bad.length, r.bad.slice(0, 5));
  }
  await pg.evaluate(() => { SET.random = false; startLevel(2, undefined, true); startPlay(); S.pos = JSON.parse(JSON.stringify(S.sol.pos)); renderAll(); verdict('rina'); });
  await pg.waitForTimeout(300); await shot('alibi');
  await pg.evaluate(() => verdict(S.sol.murderer)); await pg.waitForTimeout(300); await shot('rahasia');
  T('tanpa error JS', !errs.length, errs);
  await browser.close();
  console.log(bad ? `${bad} gagal.` : 'Semua lulus.');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
