// Uji headless untuk temuan audit A-01 dan A-02 (docs/AUDIT.md), mengulang langkah di laporan:
//  A-02: selesaikan tiap kasus utama lalu tekan "Kasus berikutnya"; harus membuka kasus berikutnya di daftar Pilih Kasus
//        (kasus 11 -> 12, bukan Mode Khusus 9×9); kasus terakhir dan Mode Khusus tidak punya tombol Berikutnya.
//  A-01: di 360×740 dan 360×640, ketuk kartu karakter; kotak keterangan dan kartu harus terlihat penuh di layar.
// Jalankan: node tools/check-ui-audit.js [folder-game]   (butuh playwright-core + Chrome; CHROME_PATH=/jalur/chrome)
// Tidak ada di `npm test` (butuh browser); smoke test di CI tidak berubah. Exit 1 bila ada yang gagal.
'use strict';
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
(async()=>{
const b=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'}),args:['--no-sandbox']});
let bad=0;const T=(n,ok,x='')=>{if(!ok)bad++;console.log(ok?'ok  ':'GAGAL',n,x);};
const url=pathToFileURL(path.join(path.resolve(process.argv[2]||path.join(__dirname,'..')),'index.html')).href;
const ctx=await b.newContext({viewport:{width:360,height:740}});const pg=await ctx.newPage();await pg.addInitScript(()=>localStorage.setItem('dgrid:welcomed','true'));const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(url);await pg.waitForTimeout(300);
// A-02: ulangi langkah audit untuk SEMUA kasus utama
const r=await pg.evaluate(async()=>{const out=[];SET.random=false;
 for(let k=0;k<MAIN_IDX.length;k++){const i=MAIN_IDX[k];startLevel(i);go('game');closeModal();
  S.pos=JSON.parse(JSON.stringify(S.sol.pos));verdict(S.sol.murderer);
  const nb=document.getElementById('nextBtn');const want=MAIN_IDX[k+1];
  let got=null;if(nb){nb.click();got=S.idx;}
  out.push({k,i,want,got,hasBtn:!!nb,wantBtn:want!==undefined});closeModal();}
 // Mode khusus 9x9
 const sp=LEVELS.findIndex(l=>l.rooms.length===9&&l.rooms[0].length===9);startLevel(sp);go('game');closeModal();S.pos=JSON.parse(JSON.stringify(S.sol.pos));verdict(S.sol.murderer);
 const special={hasNext:!!document.getElementById('nextBtn'),list:!!document.getElementById('listBtn'),disabled:!!document.querySelector('#sheet button[disabled]')};
 return {out,special,sp,k11:MAIN_IDX[10],k12:MAIN_IDX[11]}});
const wrong=r.out.filter(o=>o.want!==(o.got??undefined)&&!(o.want===undefined&&o.got===null));
T('A-02 urutan "berikutnya" = urutan daftar untuk '+r.out.length+' kasus',wrong.length===0,JSON.stringify(wrong.slice(0,3)));
const c11=r.out.find(o=>o.k===10);T('kasus 11 di daftar → kasus 12 di daftar (bukan 9×9)',c11.got===r.k12&&c11.got!==r.sp,JSON.stringify(c11));
T('kasus terakhir: tanpa tombol Berikutnya',!r.out[r.out.length-1].hasBtn);
T('Mode Khusus: tidak ada Berikutnya, ada Daftar kasus',!r.special.hasNext&&r.special.list&&!r.special.disabled,JSON.stringify(r.special));
// A-01 pada beberapa viewport
for(const [W,H] of [[360,740],[360,640]]){
 for(const idx of [0,3,11]){
  const c=await b.newContext({viewport:{width:W,height:H},hasTouch:true});const p=await c.newPage();await p.addInitScript(()=>localStorage.setItem('dgrid:welcomed','true'));p.on('pageerror',e=>errs.push(e.message));
  await p.goto(url);await p.waitForTimeout(250);
  await p.evaluate(i=>{SET.random=false;startLevel(i);go('game');closeModal();window.scrollTo(0,0);},idx);await p.waitForTimeout(200);
  const before=await p.evaluate(()=>{const r=document.getElementById('clueBox').getBoundingClientRect();return Math.round(r.bottom)});
  await p.locator('#track .pc').nth(1).click();await p.waitForTimeout(900);
  const m=await p.evaluate(()=>{const r=document.getElementById('clueBox').getBoundingClientRect(),c=document.querySelector('#track .pc.armed').getBoundingClientRect(),bd=document.getElementById('board').getBoundingClientRect();return{top:Math.round(r.top),bottom:Math.round(r.bottom),vh:innerHeight,cardTop:Math.round(c.top),cardBottom:Math.round(c.bottom),boardBottom:Math.round(bd.bottom),docOver:document.documentElement.scrollWidth>innerWidth,txt:document.getElementById('clueBox').innerText.slice(0,40)}});
  T(`A-01 ${W}×${H} kasus idx ${idx}: keterangan terlihat penuh (sebelum: bawah=${before})`,m.top>=0&&m.bottom<=m.vh&&m.cardTop>=0&&m.cardBottom<=m.vh,JSON.stringify(m));
  await c.close();}}
T('tanpa error JS',errs.length===0,errs.join('|'));
await b.close();process.exit(bad?1:0);})();
