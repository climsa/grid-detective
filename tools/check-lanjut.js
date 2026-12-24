// Uji headless simpan & lanjutkan permainan serta jeda waktu. Jalankan: node tools/check-lanjut.js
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
  const fresh = async (hash = '') => {
    const pg = await (await browser.newContext({ viewport: { width: 390, height: 800 } })).newPage();
    pg.on('pageerror', (e) => errs.push(e.message));
    await pg.clock.install({ time: new Date('2026-01-01T00:00:00Z') }); // waktu palsu: tanpa menunggu sungguhan
    // pemain lama: tanpa sambutan. Ditulis dari halaman, bukan addInitScript: di file:// skrip awal yang menulis localStorage
    // kadang membuat isi localStorage hilang saat muat ulang (efek alat tes; tidak terjadi tanpa skrip awal).
    await pg.goto(url); await pg.evaluate(() => setWelcomed()); await pg.goto('about:blank');
    await pg.goto(url + hash);
    return pg;
  };
  const st = (pg) => pg.evaluate(() => ({ id: S.lv.id, code: S.code, pos: S.pos, marks: [...S.marks], notes: S.notes, hints: S.hints, hint: S.hint || null, score: S.score }));
  const secs = (pg) => pg.evaluate(() => elapsed());
  const has = (pg, sel) => pg.evaluate((s) => $('modal').classList.contains('show') && !!document.querySelector(s), sel);
  const games = (pg) => pg.evaluate(() => Object.keys(loadGames()));
  const J = JSON.stringify;
  // satu langkah sungguhan lewat UI: kartu pertama ke kotak jawabannya
  const place = async (pg, n) => {
    const [id, i] = await pg.evaluate((k) => { const p = S.lv.people[k], q = S.sol.pos[p.id]; return [p.id, q[0] * S.b.C + q[1]]; }, n);
    await pg.evaluate(([a, k]) => { if (S.sel !== a) document.querySelector(`#track [data-id="${a}"]`).click(); document.querySelectorAll('#board .cell')[k].click(); }, [id, i]);
  };

  // 1. main sebagian, muat ulang, lanjutkan
  let pg = await fresh();
  await pg.click('#menuStart');
  T('kasus baru menampilkan intro', await has(pg, '#goBtn'));
  await pg.clock.runFor(20000);
  T('waktu belum berjalan selama intro', (await secs(pg)) === 0);
  await pg.click('#goBtn');
  T('belum ada langkah: tidak ada yang disimpan', (await games(pg)).length === 0);
  await place(pg, 0); await place(pg, 1);
  await pg.evaluate(() => { const b = S.b, k = b.cells.flat().find((c) => b.walkable(c) && !whoAt(c.r, c.c)); setMode('mark'); tapCell(k.r, k.c); });
  await pg.evaluate(() => { const b = S.b, k = b.cells.flat().filter((c) => b.walkable(c) && !whoAt(c.r, c.c))[3]; setMode('note'); S.sel = S.lv.people[2].id; tapCell(k.r, k.c); });
  await pg.click('#hintBtn');
  await pg.clock.runFor(65000);
  const before = await st(pg), t1 = await secs(pg);
  T('waktu berjalan saat bermain', t1 >= 65, t1);
  await pg.reload();
  T('muat ulang: tawaran lanjutkan', await has(pg, '#resumeBtn'));
  await pg.clock.runFor(30000);
  await pg.click('#resumeBtn');
  T('kode, posisi, tanda X, pensil, bantuan, skor kembali', J(await st(pg)) === J(before), { before, after: await st(pg) });
  const t2 = await secs(pg);
  T('waktu kembali tanpa menghitung dialog', Math.abs(t2 - t1) <= 1, [t1, t2]);

  // 2. jeda: Pengaturan, latar belakang
  await pg.click('#setBtn'); const a = await secs(pg); await pg.clock.runFor(50000);
  T('waktu berhenti di Pengaturan', (await secs(pg)) === a);
  await pg.click('#setBack'); await pg.waitForFunction(() => $('scrGame').classList.contains('show')); await pg.clock.runFor(10000);
  const c = await secs(pg); T('waktu jalan lagi setelah Pengaturan, tanpa dialog', c >= a + 9 && c <= a + 12 && !(await has(pg, '#sheet')), [a, c]);
  const hide = (h) => pg.evaluate((v) => { Object.defineProperty(document, 'hidden', { value: v, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }, h);
  await hide(true); const d = await secs(pg); await pg.clock.runFor(600000);
  T('waktu berhenti di latar belakang', (await secs(pg)) === d); await hide(false); await pg.clock.runFor(5000);
  const e = await secs(pg); T('waktu jalan lagi saat kembali', e >= d + 4 && e <= d + 7, [d, e]);

  // 3. Mulai baru tidak menghapus simpanan sebelum ada langkah
  await pg.click('#backBtn'); await pg.waitForFunction(() => $('scrMenu').classList.contains('show')); await pg.click('#menuStart');
  await pg.click('#freshBtn');
  T('Mulai baru: intro, papan kosong, ada keterangan penggantian', (await has(pg, '#goBtn')) && (await has(pg, '#replaceNote')) && J((await st(pg)).pos) === '{}');
  await pg.click('#goBtn'); await pg.reload();
  // alamat memuat kode susunan baru, jadi kasus dibuka lagi dari menu
  await pg.evaluate(() => { go('menu'); }); await pg.click('#menuStart');
  T('tanpa langkah, simpanan lama masih ada', (await has(pg, '#resumeBtn')) && (await st(pg)).code === before.code);
  await pg.click('#freshBtn'); await pg.click('#goBtn'); await place(pg, 0); const nw = await st(pg); await pg.reload();
  T('setelah langkah pertama, simpanan diganti', (await has(pg, '#resumeBtn')) && J(await st(pg)) === J(nw));

  // 4. Back dari intro lalu Forward: intro muncul lagi (waktu tidak macet)
  pg = await fresh(); await pg.click('#menuStart'); await pg.goBack(); await pg.waitForFunction(() => $('scrMenu').classList.contains('show')); await pg.goForward();
  await pg.waitForFunction(() => $('scrGame').classList.contains('show')); T('Back lalu Forward dari intro: intro tampil lagi', await has(pg, '#goBtn'));

  // 5. tautan dengan kode lain dibuka sesuai kodenya, simpanan tidak hilang; acak dimatikan tetap bisa melanjutkan
  pg = await fresh('#/kasus/vila-kenanga/123456'); await pg.click('#goBtn'); await place(pg, 0); const s5 = await st(pg);
  await pg.goto('about:blank'); await pg.goto(url + '#/kasus/vila-kenanga/654321');
  T('tautan kode lain: susunan sesuai kode', (await has(pg, '#goBtn')) && (await st(pg)).code === 654321);
  await pg.evaluate(() => setSetting('random', false)); await pg.goto('about:blank'); await pg.goto(url + '#/kasus/vila-kenanga');
  T('acak dimatikan: simpanan berkode tetap dilanjutkan', (await has(pg, '#resumeBtn')) && J(await st(pg)) === J(s5));

  // 6. simpanan yang tidak cocok/rusak dibuang tanpa error
  for (const [name, fn] of [['sidik beda', () => { const g = loadGames(); g['vila-kenanga'].sig = 'x'; store.set('games', { v: 1, games: g }); }], ['JSON rusak', () => localStorage.setItem('dgrid:games', '{rusak')]]) {
    pg = await fresh('#/kasus/vila-kenanga/123456'); await pg.click('#goBtn'); await place(pg, 0);
    await pg.evaluate(() => { S = null; }); await pg.evaluate(fn); await pg.reload();
    T(`${name}: mulai dari awal dengan kode yang sama`, (await has(pg, '#goBtn')) && (await st(pg)).code === 123456 && J((await st(pg)).pos) === '{}');
  }

  // 7. selesai -> simpanan dihapus; clue tetap (acak mati)
  pg = await fresh(); await pg.evaluate(() => setSetting('random', false)); await pg.click('#menuStart'); await pg.click('#goBtn');
  const n = await pg.evaluate(() => S.lv.people.length);
  for (let i = 0; i < n; i++) await place(pg, i);
  await pg.clock.runFor(2000); await pg.click('#mClose'); await pg.reload(); await pg.click('#resumeBtn');
  await pg.click('#checkBtn'); await pg.clock.runFor(1500);
  await pg.click(`.suspects [data-id="${await pg.evaluate(() => S.sol.murderer)}"]`);
  T('kasus selesai: simpanan dihapus, progres tercatat', (await games(pg)).length === 0 && await pg.evaluate(() => loadProg().cases[S.lv.id].solved));
  const done = await secs(pg); await pg.clock.runFor(30000); T('waktu berhenti setelah selesai', (await secs(pg)) === done);

  // 8. reset progres dari dalam kasus menghapus semua simpanan dan tidak tersimpan lagi
  pg = await fresh(); await pg.click('#menuStart'); await pg.click('#goBtn'); await place(pg, 0); await pg.click('#setBtn');
  await pg.click('#resetProgBtn'); await pg.click('#yes'); await pg.click('#setBack'); await pg.waitForFunction(() => $('scrMenu').classList.contains('show'));
  await pg.reload(); T('reset menghapus permainan tersimpan', (await games(pg)).length === 0);

  T('tanpa error JS', !errs.length, errs);
  await browser.close();
  console.log(bad ? `${bad} gagal.` : 'Semua lulus.');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
