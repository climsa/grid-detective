// Tes Kasus Harian (src/js/daily.js): jadwal, pergantian hari WIB, dan data tersimpan. Dipanggil tools/validate-cases.js (ikut `npm test`).
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Jadwal yang sudah terbit. Bila gagal: jadwal berubah, dan pemain dengan versi game berbeda mendapat kasus berbeda di hari yang sama.
// Perbarui hanya bila perubahan itu disengaja (node -e "require('./tools/check-daily.js').print()").
const GOLDEN = {
  '2026-12-27': 'dayung-terakhir-perahu-naga/203239',
  '2026-12-28': 'lampu-padam-perpustakaan/504703',
  '2026-12-29': 'homestay-kabut-dieng/301715',
  '2026-12-30': 'kain-batik-tertukar/813749',
  '2026-12-31': 'foto-pernikahan-terlarang/899624',
  '2027-01-01': 'kapal-nusantara/264032',
  '2027-01-02': 'kondangan-salah-alamat/943598',
  '2027-01-16': 'kapal-terakhir-badai/350015',
  '2027-04-06': 'kapal-terakhir-badai/131125',
  '2027-12-28': 'kondangan-salah-alamat/461734',
};

function load() {
  // tanpa jam dan tanpa Math.random: jadwal tidak boleh bergantung pada kecepatan perangkat atau kebetulan
  const ctx = vm.createContext({ console });
  for (const f of ['data/levels.js', 'data/tiers.js', 'js/engine.js', 'js/generator.js', 'js/difficulty.js', 'js/daily.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '../src', f), 'utf8'), ctx, { filename: f });
  vm.runInContext("Date.now=()=>{throw new Error('Date.now dipakai')};Math.random=()=>{throw new Error('Math.random dipakai')};", ctx);
  const api = vm.runInContext('({LEVELS,TIERS,generateCase,measure,solve,dailyCase,dayKey,isDay,dayLabel,cleanDaily,emptyDaily,mergeDaily,DAILY_COUNT})', ctx);
  api.ids = api.LEVELS.filter((l) => !l.practice && !(l.rooms.length === 9 && l.rooms[0].length === 9)).slice(0, 40).map((l) => l.id); // sama dengan MAIN_IDX di ui.js
  return api;
}
const day = (i) => new Date(Date.UTC(2026, 11, 27 + i)).toISOString().slice(0, 10);

module.exports = function checkDaily(fail) {
  const G = load(), J = JSON.stringify; let checks = 0, days = 0;
  const lv = { id: 'kasus harian' };
  const eq = (name, got, want) => { checks++; if (J(got) !== J(want)) fail(lv, `${name}: hasil ${J(got)}, seharusnya ${J(want)}`); };

  // hari berganti pukul 00.00 WIB
  eq('23.59.59 WIB', G.dayKey(Date.UTC(2026, 11, 27, 16, 59, 59, 999)), '2026-12-27');
  eq('00.00 WIB', G.dayKey(Date.UTC(2026, 11, 27, 17)), '2026-12-28');
  eq('ganti tahun', G.dayKey(Date.UTC(2026, 11, 31, 17)), '2027-01-01');
  eq('29 Februari', G.dayKey(Date.UTC(2028, 1, 28, 17)), '2028-02-29');
  eq('tanggal sah', ['2026-12-27', '2028-02-29', '2027-02-29', '2026-13-01', '2026-1-1', '', null, '__proto__'].map(G.isDay), [true, true, false, false, false, false, false, false]);
  eq('label', G.dayLabel('2027-01-05'), '5 Januari 2027');

  // jadwal: 80 hari berturut-turut sah, tingkat sesuai target, semua kasus muncul sekali per 40 hari
  const seen = [];
  for (let i = 0; i < 80; i++) {
    const k = day(i), c = G.dailyCase(k, G.ids), base = G.LEVELS.find((l) => l.id === c.id), g = G.generateCase(base, c.code); days++; checks++;
    if (!g || c.code < 100000 || c.code > 999999) { fail(lv, `${k}: kode ${c.code} tidak menghasilkan susunan`); continue; }
    const played = { ...base, people: g.people };
    if (G.measure(played).level !== c.level || c.level !== G.TIERS[c.id].level) fail(lv, `${k}: tingkat tidak sesuai target`);
    if (G.solve(played, 2).length !== 1) fail(lv, `${k}: solusi tidak tunggal`);
    seen.push(c.id);
  }
  for (const s of [seen.slice(0, 40), seen.slice(40)]) eq('kasus berbeda dalam 40 hari', new Set(s).size, 40);
  eq('jadwal terbit', Object.fromEntries(Object.keys(GOLDEN).map((k) => [k, short(G.dailyCase(k, G.ids))])), GOLDEN);
  eq('kasus tambahan di akhir tidak mengubah jadwal', G.dailyCase(day(3), [...G.ids, 'baru']), G.dailyCase(day(3), G.ids));

  // data tersimpan
  const R = { score: 1500, secs: 61, level: 2 }, E = { v: 1, days: {}, game: null };
  for (const x of [null, 5, [], 'x', {}, { v: 2, days: { '2026-12-27': R } }, { v: 1, days: [], game: [] }, { v: 1, days: { '2026-12-27': { score: '<b>', secs: 1, level: 1 }, '2026-99-01': R, protox: R }, game: { day: 'x' } }]) eq(`rusak ${J(x)}`, G.cleanDaily(x), E);
  eq('simpan & muat', G.cleanDaily(JSON.parse(J({ v: 1, days: { '2026-12-27': { ...R, asing: 1 } }, game: { day: '2026-12-27', a: 1 } }))), { v: 1, days: { '2026-12-27': R }, game: { day: '2026-12-27', a: 1 } });
  const cur = { v: 1, days: { '2026-12-26': R }, game: null }, T = '2026-12-27', yes = () => true;
  let m = G.mergeDaily(cur, { v: 1, days: { '2026-12-26': { ...R, score: 2000 }, [T]: R, '2026-12-28': R }, game: { day: T, x: 1 } }, T, yes);
  eq('gabung: hasil perangkat menang, masa depan ditolak', m, { daily: { v: 1, days: { '2026-12-26': R, [T]: R }, game: { day: T, x: 1 } }, days: 1, game: true });
  eq('gabung: permainan perangkat dipertahankan', G.mergeDaily({ ...cur, game: { day: T, lokal: 1 } }, { v: 1, days: {}, game: { day: T, x: 1 } }, T, yes).daily.game, { day: T, lokal: 1 });
  eq('gabung: permainan basi atau tidak sah dibuang', [G.mergeDaily(cur, { v: 1, days: {}, game: { day: '2026-12-26' } }, T, yes).game, G.mergeDaily(cur, { v: 1, days: {}, game: { day: T } }, T, () => false).game], [false, false]);
  eq('gabung: cadangan lama tanpa daily', G.mergeDaily(cur, undefined, T, yes), { daily: cur, days: 0, game: false });
  return { checks, days };
};
const short = (c) => `${c.id}/${c.code}`;
module.exports.print = () => { const G = load(); console.log(JSON.stringify(Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 20, 100, 366].map((i) => [day(i), short(G.dailyCase(day(i), G.ids))])), null, 2)); };
