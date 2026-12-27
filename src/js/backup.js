/* BACKUP: cadangan progres (ekspor & impor). Fungsi murni tanpa DOM/localStorage; ui.js yang membaca, menulis, dan memeriksa susunan.
   Isi berkas/teks: {app:'detektif-grid',v:1,progress:<isi dgrid:progress>,games:<isi dgrid:games>,daily:<isi dgrid:daily>}. Pengaturan tidak ikut.
   daily boleh tidak ada (cadangan sebelum Kasus Harian) dan digabung terpisah oleh mergeDaily (daily.js).
   Impor = GABUNG, tidak pernah mengurangi: selesai tetap selesai, skor diambil yang tertinggi, waktu yang tercepat, dan permainan
   yang sudah ada di perangkat ini dipertahankan. Isi berkas tidak dipercaya: hanya id kasus yang dikenal dan angka wajar yang diambil. */
const BACKUP_APP='detektif-grid',BACKUP_V=1,BACKUP_MAX=1e6; // BACKUP_MAX: panjang teks; 41 kasus penuh jauh di bawah ini
const buObj=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
const buOwn=(o,k)=>buObj(o)&&Object.prototype.hasOwnProperty.call(o,k)?o[k]:undefined;
const buNum=(n,hi)=>typeof n==='number'&&isFinite(n)&&n>=0&&n<=hi?n:undefined;
const packBackup=(progress,games,daily)=>({app:BACKUP_APP,v:BACKUP_V,progress,games,daily});
/* teks -> {data} atau {error:'bukan'|'versi'|'besar'}. Teks lain di depan/belakang (mis. ikut tersalin dari chat) diabaikan. */
function readBackup(text,progV,gameV){
  if(typeof text!=='string')return {error:'bukan'};
  if(text.length>BACKUP_MAX)return {error:'besar'};
  let d;try{d=JSON.parse(text.slice(text.indexOf('{'),text.lastIndexOf('}')+1));}catch(e){return {error:'bukan'};}
  if(!buObj(d)||d.app!==BACKUP_APP||!buObj(d.progress)||!buObj(d.games))return {error:'bukan'};
  if(d.v!==BACKUP_V||d.progress.v!==progV||d.games.v!==gameV)return {error:'versi'};
  return {data:d};
}
/* cur = {progress,games:{id:..}} di perangkat ini; ids = id kasus yang dikenal; lim = {score,time}; gameOk(id,g) = permainan sah.
   Hasil: objek baru + ringkasan {cases: kasus yang berubah, games: permainan ditambahkan, kept: permainan perangkat ini yang dipertahankan}. */
function mergeBackup(cur,data,ids,lim,gameOk){
  const cases=Object.assign({},cur.progress.cases),games=Object.assign({},cur.games),sum={cases:0,games:[],kept:0};
  const min=(a,b)=>a===undefined?b:b===undefined?a:Math.min(a,b);
  for(const id of ids){
    const e=buOwn(data.progress.cases,id);
    if(buOwn(e,'solved')===true){ // hanya kasus selesai yang punya catatan
      const old=buOwn(cases,id)||{solved:false,best:0,score:0},times={};
      for(const k of [1,2,3]){const t=min(buOwn(old.times,k),buNum(buOwn(e.times,k),lim.time));if(t!==undefined)times[k]=t;}
      const n={solved:true,best:min(old.best||undefined,buNum(e.best,lim.time)||undefined)||0,score:Math.max(old.score||0,buNum(e.score,lim.score)||0)}; // best 0 = belum ada
      if(Object.keys(times).length)n.times=times;
      if(JSON.stringify([old.solved,old.best,old.score,old.times||{}])!==JSON.stringify([n.solved,n.best,n.score,times]))sum.cases++;
      cases[id]=n;
    }
    const g=buOwn(data.games.games,id);
    if(g===undefined)continue;
    if(buOwn(games,id)!==undefined)sum.kept++;
    else if(gameOk(id,g)){games[id]=g;sum.games.push(id);}
  }
  const last=cur.progress.last!==null?cur.progress.last:ids.includes(data.progress.last)?data.progress.last:null;
  return {progress:{v:cur.progress.v,cases,last},games,sum};
}
if(typeof module!=='undefined')module.exports={packBackup,readBackup,mergeBackup,BACKUP_MAX};
