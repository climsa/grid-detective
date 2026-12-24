// Membuat src/data/tiers.js: tingkat target per kasus + kode cadangan yang tingkatnya sudah cocok.
// Jalankan: node tools/make-tiers.js   setelah menambah kasus, mengubah denah, mengganti angka level di tiers.js, atau mengubah
// difficulty.js / generator.js. Level yang sudah ada dipertahankan; kasus baru mendapat tingkat yang paling sering muncul.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..'), out = path.join(root, 'src/data/tiers.js');
const ctx = vm.createContext({ console });
const load = (f) => vm.runInContext(fs.readFileSync(path.join(root, 'src', f), 'utf8'), ctx, { filename: f });
['data/levels.js', 'js/engine.js', 'js/generator.js', 'js/difficulty.js'].forEach(load);
if (fs.existsSync(out)) load('data/tiers.js'); else vm.runInContext('var TIERS={}', ctx);
const { LEVELS, TIERS, generateCase, measure } = vm.runInContext('({LEVELS,TIERS,generateCase,measure})', ctx);

const POOL = 12, MAX = 1500;
const lines = [];
for (const lv of LEVELS.filter((l) => !l.practice)) {
  const by = [null, [], [], []];
  let level = TIERS[lv.id] && TIERS[lv.id].level;
  for (let s = 0; s < MAX; s++) {
    if (!level && s === 60) level = [1, 2, 3].sort((a, b) => by[b].length - by[a].length)[0];
    if (level && by[level].length >= POOL) break;
    const code = 100000 + ((s * 104729 + 7331) % 900000), g = generateCase(lv, code);
    if (g) by[measure({ ...lv, people: g.people }).level].push(code);
  }
  if (by[level].length < POOL) { console.error(`${lv.id}: hanya ${by[level].length} kode tingkat ${level}; pilih tingkat lain.`); process.exitCode = 1; }
  lines.push(`  '${lv.id}':{level:${level},codes:[${by[level].slice(0, POOL).join(',')}]}`);
}
fs.writeFileSync(out, `/* TIERS: tingkat target tiap kasus (1 Mudah, 2 Sedang, 3 Sulit; lihat js/difficulty.js) dan kode kasus cadangan yang
   tingkatnya sudah cocok. Dibuat oleh tools/make-tiers.js: angka level boleh diubah tangan, lalu jalankan skrip itu lagi. */
const TIERS={
${lines.join(',\n')}
};
`);
console.log(`${lines.length} kasus ditulis ke src/data/tiers.js`);
