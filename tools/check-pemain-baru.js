// Uji headless sambutan pemain baru dan kasus latihan. Jalankan: node tools/check-pemain-baru.js
// (butuh playwright-core + Chrome; CHROME_PATH=/jalur/chrome). Tidak ada di `npm test`. Exit 1 bila gagal.
// Folder tangkapan layar opsional: SHOT_DIR=/jalur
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
  const fresh = async (hash = '', store = {}, size = { width: 360, height: 640 }) => {
    const pg = await (await browser.newContext({ viewport: size })).newPage();
    pg.setDefaultTimeout(5000);
    pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto(url);
    await pg.evaluate((s) => Object.entries(s).forEach(([k, v]) => localStorage.setItem(k, JSON.stringify(v))), store);
    await pg.goto('about:blank'); await pg.goto(url + hash);
    return pg;
  };
  const shot = (pg, n) => process.env.SHOT_DIR && pg.screenshot({ path: path.join(process.env.SHOT_DIR, n + '.png') });
  const has = (pg, sel) => pg.evaluate((s) => $('modal').classList.contains('show') && !!document.querySelector('#sheet ' + s), sel);
  const id = (pg) => pg.evaluate(() => S.lv.id);
  const shows = (pg, scr) => pg.waitForFunction((s) => $(s).classList.contains('show'), scr).then(() => true, () => false);

  // 1. pemain baru: sambutan, bertahan setelah muat ulang
  let pg = await fresh();
  await pg.click('#menuStart');
  T('pemain baru: sambutan dengan aturan', (await has(pg, '#practiceBtn')) && (await has(pg, 'li')));
  T('tombol sambutan terlihat penuh di 360×640', await pg.evaluate(() => $('practiceBtn').getBoundingClientRect().bottom <= $('sheet').getBoundingClientRect().bottom));
  await shot(pg, 'sambutan');
  await pg.reload();
  T('muat ulang sebelum memilih: sambutan tetap tampil', await has(pg, '#practiceBtn'));

  // 2. latihan lewat ketukan sungguhan, mengikuti pemandu saja
  await pg.click('#practiceBtn');
  T('latihan dibuka: 4×4, clue tetap', (await id(pg)) === 'latihan' && await pg.evaluate(() => S.code === null && S.b.R === 4));
  await pg.click('#goBtn');
  await pg.waitForTimeout(300);
  await shot(pg, 'langkah1');
  const coach = () => pg.evaluate(() => $('coach').textContent);
  const inView = (sel) => pg.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; }, sel);
  const cell = async (r, c) => pg.click(`#board .cell:nth-child(${r * 4 + c + 1})`, { force: true });
  const steps = await pg.evaluate(() => S.lv.coach.map((s) => ({ id: s.id, name: S.lv.people.find((p) => p.id === s.id).name, text: s.text, at: S.sol.pos[s.id] })));
  for (const [i, s] of steps.entries()) {
    T(`langkah ${i + 1}: minta ketuk kartu ${s.name}, kartu disorot`, (await coach()).includes(`Ketuk kartu ${s.name}`) && (await pg.getAttribute('#track .coachT', 'data-id')) === s.id, await coach());
    await pg.click('#track .coachT');
    T(`langkah ${i + 1}: penjelasan dan denah terlihat di 360×640`, (await coach()).includes(s.text) && (await inView('#coach')) && (await inView('#board')));
    if (i === 1) {
      await shot(pg, 'langkah2');
      await cell(0, 2); T('kotak salah: pemandu bilang belum tepat', (await coach()).includes('Belum tepat'), await coach());
      await pg.click('#penBtn'); T('mode pensil: pemandu mengingatkan', (await coach()).includes('Mode pensil')); await pg.click('#penBtn');
    }
    await cell(...s.at);
  }
  await pg.click('#mClose');
  T('semua benar: pemandu mengarahkan ke centang', (await coach()).includes('centang hijau'));
  await pg.click('#checkBtn');
  await pg.click('.suspects [data-id="ratna"]'); T('tuduhan salah: bisa mengulang', await has(pg, '#again')); await pg.click('#again');
  await pg.click('.suspects [data-id="joko"]');
  T('latihan selesai', (await pg.textContent('#sheet h2')) === 'Latihan selesai!');
  await shot(pg, 'selesai');
  T('latihan tidak dicatat di progres maupun simpanan', await pg.evaluate(() => !Object.keys(loadProg().cases).length && loadProg().last === null && !Object.keys(loadGames()).length));
  await pg.click('#nextBtn');
  T('lanjut ke kasus 1, tanpa sambutan lagi', (await id(pg)) === 'vila-kenanga' && (await has(pg, '#goBtn')) && await pg.evaluate(() => $('coach').hidden));
  await pg.click('#goBtn'); await pg.click('#backBtn'); T('kembali ke menu', await shows(pg, 'scrMenu'));

  // 3. Langsung main; tautan berkode dipertahankan, juga setelah latihan
  pg = await fresh(); await pg.click('#menuStart'); await pg.click('#skipBtn');
  T('Langsung main: intro kasus, tercatat sebagai kasus terakhir', (await has(pg, '#goBtn')) && await pg.evaluate(() => loadProg().last === 'vila-kenanga'));
  await pg.reload(); T('sambutan hanya sekali', await has(pg, '#goBtn'));
  pg = await fresh('#/kasus/kedai-senja/123456'); await pg.click('#practiceBtn'); await pg.click('#goBtn');
  await pg.evaluate(() => { S.pos = JSON.parse(JSON.stringify(S.sol.pos)); verdict(S.sol.murderer); }); await pg.click('#nextBtn');
  T('tautan teman: setelah latihan, kasus dan kodenya sama', await pg.evaluate(() => S.lv.id === 'kedai-senja' && S.code === 123456));

  // 4. pemain lama tidak melihat sambutan; latihan bisa dibuka dari Cara Main dan tautan
  for (const [n, st] of [['progres', { 'dgrid:progress': { v: 1, cases: { 'vila-kenanga': { solved: true, best: 9, score: 900 } }, last: null } }], ['format lama', { 'dgrid:progress': { 'vila-kenanga': { solved: true, best: 9, score: 900 } } }]]) {
    pg = await fresh('', st); await pg.click('#menuStart'); T(`pemain lama (${n}): langsung intro`, await has(pg, '#goBtn'));
  }
  pg = await fresh('', { 'dgrid:progress': { v: 1, cases: {}, last: 'kedai-senja' } });
  await pg.click('[data-go="help"]'); await shot(pg, 'caramain'); await pg.click('#helpPractice'); await pg.click('#goBtn');
  T('latihan dari Cara Main; kasus terakhir tidak berubah', (await id(pg)) === 'latihan' && await pg.evaluate(() => loadProg().last === 'kedai-senja'));
  await pg.click('#backBtn'); T('kembali ke Cara Main', await shows(pg, 'scrHelp'));
  pg = await fresh('#/kasus/latihan/123456'); T('tautan latihan: kode diabaikan, tanpa sambutan', (await id(pg)) === 'latihan' && (await has(pg, '#goBtn')) && await pg.evaluate(() => S.code === null && location.hash === '#/kasus/latihan'));
  await pg.evaluate(() => go('levels')); T('latihan tidak ada di Pilih Kasus (tetap 40)', (await pg.locator('#levelList .lv').count()) === 40 && !(await pg.textContent('#levelList')).includes('Kue yang Tersisa'));

  T('tanpa error JS', !errs.length, errs);
  await browser.close();
  console.log(bad ? `${bad} gagal.` : 'Semua lulus.');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
