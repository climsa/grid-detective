// Cek petunjuk bertahap terhadap solusi unik solver, untuk setiap kasus (termasuk 9×9) dan susunan acak.
// Dipanggil dari tools/validate-cases.js (jadi ikut `npm test`). Memakai hintList/hintFor/hintTarget dari src/js/engine.js.
// Yang dicek tiap karakter: (1) setiap kondisi petunjuk benar untuk kotak jawaban solusi unik (dihitung ulang di sini dengan
// condOk, bukan memercayai hintList); (2) tingkat awal menyisakan >= 2 kotak kandidat (tidak membuka jawaban sekaligus) dan
// kandidat menyempit ketat; (3) tingkat terakhir = kotak jawaban persis; (4) memakai petunjuk dari papan kosong sampai
// habis menghasilkan tepat solusi unik.
'use strict';

function cellsMatching(api, b, conds) {
  const out = [];
  for (let r = 0; r < b.R; r++) for (let c = 0; c < b.C; c++)
    if (b.walkable(b.cells[r][c]) && conds.every((k) => api.condOk(b, k, r, c))) out.push([r, c]);
  return out;
}

function checkLevelHints(api, lv, label, fail, stats) {
  const sols = api.solve(lv, 50); // semua solusi (seharusnya tepat satu)
  if (sols.length !== 1) return; // sudah dilaporkan oleh pemeriksaan solusi tunggal
  const sol = sols[0], b = api.buildBoard(lv);
  const same = (a, c) => !!a && !!c && a[0] === c[0] && a[1] === c[1];

  for (const p of lv.people) {
    const [r, c] = sol.pos[p.id];
    const list = api.hintList(lv, sol, p.id), who = `${label}: ${p.id}`;
    if (list.length < 2 || list.length > 3) { fail(lv, `${who} jumlah tingkat ${list.length}, harus 2-3`); continue; }
    stats.persons++; if (list.length === 2) stats.skipped++;
    let prev = Infinity;
    list.forEach((h, i) => {
      const tag = `${who} tingkat ${i + 1}`;
      if (h.tier !== i + 1 || h.id !== p.id || !h.text) fail(lv, `${tag} tidak valid`);
      const cand = cellsMatching(api, b, h.conds);
      if (!cand.some((q) => same(q, [r, c]))) fail(lv, `${tag} SALAH: kondisi tidak cocok dengan kotak jawaban`);
      if (h.n !== cand.length) fail(lv, `${tag} jumlah kandidat ${h.n} != hitung ulang ${cand.length}`);
      if (cand.length >= prev) fail(lv, `${tag} tidak menyempit (${cand.length} kandidat, sebelumnya ${prev})`);
      prev = cand.length;
      if (i < list.length - 1) {
        if (cand.length < 2) fail(lv, `${tag} sudah menunjuk satu kotak (${cand.length} kandidat)`);
        if (h.cell) fail(lv, `${tag} membawa kotak pasti sebelum tingkat terakhir`);
        if (h.conds.some((k) => k.t === 'row') && h.conds.some((k) => k.t === 'col')) fail(lv, `${tag} membuka baris dan kolom sekaligus`);
      } else if (!same(h.cell, [r, c]) || cand.length !== 1 || !h.last) fail(lv, `${tag} (terakhir) bukan kotak jawaban`);
    });
  }

  // simulasi permainan: ambil petunjuk sampai habis dari papan kosong; hasil harus tepat solusi unik
  const pos = {};
  let steps = 0;
  for (let t = api.hintTarget(lv, sol, pos); t; t = api.hintTarget(lv, sol, pos)) {
    if (++steps > lv.people.length) { fail(lv, `${label}: simulasi petunjuk tidak berhenti`); return; }
    let h, tier = 0;
    do { h = api.hintFor(lv, sol, t.id, ++tier); } while (!h.last && tier < 10);
    for (const id of Object.keys(pos)) if (same(pos[id], h.cell)) delete pos[id];
    pos[t.id] = h.cell;
  }
  if (lv.people.some((p) => !same(pos[p.id], sol.pos[p.id]))) fail(lv, `${label}: hasil simulasi petunjuk tidak sama dengan solusi unik`);
}

// api: { LEVELS, solve, buildBoard, condOk, hintList, hintFor, hintTarget, generateCase }
module.exports = function checkHints(api, fail, seeds = [1, 2, 3]) {
  const stats = { levels: 0, random: 0, persons: 0, skipped: 0 };
  for (const lv of api.LEVELS) {
    checkLevelHints(api, lv, 'petunjuk', fail, stats);
    stats.levels++;
    for (const seed of seeds) { // mode acak: clue baru per seed, solusi unik dari solver
      const g = api.generateCase(lv, seed);
      if (!g) continue;
      checkLevelHints(api, Object.assign({}, lv, { people: g.people }), `petunjuk acak seed ${seed}`, fail, stats);
      stats.random++;
    }
  }
  return stats;
};
