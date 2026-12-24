/* SAVEGAME: simpan & lanjutkan permainan yang sedang berjalan. Fungsi murni (tanpa DOM/localStorage); ui.js yang membaca & menulis.
   Disimpan di 'dgrid:games', terpisah dari 'dgrid:progress' (format progres tidak berubah):
     {v:1, games:{<id kasus>:{sig,code,pos,marks,notes,hints,hint,score,wrong,ms}}}   satu permainan per kasus.
   sig = sidik denah + clue. Bila data kasus atau generator berubah setelah permainan disimpan, sidiknya beda dan simpanan
   dibuang, supaya posisi lama tidak dipasang pada teka-teki yang sudah berbeda. Riwayat undo tidak disimpan.
   Bila bentuk data berubah, naikkan GAME_V (simpanan versi lain diabaikan). */
const GAME_V=1;
const sgObj=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
const sgInt=(n,lo,hi)=>Number.isInteger(n)&&n>=lo&&n<=hi;
function readGames(raw){return sgObj(raw)&&raw.v===GAME_V&&sgObj(raw.games)?raw.games:{};}
function gameSig(lv){
  const s=JSON.stringify([lv.rooms,lv.objects.map(o=>[o.kind,o.r,o.c,o.w||1,o.h||1]),lv.people.map(p=>[p.id,!!p.victim,p.clue||null])]);
  let h=0x811c9dc5;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),0x01000193);
  return (h>>>0).toString(36);
}
function packGame(S,ms){
  return {sig:gameSig(S.lv),code:S.code,pos:S.pos,marks:[...S.marks],notes:S.notes,hints:S.hints,hint:S.hint||null,score:S.score,wrong:S.wrong,ms:Math.round(ms)};
}
/* Pemeriksaan ringan sebelum denah dibuat: kode kasus simpanan sah? (null = clue tetap) */
function savedCodeOk(g){return sgObj(g)&&(g.code===null||sgInt(g.code,100000,999999));}
/* Data simpanan -> potongan state S yang bersih, atau null bila tidak cocok/rusak. lim = {hints,score} batas atas. */
function unpackGame(g,lv,b,lim){
  if(!savedCodeOk(g)||g.sig!==gameSig(lv)||!sgObj(g.pos)||!Array.isArray(g.marks)||!sgObj(g.notes))return null;
  if(!sgInt(g.hints,0,lim.hints)||!sgInt(g.score,0,lim.score)||!sgInt(g.wrong,0,1e6)||!sgInt(g.ms,0,1e12))return null;
  const ids=new Set(lv.people.map(p=>p.id)),used=new Set();
  const free=k=>{const m=/^(\d+),(\d+)$/.exec(k);return !!m&&+m[1]<b.R&&+m[2]<b.C&&b.walkable(b.cells[+m[1]][+m[2]]);};
  const pos={},notes={};
  for(const id of Object.keys(g.pos)){
    const q=g.pos[id];if(!ids.has(id)||!Array.isArray(q)||q.length!==2)return null;
    const k=q.join(',');if(!free(k)||used.has(k))return null;
    used.add(k);pos[id]=[q[0],q[1]].map(Number);
  }
  if(!g.marks.every(k=>typeof k==='string'&&free(k)))return null;
  for(const k of Object.keys(g.notes)){
    const n=g.notes[k];if(!free(k)||!Array.isArray(n)||!n.length||!n.every(id=>ids.has(id)))return null;
    notes[k]=[...new Set(n)];
  }
  const hint=sgObj(g.hint)&&ids.has(g.hint.id)&&sgInt(g.hint.tier,1,3)?{id:g.hint.id,tier:g.hint.tier}:null;
  return {pos,marks:new Set(g.marks),notes,hints:g.hints,hint,score:g.score,wrong:g.wrong,ms:g.ms};
}
if(typeof module!=='undefined')module.exports={GAME_V,readGames,gameSig,packGame,savedCodeOk,unpackGame};
