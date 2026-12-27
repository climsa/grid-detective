/* ROUTER: fungsi murni untuk alamat (hash) layar dan kasus. Dipakai ui.js untuk riwayat browser (tombol Back) dan tautan langsung.
   Hash dipakai (bukan path) supaya jalan dari file:// maupun server statis tanpa konfigurasi.

   Alamat                          Layar
   #/ (atau kosong)                menu
   #/kasus                         Pilih Kasus
   #/khusus                        Mode Khusus (9×9)
   #/aturan  #/tentang  #/pengaturan
   #/kasus/<id>                    permainan, clue tetap (susunan acak bila pengaturan "posisi acak" aktif)
   #/kasus/<id>/<kode>             permainan dengan susunan acak dari kode kasus 6 angka (100000-999999)
   #/kasus/<id>/tetap              permainan dengan clue tetap, apa pun pengaturannya (kode FIXED = 0)
   #/harian                        Kasus Harian hari ini
   #/harian/<YYYY-MM-DD>           Kasus Harian tanggal itu (ui.js: yang sudah lewat dibuka sebagai kasus biasa, yang belum tiba = menu)

   Alamat tidak dikenal = menu (tanpa error). Tidak memakai DOM atau state game; mudah diuji lewat Node (lihat tools/check-navigasi.js). */
const ROUTE_SCREEN={'':'menu',kasus:'levels',khusus:'special',aturan:'help',tentang:'about',pengaturan:'settings'};
const SCREEN_ROUTE={menu:'#/',levels:'#/kasus',special:'#/khusus',help:'#/aturan',about:'#/tentang',settings:'#/pengaturan'};
const FIXED=0;
const isSeed=s=>/^\d{6}$/.test(s)&&+s>=100000;
/* parseHash('#/kasus/vila-kenanga/123456') -> {screen:'game',id:'vila-kenanga',code:123456}; yang tak dikenal -> {screen:'menu'} */
function parseHash(h){
  const parts=String(h||'').replace(/^#/,'').split('/').filter(x=>x!=='').map(x=>{try{return decodeURIComponent(x);}catch(e){return x;}});
  const [a,b,c]=parts;
  if(!parts.length)return {screen:'menu'};
  if(a==='kasus'&&b&&/^[a-z0-9-]+$/.test(b)&&parts.length<=3){
    const r={screen:'game',id:b};if(c==='tetap')r.code=FIXED;else if(c!==undefined){if(!isSeed(c))return {screen:'menu'};r.code=+c;}return r;
  }
  if(a==='harian'&&(parts.length===1||(parts.length===2&&/^\d{4}-\d\d-\d\d$/.test(b))))return b?{screen:'daily',day:b}:{screen:'daily'};
  if(parts.length===1&&Object.prototype.hasOwnProperty.call(ROUTE_SCREEN,a))return {screen:ROUTE_SCREEN[a]};
  return {screen:'menu'};
}
/* kebalikan parseHash */
function hashFor(r){
  if(r.screen==='game')return '#/kasus/'+r.id+(r.code===FIXED?'/tetap':r.code?'/'+r.code:'');
  if(r.screen==='daily')return '#/harian'+(r.day?'/'+r.day:'');
  return SCREEN_ROUTE[r.screen]||'#/';
}
/* Rantai riwayat kanonik menuju sebuah alamat: dipakai bila halaman dibuka langsung dari tautan, supaya tombol Back
   kembali ke layar induk (game -> Pilih Kasus/Mode Khusus -> menu) dan dari menu keluar seperti biasa. */
function chainFor(r,special){
  if(r.screen==='menu')return ['#/'];
  if(r.screen==='game')return ['#/',special?'#/khusus':'#/kasus',hashFor(r)];
  return ['#/',hashFor(r)];
}
if(typeof module!=='undefined')module.exports={parseHash,hashFor,chainFor,isSeed,FIXED};
