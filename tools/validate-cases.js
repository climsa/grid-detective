// Validasi semua kasus: data lengkap + solusi ada dan tunggal.
// Jalankan: node tools/validate-cases.js   (atau: npm test)
// Satu kasus saja:
//   node tools/validate-cases.js --id <id-kasus>      kasus yang sudah ada di src/data/levels.js
//   node tools/validate-cases.js --file <berkas.js>   kasus baru di berkas terpisah, sebelum dimasukkan ke levels.js
//     (isi berkas: satu objek kasus `{ id:..., ... }`, atau array berisi objek kasus)
// Memakai solver milik game (src/js/engine.js) apa adanya lewat node:vm, tanpa browser dan tanpa salinan.
// Exit code 1 bila ada kasus yang gagal.
'use strict';
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const ctx = vm.createContext({ console });
for (const f of ['src/data/floors.js', 'src/data/levels.js', 'src/js/engine.js', 'src/js/generator.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
}
const { LEVELS, FLOORS, solve } = vm.runInContext('({LEVELS, FLOORS, solve})', ctx);
const gameApi = vm.runInContext('({LEVELS, solve, buildBoard, condOk, hintList, hintFor, hintTarget, generateCase})', ctx);

const args = process.argv.slice(2);
const argOf = (k) => { const i = args.indexOf(k); return i < 0 ? null : args[i + 1]; };
const wantFile = argOf('--file'), wantId = argOf('--id');
const usage = () => { console.error('Pemakaian: node tools/validate-cases.js [--id <id-kasus> | --file <berkas.js>]'); process.exit(2); };
if (args.some((a) => a.startsWith('--') && a !== '--file' && a !== '--id') || (args.includes('--file') && !wantFile) || (args.includes('--id') && !wantId) || (wantFile && wantId)) usage();

const MAIN_COUNT = 40; // sama dengan CASE_COUNT di src/js/ui.js
const is9x9 = (lv) => lv.rooms.length === 9 && lv.rooms[0].length === 9;
const errors = [];
const fail = (lv, msg) => errors.push(`[${lv && lv.id ? lv.id : '?'}] ${msg}`);

function checkData(lv) {
  const need = ['id', 'title', 'intro'];
  for (const k of need) if (!lv[k] || typeof lv[k] !== 'string') fail(lv, `field "${k}" kosong atau bukan teks`);
  if (!Array.isArray(lv.rooms) || !lv.rooms.length) return fail(lv, 'rooms kosong'), false;
  const R = lv.rooms.length, C = lv.rooms[0].length;
  if (lv.rooms.some((row) => row.length !== C)) return fail(lv, 'denah rooms tidak persegi panjang'), false;
  for (const ch of new Set(lv.rooms.join(''))) {
    const ri = lv.roomInfo && lv.roomInfo[ch];
    if (!ri) fail(lv, `ruangan "${ch}" tidak ada di roomInfo`);
    else {
      if (!ri.name) fail(lv, `roomInfo.${ch} tanpa name`);
      if (!FLOORS[ri.floor]) fail(lv, `roomInfo.${ch}.floor "${ri.floor}" tidak ada di FLOORS`);
    }
  }
  const taken = new Set();
  (lv.objects || []).forEach((o, i) => {
    if (!lv.kinds || !lv.kinds[o.kind]) fail(lv, `objects[${i}] memakai kind "${o.kind}" yang tidak ada di kinds`);
    const w = o.w || 1, h = o.h || 1;
    if (o.r < 0 || o.c < 0 || o.r + h > R || o.c + w > C) return fail(lv, `objects[${i}] (${o.kind}) keluar dari denah`);
    for (let dr = 0; dr < h; dr++) for (let dc = 0; dc < w; dc++) {
      const key = `${o.r + dr},${o.c + dc}`;
      if (taken.has(key)) fail(lv, `objects[${i}] (${o.kind}) menumpuk di kotak ${key}`);
      taken.add(key);
    }
  });
  const people = lv.people || [];
  const ids = new Set();
  for (const p of people) {
    if (!p.id || !p.name) fail(lv, 'ada orang tanpa id/name');
    if (ids.has(p.id)) fail(lv, `id orang "${p.id}" dobel`);
    ids.add(p.id);
    if (!p.victim && !(Array.isArray(p.clue) && p.clue.length)) fail(lv, `tersangka "${p.id}" tanpa clue`);
    for (const k of p.clue || []) {
      if (['room', 'notRoom'].includes(k.t) && !(lv.roomInfo && lv.roomInfo[k.v])) fail(lv, `clue "${p.id}" merujuk ruangan "${k.v}" yang tidak ada`);
      if (['on', 'beside'].includes(k.t) && !(lv.kinds && lv.kinds[k.v])) fail(lv, `clue "${p.id}" merujuk kind "${k.v}" yang tidak ada`);
    }
  }
  for (const p of people) for (const k of p.clue || []) {
    if (!['row', 'col', 'room', 'notRoom', 'on', 'beside'].includes(k.t)) fail(lv, `clue "${p.id}" memakai jenis "${k.t}" yang tidak dikenal (pilihan: row, col, room, notRoom, on, beside)`);
    if (['row', 'col'].includes(k.t) && !(Number.isInteger(k.v) && k.v >= 0 && k.v < (k.t === 'row' ? R : C))) fail(lv, `clue "${p.id}" ${k.t} ${k.v} di luar denah (0-${(k.t === 'row' ? R : C) - 1})`);
  }
  const victims = people.filter((p) => p.victim).length;
  if (victims !== 1) fail(lv, `harus tepat 1 korban, ditemukan ${victims}`);
  if (people.length > Math.min(R, C)) fail(lv, `jumlah orang (${people.length}) melebihi min(baris, kolom) = ${Math.min(R, C)}`);
  return true;
}

// Kasus latihan: pemandu mencakup semua orang, dan mengikuti langkahnya selalu menyisakan tepat satu kotak yang mungkin untuk
// orang berikutnya (clue sendiri + baris/kolom yang belum terpakai), jadi tiap langkah memang bisa disimpulkan pemain.
function checkCoach(lv) {
  const steps = lv.coach || [], sol = solve(lv, 1)[0], b = gameApi.buildBoard(lv);
  if (steps.length !== lv.people.length || new Set(steps.map((s) => s.id)).size !== steps.length || !sol) return fail(lv, 'coach harus memuat tiap orang tepat sekali');
  const used = [];
  for (const s of steps) {
    const p = lv.people.find((x) => x.id === s.id);
    if (!p || !s.text) { fail(lv, `coach "${s.id}" tidak dikenal atau tanpa teks`); continue; }
    const free = b.cells.flat().filter((c) => b.walkable(c) && (p.clue || []).every((k) => gameApi.condOk(b, k, c.r, c.c)) && !used.some(([r, q]) => r === c.r || q === c.c));
    const [r, c] = sol.pos[p.id];
    if (free.length !== 1 || free[0].r !== r || free[0].c !== c) fail(lv, `coach "${s.id}": ada ${free.length} kotak yang mungkin pada langkah ini, seharusnya 1`);
    used.push([r, c]);
  }
}

// Struktur set kasus
if (!Array.isArray(LEVELS)) { console.error('LEVELS bukan array'); process.exit(1); }
const ids = LEVELS.map((l) => l.id);
const main = LEVELS.filter((l) => !is9x9(l) && !l.practice);
const practice = LEVELS.filter((l) => l.practice);
const special = LEVELS.filter(is9x9);
let targets = LEVELS;
if (wantId) {
  targets = LEVELS.filter((l) => l.id === wantId);
  if (!targets.length) { console.error(`Kasus dengan id "${wantId}" tidak ada di src/data/levels.js.\nId yang ada: ${ids.join(', ')}`); process.exit(1); }
} else if (wantFile) {
  let src;
  try { src = fs.readFileSync(path.resolve(wantFile), 'utf8'); } catch (e) { console.error(`Tidak bisa membaca berkas "${wantFile}": ${e.message}`); process.exit(1); }
  let val;
  try { val = vm.runInContext('(' + src.replace(/^\s*(?:const|let|var)\s+\w+\s*=\s*/, '').replace(/[\s;,]+$/, '') + '\n)', ctx, { filename: wantFile }); }
  catch (e) { console.error(`Berkas "${wantFile}" bukan objek/array JavaScript yang valid: ${e.message}`); process.exit(1); }
  const list = Array.isArray(val) ? val : [val];
  if (!list.length || list.some((l) => !l || typeof l !== 'object' || Array.isArray(l))) { console.error('Isi berkas harus satu objek kasus, atau array berisi objek kasus.'); process.exit(1); }
  targets = list;
  list.forEach((l, i) => {
    if (ids.includes(l.id)) fail(l, `id sudah dipakai kasus lain di levels.js`);
    if (list.findIndex((x) => x.id === l.id) !== i) fail(l, 'id kasus dobel di berkas ini');
  });
} else {
  ids.forEach((id, i) => { if (ids.indexOf(id) !== i) fail({ id }, 'id kasus dobel'); });
  if (main.length < MAIN_COUNT) fail(null, `kasus utama ${main.length}, seharusnya minimal ${MAIN_COUNT}`);
  if (practice.length !== 1) fail(null, `harus tepat 1 kasus latihan (practice:true), ditemukan ${practice.length}`);
  for (const l of practice) checkCoach(l);
  if (!special.length) fail(null, 'tidak ada kasus Mode Khusus 9×9');
}

let checked = 0;
for (const lv of targets) {
  checked++;
  const before = errors.length;
  const ok = checkData(lv);
  let n = null;
  if (ok && errors.length === before) {
    try { n = solve(lv, 2).length; } catch (e) { fail(lv, `solver error: ${e.message}`); }
    if (n === 0) fail(lv, 'TIDAK ADA solusi: clue bertentangan atau terlalu ketat');
    else if (n > 1) fail(lv, 'LEBIH DARI SATU solusi: clue kurang, tambah/ubah clue sampai tunggal');
  }
  console.log(`${errors.length === before && !errors.some((e) => e.startsWith(`[${lv.id}] id `)) ? 'ok  ' : 'GAGAL'} ${lv.id}${n !== null ? ` (${n} solusi)` : ''}`);
}

// petunjuk bertahap (task #6/#7): tiap tingkat dicek terhadap solusi unik, termasuk 9×9 dan susunan acak
const hintStats = (errors.length || wantId || wantFile) ? null : require('./check-hints')(gameApi, fail);
if (hintStats) console.log(`\nPetunjuk: ${hintStats.levels} kasus + ${hintStats.random} susunan acak dicek (${hintStats.persons} karakter, ${hintStats.skipped} tanpa tingkat tengah).`);

// penyimpanan progres pemain (task #3/#16): simpan/muat, migrasi, data rusak, localStorage hilang, reset
if (!wantId && !wantFile) {
  const progStats = require('./check-progress')(fs.readFileSync(path.join(root, 'src/js/ui.js'), 'utf8'), fail);
  console.log(`Progres: ${progStats.checks} pemeriksaan penyimpanan progres.`);
  const saveStats = require('./check-savegame')(LEVELS, fail);
  console.log(`Permainan tersimpan: ${saveStats.checks} pemeriksaan simpan & lanjut.`);
  const backupStats = require('./check-backup')(fail);
  console.log(`Cadangan progres: ${backupStats.checks} pemeriksaan ekspor & impor.`);
  const dailyStats = require('./check-daily')(fail);
  console.log(`Kasus Harian: ${dailyStats.days} hari jadwal, ${dailyStats.checks} pemeriksaan.`);
  const swStats = require('./make-sw').check(fail);
  console.log(`Main offline: ${swStats.files} berkas di daftar sw.js.`);
}

// Generator acak: susunan dari src/js/generator.js harus punya solusi tunggal (seed tetap). Lihat tools/check-generator.js.
// Hanya pada validasi penuh; mode --id/--file memeriksa satu kasus saja.
if (!wantId && !wantFile) {
  const gen = require('./check-generator')(fail);
  const diff = require('./check-difficulty')(fail);
  console.log(`\nTingkat: ${diff.cases} kasus (${diff.per.join('/')} Mudah/Sedang/Sulit), ${diff.codes} kode cadangan cocok, ${diff.solved} susunan terpecahkan oleh pengukur.`);
  console.log(`\nGenerator: ${gen.layouts} susunan acak dicek, ${gen.nulls} null, ${gen.golden} kode kasus lama sama persis, ${gen.dulunNull} seed yang dulu null kini valid; panggilan terlama ${gen.maxMs} ms.`);
}

console.log(wantId || wantFile ? `\n${checked} kasus diperiksa.` : `\n${checked} kasus diperiksa (${main.length} utama, ${special.length} khusus 9×9, ${practice.length} latihan).`);
if (errors.length) {
  console.error(`\n${errors.length} masalah:\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log(wantId || wantFile ? 'Kasus valid.' : 'Semua kasus valid.');
