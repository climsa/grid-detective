/* KASUS HARIAN: satu susunan per hari, sama untuk semua pemain, dihitung dari tanggal (tanpa server).
   Fungsi murni; memakai generateCase/mulberry32 (generator.js), measure (difficulty.js), LEVELS dan TIERS.

   - Hari berganti pukul 00.00 WIB (UTC+7) di semua HP: dihitung dari waktu UTC, zona waktu perangkat tidak dibaca.
   - Kasus bergilir di 40 kasus utama. Kode dicoba berurutan (urutannya ditentukan tanggal) sampai tingkatnya sama dengan target kasus.
     Batasnya JUMLAH percobaan, bukan waktu seperti pickCase() di ui.js, supaya HP lambat dan cepat mendapat kode yang sama.
   - Jadwal tidak boleh berubah setelah terbit (pemain dengan versi berbeda akan mendapat kasus berbeda). Menambah kasus di akhir LEVELS
     aman; mengubah konstanta di bawah, urutan 40 kasus pertama, atau tiers.js mengubah jadwal. tools/check-daily.js menjaganya. */
const DAILY_V=1,DAILY_COUNT=40,DAILY_STEP=17,DAILY_TRIES=12; // STEP: tanpa faktor sama dengan COUNT, jadi semua kasus muncul sekali per 40 hari
const dayKey=ms=>new Date(ms+7*36e5).toISOString().slice(0,10); // -> 'YYYY-MM-DD' menurut WIB
const dayNum=key=>Date.parse(key+'T00:00:00Z')/864e5;
const isDay=k=>typeof k==='string'&&/^\d{4}-\d\d-\d\d$/.test(k)&&!isNaN(dayNum(k))&&new Date(dayNum(k)*864e5).toISOString().slice(0,10)===k;
const dayLabel=k=>`${+k.slice(8)} ${['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'][+k.slice(5,7)-1]} ${k.slice(0,4)}`;
/* ids = id kasus utama (40 pertama dipakai) -> {id,code,level} */
function dailyCase(key,ids){
  const n=dayNum(key),id=ids[((n*DAILY_STEP)%DAILY_COUNT+DAILY_COUNT)%DAILY_COUNT],lv=LEVELS.find(l=>l.id===id),t=TIERS[id],rnd=mulberry32(n);
  for(let i=0;i<DAILY_TRIES;i++){
    const code=100000+Math.floor(rnd()*900000),g=generateCase(lv,code);
    if(g&&measure(Object.assign({},lv,{people:g.people})).level===t.level)return {id,code,level:t.level};
  }
  return {id,code:t.codes[Math.floor(rnd()*t.codes.length)],level:t.level}; // kode cadangan: tingkatnya sudah pasti cocok
}
/* Penyimpanan 'dgrid:daily' (terpisah dari progres dan permainan kasus biasa):
     {v:1, days:{<tanggal>:{score,secs,level}}, game:{day,...packGame()} | null}
   days = hasil pertama tiap hari (bermain ulang tidak mengubahnya). Data rusak dibuang. */
const emptyDaily=()=>({v:DAILY_V,days:{},game:null});
function cleanDaily(raw){
  const o=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),int=(n,lo,hi)=>Number.isInteger(n)&&n>=lo&&n<=hi,out=emptyDaily();
  if(!o(raw)||raw.v!==DAILY_V)return out;
  if(o(raw.days))for(const k of Object.keys(raw.days)){
    const d=raw.days[k];
    if(isDay(k)&&o(d)&&int(d.score,0,2000)&&int(d.secs,0,1e7)&&int(d.level,1,3))out.days[k]={score:d.score,secs:d.secs,level:d.level};
  }
  if(o(raw.game)&&isDay(raw.game.day))out.game=raw.game;
  return out;
}
/* Pulihkan cadangan: menambah hari yang belum ada; hasil dan permainan di perangkat ini dipertahankan. gameOk(game) = permainan sah. */
function mergeDaily(cur,raw,today,gameOk){
  const inc=cleanDaily(raw),out={v:DAILY_V,days:Object.assign({},cur.days),game:cur.game};let days=0,game=false;
  for(const k of Object.keys(inc.days))if(k<=today&&!out.days[k]){out.days[k]=inc.days[k];days++;}
  if(inc.game&&inc.game.day===today&&!(cur.game&&cur.game.day===today)&&gameOk(inc.game)){out.game=inc.game;game=true;}
  return {daily:out,days,game};
}
if(typeof module!=='undefined')module.exports={dayKey,isDay,dayLabel,cleanDaily,emptyDaily,mergeDaily};
