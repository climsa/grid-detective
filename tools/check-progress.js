// Tes permanen penyimpanan progres pemain (src/js/ui.js: store, PROG_V, loadProg, saveProg, emptyProg).
// Dipanggil dari tools/validate-cases.js (jadi ikut `npm test`). Kode yang diuji adalah kode game yang sama: potongan
// ui.js antara penanda "const store=" dan "/* Pengaturan disimpan" dijalankan di node:vm dengan localStorage palsu,
// tanpa DOM dan tanpa mengubah perilaku game. Bila penanda itu berubah, tes gagal dan minta tes ini diperbarui.
//
// BILA FORMAT PROGRES BERUBAH: (1) naikkan PROG_V di ui.js, (2) tambahkan migrasi di loadProg() sehingga format lama
// tetap terbaca, (3) tambahkan fixture versi baru di FIXTURES di bawah dan perbarui GOLDEN. Fixture versi lama TIDAK
// boleh dihapus: justru itu yang membuktikan progres pemain lama tidak hilang.
'use strict';
const vm = require('node:vm');

// Fixture per versi format: isi mentah di localStorage -> hasil loadProg() yang diharapkan (format terkini).
const FIXTURES = {
  'lama (tanpa v)': {
    raw: { a: { solved: true, best: 5, score: 700 }, b: { solved: false }, rusak: 'x' },
    want: { v: 1, cases: { a: { solved: true, best: 5, score: 700 }, b: { solved: false, best: 0, score: 0 } }, last: null },
  },
  'v1': {
    raw: { v: 1, cases: { a: { solved: true, best: 12, score: 900 } }, last: 'a' },
    want: { v: 1, cases: { a: { solved: true, best: 12, score: 900 } }, last: 'a' },
  },
  // waktu terbaik per tingkat: field opsional, versi tetap 1 (lihat komentar PROG_V di ui.js)
  'v1 dengan times': {
    raw: { v: 1, cases: { a: { solved: true, best: 12, score: 900, times: { 1: 30, 3: 95 } }, b: { solved: true, best: 0, score: 5, times: { 1: 'x', 2: -4, 3: null, 9: 8 } }, c: { solved: true, best: 0, score: 5, times: 'x' } }, last: 'a' },
    want: { v: 1, cases: { a: { solved: true, best: 12, score: 900, times: { 1: 30, 3: 95 } }, b: { solved: true, best: 0, score: 5 }, c: { solved: true, best: 0, score: 5 } }, last: 'a' },
  },
};
// Bentuk tersimpan yang tepat untuk PROG_V saat ini; berubah = format berubah.
const GOLDEN = { input: { v: 1, cases: { a: { solved: true, best: 12, score: 900 } }, last: 'a' }, json: '{"v":1,"cases":{"a":{"solved":true,"best":12,"score":900}},"last":"a"}' };

const memStorage = (init = {}) => {
  const m = Object.assign({}, init);
  return { m, getItem: (k) => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); } };
};
const J = (x) => JSON.stringify(x);

module.exports = function checkProgress(uiSource, fail) {
  try { return run(uiSource, fail); }
  catch (e) { fail({ id: 'progres' }, `pemeriksaan progres berhenti karena error: ${e.message}. Bentuk data progres kemungkinan berubah tanpa migrasi (lihat petunjuk di kepala tools/check-progress.js)`); return { checks: 0 }; }
};

function run(uiSource, fail) {
  const lv = { id: 'progres' };
  const a = uiSource.indexOf('const store=');
  const b = uiSource.indexOf('/* Pengaturan disimpan');
  if (a < 0 || b < a) { fail(lv, 'penanda kode progres di src/js/ui.js ("const store=" ... "/* Pengaturan disimpan") tidak ditemukan; perbarui tools/check-progress.js'); return { checks: 0 }; }
  const code = uiSource.slice(a, b) + ';({store,loadProg,saveProg,emptyProg,PROG_V})';
  const load = (ls) => vm.runInContext(code, vm.createContext(ls === undefined ? {} : { localStorage: ls }), { filename: 'ui.js(progres)' });
  let checks = 0;
  const eq = (name, got, want) => { checks++; if (J(got) !== J(want)) fail(lv, `${name}: hasil ${J(got)}, seharusnya ${J(want)}`); };
  const ok = (name, cond, msg) => { checks++; if (!cond) fail(lv, `${name}: ${msg}`); };
  const safe = (name, fn) => { try { return fn(); } catch (e) { fail(lv, `${name}: melempar error (${e.message}); game harus tetap jalan`); return undefined; } };
  const KEY = 'dgrid:progress';

  let G;
  try { G = load(memStorage()); } catch (e) { fail(lv, `kode progres tidak bisa dimuat: ${e.message}`); return { checks }; }

  // versi format dan fixture
  ok('versi', Number.isInteger(G.PROG_V) && G.PROG_V >= 1, `PROG_V harus bilangan bulat >= 1 (sekarang ${G.PROG_V})`);
  const EMPTY = { v: G.PROG_V, cases: {}, last: null };
  eq('progres kosong', G.emptyProg(), EMPTY);
  const fixV = Object.keys(FIXTURES).filter((k) => /^v\d+$/.test(k)).map((k) => +k.slice(1));
  ok('versi', fixV.includes(G.PROG_V), `PROG_V sekarang ${G.PROG_V} tetapi tes belum punya fixture v${G.PROG_V}. Format berubah: tambahkan migrasi di loadProg(), fixture v${G.PROG_V} dan perbarui GOLDEN di tools/check-progress.js`);

  // format tersimpan persis (GOLDEN): berubah tanpa disengaja = progres lama bisa rusak
  const gl = memStorage();
  safe('simpan', () => { const g = load(gl); g.saveProg(GOLDEN.input); });
  eq('format tersimpan', gl.m[KEY], GOLDEN.json);

  // simpan lalu muat (instance baru = reload halaman)
  const rt = memStorage();
  const P = safe('simpan', () => { const g = load(rt), p = g.loadProg(); p.cases.x = { solved: true, best: 12, score: 900 }; p.last = 'x'; g.saveProg(p); return p; });
  eq('simpan lalu muat', safe('muat', () => load(rt).loadProg()), { v: G.PROG_V, cases: { x: { solved: true, best: 12, score: 900 } }, last: 'x' });
  ok('simpan lalu muat', !P || P.v === G.PROG_V, 'loadProg() harus mengembalikan versi terkini');

  // migrasi: setiap fixture versi lama harus tetap terbaca ke format terkini
  for (const [name, f] of Object.entries(FIXTURES)) {
    const st = memStorage({ [KEY]: J(f.raw) });
    const got = safe(`migrasi ${name}`, () => load(st).loadProg());
    eq(`migrasi format ${name} ke v${G.PROG_V}: progres lama harus tetap terbaca (bila bentuknya memang berubah, perbarui 'want' fixture)`, got, Object.assign({}, f.want, { v: G.PROG_V }));
  }

  // data rusak / tipe salah: harus jatuh ke progres kosong tanpa error
  const bad = ['{tidak json', '', 'null', '[]', '5', '"teks"', 'true', '{"v":1,"cases":"x","last":7}', '{"v":1,"cases":[],"last":null}', '{"v":1}'];
  for (const raw of bad) {
    const st = memStorage({ [KEY]: raw });
    const got = safe(`rusak ${raw}`, () => load(st).loadProg());
    if (got === undefined) continue;
    checks++;
    if (got.v !== G.PROG_V || !got.cases || J(Object.keys(got.cases)) !== '[]' || got.last !== null) fail(lv, `data rusak ${J(raw)}: seharusnya progres kosong, dapat ${J(got)}`);
  }
  eq('tipe salah per kasus', safe('tipe', () => load(memStorage({ [KEY]: J({ v: 1, cases: { a: { solved: 'ya', best: 'x', score: null }, b: 5, c: null, d: { solved: true, best: Infinity, score: 3 } }, last: 7 }) })).loadProg()),
    { v: G.PROG_V, cases: { a: { solved: false, best: 0, score: 0 }, d: { solved: true, best: 0, score: 3 } }, last: null });

  // versi tak dikenal: dianggap kosong dan tidak menimpa data tersimpan saat dimuat
  for (const v of [0, 99, '1', -1, null]) {
    const raw = J({ v, cases: { a: { solved: true, best: 1, score: 1 } }, last: 'a' });
    const st = memStorage({ [KEY]: raw });
    const got = safe(`versi ${J(v)}`, () => load(st).loadProg());
    if (got !== undefined) { checks++; if (J(got.cases) !== '{}') fail(lv, `versi tak dikenal ${J(v)}: seharusnya kosong, dapat ${J(got)}`); }
    ok(`versi tak dikenal ${J(v)}`, st.m[KEY] === raw, 'memuat tidak boleh menimpa data tersimpan');
  }

  // localStorage hilang atau melempar error: tetap jalan dari awal
  const noLs = safe('tanpa localStorage', () => load(undefined));
  if (noLs) { eq('tanpa localStorage: muat', safe('muat', () => noLs.loadProg()), EMPTY); safe('tanpa localStorage: simpan', () => noLs.saveProg(noLs.emptyProg())); }
  const thr = { getItem() { throw new Error('SecurityError'); }, setItem() { throw new Error('QuotaExceededError'); } };
  const t = safe('localStorage melempar', () => load(thr));
  if (t) { eq('localStorage melempar: muat', safe('muat', () => t.loadProg()), EMPTY); safe('localStorage melempar: simpan', () => t.saveProg(t.emptyProg())); }

  // reset
  const rs = memStorage();
  safe('reset', () => { const g = load(rs), p = g.loadProg(); p.cases.x = { solved: true, best: 1, score: 1 }; p.last = 'x'; g.saveProg(p); g.saveProg(g.emptyProg()); });
  eq('reset', safe('muat', () => load(rs).loadProg()), EMPTY);

  return { checks };
}
