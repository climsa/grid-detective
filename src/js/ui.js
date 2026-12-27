/* UI: ikon, state permainan, render papan/kartu/keterangan, modal, dan wiring kontrol.
   Berjalan saat halaman dimuat (dijalankan di baris akhir: startLevel). Dimuat paling akhir. */
/* ======================= ICONS =======================
   Ikon UI memakai PNG seragam di src/assets/img/ui/ (256×256, gaya outline gelap + isi pastel).
   Ukuran diatur CSS (.ico, .hex .ico, .sq .ico, .rnd .ico). Tabel nama file & fungsi ada di README. */
const ICON_DIR='src/assets/img/ui/';
const ico=(name,cls='ico')=>`<img class="${cls}" src="${ICON_DIR}${name}.webp" alt="" aria-hidden="true" draggable="false">`;
const IC={
  back:ico('kembali'), gear:ico('pengaturan'), undo:ico('undo'), redo:ico('redo'),
  eraser:ico('penghapus'), reset:ico('reset'), check:ico('selidiki'), x:ico('tanda-x'),
  help:ico('aturan'), lens:ico('bantuan'), markX:ico('tanda-x'), pencil:ico('pensil'),
  skull:ico('korban'), detective:ico('intro-kasus')
};
const setIcon=(id,html)=>{document.getElementById(id).innerHTML=html;};
setIcon('backBtn',IC.back);setIcon('setBtn',IC.gear);setIcon('undoBtn',IC.undo);setIcon('redoBtn',IC.redo);
setIcon('eraseBtn',IC.eraser);setIcon('resetBtn',IC.reset);setIcon('checkBtn',IC.check);setIcon('markBtn',IC.x);setIcon('helpBtn',IC.help);setIcon('penBtn',IC.pencil);
document.getElementById('hintBtn').innerHTML=IC.lens;
document.querySelectorAll('.hex.back').forEach(b=>b.innerHTML=IC.back);

/* ======================= STATE & UI ======================= */
const $=id=>document.getElementById(id);
/* Portrait karakter: src/assets/img/char/char_<id>.webp (256×256, latar transparan).
   Lingkaran berwarna (p.color) ada di belakangnya. Tanpa file, emoji avatar lama dipakai:
   onload menandai induk (.has-por) agar emoji disembunyikan, onerror membuang <img>. */
const portrait=p=>`<span class="emo">${p.avatar}</span><img class="por" src="src/assets/img/char/char_${p.id}.webp" alt="" draggable="false" onload="this.parentNode.classList.add('has-por')" onerror="this.remove()">`;
const store={get(k,d){try{const v=localStorage.getItem('dgrid:'+k);return v?JSON.parse(v):d;}catch(e){return d;}},
             set(k,v){try{localStorage.setItem('dgrid:'+k,JSON.stringify(v));}catch(e){}}};
/* Progres disimpan di 'dgrid:progress' dengan versi: {v:1, cases:{<id kasus>:{solved,best,score}}, last:<id kasus terakhir dimainkan>}.
   Format lama (peta id→data tanpa 'v') dimigrasi saat dibaca. Data rusak atau versi tak dikenal dianggap kosong (mulai dari awal,
   tanpa error). Bila format berubah, naikkan PROG_V dan tambahkan migrasi di loadProg().
   times (opsional) = waktu terbaik per tingkat, {1|2|3: detik}. Field tambahan ini sengaja tidak menaikkan PROG_V: skrip lama yang masih
   ada di cache browser cukup mengabaikannya, sedangkan versi yang tidak dikenalnya akan dianggap kosong lalu tertimpa.
   best = waktu terbaik versi lama tanpa tingkat; disimpan apa adanya, tidak diperbarui lagi. */
const PROG_V=1;
const isObj=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
const isNum=n=>typeof n==='number'&&isFinite(n);
const emptyProg=()=>({v:PROG_V,cases:{},last:null});
function cleanTimes(t){if(!isObj(t))return null;const o={};for(const k of [1,2,3])if(isNum(t[k])&&t[k]>=0)o[k]=t[k];return Object.keys(o).length?o:null;}
function cleanCases(m){
  const out={};if(!isObj(m))return out;
  for(const id of Object.keys(m)){const e=m[id];if(!isObj(e))continue;out[id]={solved:e.solved===true,best:isNum(e.best)?e.best:0,score:isNum(e.score)?e.score:0};
    const t=cleanTimes(e.times);if(t)out[id].times=t;}
  return out;
}
function loadProg(){
  const raw=store.get('progress',null);
  if(!isObj(raw))return emptyProg();
  if(raw.v===undefined)return{v:PROG_V,cases:cleanCases(raw),last:null};
  if(raw.v!==PROG_V)return emptyProg();
  return{v:PROG_V,cases:cleanCases(raw.cases),last:typeof raw.last==='string'?raw.last:null};
}
const saveProg=P=>store.set('progress',P);
/* Pengaturan disimpan di satu objek 'dgrid:settings'. Kunci lama (conflict, strike, axis, random)
   tetap terbaca; kunci baru diisi default bila belum ada. */
const SET_DEFAULT={conflict:true,strike:true,axis:true,random:true,musicOn:true,musicVol:70,sfxOn:true,sfxVol:80,textSize:'normal',zoom:false};
const clampVol=v=>Math.min(100,Math.max(0,Math.round(+v)||0));
const SET=Object.assign({},SET_DEFAULT,(v=>isObj(v)?v:{})(store.get('settings',{})));
SET.musicVol=clampVol(SET.musicVol);SET.sfxVol=clampVol(SET.sfxVol);
if(!['normal','large','xl'].includes(SET.textSize))SET.textSize='normal';
const validLevels=LEVELS.map(lv=>{const s=solve(lv,2);if(s.length!==1)console.warn(`Kasus "${lv.id}" punya ${s.length} solusi — perbaiki clue.`);return s.length===1?s[0]:null;});
const MAX_HINTS=6, BASE_SCORE=[0,1000,1500,2000], PEN={hint:[0,50,150],check:50,accuse:200}; // BASE_SCORE: skor awal per tingkat [-, Mudah, Sedang, Sulit]; hint: pengurangan skor [-, petunjuk arah (tingkat awal), kotak pasti]

let S=null;

/* Ukuran sel papan dihitung dari lebar tersedia (layar − padding .app − padding bingkai − ruang nomor sumbu).
   Batas bawah 28px: di 320px papan 9×9 harus tetap muat; batas bawah 34px lama membuat papan melebar. */
function fitCell(C){const w=Math.min(window.innerWidth,480)-(window.innerWidth<=380?16+8:24+16)-(SET.axis?16:0); /* ≤380px: padding .app 8px & bingkai 4px (lihat style.css) */return Math.max(28,Math.min(60,Math.floor(w/C)));}
/* Papan yang muat layar punya sel < TOUCH px (8×8 dan 9×9 di ≤360px) → boleh diperbesar: sel TOUCH px dan papan digeser di dalam bingkainya. */
const TOUCH=44;
const canZoom=C=>fitCell(C)<TOUCH;
const cellSize=C=>SET.zoom&&canZoom(C)?TOUCH:fitCell(C);
function applyBoardSize(){
  if(!S)return;
  const C=S.b.C,z=!!SET.zoom&&canZoom(C),bw=$('boardWrap'),zb=$('zoomBtn');
  document.documentElement.style.setProperty('--cell',cellSize(C)+'px');
  bw.classList.toggle('zoomed',z);
  $('zoomRow').hidden=!canZoom(C);
  zb.setAttribute('aria-pressed',z?'true':'false');
  zb.textContent=z?'Perkecil papan':'Perbesar papan';
  if(!z){bw.scrollLeft=0;bw.scrollTop=0;}
}
const newSeed=()=>100000+Math.floor(Math.random()*900000);
/* Susunan acak baru dengan tingkat sesuai target kasus (tiers.js): coba kode acak sampai cocok; bila lewat PICK_MS (perangkat lambat),
   pakai kode cadangan yang tingkatnya sudah pasti. Kode yang diketik pemain atau dari tautan tidak lewat sini. */
const PICK_MS=250;
const caseTier=idx=>TIERS[LEVELS[idx].id];
function pickCase(idx){
  const lv=LEVELS[idx],t=caseTier(idx),end=Date.now()+PICK_MS;
  let code,g;
  do{
    code=newSeed();g=generateCase(lv,code);
    if(!t||(g&&measure(Object.assign({},lv,{people:g.people})).level===t.level))return {code,g};
  }while(Date.now()<end);
  code=t.codes[Math.floor(Math.random()*t.codes.length)];
  return {code,g:generateCase(lv,code)};
}
/* tingkat di daftar kasus: target bila acak, hasil ukur bila clue tetap */
const caseLevel=idx=>SET.random&&caseTier(idx)?caseTier(idx).level:measure(LEVELS[idx]).level;
const tierTag=n=>`<b class="tier t${n}">${DIFF_NAME[n]}</b>`;
/* Permainan yang sedang berjalan (bentuk data & pemeriksaan: savegame.js). Disimpan setelah tiap langkah, dan saat halaman disembunyikan. */
const loadGames=()=>readGames(store.get('games',null));
/* Kasus Harian (aturan & bentuk data: daily.js). S.daily = tanggalnya, atau null untuk kasus biasa. Permainannya disimpan terpisah,
   jadi tidak menimpa permainan kasus biasa yang sama. */
const today=()=>dayKey(Date.now());
const loadDaily=()=>cleanDaily(store.get('daily',null));
const saveDaily=d=>store.set('daily',d);
const dailyGame=day=>{const g=loadDaily().game;return g&&g.day===day?g:null;};
const savedFor=(id,daily)=>daily?dailyGame(daily):loadGames()[id];
function dropSaved(){if(S.daily){if(dailyGame(S.daily))saveDaily(Object.assign(loadDaily(),{game:null}));}else dropGame(S.lv.id);}
function saveGame(){ // hanya bila sudah dimulai, belum selesai, dan pemain sudah melakukan sesuatu
  if(!S||!S.started||S.done||S.lv.practice)return;
  if(!S.dirty&&!(Object.keys(S.pos).length||S.marks.size||Object.keys(S.notes).length||S.hints||S.score<BASE_SCORE[S.level]))return;
  S.dirty=true;
  if(S.daily){saveDaily(Object.assign(loadDaily(),{game:Object.assign({day:S.daily},packGame(S,playedMs()))}));return;}
  const g=loadGames();g[S.lv.id]=packGame(S,playedMs());store.set('games',{v:GAME_V,games:g});
}
function dropGame(id){const g=loadGames();if(!(id in g))return;delete g[id];store.set('games',{v:GAME_V,games:g});}
/* Pemain baru (belum pernah menutup sambutan, dan tidak punya progres atau permainan tersimpan) melihat aturan + tawaran latihan
   sebelum kasus pertamanya (showWelcome). Penanda 'dgrid:welcomed'; 'last' baru dicatat setelah sambutan ditutup. */
let welcomed=store.get('welcomed',false)===true||(P=>P.last!==null||Object.keys(P.cases).length>0)(loadProg())||Object.keys(loadGames()).length>0;
function setWelcomed(){welcomed=true;store.set('welcomed',true);}
function saveLast(){if(S.lv.practice||S.daily||!welcomed)return;const P=loadProg();P.last=S.lv.id;saveProg(P);}
/* Waktu bermain: S.ms terkumpul + potongan yang sedang berjalan sejak S.t0 (null = jeda).
   Jalan hanya bila permainan sudah dimulai, layar permainan tampil, dan halaman terlihat. */
const playedMs=()=>S.ms+(S.t0===null?0:Math.max(0,Date.now()-S.t0));
function syncTimer(){
  if(!S)return;
  const run=S.started&&!S.done&&!document.hidden&&$('scrGame').classList.contains('show');
  if(run){if(S.t0===null)S.t0=Date.now();}
  else if(S.t0!==null){S.ms=playedMs();S.t0=null;saveGame();}
  $('timer').textContent=fmt(elapsed());
}
/* seed: kode kasus tertentu (tautan/kode teman), atau FIXED untuk clue tetap. fresh: abaikan permainan tersimpan dan buat susunan baru.
   daily: tanggal bila ini Kasus Harian (lewat startDaily). */
function startLevel(idx,seed,fresh,daily){
  const saved=fresh?null:savedFor(LEVELS[idx].id,daily),use=savedCodeOk(saved)&&(seed===undefined||saved.code===(seed||null))?saved:null;
  if(LEVELS[idx].practice)seed=undefined; // latihan selalu memakai clue tetap
  const asked=seed;
  let lv=LEVELS[idx],sol=validLevels[idx],code=null,fellBack=false;
  if(use)seed=use.code;
  if(use?use.code!==null:((SET.random&&!lv.practice&&seed!==FIXED)||seed)){ // susunan acak (juga bila kode kasus datang dari tautan #/kasus/<id>/<kode>): orang & denah sama, posisi + clue baru (jawaban tetap tunggal)
    const got=seed?{code:seed,g:generateCase(lv,seed)}:pickCase(idx),g=got.g;
    code=got.code;
    if(g){lv=Object.assign({},lv,{people:g.people});sol=g.sol;}else{code=null;fellBack=true;}
  }
  const b=buildBoard(lv),level=(measure(lv)||{level:2}).level; // tingkat susunan ini (bukan target kasus): menentukan skor awal & rekor waktu
  S={idx,lv,b,sol,code,level,daily:daily||null,pos:{},marks:new Set(),notes:{},sel:null,focus:null,mode:'place',undo:[],redo:[],
     hints:0,score:BASE_SCORE[level],wrong:0,t0:null,ms:0,started:false,dirty:false,done:false,phase:1};
  if(use){
    const g=sol&&code===use.code?unpackGame(use,lv,b,{hints:MAX_HINTS,score:Math.max(...BASE_SCORE)}):null; // batas umum: simpanan lama memakai skor awal 1500 untuk semua tingkat
    if(!g){dropSaved();startLevel(idx,asked,true,daily);return;} // rusak, atau kasusnya sudah berubah: mulai dari awal
    Object.assign(S,g,{dirty:true});
  }
  $('caseName').firstChild.textContent=lv.title;
  $('caseSub').textContent=(daily?'Kasus Harian':caseLabel(idx))+(code?' · Kode '+code:' · '+lv.location);
  document.documentElement.style.setProperty('--cell',cellSize(b.C)+'px');
  $('frame').classList.toggle('noAxis',!SET.axis);
  setMode('place');renderAll();applyBoardSize(); // applyBoardSize: kelas zoom + tombol Perbesar/Perkecil papan
  $('shareGame').hidden=!!lv.practice;
  saveLast();
  $('timer').textContent=fmt(elapsed());
  showOpening();
  if(fellBack)setTimeout(()=>toast('Susunan acak gagal dibuat, kasus ini memakai clue tetap.',4500),400); // jarang; jangan diam-diam
  navTo(gameHash(),pushNext?'push':'replace');pushNext=false; // alamat kasus (+ kode) = tautan langsung
}
let dailyMemo={}; // susunan satu hari cukup dihitung sekali
function startDaily(day,fresh){
  if(dailyMemo.day!==day)dailyMemo=Object.assign({day},dailyCase(day,MAIN_IDX.map(i=>LEVELS[i].id)));
  startLevel(LEVELS.findIndex(l=>l.id===dailyMemo.id),dailyMemo.code,fresh,day);
}
const restart=()=>S.daily?startDaily(S.daily,true):startLevel(S.idx,undefined,true);
function renderAll(){renderBoard();renderCards();renderClue();renderBar();renderCoach();}
/* Pemandu kasus latihan (lv.coach): langkah pertama yang orangnya belum di kotak yang benar. */
function renderCoach(){
  const el=$('coach'),steps=S.lv.coach;el.hidden=!steps||S.done;if(!steps)return;
  const right=id=>{const q=S.pos[id],s=S.sol.pos[id];return !!q&&q[0]===s[0]&&q[1]===s[1];};
  const i=steps.findIndex(x=>!right(x.id)),step=steps[i];
  let head='Langkah terakhir',text='Semua sudah di tempatnya. Ketuk tombol centang hijau untuk menunjuk pelakunya.';
  if(step){
    const p=S.lv.people.find(x=>x.id===step.id);
    head=`Langkah ${i+1} dari ${steps.length+1}`;
    if(S.mode==='note')text='Mode pensil sedang aktif. Ketuk tombol pensil untuk mematikannya.';
    else if(S.sel!==step.id){text=`Ketuk kartu ${p.name} di bawah denah.`;$('track').querySelector(`[data-id="${step.id}"]`).classList.add('coachT');}
    else text=(S.pos[step.id]?'Belum tepat. ':'')+step.text;
  }
  const html=`<b>${head}</b>${text}`;if(el.innerHTML!==html)el.innerHTML=html; // hanya bila berubah, agar pembaca layar tidak mengulang
}

function renderBar(){
  $('score').textContent=S.score.toLocaleString('id-ID');
  $('undoBtn').disabled=!S.undo.length||S.done;
  $('redoBtn').disabled=!S.redo.length||S.done;
  const left=MAX_HINTS-S.hints;
  $('hintW').querySelector('.cnt')?.remove();
  $('hintW').insertAdjacentHTML('beforeend',`<span class="cnt">${left}</span>`);
  $('hintW').classList.toggle('dis',left<=0);
  saveGame(); // renderBar dipanggil setelah setiap langkah dan pengurangan skor
}

function renderBoard(){
  const {lv,b}=S,bd=$('board');
  bd.style.setProperty('--R',b.R);bd.style.setProperty('--C',b.C);bd.innerHTML='';
  $('axTop').style.gridTemplateColumns=`repeat(${b.C},var(--cell))`;
  $('axLeft').style.gridTemplateRows=`repeat(${b.R},var(--cell))`;
  $('axTop').innerHTML=[...Array(b.C)].map((_,i)=>`<span>${i+1}</span>`).join('');
  $('axLeft').innerHTML=[...Array(b.R)].map((_,i)=>`<span>${i+1}</span>`).join('');
  const conflicts=SET.conflict?conflictCells():new Set();
  for(let r=0;r<b.R;r++)for(let c=0;c<b.C;c++){
    const cell=b.cells[r][c],el=document.createElement('div');
    el.className='cell';el.style.gridRow=r+1;el.style.gridColumn=c+1;
    el.style.background=FLOORS[lv.roomInfo[cell.room].floor]||'#eee';
    /* Lantai tiles & darktile tidak boleh menampilkan garis kisi sel (outline). */
    if(['tiles','darktile'].includes(lv.roomInfo[cell.room].floor))el.classList.add('noGrid');
    const W='var(--wall)',t=4,sh=[];
    const diff=(rr,cc)=>rr<0||cc<0||rr>=b.R||cc>=b.C||b.cells[rr][cc].room!==cell.room;
    if(diff(r-1,c))sh.push(`inset 0 ${t}px 0 ${W}`);
    if(diff(r+1,c))sh.push(`inset 0 -${t}px 0 ${W}`);
    if(diff(r,c-1))sh.push(`inset ${t}px 0 0 ${W}`);
    if(diff(r,c+1))sh.push(`inset -${t}px 0 0 ${W}`);
    el.style.boxShadow=sh.join(',');
    if(cell.obj!==null||b.walkable(cell))el.classList.add('tap');
    el.onclick=()=>{if(b.walkable(cell))tapCell(r,c);if(cell.obj!==null)showTip(cell.obj);};
    if(S.marks.has(r+','+c))el.innerHTML=`<div class="mark">${IC.markX}</div>`;
    const nt=S.notes[r+','+c];
    if(nt&&nt.length&&!whoAt(r,c)){
      const ppl=nt.map(id=>lv.people.find(p=>p.id===id));
      const shown=ppl.length>4?ppl.slice(0,3):ppl;
      el.insertAdjacentHTML('beforeend',`<div class="notes">${shown.map(p=>`<span style="--c:${p.color}">${portrait(p)}</span>`).join('')}${ppl.length>4?`<span class="more">+${ppl.length-3}</span>`:''}</div>`);
    }
    if(conflicts.has(r+','+c))el.classList.add('conflict');
    bd.appendChild(el);
  }
  lv.objects.forEach((o,i)=>{
    const k=lv.kinds[o.kind],el=document.createElement('div');
    el.style.gridRow=`${o.r+1} / span ${o.h||1}`;el.style.gridColumn=`${o.c+1} / span ${o.w||1}`;
    const w=o.w||1,h=o.h||1,m=Math.min(w,h);
    el.style.setProperty('--s',m);
    el.style.setProperty('--sx',w>h?1+(w/h-1)*.75:1);el.style.setProperty('--sy',h>w?1+(h/w-1)*.75:1);
    if(k.rug){el.className='obj rug';el.style.setProperty('--rug',o.color||'#b5523b');}
    else el.className='obj '+(k.walkable?'seat':'solid');
    // sprite: src/assets/img/obj/obj_<kind>.webp, mengisi seluruh area w×h benda.
    // Tanpa sprite: karpet/tikar kembali digambar CSS (warna o.color), benda lain kembali ke emoji.
    const img=new Image();
    img.className='spr';img.alt='';img.draggable=false;
    img.onerror=()=>{
      img.remove();
      if(k.rug)el.classList.remove('spr-on');
      else el.insertAdjacentHTML('beforeend',`<span class="em">${k.emoji||''}</span>`);
    };
    if(k.rug)el.classList.add('spr-on');
    img.src=`src/assets/img/obj/obj_${o.kind}.webp`;
    el.appendChild(img);
    el.dataset.obj=i;bd.appendChild(el);
  });
  // label ruangan: di tepi bawah baris terlebar ruangan (seri → baris paling bawah)
  const seen={};
  for(let r=b.R-1;r>=0;r--){
    let c=0;
    while(c<b.C){
      const k=b.cells[r][c].room;let e=c;while(e+1<b.C&&b.cells[r][e+1].room===k)e++;
      if(!seen[k]||e-c+1>seen[k].cs.length)seen[k]={r,cs:[...Array(e-c+1)].map((_,i)=>c+i)};
      c=e+1;
    }
  }
  Object.entries(seen).forEach(([k,v])=>{
    const el=document.createElement('div');el.className='roomLabel';
    el.style.gridRow=v.r+1;el.style.gridColumn=`${v.cs[0]+1} / ${v.cs[v.cs.length-1]+2}`;
    el.textContent=lv.roomInfo[k].name;bd.appendChild(el);
  });
  lv.people.forEach(p=>{
    const q=S.pos[p.id];if(!q)return;
    const el=document.createElement('div');
    el.className='token'+(p.victim?' victim':'')+(S.sel===p.id?' armed':'');el.style.setProperty('--c',p.color);
    el.style.gridRow=q[0]+1;el.style.gridColumn=q[1]+1;
    el.innerHTML=`<span class="cir"></span>${portrait(p)}`+(p.victim?`<span class="sk">${IC.skull}</span>`:'');
    bd.appendChild(el);
  });
}

function renderCards(){
  const {lv}=S,tr=$('track'),sl=tr.scrollLeft;tr.innerHTML='';
  lv.people.forEach(p=>{
    const el=document.createElement('button');
    el.className='pc'+(p.victim?' victim':'')+(S.pos[p.id]?' placed':'')+(S.sel===p.id?' armed':'')+(S.focus===p.id?' focus':'');
    el.style.setProperty('--c',p.color);el.dataset.id=p.id;
    el.innerHTML=`<div class="av">${portrait(p)}</div><div class="nm">${p.name}</div><span class="ok">${IC.check}</span>${p.victim?`<span class="sk">${IC.skull}</span>`:''}`;
    el.onclick=()=>tapCard(p.id);
    tr.appendChild(el);
  });
  tr.scrollLeft=sl;
  if(typeof updChev==='function')requestAnimationFrame(updChev);
}

function clueDone(p){
  const q=S.pos[p.id];if(!q)return false;
  if(p.victim)return S.lv.people.every(x=>S.pos[x.id])&&!!murdererOf(S.lv,S.b,S.pos);
  return clueOk(S.b,p,q[0],q[1]);
}
function renderClue(){
  const box=$('clueBox'),p=S.focus&&S.lv.people.find(x=>x.id===S.focus);
  box.className='clueBox';
  if(!p){box.innerHTML='<span class="empty">Ketuk karakter untuk melihat keterangannya.</span>';return;}
  if(p.victim)box.classList.add('victim');
  if(SET.strike&&clueDone(p))box.classList.add('done');
  box.innerHTML=`<div><span class="who">${p.name} · ${p.victim?'korban':p.role}</span><span class="txt">${p.name} ${clueHTML(S.lv,p)}</span></div>`;
}

function conflictCells(){
  const out=new Set(),rows={},cols={};
  Object.values(S.pos).forEach(([r,c])=>{(rows[r]=rows[r]||[]).push(c);(cols[c]=cols[c]||[]).push(r);});
  Object.entries(rows).forEach(([r,cs])=>{if(cs.length>1)cs.forEach(c=>out.add(r+','+c));});
  Object.entries(cols).forEach(([c,rs])=>{if(rs.length>1)rs.forEach(r=>out.add(r+','+c));});
  return out;
}
const whoAt=(r,c)=>Object.keys(S.pos).find(id=>S.pos[id][0]===r&&S.pos[id][1]===c);
const snap=()=>({pos:JSON.parse(JSON.stringify(S.pos)),marks:new Set(S.marks),notes:JSON.parse(JSON.stringify(S.notes))});
function snapshot(){S.undo.push(snap());if(S.undo.length>200)S.undo.shift();S.redo=[];}
function restore(st){S.pos=st.pos;S.marks=st.marks;S.notes=st.notes;S.sel=null;}

function clearNotesOf(id){for(const k in S.notes){S.notes[k]=S.notes[k].filter(x=>x!==id);if(!S.notes[k].length)delete S.notes[k];}}
function tapCard(id){
  if(S.done)return;
  if(S.mode==='mark'||S.mode==='erase')setMode('place');
  S.focus=id;S.sel=S.sel===id?null:id;
  renderAll();
  const el=$('track').querySelector(`[data-id="${id}"]`);el&&el.scrollIntoView({behavior:'smooth',inline:'nearest',block:'nearest'});
  revealClue();
}
/* Di layar pendek (≤ ±800px) kotak keterangan ada di bawah lipatan. Setelah kartu dipilih atau Bantuan dipakai, gulirkan halaman
   seperlunya sampai panel keterangan terlihat penuh (kartu karakter tetap terlihat di atasnya). Tidak bergulir bila sudah terlihat. */
function revealClue(){
  if(S.lv.practice){$('coach').scrollIntoView({block:'nearest'});return;} // latihan: pemandu (berisi keterangannya) di atas denah harus terlihat
  const pn=document.querySelector('.cluePanel');if(!pn)return;
  requestAnimationFrame(()=>{
    const r=pn.getBoundingClientRect();if(r.top>=0&&r.bottom<=window.innerHeight-8)return;
    const calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    pn.scrollIntoView({behavior:calm?'auto':'smooth',block:'end',inline:'nearest'});
  });
}

function tapCell(r,c){
  if(S.done)return;
  const key=r+','+c,occ=whoAt(r,c);
  if(S.mode==='erase'){
    if(occ){snapshot();delete S.pos[occ];if(S.sel===occ)S.sel=null;}
    else if(S.marks.has(key)||S.notes[key]){snapshot();S.marks.delete(key);delete S.notes[key];}
    else return;
    renderAll();return;
  }
  if(S.mode==='mark'){
    if(occ){S.focus=occ;renderAll();return;}
    snapshot();S.marks.has(key)?S.marks.delete(key):S.marks.add(key);renderAll();return;
  }
  if(S.mode==='note'){ // mode pensil: simulasi, tidak dihitung saat diperiksa
    if(occ){S.focus=occ;renderAll();return;}
    if(!S.sel){toast('Pilih karakter yang mau disimulasikan');return;}
    snapshot();
    const arr=S.notes[key]||[];
    S.notes[key]=arr.includes(S.sel)?arr.filter(x=>x!==S.sel):[...arr,S.sel];
    if(!S.notes[key].length)delete S.notes[key];else S.marks.delete(key);
    renderAll();return;
  }
  // mode tempatkan
  // pola sudoku "angka dulu": karakter tetap terpilih sampai diganti/dilepas
  if(occ&&!S.sel){S.sel=occ;S.focus=occ;renderAll();return;}       // pilih orang dari denah
  if(!S.sel){toast('Pilih karakter dulu');return;}
  if(occ===S.sel){snapshot();delete S.pos[occ];renderAll();return;} // ketuk lagi = angkat
  snapshot();
  if(occ)delete S.pos[occ];                                         // timpa orang lain (seperti sudoku)
  clearNotesOf(S.sel);delete S.notes[key];
  S.pos[S.sel]=[r,c];S.marks.delete(key);
  renderAll();
  if(S.lv.people.every(p=>S.pos[p.id]))setTimeout(()=>investigate(true),300);
}

function setMode(m){
  S.mode=m;
  $('penBtn').classList.toggle('on',m==='note');
  $('frame').classList.toggle('noteMode',m==='note');
  $('markBtn').classList.toggle('on',m==='mark');
  $('eraseBtn').classList.toggle('on',m==='erase');
  if(m==='mark'||m==='erase'){S.sel=null;}
}

let tipT;
function showTip(i){
  const {lv}=S,o=lv.objects[i],k=lv.kinds[o.kind],tip=$('tip'),bd=$('board');
  const objEl=bd.querySelector(`[data-obj="${i}"]`),cell=bd.querySelector('.cell').offsetWidth;
  const name=k.name.charAt(0).toUpperCase()+k.name.slice(1);
  tip.innerHTML=`${name}<small class="${k.walkable?'ok':'no'}">${k.walkable?IC.check+' bisa ditempati':IC.x+' tidak bisa ditempati'}</small>`;
  const x=bd.offsetLeft+(o.c+(o.w||1)/2)*cell,below=o.r===0;
  tip.classList.toggle('below',below);
  tip.style.left=x+'px';
  tip.style.top=(bd.offsetTop+(below?(o.r+(o.h||1))*cell:o.r*cell))+'px';
  requestAnimationFrame(()=>{const fw=$('frame').offsetWidth,hw=tip.offsetWidth/2;tip.style.left=Math.min(Math.max(x,hw+2),fw-hw-2)+'px';});
  tip.classList.add('show');
  if(objEl){objEl.classList.remove('flash');void objEl.offsetWidth;objEl.classList.add('flash');}
  clearTimeout(tipT);tipT=setTimeout(()=>tip.classList.remove('show'),1600);
}

function penalize(n){S.score=Math.max(0,S.score-n);renderBar();}

function investigate(auto){
  if(S.done)return;
  const {lv,b}=S;
  const missing=lv.people.filter(p=>!S.pos[p.id]);
  if(missing.length){toast(`Masih ada ${missing.length} orang yang belum ditempatkan`);return;}
  const bad=lv.people.filter(p=>{const [r,c]=S.pos[p.id];return !p.victim&&!clueOk(b,p,r,c);});
  const conf=conflictCells().size>0, m=murdererOf(lv,b,S.pos);
  if(bad.length||conf||!m){
    sfx('salah');if(!auto)penalize(PEN.check);
    const msg=[];if(conf)msg.push('ada baris/kolom ganda');if(bad.length)msg.push(`${bad.length} keterangan belum cocok`);if(!m&&!conf)msg.push('keterangan korban belum cocok');
    toast('Belum tepat: '+msg.join(' & ')+(auto?'':` (−${PEN.check})`));return;
  }
  sfx('benar');S.phase=2;showBanner(2,'TUNJUK PELAKU');
  setTimeout(accuse,700);
}

function accuse(){
  const {lv}=S,sus=lv.people.filter(p=>!p.victim);
  openModal(`<h2>Semua posisi cocok!</h2><p>Sekarang tunjuk pelakunya. Siapa yang membunuh ${lv.people.find(p=>p.victim).name}?</p>
    ${lv.practice?'<p>Pelakunya adalah satu-satunya orang yang <b>seruangan dengan korban</b>.</p>':''}
    <div class="suspects">${sus.map(p=>`<button data-id="${p.id}"><div class="av" style="--c:${p.color}">${portrait(p)}</div>${p.name}</button>`).join('')}</div>
    <div class="row"><button class="btn" id="mClose">Periksa lagi</button></div>`);
  $('sheet').querySelectorAll('.suspects button').forEach(bt=>bt.onclick=()=>verdict(bt.dataset.id));
  $('mClose').onclick=closeModal;
}

/* Kotak cerita per orang (story.alibi / story.rahasia di levels.js); kosong bila teksnya tidak ada (mis. kasus latihan).
   Alibi diberi keterangan "sebelum kejadian": banyak alibi menyebut ruangan yang berbeda dari posisi orang itu di papan
   (posisi diacak tiap main), jadi tidak boleh terbaca sebagai posisi saat kejadian. */
function storyBox(label,text){return text?`<div class="story"><p><b>${label}:</b> ${text.charAt(0).toUpperCase()+text.slice(1)}</p></div>`:'';}
const solvedHTML=(p,room,secs)=>`<h2>Kasus terpecahkan!</h2>
    <p><b>${p.name}</b> (${p.role}) adalah pelakunya — hanya dia yang berdua dengan korban di <b>${room}</b>.</p>
    ${storyBox(`Rahasia ${p.name}`,p.story&&p.story.rahasia)}
    <div class="stats"><div><b>${S.score.toLocaleString('id-ID')}</b>Skor</div><div><b>${fmt(secs)}</b>Waktu</div><div><b>${S.hints}</b>Bantuan</div></div>`;
function verdict(id){
  const {lv,b,sol}=S,p=lv.people.find(x=>x.id===id);
  if(id!==sol.murderer){
    sfx('salah');S.wrong++;penalize(PEN.accuse);
    openModal(`<h2>Bukan dia…</h2>${storyBox(`Alibi ${p.name}, sebelum kejadian`,p.story&&p.story.alibi)}<p>${p.name} bukan pelakunya. Lihat lagi siapa yang <b>sendirian bersama korban</b> di ruangan yang sama. (−${PEN.accuse})</p>
      <div class="row"><button class="btn pri" id="again">Tuduh lagi</button></div>`);
    $('again').onclick=accuse;return;
  }
  sfx('selesai');S.done=true;syncTimer();dropSaved();
  const secs=elapsed();
  const vp=S.pos[lv.people.find(x=>x.victim).id],room=lv.roomInfo[b.cells[vp[0]][vp[1]].room].name;
  if(lv.practice){practiceDone(p,room);return;}
  if(S.daily){dailyDone(p,room,secs);return;}
  const P=loadProg(),prev=P.cases[lv.id]||{};
  const lvl=S.level,old=(prev.times||{})[lvl],record=old!==undefined&&secs<old; // rekor waktu hanya dibandingkan dengan tingkat yang sama
  const times=Object.assign({},prev.times,{[lvl]:old===undefined?secs:Math.min(old,secs)});
  P.cases[lv.id]={solved:true,best:prev.best||0,score:Math.max(prev.score||0,S.score),times};P.last=lv.id;saveProg(P);
  // 'berikutnya' mengikuti daftar Pilih Kasus (Mode Khusus 9×9 tidak ikut urutan). Di akhir daftar: kasus terlewat yang belum selesai, atau tamat.
  const isMain=MAIN_IDX.includes(S.idx),after=nextAfter(S.idx),nextIdx=after!==undefined||!isMain?after:nextCaseIdx();
  const hasNext=nextIdx!==undefined,allDone=isMain&&!hasNext;
  renderBar();
  openModal(`${solvedHTML(p,room,secs)}
    <p id="bestTime" style="font-size:14px">${record?`<b>Rekor waktu baru!</b> Sebelumnya ${fmt(old)}`:`Waktu terbaik: <b>${fmt(times[lvl])}</b>`} (tingkat ${DIFF_NAME[lvl]})</p>
    ${allDone?`<p id="allDone"><b>Semua ${MAIN_IDX.length} kasus selesai.</b> Hebat, Detektif!${SPECIAL_IDX.length?' Masih ada tantangan di Mode Khusus.':''}</p>`:''}
    <button class="btn shareBtn" id="shareBtn">Bagikan ke teman${S.code?` (kode ${S.code})`:''}</button>
    ${S.code?`<div class="row"><button class="btn" id="againBtn">🎲 Main lagi (posisi baru)</button></div>`:''}
    <div class="row">${hasNext?`<button class="btn pri" id="nextBtn">${after!==undefined?'Kasus berikutnya':`Main ${caseLabel(nextIdx)}`}</button>`:allDone&&SPECIAL_IDX.length?'<button class="btn pri" id="specialBtn">Mode Khusus</button>':''}
    <button class="btn" id="listBtn">Daftar kasus</button></div>`);
  $('shareBtn').onclick=()=>shareCase({score:S.score,secs});
  if(hasNext)$('nextBtn').onclick=()=>{closeModal();startLevel(nextIdx);};
  if($('specialBtn'))$('specialBtn').onclick=()=>{closeModal();goBack('#/khusus');};
  if(S.code)$('againBtn').onclick=()=>{closeModal();startLevel(S.idx);};
  $('listBtn').onclick=()=>{closeModal();goBack(gameOrigin==='special'?'#/khusus':'#/kasus');};
}

/* Kasus Harian selesai: dicatat di dgrid:daily, tidak mengubah progres kasus biasa. Selesai lewat tengah malam tetap tercatat di tanggalnya. */
const dailyResult=d=>`skor <b>${d.score.toLocaleString('id-ID')}</b>, waktu <b>${fmt(d.secs)}</b>`;
function dailyDone(p,room,secs){
  const day=S.daily,D=loadDaily(),old=D.days[day],late=day!==today();
  if(!old){D.days[day]={score:S.score,secs,level:S.level};saveDaily(D);}
  renderBar();
  openModal(`${solvedHTML(p,room,secs)}
    <p id="dailyNote">${old?`Hasil yang tercatat tetap yang pertama: ${dailyResult(old)}.`:`Hasil ini tercatat untuk Kasus Harian ${dayLabel(day)}.`}${late?'':' Kasus baru tiba pukul 00.00 WIB.'}</p>
    <button class="btn shareBtn" id="shareBtn">Bagikan ke teman</button>
    <div class="row">${late?'<button class="btn pri" id="nextBtn">Kasus hari ini</button>':''}<button class="btn${late?'':' pri'}" id="menuBtn">Menu utama</button><button class="btn" id="listBtn">Daftar kasus</button></div>`);
  $('shareBtn').onclick=()=>shareCase({score:S.score,secs});
  if(late)$('nextBtn').onclick=()=>{closeModal();startDaily(today());};
  $('menuBtn').onclick=()=>{closeModal();goBack('#/');};
  $('listBtn').onclick=()=>{closeModal();goBack('#/kasus');};
}

/* ---------- bagikan kasus: tautan memuat id kasus + kode susunan, jadi teman mendapat posisi dan clue yang sama ---------- */
function shareUrl(){
  // dari file:// tautan ke berkas sendiri tidak berguna bagi teman: pakai alamat resmi (og:url di index.html)
  const base=/^https?:$/.test(location.protocol)?location.origin+location.pathname.replace(/index\.html$/,''):document.querySelector('meta[property="og:url"]').content;
  return base+hashFor(S.daily?{screen:'daily',day:S.daily}:{screen:'game',id:S.lv.id,code:S.code===null?FIXED:S.code});
}
async function shareCase(result){ // result: {score,secs} bila kasus sudah selesai; pelakunya tidak pernah disebut
  const url=shareUrl(),text=S.daily?`Kasus Harian Detektif Grid, ${dayLabel(S.daily)}. ${result?`Skorku ${result.score.toLocaleString('id-ID')}, waktu ${fmt(result.secs)}. Bisa lebih baik?`:'Siapa pelakunya?'} Semua pemain mendapat susunan yang sama:`
    :result
      ?`Aku memecahkan "${S.lv.title}" di Detektif Grid: skor ${result.score.toLocaleString('id-ID')}, waktu ${fmt(result.secs)} (tingkat ${DIFF_NAME[S.level]}). Bisa lebih baik? Susunannya sama persis:`
      :`Siapa pelakunya? Pecahkan "${S.lv.title}" di Detektif Grid. Susunannya sama persis dengan punyaku:`;
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){ // HP: menu berbagi bawaan (WhatsApp dll.)
    try{await navigator.share({title:'Detektif Grid',text,url});return;}catch(e){if(e.name==='AbortError')return;} // dibatalkan pemain
  }
  try{await navigator.clipboard.writeText(text+' '+url);toast('Tautan kasus disalin. Tempel di chat temanmu.',3000);}
  catch(e){window.prompt('Salin tautan ini:',url);}
}

/* Latihan selesai: tidak dicatat di progres. Lanjut ke kasus yang tadi dibuka pemain baru, atau kasus berikutnya yang belum selesai. */
let afterPractice=null; // {idx,code,daily}: kasus yang ditunda saat memilih latihan dari sambutan
function practiceDone(p,room){
  const next=afterPractice||(i=>i===undefined?null:{idx:i})(startCaseIdx());
  renderAll();
  openModal(`<h2>Latihan selesai!</h2><p><b>${p.name}</b> pelakunya, karena hanya dia yang berdua dengan korban di <b>${room}</b>.</p>
    <p>Kasus lain memakai aturan yang sama dengan denah lebih besar. Kalau buntu, pakai Bantuan (kaca pembesar).</p>
    <div class="row"><button class="btn" id="listBtn">Daftar kasus</button>${next?`<button class="btn pri" id="nextBtn">Main ${next.daily?'Kasus Harian':caseLabel(next.idx)}</button>`:''}</div>`);
  if(next)$('nextBtn').onclick=()=>{afterPractice=null;closeModal();if(next.daily)startDaily(next.daily);else startLevel(next.idx,next.code);};
  $('listBtn').onclick=()=>{afterPractice=null;closeModal();goBack('#/kasus');};
}
function hint(){ // petunjuk bertahap per karakter, dari umum ke kotak pasti (logika di engine.js: hintFor)
  if(S.done)return;
  if(S.hints>=MAX_HINTS){toast('Bantuan sudah habis');return;}
  const {lv,sol}=S,target=hintTarget(lv,sol,S.pos);
  if(!target){investigate(false);return;}
  const h=hintFor(lv,sol,target.id,S.hint&&S.hint.id===target.id?S.hint.tier+1:1);
  S.hint={id:target.id,tier:h.tier};S.hints++;S.focus=target.id;S.sel=null;
  revealClue();
  const pen=h.last?PEN.hint[2]:PEN.hint[1];penalize(pen);
  if(!h.last){toast(`${h.text} (−${pen}) Ketuk Bantuan lagi untuk petunjuk lebih jelas.`,4500);renderAll();return;}
  snapshot();
  const [r,c]=h.cell,occ=whoAt(r,c);if(occ&&occ!==target.id)delete S.pos[occ];
  clearNotesOf(target.id);delete S.notes[r+','+c];S.pos[target.id]=[r,c];S.marks.delete(r+','+c);
  toast(`${h.text} (−${pen})`,3500);
  renderAll();
  if(lv.people.every(p=>S.pos[p.id]))setTimeout(()=>investigate(true),400);
}

/* ---------- modals ---------- */
function startPlay(){closeModal();S.started=true;syncTimer();}
/* dialog pembuka kasus: lanjutkan permainan tersimpan, sambutan pemain baru, atau intro */
function showOpening(){
  if(S.dirty)showResume();
  else if(!welcomed&&!S.lv.practice)showWelcome();
  else showIntro();
}
function showWelcome(){
  openModal(`<h2>Selamat datang!</h2><p>Tempatkan semua orang di denah, lalu tunjuk pelakunya.</p>${rulesHTML()}
    <p>Mau coba kasus latihan dulu?</p>
    <div class="row"><button class="btn" id="skipBtn">Langsung main</button><button class="btn pri" id="practiceBtn">Main latihan</button></div>`,true);
  $('skipBtn').onclick=()=>{setWelcomed();saveLast();showIntro();};
  $('practiceBtn').onclick=()=>{setWelcomed();afterPractice={idx:S.idx,code:S.code===null?FIXED:S.code,daily:S.daily};startLevel(PRACTICE_IDX);};
}
function showResume(){
  const {lv}=S;
  openModal(`<h2>Lanjutkan permainan?</h2><p><b>${lv.title}</b> belum selesai.</p>
    <div class="stats"><div><b>${Object.keys(S.pos).length}/${lv.people.length}</b>Ditempatkan</div><div><b>${S.score.toLocaleString('id-ID')}</b>Skor</div><div><b>${fmt(elapsed())}</b>Waktu</div></div>
    <div class="row"><button class="btn" id="freshBtn">Mulai baru</button><button class="btn pri" id="resumeBtn">Lanjutkan</button></div>`,true);
  $('resumeBtn').onclick=startPlay;
  $('freshBtn').onclick=restart;
}
function showIntro(){
  const {lv}=S,done=S.daily&&loadDaily().days[S.daily];
  openModal(`<div class="det"><div class="f">${IC.detective}</div><div><h2 style="margin:0">${lv.title}</h2><span style="color:#b9b3ff;font-weight:600;font-size:13px">${S.daily?'Kasus Harian · '+dayLabel(S.daily):caseLabel(S.idx)+' · '+lv.location}</span></div></div>
    <p>${lv.intro}</p>
    ${lv.story?`<div class="story"><p><b>Latar:</b> ${lv.story.latar}</p><p><b>Motif:</b> ${lv.story.motif}</p></div>`:''}
    <p style="font-size:14px">${lv.people.length-1} tersangka · ${Object.keys(lv.roomInfo).length} ruangan · denah ${lv.rooms.length}×${lv.rooms[0].length} · tingkat <b>${DIFF_NAME[S.level]}</b> · skor awal ${BASE_SCORE[S.level].toLocaleString('id-ID')}</p>
    ${S.daily?`<p class="note" id="dailyNote">Semua pemain mendapat susunan yang sama. ${done?`Kamu sudah menyelesaikannya: ${dailyResult(done)}. Bermain lagi tidak mengubah hasil ini.`:'Hasil pertamamu yang dicatat.'} Kasus baru tiba pukul 00.00 WIB.</p>`
    :S.code?`<div class="codeBox"><div><small>Kode kasus</small><b>${S.code}</b></div><button class="btn" id="rerollBtn">🎲 Acak lagi</button></div>
    <div class="codeIn"><input id="codeInput" inputmode="numeric" maxlength="6" placeholder="Punya kode dari teman?"><button class="btn" id="useCode">Pakai</button></div>`:''}
    ${savedFor(lv.id,S.daily)?'<p class="note" id="replaceNote">Permainan tersimpan untuk kasus ini diganti begitu kamu membuat langkah pertama.</p>':''}
    <div class="row"><button class="btn" id="rulesBtn">Aturan</button><button class="btn pri" id="goBtn">Mulai</button></div>`,true);
  if(S.code&&!S.daily){
    $('rerollBtn').onclick=()=>startLevel(S.idx,undefined,true);
    $('useCode').onclick=()=>{const v=+$('codeInput').value.trim();if(!(v>=100000&&v<=999999)){toast('Kode harus 6 angka');return;}startLevel(S.idx,v);};
  }
  $('goBtn').onclick=()=>{startPlay();showBanner(1,'TEMPATKAN TERSANGKA');};
  $('rulesBtn').onclick=()=>showHelp(true);
}
/* ---------- Cara Main & Pengaturan (dipakai modal di permainan dan layar menu) ---------- */
const rulesHTML=()=>`<ul>
      <li>Tiap <b>baris</b> dan <b>kolom</b> hanya boleh berisi <b>1 orang</b>.</li>
      <li>Perabot (sofa, kompor, rak, kasur, dll.) <b>tidak bisa ditempati</b>. <b>Karpet</b> dan <b>kursi</b> bisa.</li>
      <li>"Di samping" = bersebelahan langsung (atas/bawah/kiri/kanan) <b>di ruangan yang sama</b>. Benda di balik tembok tidak dihitung.</li>
      <li>Baris dihitung dari atas, kolom dari kiri.</li>
      <li>Korban hanya berdua dengan pembunuh di satu ruangan.</li></ul>`;
function helpHTML(){return `${rulesHTML()}
    <ul><li><b>Tempatkan</b> (mode normal, seperti sudoku): ketuk karakter, lalu ketuk kotak. Karakter tetap terpilih: ketuk kotak lain untuk memindahnya, ketuk kotaknya lagi untuk mengangkat. Ketuk kartunya lagi untuk melepas pilihan.</li>
      <li>${IC.pencil} <b>Pensil (simulasi)</b>: pilih karakter, lalu ketuk beberapa kotak sebagai kandidat posisinya. Catatan kecil ini tidak dihitung saat diperiksa. Ketuk lagi untuk menghapus. Saat orang ditempatkan sungguhan, catatannya hilang otomatis.</li>
      <li>${IC.x} <b>Tanda X</b>: tandai kotak yang kamu yakini kosong.</li>
      <li>Penghapus: ketuk orang/tanda X untuk menghapusnya.</li>
      <li><b>Skor awal</b> mengikuti tingkat: Mudah ${BASE_SCORE[1].toLocaleString('id-ID')}, Sedang ${BASE_SCORE[2].toLocaleString('id-ID')}, Sulit ${BASE_SCORE[3].toLocaleString('id-ID')}. Waktu terbaik dicatat terpisah untuk tiap tingkat dan tidak memengaruhi skor.</li>
      <li>${IC.lens} Bantuan bertahap (maks. ${MAX_HINTS} ketukan): petunjuk arah dulu (−${PEN.hint[1]} skor tiap ketukan), lalu makin jelas sampai kotak pasti (−${PEN.hint[2]}). Membatalkan (undo) tidak mengembalikan Bantuan yang sudah dipakai maupun skornya. ${IC.check} Selidiki mengurangi ${PEN.check} skor jika belum tepat; menuduh orang yang salah mengurangi ${PEN.accuse}.</li>
      <li>Ketuk benda untuk melihat namanya.</li>
      <li><b>Kasus Harian</b>: satu susunan baru tiap hari pukul 00.00 WIB, sama untuk semua pemain. Hasil pertamamu yang dicatat.</li></ul>
    `;}
function showHelp(fromIntro){
  openModal(`<h2>Aturan main</h2>${helpHTML()}<div class="row"><button class="btn pri" id="okBtn">Mengerti</button></div>`,true);
  $('okBtn').onclick=()=>{if(fromIntro&&!S.started)showIntro();else closeModal();};
}
/* ---------- halaman pengaturan: layar scrSettings (bukan modal), dibuka dari menu utama & dari dalam kasus ---------- */
let setFrom='menu'; // layar asal; tombol kembali di Pengaturan kembali ke sana
const TS_CLASS={large:'ts-l',xl:'ts-xl'};
function applySettings(){ // menerapkan pengaturan saat ini ke tampilan & audio
  const root=document.documentElement;
  root.classList.remove('ts-l','ts-xl');if(TS_CLASS[SET.textSize])root.classList.add(TS_CLASS[SET.textSize]);
  $('frame').classList.toggle('noAxis',!SET.axis);
  applyBoardSize();
  audioApply(SET);$('audioCard').hidden=!hasSfx()&&!hasMusic();$('musicRows').hidden=!hasMusic();
  syncSettingsUI();
}
function syncSettingsUI(){
  document.querySelectorAll('#setPage .sw').forEach(sw=>{const on=!!SET[sw.dataset.k];sw.classList.toggle('on',on);sw.setAttribute('aria-checked',on);});
  document.querySelectorAll('#setPage [data-ts]').forEach(b=>{const on=b.dataset.ts===SET.textSize;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});
  const vm=$('vol-music'),vs=$('vol-sfx');
  vm.value=SET.musicVol;vs.value=SET.sfxVol;vm.disabled=!SET.musicOn;vs.disabled=!SET.sfxOn;
  $('val-music').textContent=SET.musicVol+'%';$('val-sfx').textContent=SET.sfxVol+'%';
  $('icoMusic').src=ICON_DIR+(SET.musicOn?'suara-on.webp':'suara-off.webp');
  $('icoSfx').src=ICON_DIR+(SET.sfxOn?'suara-on.webp':'suara-off.webp');
}
function setSetting(k,v){
  SET[k]=v;store.set('settings',SET);applySettings();
  if(S&&(k==='conflict'||k==='strike'))renderAll(); // papan & keterangan memakai dua pengaturan ini
}
function openSettings(from){setFrom=from;syncSettingsUI();go('settings');}
function closeSettings(){
  go(setFrom);
  if(setFrom==='game'&&S){applyBoardSize();renderAll();}
}
function resetProgress(){
  openModal(`<h2>Reset progres?</h2><p>Status selesai, skor, waktu terbaik, dan permainan yang belum selesai di semua kasus, termasuk Kasus Harian, akan dihapus. Pengaturan tidak ikut dihapus. Tindakan ini tidak bisa dibatalkan.</p>
    <div class="row"><button class="btn" id="mClose">Batal</button><button class="btn danger" id="yes">Hapus progres</button></div>`);
  $('mClose').onclick=closeModal;
  $('yes').onclick=()=>{S=null;saveProg(emptyProg());store.set('games',{v:GAME_V,games:{}});saveDaily(emptyDaily());closeModal();toast('Progres sudah direset');};
}
/* ---------- cadangan progres (bentuk data & aturan gabung: backup.js) ---------- */
const BACKUP_ERR={bukan:'Ini bukan cadangan Detektif Grid, atau isinya tidak lengkap.',versi:'Cadangan ini dibuat oleh versi game yang berbeda. Muat ulang game ini, lalu coba lagi.',besar:'Berkas ini terlalu besar untuk cadangan Detektif Grid.'};
const canShareFile=f=>matchMedia('(pointer:coarse)').matches&&!!navigator.canShare&&navigator.canShare({files:[f]});
async function saveBackupFile(text){
  const d=new Date(),name=`detektif-grid-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;
  const f=new File([text],name,{type:'application/json'});
  if(canShareFile(f)){ // iPhone: unduhan biasa tidak selalu jalan dari aplikasi di layar utama
    try{await navigator.share({files:[f]});return;}catch(e){if(e.name==='AbortError')return;}
  }
  const a=document.createElement('a'),url=URL.createObjectURL(f);
  a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  toast('Cadangan disimpan: '+name,3500);
}
function showExport(){
  const text=JSON.stringify(packBackup(loadProg(),{v:GAME_V,games:loadGames()},loadDaily()));
  openModal(`<h2>Simpan cadangan</h2><p>Berisi kasus yang selesai, skor, waktu, hasil Kasus Harian, dan permainan yang belum selesai. Simpan berkasnya, atau salin teksnya lalu kirim ke diri sendiri.</p>
    <textarea class="backupText" id="buText" readonly aria-label="Teks cadangan"></textarea>
    <div class="row"><button class="btn" id="buCopy">Salin teks</button><button class="btn pri" id="buFile">Simpan berkas</button></div>
    <div class="row"><button class="btn" id="mClose">Tutup</button></div>`);
  $('buText').value=text;$('mClose').onclick=closeModal;
  $('buFile').onclick=()=>saveBackupFile(text);
  $('buCopy').onclick=async()=>{
    try{await navigator.clipboard.writeText(text);toast('Teks cadangan disalin');}
    catch(e){$('buText').focus();$('buText').select();toast('Teks sudah dipilih. Salin secara manual.',3500);}
  };
}
/* Permainan dari cadangan sah bila cocok dengan kasus di versi game ini (pemeriksaan yang sama dengan startLevel). */
function savedGameOk(id,g){
  if(!savedCodeOk(g))return false;
  let lv=LEVELS.find(l=>l.id===id);
  if(g.code!==null){const c=generateCase(lv,g.code);if(!c)return false;lv=Object.assign({},lv,{people:c.people});}
  return !!unpackGame(g,lv,buildBoard(lv),{hints:MAX_HINTS,score:Math.max(...BASE_SCORE)});
}
function importBackup(text){ // -> null bila berhasil, atau pesan kesalahan
  const r=readBackup(text,PROG_V,GAME_V);if(r.error)return BACKUP_ERR[r.error];
  const ids=LEVELS.filter(l=>!l.practice).map(l=>l.id);
  const m=mergeBackup({progress:loadProg(),games:loadGames()},r.data,ids,{score:Math.max(...BASE_SCORE),time:1e7},savedGameOk);
  const ids40=MAIN_IDX.map(i=>LEVELS[i].id),dm=mergeDaily(loadDaily(),r.data.daily,today(),g=>{const c=dailyCase(g.day,ids40);return g.code===c.code&&savedGameOk(c.id,g);});
  saveProg(m.progress);store.set('games',{v:GAME_V,games:m.games});saveDaily(dm.daily);
  if(JSON.stringify(loadProg())!==JSON.stringify(m.progress))return 'Progres tidak bisa disimpan. Penyimpanan browser penuh atau diblokir.';
  setWelcomed();
  if(S&&(S.daily?dm.game&&S.daily===today():m.sum.games.includes(S.lv.id)))S=null; // kasus yang sedang terbuka (belum ada langkah) dimuat ulang dari cadangan
  const s=m.sum,L=[];
  if(s.cases)L.push(`${s.cases} kasus diperbarui.`);
  if(dm.days)L.push(`${dm.days} hasil Kasus Harian ditambahkan.`);
  const ng=s.games.length+(dm.game?1:0);if(ng)L.push(`${ng} permainan yang belum selesai ditambahkan.`);
  if(!L.length)L.push('Semua isi cadangan sudah ada di perangkat ini.');
  if(s.kept)L.push(`${s.kept} permainan yang sedang berjalan di perangkat ini dipertahankan.`);
  openModal(`<h2>Cadangan dipulihkan</h2><p id="buDone">${L.join(' ')}</p><div class="row"><button class="btn pri" id="mClose">Selesai</button></div>`);
  $('mClose').onclick=closeModal;$('mClose').focus();
  return null;
}
function showImport(){
  openModal(`<h2>Pulihkan cadangan</h2><p>Pilih berkas cadangan, atau tempel teksnya di bawah. Hasil terbaik dari keduanya yang dipakai.</p>
    <div class="row"><button class="btn" id="buPick">Pilih berkas</button></div><input type="file" id="buInput" hidden>
    <textarea class="backupText" id="buText" aria-label="Tempel teks cadangan" placeholder="Tempel teks cadangan di sini" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
    <p class="backupErr" id="buErr" role="alert"></p>
    <div class="row"><button class="btn" id="mClose">Batal</button><button class="btn pri" id="buApply">Pulihkan</button></div>`);
  const run=t=>{const e=importBackup(t);if(e)$('buErr').textContent=e;};
  $('mClose').onclick=closeModal;
  $('buPick').onclick=()=>$('buInput').click();
  $('buInput').onchange=async e=>{
    const f=e.target.files[0];e.target.value='';if(!f)return;
    if(f.size>BACKUP_MAX*2){$('buErr').textContent=BACKUP_ERR.besar;return;}
    let t;try{t=await f.text();}catch(err){t=null;}
    if($('buErr'))run(t);
  };
  $('buApply').onclick=()=>{const t=$('buText').value;if(t.trim())run(t);else $('buErr').textContent='Tempel teks cadangan dulu, atau pilih berkasnya.';};
}

/* ---------- navigasi layar: menu, Pilih Kasus, Mode Khusus, Pengaturan, Cara Main, Tentang, permainan ---------- */
const CASE_COUNT=40; // Pilih Kasus & Mulai memakai 40 kasus utama (kasus 9x9 tidak masuk daftar utama)
const SCREENS={menu:'scrMenu',levels:'scrLevels',special:'scrSpecial',settings:'scrSettings',help:'scrHelp',about:'scrAbout',game:'scrGame'};
const PRACTICE_IDX=LEVELS.findIndex(l=>l.practice);
const MAIN_IDX=LEVELS.map((_,i)=>i).filter(i=>i!==PRACTICE_IDX&&!(LEVELS[i].rooms.length===9&&LEVELS[i].rooms[0].length===9)).slice(0,CASE_COUNT);
const SPECIAL_IDX=LEVELS.map((_,i)=>i).filter(i=>LEVELS[i].rooms.length===9&&LEVELS[i].rooms[0].length===9);
/* Nomor kasus mengikuti urutan daftar (MAIN_IDX), bukan indeks LEVELS (A-12); Mode Khusus punya label sendiri (K1, Khusus 1). */
const caseNo=i=>{const k=MAIN_IDX.indexOf(i);return k>=0?String(k+1):'K'+(SPECIAL_IDX.indexOf(i)+1);};
const caseLabel=i=>{if(i===PRACTICE_IDX)return 'Latihan';const k=MAIN_IDX.indexOf(i);return k>=0?'Kasus '+(k+1):'Khusus '+(SPECIAL_IDX.indexOf(i)+1);};
let gameOrigin='menu'; // layar tempat permainan dibuka; tombol kembali di permainan kembali ke sana
const isOpenCase=i=>SET.random||!!validLevels[i]; // kasus dengan clue tetap yang cacat dikunci
const isSolved=(i,prog)=>!!(prog[LEVELS[i].id]&&prog[LEVELS[i].id].solved);

function go(name,noNav){ // noNav: dipanggil dari riwayat/alamat; permainan ('game') alamatnya diatur startLevel
  if(!SCREENS[name])return;
  closeModal();
  Object.entries(SCREENS).forEach(([k,id])=>$(id).classList.toggle('show',k===name));
  if(name==='menu')renderDaily();
  if(name==='levels')renderLevels();
  if(name==='special')renderSpecial();
  window.scrollTo(0,0);
  syncTimer(); // jeda di luar layar permainan (Pengaturan, menu), jalan lagi saat kembali
  if(!noNav&&name!=='game')navTo(SCREEN_ROUTE[name],'push');
}

/* ---------- riwayat browser (tombol Back) dan tautan langsung; format alamat di router.js ----------
   Tiap entri riwayat menyimpan {dg:1,prev:<alamat entri sebelumnya>}. Tombol kembali di layar memakai history.back() bila
   entri sebelumnya memang layar yang dituju (goBack), jadi riwayat tidak menumpuk. Bila riwayat tidak tersedia
   (pushState ditolak), game tetap jalan tanpa tombol Back. */
let pushNext=false; // playCase: permainan baru = entri riwayat baru; selain itu (kasus berikutnya, main lagi) mengganti entri
const curHash=()=>location.hash||'#/';
function navTo(h,mode){
  try{
    if(mode==='push'){if(curHash()===h)return;history.pushState({dg:1,prev:curHash()},'',h);}
    else history.replaceState({dg:1,prev:(history.state&&history.state.prev)||null},'',h);
  }catch(e){/* riwayat tidak tersedia */}
}
// clue tetap saat mode acak aktif (dari tautan teman): ditulis di alamat, supaya muat ulang tidak mengacak
const gameHash=()=>S.daily?hashFor({screen:'daily',day:S.daily}):hashFor({screen:'game',id:S.lv.id,code:S.code===null&&SET.random&&!S.lv.practice?FIXED:S.code});
const originHash=()=>gameOrigin==='help'?'#/aturan':gameOrigin==='special'?'#/khusus':gameOrigin==='levels'?'#/kasus':'#/';
function goBack(target){
  if(history.state&&history.state.prev===target){history.back();return;}
  navTo(target,'replace');applyRoute(target);
}
/* tampilkan layar menurut alamat tanpa menambah riwayat (saat load dan popstate); alamat tak dikenal/terkunci -> menu */
function resolveRoute(h){
  let r=parseHash(h);
  if(r.screen==='daily'){
    const now=today(),day=r.day||now;if(!isDay(day)||day>now)return {r:{screen:'menu'}};
    if(day===now||dailyGame(day)||(S&&S.daily===day))return {r:{screen:'daily',day}};
    const c=dailyCase(day,MAIN_IDX.map(i=>LEVELS[i].id));r={screen:'game',id:c.id,code:c.code}; // sudah lewat: kasus biasa dengan susunan hari itu
  }
  if(r.screen!=='game')return {r};
  const idx=LEVELS.findIndex(l=>l.id===r.id),special=SPECIAL_IDX.includes(idx);
  return idx<0||!(special||idx===PRACTICE_IDX||MAIN_IDX.includes(idx))||!isOpenCase(idx)?{r:{screen:'menu'}}:{r,idx,special};
}
function applyRoute(h){
  const {r,idx,special}=resolveRoute(h);
  if(r.screen==='daily'){
    gameOrigin='menu';go('game',true);
    if(S&&S.daily===r.day){document.documentElement.style.setProperty('--cell',cellSize(S.b.C)+'px');renderAll();if(!S.started&&!S.done)showOpening();}
    else startDaily(r.day);
    return;
  }
  if(r.screen==='game'){
    const prev=(history.state&&history.state.prev)||'';
    gameOrigin=special?'special':prev==='#/'?'menu':prev==='#/aturan'?'help':'levels';
    if(S&&!S.daily&&S.lv.id===r.id&&(r.code?S.code===r.code:S.code==null)){ // kasus yang sedang dimainkan: lanjutkan, jangan mulai ulang
      go('game',true);document.documentElement.style.setProperty('--cell',cellSize(S.b.C)+'px');renderAll();
      if(!S.started&&!S.done)showOpening(); // dialog awal ikut tertutup saat pindah layar
    }else{go('game',true);startLevel(idx,r.code);}
    return;
  }
  if(r.screen==='settings'){const pv=(history.state&&history.state.prev)||'';setFrom=S&&/^#\/(kasus\/.|harian)/.test(pv)?'game':'menu';syncSettingsUI();}
  go(r.screen,true);
  if(r.screen==='menu'&&curHash()!=='#/')navTo('#/','replace'); // hash tak dikenal dirapikan
}
window.addEventListener('popstate',()=>applyRoute(location.hash));
// kind: locked | open | done | avail (Mode Khusus selalu tersedia, tidak dikunci)
function caseCard(i,kind){
  const lv=LEVELS[i],pr=loadProg().cases[lv.id]||{};
  const label={locked:'Terkunci',open:'Terbuka',done:'Selesai',avail:'Tersedia'}[kind];
  const tm=(pr.times||{})[kind==='locked'?0:caseLevel(i)]; // rekor waktu pada tingkat yang tertulis di kartu
  const score=kind!=='done'?'':(pr.score?`<small>Skor ${pr.score.toLocaleString('id-ID')}</small>`:'')+(tm===undefined?'':`<small>Waktu ${fmt(tm)}</small>`);
  return `<button class="lv ${kind}" data-i="${i}"${kind==='locked'?' disabled':''}><div class="n">${caseNo(i)}</div><div class="t"><b>${lv.title}</b><span>${lv.location}</span><span>${lv.rooms.length}×${lv.rooms[0].length} · ${lv.people.length} orang</span>${kind==='locked'?'':tierTag(caseLevel(i))}</div><div class="st">${label}${score}</div></button>`;
}
/* Tombol Kasus Harian di menu: status hari ini. Diperbarui saat menu tampil dan saat hari berganti (lihat setInterval di bawah). */
let dailyShown='';
function renderDaily(){
  const day=dailyShown=today(),D=loadDaily(),d=D.days[day];
  $('menuDaily').classList.toggle('done',!!d);
  $('dailySt').textContent=d?`✓ Selesai hari ini · skor ${d.score.toLocaleString('id-ID')}`:D.game&&D.game.day===day?'Belum selesai · lanjutkan':'Belum selesai hari ini';
}
function playDaily(){gameOrigin='menu';pushNext=true;go('game',true);startDaily(today());}
function bindCards(el,from){el.querySelectorAll('.lv:not([disabled])').forEach(bt=>bt.onclick=()=>playCase(+bt.dataset.i,from));}
function renderLevels(){
  const prog=loadProg().cases,el=$('levelList');
  el.innerHTML=MAIN_IDX.map(i=>caseCard(i,!isOpenCase(i)?'locked':isSolved(i,prog)?'done':'open')).join('');
  bindCards(el,'levels');
}
function renderSpecial(){
  const prog=loadProg().cases,el=$('specialList');
  el.innerHTML=SPECIAL_IDX.length?SPECIAL_IDX.map(i=>caseCard(i,isSolved(i,prog)?'done':'avail')).join(''):'<p class="note">Belum ada kasus khusus.</p>';
  bindCards(el,'special');
}
// kasus 1-4 pertama yang belum selesai dan terbuka; undefined bila semua sudah selesai
/* Kasus utama berikutnya setelah indeks i menurut urutan daftar (MAIN_IDX), melewati yang terkunci; undefined bila i terakhir atau Mode Khusus. */
function nextAfter(i){const k=MAIN_IDX.indexOf(i);return k<0?undefined:MAIN_IDX.slice(k+1).find(isOpenCase);}
function nextCaseIdx(){const prog=loadProg().cases;return MAIN_IDX.find(i=>isOpenCase(i)&&!isSolved(i,prog));}
// Mulai: lanjutkan kasus terakhir bila belum selesai (dan termasuk daftar utama); jika tidak, kasus pertama yang belum selesai
function startCaseIdx(){
  const P=loadProg(),li=MAIN_IDX.find(i=>LEVELS[i].id===P.last);
  return li!==undefined&&isOpenCase(li)&&!isSolved(li,P.cases)?li:nextCaseIdx();
}
function playCase(idx,from){gameOrigin=from;pushNext=true;go('game',true);startLevel(idx);}

let modalLocked=false;
function openModal(html,locked){$('sheet').innerHTML=html;$('modal').classList.add('show');modalLocked=!!locked;}
function closeModal(){$('modal').classList.remove('show');}
let bnT;function showBanner(n,t){$('bnN').textContent=n;$('bnT').textContent=t;$('banner').classList.add('show');clearTimeout(bnT);bnT=setTimeout(()=>$('banner').classList.remove('show'),1800);}
let tT;function toast(m,ms){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('show'),ms||2000);}
const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const elapsed=()=>Math.floor(playedMs()/1000);

/* ---------- wiring ---------- */
$('penBtn').onclick=()=>{const on=S.mode!=='note';setMode(on?'note':'place');renderAll();toast(on?'Mode pensil: simulasi posisi (tidak dihitung)':'Mode pensil mati: tempatkan sungguhan');};
$('markBtn').onclick=()=>{setMode(S.mode==='mark'?'place':'mark');renderAll();};
$('eraseBtn').onclick=()=>{setMode(S.mode==='erase'?'place':'erase');renderAll();};
$('undoBtn').onclick=()=>{const u=S.undo.pop();if(!u||S.done)return;S.redo.push(snap());restore(u);renderAll();};
$('redoBtn').onclick=()=>{const u=S.redo.pop();if(!u||S.done)return;S.undo.push(snap());restore(u);renderAll();};
$('resetBtn').onclick=()=>{
  if(S.done){if(S.daily)restart();else startLevel(S.idx);return;}
  openModal(`<h2>Mulai ulang?</h2><p>Semua posisi, tanda X, dan catatan pensil akan dihapus. Skor dan waktu tidak berubah.</p>
    <div class="row"><button class="btn" id="mClose">Batal</button><button class="btn pri" id="yes">Kosongkan</button></div>`);
  $('mClose').onclick=closeModal;
  $('yes').onclick=()=>{snapshot();S.pos={};S.marks=new Set();S.notes={};S.sel=null;closeModal();renderAll();};
};
$('hintBtn').onclick=hint;
$('shareGame').onclick=()=>shareCase();
$('checkBtn').onclick=()=>investigate(false);
$('helpBtn').onclick=()=>showHelp(false);
$('setBtn').onclick=()=>openSettings('game');
$('backBtn').onclick=()=>goBack(originHash());
$('setBack').onclick=()=>goBack(setFrom==='game'&&S?gameHash():'#/');
$('resetProgBtn').onclick=resetProgress;
$('exportBtn').onclick=showExport;$('importBtn').onclick=showImport;
document.querySelectorAll('#setPage .sw').forEach(sw=>sw.onclick=()=>setSetting(sw.dataset.k,!SET[sw.dataset.k]));
document.querySelectorAll('#setPage input[type=range]').forEach(r=>r.oninput=()=>setSetting(r.dataset.k,clampVol(r.value)));
document.querySelectorAll('#setPage [data-ts]').forEach(b=>b.onclick=()=>setSetting('textSize',b.dataset.ts));

/* ---------- carousel: tombol kiri/kanan, roda mouse, dan drag (desktop) ---------- */
const TR=$('track');
function updChev(){const max=TR.scrollWidth-TR.clientWidth;$('chevL').classList.toggle('hide',TR.scrollLeft<=4);$('chevR').classList.toggle('hide',TR.scrollLeft>=max-4);}
$('chevR').onclick=()=>TR.scrollBy({left:TR.clientWidth*.75,behavior:'smooth'});
$('chevL').onclick=()=>TR.scrollBy({left:-TR.clientWidth*.75,behavior:'smooth'});
TR.addEventListener('scroll',updChev,{passive:true});
window.addEventListener('resize',updChev);
TR.addEventListener('wheel',e=>{ // roda vertikal -> geser horizontal
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&TR.scrollWidth>TR.clientWidth){TR.scrollLeft+=e.deltaY;e.preventDefault();}
},{passive:false});
let drag=null,dragMoved=false;
TR.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;drag={x:e.clientX,sl:TR.scrollLeft};dragMoved=false;});
window.addEventListener('pointermove',e=>{
  if(!drag)return;const dx=e.clientX-drag.x;
  if(!dragMoved&&Math.abs(dx)>5){dragMoved=true;TR.classList.add('drag');}
  if(dragMoved)TR.scrollLeft=drag.sl-dx;
});
window.addEventListener('pointerup',()=>{if(!drag)return;drag=null;if(dragMoved){TR.classList.remove('drag');}});
TR.addEventListener('click',e=>{if(dragMoved){e.stopPropagation();e.preventDefault();dragMoved=false;}},true); // drag bukan tap kartu
$('modal').onclick=e=>{if(e.target.id==='modal'&&!modalLocked&&!(S&&S.done))closeModal();};
setInterval(()=>{if(dailyShown!==today())renderDaily();if(S&&!S.done)$('timer').textContent=fmt(elapsed());},1000);
document.addEventListener('visibilitychange',syncTimer);
window.addEventListener('pageshow',syncTimer);
window.addEventListener('pagehide',saveGame);
window.addEventListener('resize',applyBoardSize);
$('zoomBtn').onclick=()=>setSetting('zoom',!SET.zoom);

$('menuDaily').onclick=playDaily;renderDaily();
/* layar awal: menu utama (scrMenu sudah tampil di index.html) */
$('menuStart').onclick=()=>{const i=startCaseIdx();if(i===undefined)go('levels');else playCase(i,'menu');};
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>b.classList.contains('back')?goBack('#/'):go(b.dataset.go));
$('helpBody').innerHTML=helpHTML();
$('helpPractice').onclick=()=>{setWelcomed();afterPractice=null;playCase(PRACTICE_IDX,'help');};
$('menuSettings').onclick=()=>openSettings('menu');
applySettings();

/* alamat awal: tautan langsung ke kasus/layar. Dibuka dari tautan (bukan reload di dalam sesi) -> bangun rantai riwayat
   (menu > daftar > kasus) supaya Back kembali ke layar induk dan dari menu keluar seperti biasa. */
(function initRoute(){
  if(history.state&&history.state.dg){applyRoute(location.hash);return;}
  const {r,special}=resolveRoute(location.hash),chain=chainFor(r,special);
  navTo(chain[0],'replace');
  chain.slice(1).forEach(h=>navTo(h,'push'));
  applyRoute(curHash());
})();
