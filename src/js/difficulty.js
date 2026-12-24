/* DIFFICULTY: tingkat kesulitan satu susunan (denah + clue), diukur dengan meniru cara pemain menyelesaikannya.
   Fungsi murni; memakai buildBoard/candidates dari engine.js. Dipakai ui.js (label & pemilihan kode acak) dan tools/check-difficulty.js.

   Tiap orang punya daftar kotak yang mungkin (dari keterangannya). Cara menyempitkan, dari yang paling mudah:
     1  langsung      : tinggal satu kotak untuk seseorang -> tempatkan, baris & kolomnya tertutup bagi yang lain
     2  baris/kolom   : hanya satu orang yang bisa mengisi suatu baris/kolom, atau semua kotak seseorang ada di satu baris/kolom
     3  gabungan      : aturan korban (seruangan dengan tepat satu orang), dua orang berbagi dua baris/kolom, atau mencoba satu kotak
                        dan menemukan pertentangan
   Selalu dipakai cara termudah yang masih menghasilkan sesuatu. Tingkat:
     Mudah  : cara 1, dengan paling banyak satu kali cara 2
     Sedang : beberapa kali cara 2, atau satu kali aturan korban/berbagi garis
     Sulit  : cara 3 lebih dari sekali, atau harus mencoba kotak dan menemukan pertentangan
   Ukuran denah tidak ikut dihitung (sudah tertulis di kartu kasus). Ini perkiraan dari langkah berpikir, bukan hasil uji pemain. */
const DIFF_NAME=['','Mudah','Sedang','Sulit'];
function measure(lv){
  const b=buildBoard(lv),P=lv.people,n=P.length,vi=P.findIndex(p=>p.victim),full=[n===b.R,n===b.C];
  let cand=P.map(p=>candidates(b,p).slice());
  const count=[0,0,0,0];
  const cut=(cs,i,f)=>{const k=cs[i].filter(f);if(k.length===cs[i].length)return false;cs[i]=k;return true;};
  /* langkah 1: semua orang yang tinggal satu kotak menutup baris & kolomnya */
  const s1=cs=>{let ch=false;for(let i=0;i<n;i++)if(cs[i].length===1){const [r,c]=cs[i][0];for(let j=0;j<n;j++)if(j!==i&&cut(cs,j,q=>q[0]!==r&&q[1]!==c))ch=true;}return ch;};
  const s2=cs=>{
    let ch=false;
    for(let a=0;a<2;a++){
      for(let i=0;i<n;i++){ // semua kotak seseorang di satu garis
        if(cs[i].length<2)continue;const v=cs[i][0][a];
        if(cs[i].every(q=>q[a]===v))for(let j=0;j<n;j++)if(j!==i&&cut(cs,j,q=>q[a]!==v))ch=true;
      }
      if(full[a])for(let v=0;v<n;v++){ // garis yang hanya bisa diisi satu orang (berlaku bila jumlah orang = jumlah garis)
        const w=[];for(let i=0;i<n;i++)if(cs[i].some(q=>q[a]===v))w.push(i);
        if(w.length===1&&cut(cs,w[0],q=>q[a]===v))ch=true;
      }
    }
    return ch;
  };
  const roomOf=q=>b.cells[q[0]][q[1]].room;
  const s3=cs=>{
    let ch=false;
    // korban: ruangannya harus bisa berisi tepat satu tersangka
    if(cut(cs,vi,q=>{const rm=roomOf(q);let may=0,must=0;for(let i=0;i<n;i++)if(i!==vi){if(cs[i].some(x=>roomOf(x)===rm&&x[0]!==q[0]&&x[1]!==q[1]))may++;if(cs[i].every(x=>roomOf(x)===rm))must++;}return may>=1&&must<=1;}))ch=true;
    if(ch)return true;
    for(let a=0;a<2;a++)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ // dua orang berbagi dua garis yang sama
      if(cs[i].length<2||cs[j].length<2)continue;
      const s=new Set([...cs[i],...cs[j]].map(q=>q[a]));
      if(s.size===2)for(let k=0;k<n;k++)if(k!==i&&k!==j&&cut(cs,k,q=>!s.has(q[a])))ch=true;
    }
    return ch;
  };
  const dead=cs=>cs.some(x=>!x.length);
  const done=cs=>cs.every(x=>x.length===1);
  const victimOk=cs=>{const rm=roomOf(cs[vi][0]);return cs.filter((x,i)=>i!==vi&&roomOf(x[0])===rm).length===1;};
  const run=(cs,cnt)=>{for(;;){if(dead(cs))return;if(s1(cs)){cnt&&cnt[1]++;continue;}if(s2(cs)){cnt&&cnt[2]++;continue;}if(s3(cs)){cnt&&cnt[3]++;continue;}return;}};
  let tries=0;
  for(let g=0;g<200;g++){
    run(cand,count);
    if(dead(cand))return null;
    if(done(cand))break;
    // buntu: coba satu kotak dan cari pertentangan (dari orang dengan kemungkinan paling sedikit)
    let hit=false;
    const ord=P.map((_,i)=>i).filter(i=>cand[i].length>1).sort((x,y)=>cand[x].length-cand[y].length);
    for(const i of ord){for(const q of cand[i]){const t=cand.slice();t[i]=[q];run(t,null);if(dead(t)||(done(t)&&!victimOk(t))){cut(cand,i,x=>x!==q);hit=true;break;}}if(hit)break;}
    if(!hit){tries+=9;break;}
    tries++;
  }
  const level=tries||count[3]>1?3:count[3]||count[2]>1?2:1;
  return {level,count,tries,cells:cand}; // cells: sisa kotak per orang (satu kotak = jawabannya)
}
if(typeof module!=='undefined')module.exports={DIFF_NAME,measure};
