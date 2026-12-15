// Smoke test: buka index.html (file://) di browser headless dan pastikan game hidup.
// Jalankan: npm run test:smoke   (butuh Chrome/Chromium; di CI memakai Google Chrome bawaan runner)
//   CHROME_PATH=/jalur/ke/chrome  -> pakai biner browser tertentu (mis. Chromium lokal)
// Gagal (exit 1) bila: ada error JS (pageerror/console.error), aset wajib gagal dimuat (kecuali sprite benda dan
// portrait karakter, yang opsional dan punya fallback emoji), layar utama tidak tampil, atau papan tidak terender.
'use strict';
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');

const URL_INDEX = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
const OPTIONAL = /\/src\/assets\/img\/(obj|char)\//; // sprite benda & portrait: boleh tidak ada (fallback emoji)
const problems = [];
const bad = (m) => { if (!problems.includes(m)) problems.push(m); };
let step = 'memuat halaman';

(async () => {
  const opts = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' };
  const browser = await chromium.launch({ ...opts, args: ['--no-sandbox'] });
  const page = await (await browser.newContext({ viewport: { width: 360, height: 740 } })).newPage();

  page.on('pageerror', (e) => bad(`[${step}] error JS: ${e.message}`));
  page.on('console', (m) => {
    // "Failed to load resource" sudah ditangani lewat requestfailed (agar aset opsional tidak dihitung)
    if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) bad(`[${step}] console.error: ${m.text()}`);
  });
  page.on('requestfailed', (r) => {
    const u = r.url();
    if (!u.startsWith('file://') || OPTIONAL.test(u)) return; // Google Fonts dkk. (jaringan) boleh gagal; ada font fallback
    bad(`[${step}] aset gagal dimuat: ${decodeURI(u.replace(/^.*\/grid-detective\//, ''))} (${r.failure() && r.failure().errorText})`);
  });

  await page.goto(URL_INDEX, { waitUntil: 'load' });
  const shown = () => page.evaluate(() => [...document.querySelectorAll('.scr.show')].map((e) => e.id));

  step = 'menu utama';
  if (!(await shown()).includes('scrMenu')) bad(`[${step}] layar menu tidak tampil (tampil: ${(await shown()).join(',') || 'tidak ada'})`);

  step = 'navigasi layar';
  for (const [sel, scr] of [['[data-go="levels"]', 'scrLevels'], ['[data-go="help"]', 'scrHelp'], ['[data-go="about"]', 'scrAbout'], ['#menuSettings', 'scrSettings']]) {
    await page.evaluate(() => go('menu'));
    await page.click(`#scrMenu ${sel}`);
    if (!(await shown()).includes(scr)) bad(`[${step}] tombol ${sel} tidak membuka ${scr}`);
  }
  await page.evaluate(() => go('levels'));
  const cards = await page.locator('#levelList .lv').count();
  if (cards < 30) bad(`[Pilih Kasus] hanya ${cards} kartu kasus (harus 30)`);

  step = 'riwayat (tombol Back)';
  await page.evaluate(() => go('menu'));
  await page.click('#scrMenu [data-go="levels"]');
  await page.locator('#levelList .lv').first().click();
  await page.evaluate(() => closeModal());
  if (!(await shown()).includes('scrGame')) bad(`[${step}] kartu kasus tidak membuka permainan`);
  for (const want of ['scrLevels', 'scrMenu']) { // Back dari kasus -> daftar kasus -> menu
    await page.goBack().catch(() => {});
    await page.waitForFunction((w) => document.getElementById(w).classList.contains('show'), want, { timeout: 3000 }).catch(() => bad(`[${step}] Back tidak kembali ke ${want}`));
  }

  step = 'Mulai dan bermain';
  await page.evaluate(() => go('menu'));
  await page.click('#menuStart');
  if (!(await shown()).includes('scrGame')) bad(`[${step}] Mulai tidak membuka layar permainan`);
  await page.waitForSelector('#sheet button', { timeout: 5000 }).catch(() => bad(`[${step}] modal intro kasus tidak muncul`));
  await page.evaluate(() => closeModal());
  const board = await page.evaluate(() => ({ cells: document.querySelectorAll('#board .cell').length, want: S.b.R * S.b.C, cards: document.querySelectorAll('#track .pc').length }));
  if (!board.cells || board.cells !== board.want) bad(`[${step}] papan tidak terender: ${board.cells} sel, seharusnya ${board.want}`);
  if (!board.cards) bad(`[${step}] kartu karakter tidak terender`);
  await page.click('#track .pc:not(.victim)');
  const spot = await page.evaluate(() => { for (let r = 0; r < S.b.R; r++) for (let c = 0; c < S.b.C; c++) if (S.b.walkable(S.b.cells[r][c])) return [r, c]; });
  await page.locator('#board .cell').nth(spot[0] * (await page.evaluate(() => S.b.C)) + spot[1]).click();
  if (!(await page.evaluate(() => Object.keys(S.pos).length))) bad(`[${step}] mengetuk kartu lalu sel tidak menempatkan karakter`);
  await page.evaluate(() => closeModal());

  step = 'semua kasus';
  const n = await page.evaluate(() => LEVELS.length);
  for (let i = 0; i < n; i++) {
    const id = await page.evaluate((i) => { go('game'); startLevel(i); closeModal(); return LEVELS[i].id; }, i);
    step = `kasus ${id}`;
    const r = await page.evaluate(() => ({ cells: document.querySelectorAll('#board .cell').length, want: S.b.R * S.b.C, cards: document.querySelectorAll('#track .pc').length, sw: document.documentElement.scrollWidth, iw: innerWidth }));
    if (!r.cells || r.cells !== r.want) bad(`[${step}] papan tidak terender: ${r.cells} sel, seharusnya ${r.want}`);
    if (!r.cards) bad(`[${step}] kartu karakter tidak terender`);
    if (r.sw > r.iw) bad(`[${step}] scroll horizontal di lebar ${r.iw}px (lebar halaman ${r.sw}px)`);
  }
  await browser.close();

  console.log(`Smoke test: ${n} kasus dimuat, ${cards} kartu di Pilih Kasus.`);
  if (problems.length) {
    console.error(`\n${problems.length} masalah:\n- ` + problems.join('\n- '));
    process.exit(1);
  }
  console.log('Smoke test lulus.');
})().catch((e) => { console.error(`Smoke test gagal saat "${step}": ${e.message}`); process.exit(1); });
