/* ENGINE: aturan clue, papan, dan solver. Dipakai UI dan generator.
   Harus dimuat setelah data/levels.js dan sebelum generator.js. */
/* ======================= ENGINE (aturan & solver) ======================= */
const ORD=['pertama','kedua','ketiga','keempat','kelima','keenam','ketujuh','kedelapan','kesembilan','kesepuluh'];

function buildBoard(lv){
  const R=lv.rooms.length,C=lv.rooms[0].length,cells=[];
  for(let r=0;r<R;r++){cells.push([]);for(let c=0;c<C;c++)cells[r].push({r,c,room:lv.rooms[r][c],obj:null});}
  lv.objects.forEach((o,i)=>{for(let dr=0;dr<(o.h||1);dr++)for(let dc=0;dc<(o.w||1);dc++)cells[o.r+dr][o.c+dc].obj=i;});
  const kind=i=>lv.objects[i].kind;
  const walkable=cell=>cell.obj===null||!!lv.kinds[kind(cell.obj)].walkable;
  return {R,C,cells,kind,walkable};
}
function condOk(b,cond,r,c){
  const cell=b.cells[r][c];
  switch(cond.t){
    case 'row':return r===cond.v;
    case 'col':return c===cond.v;
    case 'room':return cell.room===cond.v;
    case 'notRoom':return cell.room!==cond.v;
    case 'on':return cell.obj!==null&&b.kind(cell.obj)===cond.v;
    case 'beside':
      for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const rr=r+dr,cc=c+dc;
        if(rr<0||cc<0||rr>=b.R||cc>=b.C)continue;
        const n=b.cells[rr][cc];
        if(n.room!==cell.room)continue; // terhalang tembok: tidak dihitung "di samping"
        if(n.obj!==null&&n.obj!==cell.obj&&b.kind(n.obj)===cond.v)return true;
      }
      return false;
  }
  return true;
}
const clueOk=(b,p,r,c)=>b.walkable(b.cells[r][c])&&(p.clue||[]).every(k=>condOk(b,k,r,c));
function murdererOf(lv,b,pos){
  const v=lv.people.find(p=>p.victim),vp=pos[v.id];if(!vp)return null;
  const room=b.cells[vp[0]][vp[1]].room;
  const others=lv.people.filter(p=>!p.victim&&pos[p.id]&&b.cells[pos[p.id][0]][pos[p.id][1]].room===room);
  return others.length===1?others[0].id:null;
}
/* cache (opsional, hanya untuk pemanggil yang memanggil solve() berulang pada denah yang sama, mis. generator.js):
   {b: papan yang sudah dibangun, m: WeakMap larik-clue -> daftar kotak kandidat}. Hasil solve() tidak berubah
   (urutan kandidat dan urutan solusi sama persis); hanya menghindari menghitung ulang kandidat untuk larik clue yang sama.
   Larik clue yang sudah masuk cache tidak boleh diubah isinya (ganti dengan larik baru). */
const NO_CLUE=[];
function candidates(b,p,cache){
  const key=p.clue||NO_CLUE,m=cache&&(cache.m||(cache.m=new WeakMap()));
  let o=m&&m.get(key);if(o)return o;
  o=[];for(let r=0;r<b.R;r++)for(let c=0;c<b.C;c++)if(clueOk(b,p,r,c))o.push([r,c]);
  if(m)m.set(key,o);return o;
}
function solve(lv,limit=2,cache){
  const b=cache?(cache.b||(cache.b=buildBoard(lv))):buildBoard(lv),P=lv.people;
  const cand=P.map(p=>candidates(b,p,cache));
  const order=P.map((_,i)=>i).sort((a,z)=>cand[a].length-cand[z].length);
  /* Pencarian mundur dengan larik (bukan Set/objek + delete) agar cepat; urutan penelusuran dan urutan solusi SAMA persis
     dengan versi sebelumnya (kandidat berurutan baris->kolom, orang diurutkan menurut jumlah kandidat). */
  const n=order.length,uR=new Uint8Array(b.R),uC=new Uint8Array(b.C),pr=new Int16Array(n),pc=new Int16Array(n),sols=[];
  const vi=P.findIndex(p=>p.victim);
  (function rec(k){
    if(sols.length>=limit)return;
    if(k===n){
      // sama dengan murdererOf(): pembunuh = satu-satunya orang selain korban yang sekamar dengan korban
      const room=b.cells[pr[vi]][pc[vi]].room;let m=null,cnt=0;
      for(let q=0;q<n;q++){const i=order[q];if(i!==vi&&b.cells[pr[i]][pc[i]].room===room){cnt++;m=P[i].id;}}
      if(cnt===1){const pos={};for(let q=0;q<n;q++){const i=order[q];pos[P[i].id]=[pr[i],pc[i]];}sols.push({pos,murderer:m});}
      return;
    }
    const i=order[k];
    for(const [r,c] of cand[i]){
      if(uR[r]||uC[c])continue;
      uR[r]=1;uC[c]=1;pr[i]=r;pc[i]=c;rec(k+1);uR[r]=0;uC[c]=0;
    }
  })(0);
  return sols;
}
function clueHTML(lv,p){
  if(p.victim)return 'sendirian bersama <mark>pembunuh</mark> di ruangan yang sama.';
  if(p.text)return p.text;
  const parts=p.clue.map(k=>{
    switch(k.t){
      case 'row':return `<mark>di baris ${ORD[k.v]}</mark>`;
      case 'col':return `<mark>di kolom ${ORD[k.v]}</mark>`;
      case 'room':return `<mark>di ${lv.roomInfo[k.v].name.toLowerCase()}</mark>`;
      case 'notRoom':return `<mark>tidak di ${lv.roomInfo[k.v].name.toLowerCase()}</mark>`;
      case 'on':return lv.kinds[k.v].seat?`<mark>duduk di ${lv.kinds[k.v].name}</mark>`:`<mark>di atas ${lv.kinds[k.v].name}</mark>`;
      case 'beside':return `<mark>di samping ${lv.kinds[k.v].name}</mark>`;
    }
  });
  return 'berada '+parts.join(', ')+'.';
}

/* ---------- petunjuk bertahap (logika murni; dipakai ui.js dan dicek tools/check-hints.js) ----------
   Semua petunjuk diturunkan dari solusi unik solver (sol.pos), jadi tidak pernah salah. Petunjuk = kumpulan kondisi
   (bahasa clue yang sama: room/row/col/on/beside) yang benar untuk kotak jawaban. Tingkat awal selalu menyisakan
   >= 2 kotak kandidat dan makin menyempit; tingkat terakhir adalah kotak pasti.
   Tingkat 1: kondisi umum (utamanya ruangan). Tingkat 2 (bila ada): tambah satu kondisi, kandidat tetap >= 2. Terakhir: kotak. */
function hintCells(b,conds){ // kotak yang bisa ditempati dan memenuhi semua kondisi
  const out=[];
  for(let r=0;r<b.R;r++)for(let c=0;c<b.C;c++)if(b.walkable(b.cells[r][c])&&conds.every(k=>condOk(b,k,r,c)))out.push([r,c]);
  return out;
}
function hintCondText(lv,k){
  switch(k.t){
    case 'room':return 'di '+lv.roomInfo[k.v].name;
    case 'row':return 'pada baris ke-'+(k.v+1);
    case 'col':return 'pada kolom ke-'+(k.v+1);
    case 'on':return lv.kinds[k.v].seat?'duduk di '+lv.kinds[k.v].name:'di atas '+lv.kinds[k.v].name;
    case 'beside':return 'di samping '+lv.kinds[k.v].name;
  }
  return '';
}
function hintTarget(lv,sol,pos){ // karakter pertama yang belum di tempat yang benar; undefined bila semua benar
  return lv.people.find(p=>{const q=pos[p.id],s=sol.pos[p.id];return !q||q[0]!==s[0]||q[1]!==s[1];});
}
function hintList(lv,sol,id){ // semua tingkat petunjuk untuk satu karakter, dari umum ke kotak pasti
  const b=buildBoard(lv),p=lv.people.find(x=>x.id===id),[r,c]=sol.pos[id],cell=b.cells[r][c];
  const all=[{t:'room',v:cell.room},{t:'row',v:r},{t:'col',v:c}];
  for(const k of Object.keys(lv.kinds)){
    if(condOk(b,{t:'on',v:k},r,c))all.push({t:'on',v:k});
    if(!lv.kinds[k].walkable&&condOk(b,{t:'beside',v:k},r,c))all.push({t:'beside',v:k});
  }
  const mk=(conds,n)=>({id,conds,n,text:`${p.name} berada ${conds.map(k=>hintCondText(lv,k)).join(', ')}.`});
  const out=[];
  // tingkat 1: ruangan bila menyisakan >= 2 kotak, jika tidak baris/kolom dengan kandidat terbanyak
  let t1=null;
  for(const cd of [[all[0]],...[[all[1]],[all[2]]].sort((a,z)=>hintCells(b,z).length-hintCells(b,a).length)]){
    const n=hintCells(b,cd).length;if(n>=2){t1=mk(cd,n);break;}
  }
  if(t1){
    out.push(t1);
    // tingkat 2: tambah satu kondisi; ambil yang paling sedikit menyempitkan tetapi tetap >= 2 kotak dan < tingkat 1
    let best=null;
    for(const k of all){
      if(t1.conds.some(x=>x.t===k.t&&x.v===k.v))continue;
      const cd=[...t1.conds,k],n=hintCells(b,cd).length;
      if(n>=2&&n<t1.n&&(!best||n>best.n))best=mk(cd,n);
    }
    if(best)out.push(best);
  }
  out.push({id,conds:[{t:'row',v:r},{t:'col',v:c}],n:1,cell:[r,c],text:`${p.name} ada di baris ${r+1}, kolom ${c+1}.`});
  return out.map((h,i)=>Object.assign(h,{tier:i+1,last:i===out.length-1}));
}
function hintFor(lv,sol,id,tier){ // tingkat > jumlah tingkat dipotong ke kotak pasti
  const l=hintList(lv,sol,id);return l[Math.min(Math.max(1,tier|0),l.length)-1];
}
