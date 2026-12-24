// Tes tingkat kesulitan (src/js/difficulty.js, src/data/tiers.js). Dipanggil tools/validate-cases.js (ikut `npm test`).
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

module.exports = function checkDifficulty(fail) {
  const ctx = vm.createContext({ console });
  for (const f of ['data/levels.js', 'data/tiers.js', 'js/engine.js', 'js/generator.js', 'js/difficulty.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '../src', f), 'utf8'), ctx, { filename: f });
  const { LEVELS, TIERS, solve, generateCase, measure } = vm.runInContext('({LEVELS,TIERS,solve,generateCase,measure})', ctx);
  const st = { cases: 0, per: [0, 0, 0], codes: 0, solved: 0 };
  // pengukur tidak boleh mencoret jawaban; bila selesai, hasilnya sama dengan solver
  const sound = (lv, pos, what) => {
    const m = measure(lv);
    if (!m) { fail(lv, `${what}: pengukur tingkat menemukan pertentangan pada susunan yang sah`); return 0; }
    lv.people.forEach((p, i) => { if (!m.cells[i].some(([r, c]) => r === pos[p.id][0] && c === pos[p.id][1])) fail(lv, `${what}: pengukur tingkat mencoret jawaban "${p.id}"`); });
    if (m.cells.every((x) => x.length === 1)) st.solved++;
    return m.level;
  };
  for (const lv of LEVELS) {
    sound(lv, solve(lv, 1)[0].pos, 'clue tetap');
    if (lv.practice) continue;
    const t = TIERS[lv.id];
    if (!t || ![1, 2, 3].includes(t.level) || !Array.isArray(t.codes) || t.codes.length < 10) { fail(lv, 'belum punya tingkat di src/data/tiers.js; jalankan: node tools/make-tiers.js'); continue; }
    st.cases++; st.per[t.level - 1]++;
    if (new Set(t.codes).size !== t.codes.length) fail(lv, 'kode cadangan dobel di tiers.js');
    for (const code of t.codes) {
      const g = code >= 100000 && code <= 999999 ? generateCase(lv, code) : null;
      if (!g) { fail(lv, `kode cadangan ${code} tidak menghasilkan susunan`); continue; }
      const level = sound({ ...lv, people: g.people }, g.sol.pos, `kode ${code}`);
      if (level !== t.level) fail(lv, `kode cadangan ${code} bertingkat ${level}, seharusnya ${t.level}; jalankan: node tools/make-tiers.js`);
      st.codes++;
    }
  }
  for (const id of Object.keys(TIERS)) if (!LEVELS.some((l) => l.id === id)) fail({ id }, 'ada di tiers.js tetapi tidak di levels.js; jalankan: node tools/make-tiers.js');
  return st;
};
