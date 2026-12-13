// Tes generator acak (src/js/generator.js): setiap susunan yang dihasilkan harus punya TEPAT 1 solusi
// menurut solver game, sama dengan solusi yang diklaim generator, dan bentuk datanya benar.
// Seed tetap (deterministik), jadi hasil tes sama setiap kali dijalankan.
// Dipanggil dari tools/validate-cases.js (npm test); bisa juga sendiri: node tools/check-generator.js [jumlahSeed]
//
// Catatan: generateCase() boleh mengembalikan null (game lalu memakai clue tetap). Itu bukan kegagalan
// susunan, tetapi dihitung dan dilaporkan; tes gagal bila suatu kasus null lebih dari MAX_NULL_RATIO.
'use strict';
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const SEEDS = 8;               // seed per kasus (default); 41 kasus x 8 = sekitar 300 susunan
const MAX_NULL_RATIO = 0.5;    // kasus yang gagal dibuat lebih dari separuh seed dianggap rusak
const CLUE_TYPES = ['row', 'col', 'room', 'notRoom', 'on', 'beside'];
const seedOf = (s) => 100000 + s * 7919; // 6 angka, seperti kode kasus di game

module.exports = function checkGenerator(fail, seedCount = SEEDS) {
  const ctx = vm.createContext({ console });
  for (const f of ['src/data/floors.js', 'src/data/levels.js', 'src/js/engine.js', 'src/js/generator.js']) {
    vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
  }
  const { LEVELS, solve, generateCase } = vm.runInContext('({LEVELS, solve, generateCase})', ctx);
  const stats = { layouts: 0, nulls: 0, maxMs: 0, nullCases: [] };

  for (const tpl of LEVELS) {
    let nulls = 0;
    for (let s = 0; s < seedCount; s++) {
      const seed = seedOf(s);
      const tag = `generator ${tpl.id} seed ${seed}`;
      const t0 = Date.now();
      let g;
      try { g = generateCase(tpl, seed); } catch (e) { fail(tpl, `${tag}: generateCase melempar error: ${e.message}`); continue; }
      stats.maxMs = Math.max(stats.maxMs, Date.now() - t0);
      if (!g) { nulls++; stats.nulls++; continue; }
      stats.layouts++;

      // Determinisme: seed yang sama harus memberi susunan yang sama (kode kasus bisa dibagikan).
      if (s < 2) { // hanya 2 seed pertama per kasus, agar tes tidak dua kali lebih lama
        const g2 = generateCase(tpl, seed);
        if (!g2 || JSON.stringify(g2.people) !== JSON.stringify(g.people)) fail(tpl, `${tag}: tidak deterministik (seed sama, hasil beda)`);
      }

      const lv = Object.assign({}, tpl, { people: g.people });
      const sols = solve(lv, 3);
      if (sols.length !== 1) { fail(tpl, `${tag}: ${sols.length} solusi menurut solver (harus tepat 1)`); continue; }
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
    }
    if (nulls / seedCount > MAX_NULL_RATIO) fail(tpl, `generator gagal membuat susunan pada ${nulls} dari ${seedCount} seed (maks. ${MAX_NULL_RATIO * 100}%)`);
    if (nulls) stats.nullCases.push(`${tpl.id} ${nulls}/${seedCount}`);
  }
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
