/* AUDIO: efek suara dibuat lewat kode (Web Audio), tanpa berkas; musik belum ada.
   sfx(nama) memutar satu efek; ui.js memanggilnya untuk benar/salah/selesai, dan ketukan dipasang di bawah untuk semua tombol dan kotak.
   Bila musik ditambahkan: daftarkan elemen <audio> di AUDIO.bgm; baris Musik di Pengaturan muncul sendiri. */
const AUDIO={bgm:null,on:true,vol:.8,ctx:null,last:-1e9};
const hasMusic=()=>!!AUDIO.bgm;
const hasSfx=()=>!!(window.AudioContext||window.webkitAudioContext);
/* s = objek pengaturan (SET di ui.js). Dipanggil setiap pengaturan audio berubah. */
function audioApply(s){
  AUDIO.on=!!s.sfxOn;AUDIO.vol=s.sfxVol/100;
  if(AUDIO.bgm){AUDIO.bgm.volume=s.musicVol/100;AUDIO.bgm.muted=!s.musicOn;}
}
/* Tiap nada: [bentuk gelombang, frekuensi awal, frekuensi akhir, mulai (detik), lama (detik), keras 0-1] */
const SFX={
  ketuk:[['triangle',620,430,0,.055,.3]],
  benar:[['sine',659,659,0,.16,.35],['sine',988,988,.11,.3,.35]],
  salah:[['triangle',247,233,0,.17,.4],['triangle',185,165,.15,.3,.4]],
  selesai:[['triangle',523,523,0,.2,.3],['triangle',659,659,.12,.2,.3],['triangle',784,784,.24,.2,.3],
    ['triangle',1047,1047,.36,.75,.3],['sine',659,659,.36,.75,.16],['sine',784,784,.36,.75,.16]]
};
function sfxNotes(ctx,name,vol){
  const t0=ctx.currentTime+.005;
  for(const [type,f0,f1,at,len,amp] of SFX[name]){
    const o=ctx.createOscillator(),g=ctx.createGain(),t=t0+at;
    o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f1,t+len);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp*vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+len);
    o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+len+.02);
  }
}
function sfx(name){
  if(!AUDIO.on||!AUDIO.vol||!hasSfx())return;
  const now=performance.now();AUDIO.last=now;
  try{
    // dibuat saat ketukan pertama: browser menahan suara sebelum pemain menyentuh halaman
    const c=AUDIO.ctx=AUDIO.ctx||new (window.AudioContext||window.webkitAudioContext)();
    if(c.state==='running')sfxNotes(c,name,AUDIO.vol);
    else c.resume().then(()=>{if(performance.now()-now<400)sfxNotes(c,name,AUDIO.vol);},()=>{}); // terlambat: lewati, jangan menumpuk
  }catch(e){/* suara tidak tersedia: game tetap jalan */}
}
/* Ketukan: berjalan setelah penangan tombol, dan dilewati bila tombol itu sudah memutar efek lain. */
document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest('button,.cell.tap');
  if(t&&performance.now()-AUDIO.last>60)sfx('ketuk');
});
document.addEventListener('change',e=>{if(e.target.id==='vol-sfx')sfx('ketuk');}); // contoh keras suara
document.addEventListener('visibilitychange',()=>{if(document.hidden&&AUDIO.ctx)AUDIO.ctx.suspend().catch(()=>{});}); // hemat baterai; ketukan berikutnya menyalakan lagi
