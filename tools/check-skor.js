// Uji headless skor awal per tingkat dan waktu terbaik per tingkat. Jalankan: node tools/check-skor.js
// (butuh playwright-core + Chrome; CHROME_PATH=/jalur/chrome; SHOT_DIR opsional). Tidak ada di `npm test`. Exit 1 bila gagal.
'use strict';
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
let bad = 0;
const T = (name, ok, info) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'GAGAL'} ${name}${!ok ? ' ' + JSON.stringify(info) : ''}`); };
(async () => {
  const browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--no-sandbox'] });
  const url = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
  const pg = await browser.newPage({ viewport: { width: 360, height: 640 } });
  const errs = []; pg.on('pageerror', (e) => errs.push(e.message));
  const shot = async (n) => { if (process.env.SHOT_DIR) { await pg.waitForTimeout(300); await pg.screenshot({ path: path.join(process.env.SHOT_DIR, n + '.png') }); } };
  await pg.goto(url);
  // progres versi lama: skor 1500 di kasus Mudah, waktu tanpa tingkat
  await pg.evaluate(() => { localStorage.setItem('dgrid:progress', JSON.stringify({ v: 1, cases: { 'vila-kenanga': { solved: true, best: 61, score: 1500 } }, last: 'vila-kenanga' })); });
  await pg.goto('about:blank'); await pg.goto(url);

  const codes = await pg.evaluate(() => {
    const o = {}; for (let c = 100000; !(o[1] && o[2] && o[3]); c++) { const g = generateCase(LEVELS[0], c); const l = measure({ ...LEVELS[0], people: g.people }).level; o[l] = o[l] || c; } return o;
  });
  for (const [l, base] of [[1, 1000], [2, 1500], [3, 2000]]) {
    const r = await pg.evaluate((c) => { startLevel(0, c, true); go('game', true); startPlay(); const o = { score: S.score, bar: $('score').textContent }; penalize(50); o.after = S.score; return o; }, codes[l]);
    T(`tingkat ${l}: skor awal ${base}, penalti tetap`, r.score === base && r.bar.replace('.', '') === String(base) && r.after === base - 50, r);
  }
  // selesaikan kasus 1 dengan waktu tertentu (detik); kembalikan teks hasil dan data tersimpan
  const win = (code, secs) => pg.evaluate(([c, s]) => {
    closeModal(); startLevel(0, c, true); go('game', true); startPlay(); S.pos = JSON.parse(JSON.stringify(S.sol.pos)); S.t0 = null; S.ms = s * 1000; verdict(S.sol.murderer);
    return { text: $('bestTime').textContent, rec: loadProg().cases['vila-kenanga'] };
  }, [code, secs]);
  let r = await win(codes[1], 200);
  T('pertama di Mudah: waktu lama tanpa tingkat tidak dibandingkan', r.text === 'Waktu terbaik: 03:20 (tingkat Mudah)', r);
  T('skor lama 1.500 dan waktu lama tetap disimpan', r.rec.score === 1500 && r.rec.best === 61, r);
  r = await win(codes[3], 500);
  T('Sulit dicatat terpisah dari Mudah', r.text === 'Waktu terbaik: 08:20 (tingkat Sulit)' && r.rec.times[1] === 200 && r.rec.times[3] === 500, r);
  T('skor Sulit yang lebih tinggi menggantikan', r.rec.score === 2000, r);
  r = await win(codes[1], 150);
  T('lebih cepat di Mudah: rekor baru, Sulit tetap', r.text === 'Rekor waktu baru! Sebelumnya 03:20 (tingkat Mudah)' && r.rec.times[1] === 150 && r.rec.times[3] === 500, r);
  await shot('skor-hasil');
  r = await win(codes[1], 400);
  T('lebih lambat: rekor tidak berubah', r.text === 'Waktu terbaik: 02:30 (tingkat Mudah)' && r.rec.times[1] === 150 && r.rec.score === 2000, r);
  await pg.reload();
  await pg.evaluate(() => go('levels'));
  const card = await pg.locator('#levelList .lv').first().textContent();
  T('kartu: skor tertinggi dan waktu tingkat yang tertulis di kartu, juga setelah muat ulang', card.includes('Skor 2.000') && card.includes('Waktu 02:30') && card.includes('Mudah'), card);
  T('kartu tidak melebar di 360 px', await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await shot('skor-daftar');

  // permainan tersimpan dari versi lama: skor awal 1500 di susunan Mudah tetap bisa dilanjutkan
  r = await pg.evaluate((c) => {
    startLevel(1, undefined, true); const lv = LEVELS[0], g = generateCase(lv, c), full = { ...lv, people: g.people }, id = full.people[0].id;
    store.set('games', { v: 1, games: { 'vila-kenanga': { sig: gameSig(full), code: c, pos: { [id]: g.sol.pos[id] }, marks: [], notes: {}, hints: 1, hint: null, score: 1450, wrong: 0, ms: 5000 } } });
    startLevel(0); return { resume: !!$('resumeBtn'), score: S.score, placed: Object.keys(S.pos).length };
  }, codes[1]);
  T('permainan tersimpan versi lama (skor 1.450 di Mudah) tetap bisa dilanjutkan', r.resume && r.score === 1450 && r.placed === 1, r);
  T('tanpa error JS', !errs.length, errs);
  await browser.close();
  console.log(bad ? `${bad} gagal.` : 'Semua lulus.');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
