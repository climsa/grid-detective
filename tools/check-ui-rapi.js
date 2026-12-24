// Uji headless untuk perapian temuan audit rendah (docs/AUDIT.md): A-12 nomor kasus, A-14 teks Aturan soal Bantuan,
// A-15 nama karakter terpotong di kartu, A-18 undo tidak mengembalikan Bantuan (disengaja, dijelaskan di Aturan).
// Jalankan: node tools/check-ui-rapi.js [folder-game]   (butuh playwright-core + Chrome; CHROME_PATH=/jalur/chrome)
// Tidak ada di `npm test` (butuh browser). Exit 1 bila ada yang gagal.
'use strict';
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');

const url = pathToFileURL(path.join(path.resolve(process.argv[2] || path.join(__dirname, '..')), 'index.html')).href;
let bad = 0;
const T = (name, ok, info = '') => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'GAGAL'} ${name}${info ? ' ' + info : ''}`); };

(async () => {
  const opts = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' };
  const browser = await chromium.launch({ ...opts, args: ['--no-sandbox'] });
  const errs = [];
  const open = async (w, h) => {
    const pg = await (await browser.newContext({ viewport: { width: w, height: h } })).newPage();
    await pg.addInitScript(() => { try { localStorage.setItem('dgrid:welcomed', 'true'); } catch (e) {} }); // pemain lama: tanpa sambutan
    pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto(url); await pg.waitForTimeout(250);
    return pg;
  };

  // A-12: nomor di Pilih Kasus berurutan 1..N, Mode Khusus berlabel sendiri, judul permainan memakai nomor yang sama
  let pg = await open(390, 800);
  const n12 = await pg.evaluate(() => {
    SET.random = false; go('levels');
    const main = [...document.querySelectorAll('#levelList .lv .n')].map((e) => e.textContent);
    go('special');
    const spec = [...document.querySelectorAll('#specialList .lv .n')].map((e) => e.textContent);
    const k12 = MAIN_IDX[11]; startLevel(k12); go('game'); closeModal();
    const t12 = $('caseSub').textContent;
    const sp = SPECIAL_IDX[0]; startLevel(sp); go('game'); closeModal();
    return { main, spec, t12, tsp: $('caseSub').textContent, total: MAIN_IDX.length };
  });
  T('A-12 nomor Pilih Kasus berurutan 1..' + n12.total, n12.main.length === n12.total && n12.main.every((x, i) => x === String(i + 1)), n12.main.slice(9, 14).join(','));
  T('A-12 Mode Khusus berlabel K1, bukan angka kasus utama', n12.spec.length >= 1 && n12.spec[0] === 'K1', n12.spec.join(','));
  T('A-12 judul kasus ke-12 di daftar = "Kasus 12"', /^Kasus 12 ·/.test(n12.t12), n12.t12);
  T('A-12 judul Mode Khusus = "Khusus 1"', /^Khusus 1 ·/.test(n12.tsp), n12.tsp);

  // A-14 + A-18: teks Aturan cocok dengan penalti sebenarnya; undo tidak mengembalikan Bantuan (sesuai teks)
  const h = await pg.evaluate(async () => {
    SET.random = false; startLevel(0); go('game'); closeModal();
    const help = (showHelp(false), $('sheet').innerText); closeModal();
    const txt = { hint1: help.includes('−' + PEN.hint[1]), hint2: help.includes('−' + PEN.hint[2]), check: help.includes('mengurangi ' + PEN.check), accuse: help.includes('mengurangi ' + PEN.accuse), undo: /undo\) tidak mengembalikan Bantuan/.test(help), max: help.includes('maks. ' + MAX_HINTS) };
    const steps = []; let placedBefore = 0, guard = 0;
    while (!Object.keys(S.pos).length && guard++ < 10) { const s0 = S.score, h0 = S.hints; $('hintBtn').click(); steps.push({ drop: s0 - S.score, hints: S.hints - h0 }); }
    const hintsA = S.hints, scoreA = S.score, placedA = Object.keys(S.pos).length;
    $('undoBtn').click();
    return { txt, steps, hintsA, scoreA, placedA, hintsB: S.hints, scoreB: S.score, placedB: Object.keys(S.pos).length, pen: PEN };
  });
  T('A-14 Aturan menyebut penalti Bantuan/Selidiki/Tuduh dan batas Bantuan sesuai kode', Object.values(h.txt).every(Boolean), JSON.stringify(h.txt));
  T('A-14 tiap ketukan Bantuan benar-benar memotong skor sesuai PEN.hint', h.steps.length > 0 && h.steps.every((s) => s.hints === 1 && (s.drop === h.pen.hint[1] || s.drop === h.pen.hint[2])), JSON.stringify(h.steps));
  T('A-18 undo melepas orang hasil Bantuan, tetapi hitungan Bantuan dan skor tetap (sesuai teks Aturan)', h.placedA === 1 && h.placedB === 0 && h.hintsB === h.hintsA && h.scoreB === h.scoreA, JSON.stringify({ hintsA: h.hintsA, hintsB: h.hintsB, scoreA: h.scoreA, scoreB: h.scoreB }));
  await pg.context().close();

  // A-15: nama di kartu tidak terpotong (maks. dua baris) pada 360 dan 320 px, untuk semua kasus
  for (const w of [360, 320]) {
    pg = await open(w, 740);
    const r = await pg.evaluate(() => {
      SET.random = false; const bad = []; let n = 0;
      for (let i = 0; i < LEVELS.length; i++) {
        startLevel(i); go('game'); closeModal();
        document.querySelectorAll('#track .pc .nm').forEach((e) => { n++; if (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1) bad.push(LEVELS[i].id + ':' + e.textContent); });
      }
      return { n, bad: [...new Set(bad)] };
    });
    T(`A-15 ${w}px: ${r.n} nama kartu tidak terpotong`, r.bad.length === 0, r.bad.slice(0, 6).join(' | ') + (r.bad.length > 6 ? ` (+${r.bad.length - 6})` : ''));
    await pg.context().close();
  }

  T('tanpa error JS', errs.length === 0, errs.join(' | '));
  await browser.close();
  process.exit(bad ? 1 : 0);
})();
