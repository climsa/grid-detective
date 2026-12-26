// Uji headless efek suara (src/js/audio.js). Jalankan: node tools/check-suara.js
// (butuh playwright-core + Chrome; CHROME_PATH=/jalur/chrome). Tidak ada di `npm test`. Exit 1 bila gagal.
'use strict';
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const url = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
let bad = 0;
const T = (name, ok, info) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'GAGAL'} ${name}${!ok && info !== undefined ? ' ' + JSON.stringify(info) : ''}`); };

(async () => {
  const browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--no-sandbox'] });
  const errs = [];
  const pg = await (await browser.newContext({ viewport: { width: 390, height: 800 } })).newPage(); pg.on('pageerror', (e) => errs.push(e.message));
  await pg.goto(url);

  // tiap efek dirender tanpa speaker: terdengar, tidak pecah, dan sunyi di akhir
  const r = await pg.evaluate(async () => {
    const out = {};
    for (const n of Object.keys(SFX)) {
      const c = new OfflineAudioContext(1, 44100 * 2, 44100); sfxNotes(c, n, 1);
      const d = (await c.startRendering()).getChannelData(0); let peak = 0, end = 0;
      d.forEach((v, i) => { const a = Math.abs(v); if (a > peak) peak = a; if (a > 0.001) end = i / 44100; }); out[n] = { peak, end };
    }
    return out;
  });
  T('empat efek', Object.keys(r).join() === 'ketuk,benar,salah,selesai', r);
  for (const [n, v] of Object.entries(r)) T(`efek ${n}: terdengar dan tidak pecah`, v.peak > 0.1 && v.peak < 0.98 && v.end < 1.3, v);

  T('belum ada suara sebelum disentuh', await pg.evaluate(() => AUDIO.ctx === null));
  // catat efek yang benar-benar sampai ke pemutar
  await pg.evaluate(() => { window.log = []; const f = sfxNotes; sfxNotes = (c, n, v) => { log.push(n); f(c, n, v); }; setWelcomed(); });
  const took = async (act) => { await pg.waitForTimeout(90); await pg.evaluate(() => { log.length = 0; }); await act(); await pg.waitForTimeout(120); return (await pg.evaluate(() => log)).join(); };
  const is = async (name, act, want) => { const g = await took(act); T(name, g === want, g); };
  await is('ketukan pertama langsung berbunyi', () => pg.click('#menuStart'), 'ketuk');
  await is('Mulai', () => pg.click('#goBtn'), 'ketuk');
  await is('kartu karakter', () => pg.click('#track .pc:not(.victim)'), 'ketuk');
  await is('mengetuk latar: sunyi', () => pg.click('#timer'), '');
  const solve = (wrong) => pg.evaluate((wrong) => { S.pos = JSON.parse(JSON.stringify(S.sol.pos)); if (wrong) { const [a, b] = Object.keys(S.pos); [S.pos[a], S.pos[b]] = [S.pos[b], S.pos[a]]; } renderAll(); }, wrong);
  await solve(true); await is('selidiki, belum tepat: salah', () => pg.click('#checkBtn'), 'salah');
  await solve(false); await is('selidiki, tepat: benar', () => pg.click('#checkBtn'), 'benar');
  const who = (ok) => pg.evaluate((ok) => document.querySelector(`.suspects [data-id="${ok ? S.sol.murderer : S.lv.people.find((p) => !p.victim && p.id !== S.sol.murderer).id}"]`).click(), ok);
  await pg.waitForSelector('.suspects'); await is('salah tuduh: salah', () => who(false), 'salah');
  await pg.click('#again'); await is('pelaku tepat: selesai', () => who(true), 'selesai');
  await pg.click('#listBtn'); await pg.evaluate(() => openSettings('menu'));

  T('kartu Audio tampil, baris musik tidak', await pg.isVisible('#sw-sfxOn') && !(await pg.isVisible('#sw-musicOn')));
  await is('dimatikan: sunyi', () => pg.click('#sw-sfxOn'), '');
  await is('tombol lain juga sunyi', () => pg.click('[data-ts="large"]'), '');
  await is('dinyalakan: berbunyi', () => pg.click('#sw-sfxOn'), 'ketuk');
  await is('volume digeser: contoh suara', () => pg.evaluate(() => { const v = $('vol-sfx'); v.value = 40; v.dispatchEvent(new Event('input', { bubbles: true })); v.dispatchEvent(new Event('change', { bubbles: true })); }), 'ketuk');
  T('volume dipakai', await pg.evaluate(() => AUDIO.vol === 0.4));
  await is('volume 0: sunyi', () => pg.evaluate(() => { setSetting('sfxVol', 0); $('setBack').click(); }), '');
  await pg.evaluate(() => { setSetting('sfxVol', 80); }); await pg.evaluate(() => AUDIO.ctx.suspend());
  await is('setelah dijeda browser: berbunyi lagi', () => pg.click('#menuSettings'), 'ketuk');

  // browser tanpa Web Audio: kartu tersembunyi, game tetap jalan
  await pg.addInitScript(() => { delete window.AudioContext; delete window.webkitAudioContext; }); await pg.goto('about:blank'); await pg.goto(url);
  await pg.click('#menuSettings'); T('tanpa Web Audio: kartu tersembunyi, tanpa error', !(await pg.isVisible('#audioCard')));
  T('tanpa error JS', !errs.length, errs);
  await browser.close(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('GAGAL', e.message); process.exit(1); });
