// Uji headless cadangan progres (Simpan & Pulihkan di Pengaturan). Jalankan: node tools/check-cadangan.js
// (butuh playwright-core + Chrome; CHROME_PATH=/jalur/chrome). Tidak ada di `npm test`. Exit 1 bila gagal.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const url = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
let bad = 0;
const T = (name, ok, info) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'GAGAL'} ${name}${!ok && info !== undefined ? ' ' + JSON.stringify(info) : ''}`); };

(async () => {
  const browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--no-sandbox'] });
  const errs = [];
  const open = async (opt = {}) => {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, acceptDownloads: true, ...opt });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message)); await pg.goto(url); return pg;
  };
  const data = (pg) => pg.evaluate(() => ({ p: loadProg(), g: loadGames() }));
  const importText = async (pg, t) => { await pg.click('#importBtn'); await pg.fill('#buText', t); await pg.click('#buApply'); };

  // perangkat A: satu kasus selesai + satu permainan berjalan
  const a = await open();
  const ids = await a.evaluate(() => {
    setWelcomed();
    const P = loadProg(); P.cases[LEVELS[0].id] = { solved: true, best: 0, score: 1200, times: { 1: 65 } }; saveProg(P);
    startLevel(1); $('goBtn').click();
    const p = S.lv.people.find((x) => !x.victim); S.pos[p.id] = S.sol.pos[p.id].slice(); S.dirty = true; saveGame();
    openSettings('menu'); return LEVELS.map((l) => l.id);
  });
  const A = await data(a);
  T('persiapan: ada progres dan permainan', !!A.p.cases[ids[0]] && !!A.g[ids[1]], A);
  await a.click('#exportBtn');
  const [dl] = await Promise.all([a.waitForEvent('download'), a.click('#buFile')]);
  const text = fs.readFileSync(await dl.path(), 'utf8');
  T('berkas bernama tanggal', /^detektif-grid-\d{4}-\d\d-\d\d\.json$/.test(dl.suggestedFilename()), dl.suggestedFilename());
  T('isi berkas = teks di layar', text === await a.inputValue('#buText'));
  T('muat di layar 360 px', await a.evaluate(() => document.documentElement.scrollWidth <= innerWidth && $('sheet').scrollWidth <= $('sheet').clientWidth));

  // perangkat B kosong: pilih berkas
  const b = await open();
  await b.click('#menuSettings'); await b.click('#importBtn');
  await b.setInputFiles('#buInput', { name: 'x.json', mimeType: 'application/json', buffer: Buffer.from(text) });
  await b.waitForSelector('#buDone');
  T('pulih dari berkas: data sama', JSON.stringify(await data(b)) === JSON.stringify(A), await data(b));
  T('ringkasan', /1 kasus diperbarui\. 1 permainan/.test(await b.textContent('#buDone')), await b.textContent('#buDone'));
  await b.click('#mClose'); await b.reload();
  await b.evaluate((i) => playCase(i, 'menu'), 1);
  T('permainan bisa dilanjutkan', await b.evaluate((g) => S.code === g.code && JSON.stringify(S.pos) === JSON.stringify(g.pos) && !!$('contBtn') | /Lanjutkan/.test($('sheet').textContent), A.g[ids[1]]));

  // tempel teks, diulang: tidak ada yang berubah
  const c = await open(); await c.click('#menuSettings'); await importText(c, 'Ini cadangannya:\n' + text);
  T('pulih dari teks', JSON.stringify(await data(c)) === JSON.stringify(A)); await c.click('#mClose');
  await importText(c, text); T('diulang: sudah ada', /sudah ada/.test(await c.textContent('#buDone')), await c.textContent('#buDone')); await c.click('#mClose');

  // salah: pesan tampil, data utuh
  for (const [t, re] of [['', /dulu/], ['halo', /bukan cadangan/i], [text.replace('"v":1', '"v":7'), /versi/]]) {
    await importText(c, t);
    T(`ditolak ${JSON.stringify(t.slice(0, 12))}`, re.test(await c.textContent('#buErr')) && JSON.stringify(await data(c)) === JSON.stringify(A), await c.textContent('#buErr'));
    await c.click('#mClose');
  }
  // permainan rusak atau dari denah lain dibuang; progresnya tetap masuk
  const d = await open(); await d.click('#menuSettings');
  const j = JSON.parse(text); j.games.games[ids[1]].sig = 'zzz'; j.games.games[ids[2]] = { code: 123456, sig: '<img src=x onerror=alert(1)>' };
  await importText(d, JSON.stringify(j));
  const D = await data(d);
  T('permainan tidak cocok dibuang', !Object.keys(D.g).length && D.p.cases[ids[0]].score === 1200, D);
  // kasus yang sedang terbuka tanpa langkah tidak menimpa permainan hasil impor
  const e = await open();
  await e.evaluate(() => { setWelcomed(); playCase(1, 'menu'); $('goBtn').click(); openSettings('game'); }); await importText(e, text); await e.click('#mClose'); await e.click('#setBack');
  T('kasus terbuka tidak menimpa impor', JSON.stringify((await data(e)).g) === JSON.stringify(A.g));
  // penyimpanan ditolak browser: dilaporkan, bukan dianggap berhasil
  const f = await open(); await f.click('#menuSettings'); await f.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('penuh'); }; }); await importText(f, text);
  T('penyimpanan penuh dilaporkan', /tidak bisa disimpan/.test(await f.textContent('#buErr')));
  T('kartu Aplikasi tersembunyi di file://', await f.evaluate(() => $('appCard').hidden));
  T('tanpa error JS', !errs.length, errs);
  await browser.close(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('GAGAL', e.message); process.exit(1); });
