// Uji headless Kasus Harian (src/js/daily.js + ui.js). Jalankan: node tools/check-harian.js
// (butuh playwright-core + Chrome; CHROME_PATH=/jalur/chrome). Tidak ada di `npm test`. Exit 1 bila gagal.
'use strict';
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const url = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
let bad = 0;
const T = (name, ok, info) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'GAGAL'} ${name}${!ok && info !== undefined ? ' ' + JSON.stringify(info) : ''}`); };
const D1 = '2026-12-27', D2 = '2026-12-28', NOON = '2026-12-27T05:00:00Z', LATE = '2026-12-27T16:59:30Z'; // 12.00 dan 23.59.30 WIB

(async () => {
  const browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--no-sandbox'] });
  const errs = [];
  const open = async ({ at = NOON, hash = '', old = true, slow = 0, ...opt } = {}) => {
    const pg = await (await browser.newContext({ viewport: { width: 360, height: 740 }, ...opt })).newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    await pg.clock.install({ time: new Date(at) });
    if (slow) await (await pg.context().newCDPSession(pg)).send('Emulation.setCPUThrottlingRate', { rate: slow });
    if (old) { await pg.goto(url); await pg.evaluate(() => setWelcomed()); await pg.goto('about:blank'); }
    await pg.goto(url + hash); return pg;
  };
  const go = async (pg, hash) => { await pg.goto('about:blank'); await pg.goto(url + hash); };
  const sig = (pg) => pg.evaluate(() => JSON.stringify([S.daily, S.lv.id, S.code, S.level, S.sol.pos, S.lv.people.map((p) => p.clue)]));
  const st = (pg) => pg.textContent('#dailySt');
  const place = (pg) => pg.evaluate(() => { const p = S.lv.people.find((x) => !x.victim); snapshot(); S.pos[p.id] = S.sol.pos[p.id].slice(); renderAll(); });
  const win = (pg) => pg.evaluate(() => { S.pos = JSON.parse(JSON.stringify(S.sol.pos)); verdict(S.sol.murderer); });
  const store = (pg, k) => pg.evaluate((k) => localStorage.getItem('dgrid:' + k), k);

  // sama di semua zona waktu, pengaturan, dan kecepatan perangkat
  const a = await open(); await a.click('#menuDaily'); const want = await sig(a);
  T('kasus harian terbuka dengan tanggal WIB', (await a.evaluate(() => S.daily)) === D1 && (await a.evaluate(() => location.hash)) === '#/harian/' + D1);
  const others = await Promise.all([{ timezoneId: 'America/Los_Angeles' }, { timezoneId: 'Pacific/Kiritimati' }, { slow: 6 }].map(async (o) => { const p = await open(o); await p.evaluate(() => { setSetting('random', false); }); await p.click('#menuDaily'); const s = await sig(p); await p.context().close(); return s; }));
  T('sama di Los Angeles, Kiritimati, dan HP lambat (acak dimatikan)', others.every((s) => s === want), others);
  T('intro: keterangan tampil, tanpa ganti kode', await a.isVisible('#dailyNote') && !(await a.locator('#rerollBtn, #codeInput').count()));

  // status di menu; terpisah dari kasus biasa yang sama
  const id = await a.evaluate(() => S.lv.id);
  await a.evaluate((id) => { startLevel(LEVELS.findIndex((l) => l.id === id), 123456); startPlay(); }, id); await place(a);
  await a.evaluate(() => goBack('#/')); await a.waitForSelector('#menuDaily');
  const games = await store(a, 'games'), prog = await store(a, 'progress');
  T('menu: belum selesai', await st(a) === 'Belum selesai hari ini', await st(a));
  await a.click('#menuDaily'); await a.click('#goBtn'); await place(a); await a.click('#backBtn'); await a.waitForSelector('#menuDaily');
  T('menu: lanjutkan', /lanjutkan/.test(await st(a)), await st(a));
  T('permainan dan progres kasus biasa tidak berubah', await store(a, 'games') === games && await store(a, 'progress') === prog, [games, await store(a, 'games'), prog, await store(a, 'progress')]);
  await a.reload(); await a.click('#menuDaily'); T('dilanjutkan setelah muat ulang', await a.isVisible('#resumeBtn') && await a.evaluate(() => Object.keys(S.pos).length === 1)); await a.click('#resumeBtn');
  await a.click('#setBtn'); await a.click('#setBack'); T('kembali dari Pengaturan', await a.isVisible('#scrGame') && await sig(a) === want);
  await win(a); T('hasil tercatat', /Hasil ini tercatat untuk Kasus Harian 27 Desember 2026/.test(await a.textContent('#dailyNote')) && !(await a.locator('#againBtn').count()));
  await a.waitForTimeout(300); T('layar hasil muat di 360 px', await a.evaluate(() => $('sheet').scrollWidth <= $('sheet').clientWidth));
  const first = await store(a, 'daily'); await a.click('#menuBtn'); await a.waitForSelector('#menuDaily.done'); T('menu: selesai', /✓ Selesai hari ini · skor/.test(await st(a)), await st(a));
  T('progres kasus biasa tetap', await store(a, 'games') === games && await store(a, 'progress') === prog);
  await a.click('#menuDaily'); T('intro: sudah diselesaikan', /sudah menyelesaikannya/.test(await a.textContent('#dailyNote'))); await a.click('#goBtn'); await a.evaluate(() => penalize(500)); await win(a);
  T('main ulang tidak mengubah hasil', JSON.stringify(JSON.parse(await store(a, 'daily')).days) === JSON.stringify(JSON.parse(first).days) && /yang pertama/.test(await a.textContent('#dailyNote')));

  // tautan bagikan
  const link = await a.evaluate(() => shareUrl().split('/grid-detective/')[1]); T('tautan memuat tanggal', link === '#/harian/' + D1, link);
  let b = await open({ hash: link, old: false }); await b.click('#practiceBtn'); await b.click('#goBtn'); await win(b);
  T('teman baru: latihan dulu', await b.textContent('#nextBtn') === 'Main Kasus Harian'); await b.click('#nextBtn'); T('teman mendapat susunan yang sama', await sig(b) === want);
  b = await open({ hash: link, at: '2026-12-29T05:00:00Z' });
  T('tautan lama: kasus biasa, susunan hari itu', await b.evaluate(() => !S.daily && /^#\/kasus\//.test(location.hash)) && JSON.parse(await sig(b)).slice(1).join() === JSON.parse(want).slice(1).join());
  for (const h of ['#/harian/2027-01-05', '#/harian/2026-02-30']) { await go(b, h); T(`${h}: menu`, await b.isVisible('#scrMenu')); }
  await go(b, '#/harian'); T('#/harian: hari ini', await b.evaluate(() => S.daily) === '2026-12-29'); await b.goBack(); T('Back ke menu', await b.isVisible('#scrMenu'));

  // tengah malam WIB: menu berganti sendiri, permainan yang berjalan tetap milik hari kemarin
  const c = await open({ at: LATE }); await c.click('#menuDaily'); await c.click('#goBtn'); await place(c); await c.clock.runFor(60000);
  await c.reload(); T('lewat tengah malam: permainan kemarin tidak hilang', await c.evaluate(() => S.daily) === D1 && await c.isVisible('#resumeBtn')); await c.click('#resumeBtn'); await win(c);
  T('tercatat di tanggal kemarin', await c.evaluate((d) => !!loadDaily().days[d], D1) && await c.isVisible('#nextBtn'));
  await c.click('#nextBtn'); T('lanjut ke kasus hari ini', await c.evaluate(() => S.daily) === D2 && await sig(c) !== want); await c.click('#goBtn'); await c.click('#backBtn');
  await c.waitForSelector('#menuDaily'); T('menu hari baru: belum selesai', /^Belum/.test(await st(c)), await st(c));
  const e = await open({ at: LATE }); await e.click('#menuDaily'); await e.click('#goBtn'); await win(e); await e.click('#menuBtn'); await e.waitForSelector('#menuDaily.done'); await e.clock.runFor(60000);
  T('menu terbuka saat hari berganti: status diperbarui', await st(e) === 'Belum selesai hari ini', await st(e));

  // cadangan dan reset
  const bk = async (pg) => { await pg.evaluate(() => showExport()); const t = await pg.inputValue('#buText'); await pg.evaluate(() => closeModal()); return t; };
  const g = await open(); await g.click('#menuDaily'); await g.click('#goBtn'); await place(g); const mid = await bk(g);
  const h = await open(); await h.evaluate((t) => importBackup(t), mid); T('cadangan: permainan harian ikut', /1 permainan/.test(await h.textContent('#buDone'))); await h.click('#mClose'); await h.evaluate(() => playDaily()); T('cadangan: bisa dilanjutkan', await h.isVisible('#resumeBtn'));
  const full = await bk(a), k = await open(); await k.evaluate((t) => importBackup(t), full); T('cadangan: hasil harian ikut', /1 hasil Kasus Harian/.test(await k.textContent('#buDone')) && JSON.stringify(await k.evaluate(() => loadDaily().days)) === JSON.stringify(JSON.parse(first).days));
  const lama = JSON.parse(full); delete lama.daily; T('cadangan versi lama tetap diterima', await k.evaluate((t) => importBackup(t), JSON.stringify(lama)) === null);
  await k.evaluate(() => { closeModal(); resetProgress(); $('yes').click(); }); T('reset ikut menghapus', await store(k, 'daily') === '{"v":1,"days":{},"game":null}');
  await k.evaluate(() => { localStorage.setItem('dgrid:daily', '{"v":1,"days":5,"game":{"day":"2026-12-27","code":1,"sig":"x"}}'); }); await k.reload(); await k.click('#menuDaily'); T('simpanan rusak: mulai dari awal', await k.isVisible('#goBtn'));
  T('Mulai tidak memilih kasus harian', await k.evaluate(() => loadProg().last === null));
  T('tanpa error JS', !errs.length, errs);
  await browser.close(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('GAGAL', e.message); process.exit(1); });
