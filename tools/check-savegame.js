// Tes data permainan tersimpan (src/js/savegame.js). Dipanggil tools/validate-cases.js (ikut `npm test`), tanpa browser.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const G = require('../src/js/savegame.js');

module.exports = function checkSavegame(LEVELS, fail) {
  const src = (f) => fs.readFileSync(path.join(__dirname, '../src/js', f), 'utf8');
  const { buildBoard, solve, generateCase } = vm.runInNewContext(src('engine.js') + src('generator.js') + ';({buildBoard,solve,generateCase})', {});
  const LIM = { hints: 6, score: 1500 };
  let checks = 0;
  const ok = (id, cond, msg) => { checks++; if (!cond) fail({ id: `simpanan ${id}` }, msg); };
  const copy = (x) => JSON.parse(JSON.stringify(x));
  const state = (lv, pos, code) => {
    const ids = Object.keys(pos), first = ids[0], k = pos[ids[1]].join(',');
    return { lv, code, pos: { [first]: pos[first] }, marks: new Set([k]), notes: { [k]: [ids[1], ids[2]] }, hints: 2, hint: { id: first, tier: 2 }, score: 1400, wrong: 1 };
  };

  // simpan -> JSON -> muat menghasilkan keadaan yang sama: tiap kasus, clue tetap dan satu susunan acak
  for (const base of LEVELS) {
    const g = generateCase(base, 123456);
    for (const [lv, pos, code] of [[base, solve(base, 1)[0].pos, null], ...(g ? [[{ ...base, people: g.people }, g.sol.pos, 123456]] : [])]) {
      const S = state(lv, pos, code), u = G.unpackGame(copy(G.packGame(S, 61234.4)), lv, buildBoard(lv), LIM);
      const want = { pos: S.pos, marks: [...S.marks], notes: S.notes, hints: 2, hint: S.hint, score: 1400, wrong: 1, ms: 61234 };
      ok(lv.id, u && JSON.stringify({ ...u, marks: [...u.marks] }) === JSON.stringify(want), 'simpan lalu muat tidak menghasilkan keadaan yang sama');
    }
    if (g) ok(base.id, G.gameSig(base) !== G.gameSig({ ...base, people: g.people }), 'sidik clue tetap dan susunan acak seharusnya berbeda');
  }

  // data rusak atau kasus berubah: ditolak (null) tanpa error
  const lv = LEVELS[0], b = buildBoard(lv), S = state(lv, solve(lv, 1)[0].pos, null), good = copy(G.packGame(S, 5000));
  const ids = lv.people.map((p) => p.id), o = lv.objects.find((x) => !lv.kinds[x.kind].walkable), free = Object.values(good.pos)[0];
  const bad = {
    'bukan objek': 5, null: null, 'sidik beda': { ...good, sig: 'x' }, 'kode salah': { ...good, code: 12 }, 'kode hilang': { ...good, code: undefined },
    'orang tak dikenal': { ...good, pos: { zzz: free } }, 'di luar denah': { ...good, pos: { [ids[0]]: [99, 0] } }, 'posisi bukan angka': { ...good, pos: { [ids[0]]: ['<b>', 0] } },
    'di atas perabot': { ...good, pos: { [ids[0]]: [o.r, o.c] } }, 'dua orang satu kotak': { ...good, pos: { [ids[0]]: free, [ids[1]]: free } },
    'tanda salah': { ...good, marks: ['a'] }, 'tanda bukan larik': { ...good, marks: {} }, 'catatan salah': { ...good, notes: { [free.join(',')]: ['zzz'] } },
    'bantuan berlebih': { ...good, hints: 7 }, 'skor berlebih': { ...good, score: 99999 }, 'skor teks': { ...good, score: '1400' }, 'waktu negatif': { ...good, ms: -1 },
  };
  for (const [name, d] of Object.entries(bad)) {
    let r; try { r = G.unpackGame(d, lv, b, LIM); } catch (e) { r = e; }
    ok(name, r === null, `seharusnya ditolak, dapat ${r instanceof Error ? r.message : JSON.stringify(r)}`);
  }
  ok('lengkap', G.unpackGame(good, lv, b, LIM) !== null, 'data yang benar tidak boleh ditolak');
  for (const raw of [null, 5, [], {}, { v: 99, games: { a: 1 } }, { v: 1, games: [] }]) ok('wadah', Object.keys(G.readGames(raw)).length === 0, `wadah ${JSON.stringify(raw)} seharusnya dianggap kosong`);
  return { checks };
};
