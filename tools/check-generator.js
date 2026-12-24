// Tes generator acak (src/js/generator.js): setiap susunan yang dihasilkan harus punya TEPAT 1 solusi
// menurut solver game, sama dengan solusi yang diklaim generator, dan bentuk datanya benar.
// Seed tetap (deterministik), jadi hasil tes sama setiap kali dijalankan.
// Dipanggil dari tools/validate-cases.js (npm test); bisa juga sendiri: node tools/check-generator.js [jumlahSeed]
//
// generateCase() tidak boleh mengembalikan null pada seed tetap tes (task #25: batas percobaan dinaikkan 60 -> 200). Tiga tambahan:
//  - tools/golden-generator.json: hash susunan seed tetap dari generator SEBELUM perbaikan; harus sama persis (kode kasus
//    acak yang sudah dibagikan ke pemain tetap menghasilkan susunan yang sama).
//  - pasangan (kasus, seed) yang dulu null (dulunNull) harus kini menghasilkan susunan valid dengan solusi unik.
'use strict';
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.join(__dirname, '..');
const SEEDS = 8;               // seed per kasus (default); 41 kasus x 8 = sekitar 300 susunan
const CLUE_TYPES = ['row', 'col', 'room', 'notRoom', 'on', 'beside'];
const seedOf = (s) => 100000 + s * 7919; // 6 angka, seperti kode kasus di game

module.exports = function checkGenerator(fail, seedCount = SEEDS) {
  const ctx = vm.createContext({ console });
  for (const f of ['src/data/floors.js', 'src/data/levels.js', 'src/js/engine.js', 'src/js/generator.js']) {
    vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
  }
  const { LEVELS, solve, generateCase } = vm.runInContext('({LEVELS, solve, generateCase})', ctx);
  const stats = { layouts: 0, nulls: 0, maxMs: 0, nullCases: [], golden: 0, dulunNull: 0 };

  const hashOf = (g) => crypto.createHash('sha1').update(JSON.stringify(g.people) + JSON.stringify(g.sol)).digest('hex').slice(0, 12);

  // Satu (kasus, seed): periksa susunan; kembalikan hasil generateCase (atau null bila null/error).
  function checkOne(tpl, seed, checkDeterminism) {
    const tag = `generator ${tpl.id} seed ${seed}`;
    const t0 = Date.now();
    let g;
    try { g = generateCase(tpl, seed); } catch (e) { fail(tpl, `${tag}: generateCase melempar error: ${e.message}`); return null; }
    stats.maxMs = Math.max(stats.maxMs, Date.now() - t0);
    if (!g) { stats.nulls++; stats.nullCases.push(`${tpl.id} ${seed}`); fail(tpl, `${tag}: generateCase mengembalikan null (batas percobaan habis)`); return null; }
    stats.layouts++;

    // Determinisme: seed yang sama harus memberi susunan yang sama (kode kasus bisa dibagikan).
    if (checkDeterminism) {
      const g2 = generateCase(tpl, seed);
      if (!g2 || JSON.stringify(g2.people) !== JSON.stringify(g.people)) fail(tpl, `${tag}: tidak deterministik (seed sama, hasil beda)`);
    }

    const lv = Object.assign({}, tpl, { people: g.people });
    const sols = solve(lv, 3);
    if (sols.length !== 1) { fail(tpl, `${tag}: ${sols.length} solusi menurut solver (harus tepat 1)`); return g; }
    if (JSON.stringify(sols[0].pos) !== JSON.stringify(g.sol.pos) || sols[0].murderer !== g.sol.murderer) {
      fail(tpl, `${tag}: solusi dari solver berbeda dengan g.sol`);
    }
    const ids = g.people.map((p) => p.id).join();
    if (ids !== tpl.people.map((p) => p.id).join()) fail(tpl, `${tag}: daftar orang berubah`);
    for (const p of g.people) {
      if (p.victim) { if (p.clue && p.clue.length) fail(tpl, `${tag}: korban "${p.id}" punya clue`); continue; }
      if (!Array.isArray(p.clue) || !p.clue.length) { fail(tpl, `${tag}: "${p.id}" tanpa clue`); continue; }
      for (const k of p.clue) if (!CLUE_TYPES.includes(k.t)) fail(tpl, `${tag}: "${p.id}" clue jenis "${k.t}" tidak dikenal`);
    }
    return g;
  }

  const byId = Object.fromEntries(LEVELS.map((l) => [l.id, l]));
  for (const tpl of LEVELS) {
    if (tpl.practice) continue; // latihan tidak pernah diacak
    for (let s = 0; s < seedCount; s++) checkOne(tpl, seedOf(s), s < 2); // determinisme hanya 2 seed pertama (hemat waktu)
  }

  // Kode kasus lama harus tetap menghasilkan susunan yang sama (hash dari generator sebelum task #25).
  const golden = JSON.parse(fs.readFileSync(path.join(__dirname, 'golden-generator.json'), 'utf8'));
  let goldenN = 0;
  for (const [id, seeds] of Object.entries(golden.sama)) {
    if (!byId[id]) continue; // kasus dihapus dari LEVELS: tidak ada yang bisa dicek
    for (const [seed, want] of Object.entries(seeds)) {
      const g = generateCase(byId[id], +seed);
      goldenN++;
      if (!g || hashOf(g) !== want) fail(byId[id], `generator ${id} seed ${seed}: susunan berubah dari versi sebelumnya (kode kasus yang sudah dibagikan jadi beda). Bila sengaja, perbarui tools/golden-generator.json`);
    }
  }
  stats.golden = goldenN;

  // Seed yang dulu null (batas 60 habis) harus kini menghasilkan susunan valid.
  for (const [id, seed] of golden.dulunNull) if (byId[id]) checkOne(byId[id], seed, false);
  stats.dulunNull = golden.dulunNull.length;
  return stats;
};

if (require.main === module) {
  const errors = [];
  const n = +process.argv[2] || SEEDS;
  const st = module.exports((lv, msg) => errors.push(`[${lv && lv.id}] ${msg}`), n);
  console.log(`Generator: ${st.layouts} susunan acak dicek (${n} seed per kasus), ${st.nulls} seed menghasilkan null, waktu terlama satu panggilan ${st.maxMs} ms.`);
  if (st.nullCases.length) console.log(`Seed null (game memakai clue tetap): ${st.nullCases.join(', ')}`);
  if (errors.length) { console.error(`\n${errors.length} masalah:\n- ` + errors.join('\n- ')); process.exit(1); }
  console.log('Generator valid.');
}
