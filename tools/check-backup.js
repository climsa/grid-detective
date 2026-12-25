// Tes cadangan progres (src/js/backup.js): baca, tolak, dan gabung. Dipanggil dari tools/validate-cases.js (ikut `npm test`).
'use strict';
const { packBackup, readBackup, mergeBackup, BACKUP_MAX } = require('../src/js/backup.js');

module.exports = function checkBackup(fail) {
  let checks = 0;
  const J = JSON.stringify;
  const eq = (name, got, want) => { checks++; if (J(got) !== J(want)) fail(null, `cadangan, ${name}: hasil ${J(got)}, seharusnya ${J(want)}`); };
  const IDS = ['a', 'b', 'c'], LIM = { score: 2000, time: 1e7 };
  const prog = (cases, last = null) => ({ v: 1, cases, last }), games = (g) => ({ v: 1, games: g });
  const read = (d) => readBackup(typeof d === 'string' ? d : J(d), 1, 1);
  const merge = (cur, curGames, inc, incGames, ok = () => true) => mergeBackup({ progress: cur, games: curGames }, read(packBackup(inc, games(incGames))).data, IDS, LIM, ok);
  const A = { solved: true, best: 0, score: 900, times: { 1: 50, 2: 80 } };

  // baca
  const full = packBackup(prog({ a: A }, 'a'), games({ b: { x: 1 } }));
  eq('ekspor lalu baca', read(full).data, full);
  eq('teks tambahan dari chat', read('Cadangan:\n' + J(full) + '\nterima kasih').data, full);
  for (const t of ['', '   ', 'halo', '{', '[]', 'null', '5', '{}', J({ app: 'lain', v: 1, progress: prog({}), games: games({}) }), J({ app: 'detektif-grid', v: 1 }), J({ app: 'detektif-grid', v: 1, progress: [], games: null })]) eq(`bukan cadangan ${J(t)}`, read(t), { error: 'bukan' });
  eq('bukan teks', readBackup(null, 1, 1), { error: 'bukan' });
  eq('versi cadangan lain', read(Object.assign({}, full, { v: 2 })), { error: 'versi' });
  eq('versi progres lain', read(packBackup({ v: 9, cases: {} }, games({}))), { error: 'versi' });
  eq('versi permainan lain', read(packBackup(prog({}), { v: 9, games: {} })), { error: 'versi' });
  eq('terlalu besar', read('x'.repeat(BACKUP_MAX + 1)), { error: 'besar' });

  // gabung
  let m = merge(prog({}), {}, prog({ a: A }, 'a'), { b: { g: 1 } });
  eq('ke perangkat kosong', m, { progress: prog({ a: A }, 'a'), games: { b: { g: 1 } }, sum: { cases: 1, games: ['b'], kept: 0 } });
  m = mergeBackup({ progress: m.progress, games: m.games }, full, IDS, LIM, () => true);
  eq('diulang: tidak berubah', [m.progress, m.sum], [prog({ a: A }, 'a'), { cases: 0, games: [], kept: 1 }]);
  m = merge(prog({ a: { solved: true, best: 30, score: 700, times: { 2: 60, 3: 200 } }, c: A }, 'c'), { b: { lokal: 1 } }, prog({ a: { solved: true, best: 40, score: 900, times: { 1: 50, 2: 80 } }, b: A }, 'a'), { b: { impor: 1 }, c: { impor: 1 } });
  eq('hasil terbaik dari keduanya', m.progress, prog({ a: { solved: true, best: 30, score: 900, times: { 1: 50, 2: 60, 3: 200 } }, c: A, b: A }, 'c'));
  eq('permainan perangkat ini dipertahankan', [m.games, m.sum], [{ b: { lokal: 1 }, c: { impor: 1 } }, { cases: 2, games: ['c'], kept: 1 }]);
  eq('best kosong tidak menang', merge(prog({ a: { solved: true, best: 0, score: 1 } }), {}, prog({ a: { solved: true, best: 25, score: 1 } }), {}).progress.cases.a.best, 25);
  eq('best kosong dari cadangan', merge(prog({ a: { solved: true, best: 25, score: 1 } }), {}, prog({ a: { solved: true, best: 0, score: 1 } }), {}).progress.cases.a.best, 25);
  eq('belum selesai tidak menghapus', merge(prog({ a: A }), {}, prog({ a: { solved: false, best: 1, score: 2000 } }), {}).progress.cases, { a: A });

  // isi tidak dipercaya
  eq('nilai ngawur', merge(prog({}), {}, prog({ a: { solved: true, best: -5, score: 99999, times: { 1: '<b>', 2: -1, 3: 1e99, 9: 4 } }, b: { solved: 'ya', score: 5 }, c: 7 }, 'zzz'), {}).progress, prog({ a: { solved: true, best: 0, score: 0 } }));
  const evil = read('{"app":"detektif-grid","v":1,"progress":{"v":1,"cases":{"__proto__":{"solved":true,"score":5},"asing":{"solved":true}},"last":"__proto__"},"games":{"v":1,"games":{"__proto__":{"a":{"x":1}},"asing":{}}}}').data;
  eq('id tak dikenal & __proto__', mergeBackup({ progress: prog({}), games: {} }, evil, IDS, LIM, () => true), { progress: prog({}), games: {}, sum: { cases: 0, games: [], kept: 0 } });
  checks++; if ({}.x !== undefined || {}.solved !== undefined) fail(null, 'cadangan: prototipe Object tercemar');
  eq('permainan tidak sah dibuang', merge(prog({}), {}, prog({}), { a: { x: 1 }, b: { x: 2 } }, (id) => id === 'b').games, { b: { x: 2 } });
  const cur = prog({ a: A }); merge(cur, {}, prog({ b: A }), {}); eq('masukan tidak diubah', cur, prog({ a: A }));
  return { checks };
};
