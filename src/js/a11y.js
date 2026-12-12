/* A11Y: operasi papan lewat keyboard, label pembaca layar, dan fokus modal.
   Dimuat setelah ui.js; hanya menambah atribut/pendengar pada DOM yang dibuat ui.js (tanpa mengubah ui.js).
   Papan: satu sel fokus (roving tabindex), panah/Home/End berpindah, Enter/Spasi = ketuk sel. */
(function(){
  const bd=document.getElementById('board'),track=document.getElementById('track'),modal=document.getElementById('modal'),sheet=document.getElementById('sheet');
  if(!bd||!modal||!sheet)return;
  let cur=[0,0],kbd=false;
  const cells=()=>[...bd.querySelectorAll('.cell')];
  const rc=el=>[(parseInt(el.style.gridRow,10)||1)-1,(parseInt(el.style.gridColumn,10)||1)-1];
  const dims=()=>{const cs=cells();if(!cs.length)return[0,0];const l=rc(cs[cs.length-1]);return[l[0]+1,l[1]+1];};
  const cellAt=(r,c)=>cells().find(e=>{const p=rc(e);return p[0]===r&&p[1]===c;});

  function labelFor(r,c){
    try{
      const lv=S.lv,cell=S.b.cells[r][c],parts=[`Baris ${r+1}, kolom ${c+1}`,lv.roomInfo[cell.room].name];
      if(cell.obj!==null){const o=lv.objects[cell.obj],k=lv.kinds[o.kind];parts.push(k.name+(S.b.walkable(cell)?' (bisa ditempati)':' (tidak bisa ditempati)'));}
      const id=whoAt(r,c);if(id)parts.push('berisi '+lv.people.find(p=>p.id===id).name);
      if(S.marks.has(r+','+c))parts.push('ditandai X');
      const nt=S.notes[r+','+c];if(nt&&nt.length&&!id)parts.push('catatan pensil: '+nt.map(i=>lv.people.find(p=>p.id===i).name).join(', '));
      return parts.join(', ');
    }catch(e){return `Baris ${r+1}, kolom ${c+1}`;}
  }
  function decorate(){
    const [R,C]=dims();if(!R)return;
    cur=[Math.min(cur[0],R-1),Math.min(cur[1],C-1)];
    bd.setAttribute('role','group');
    bd.setAttribute('aria-label',`Papan permainan ${R} baris, ${C} kolom. Pakai tombol panah untuk berpindah, Enter atau Spasi untuk mengetuk kotak.`);
    cells().forEach(el=>{
      const [r,c]=rc(el),on=r===cur[0]&&c===cur[1];
      el.setAttribute('role','button');el.tabIndex=on?0:-1;el.setAttribute('aria-label',labelFor(r,c));
    });
    if(kbd&&(!document.activeElement||document.activeElement===document.body)){const e=cellAt(cur[0],cur[1]);if(e)e.focus({preventScroll:true});}
  }
  function focusCell(r,c){
    const [R,C]=dims();r=Math.max(0,Math.min(R-1,r));c=Math.max(0,Math.min(C-1,c));
    cells().forEach(el=>{const p=rc(el);el.tabIndex=(p[0]===r&&p[1]===c)?0:-1;});
    cur=[r,c];const e=cellAt(r,c);if(e)e.focus();
  }
  new MutationObserver(decorate).observe(bd,{childList:true});
  bd.addEventListener('focusin',e=>{const el=e.target.closest&&e.target.closest('.cell');if(el){cur=rc(el);kbd=true;}});
  bd.addEventListener('keydown',e=>{
    const el=e.target.closest&&e.target.closest('.cell');if(!el||e.altKey||e.ctrlKey||e.metaKey)return;
    const [r,c]=rc(el),[R,C]=dims();let h=true;
    switch(e.key){
      case 'ArrowUp':focusCell(r-1,c);break;
      case 'ArrowDown':focusCell(r+1,c);break;
      case 'ArrowLeft':focusCell(r,c-1);break;
      case 'ArrowRight':focusCell(r,c+1);break;
      case 'Home':focusCell(e.shiftKey?0:r,0);break;
      case 'End':focusCell(e.shiftKey?R-1:r,C-1);break;
      case 'Enter':case ' ':el.click();break;
      default:h=false;
    }
    if(h)e.preventDefault();
  });
  // fokus keyboard hanya dipulihkan setelah render ulang bila pengguna terakhir memakai keyboard di papan
  document.addEventListener('pointerdown',()=>{kbd=false;},true);
  document.addEventListener('focusin',e=>{if(!bd.contains(e.target))kbd=false;});

  // kartu karakter: status terpilih
  if(track)new MutationObserver(()=>track.querySelectorAll('.pc').forEach(b=>b.setAttribute('aria-pressed',b.classList.contains('armed')?'true':'false'))).observe(track,{childList:true});

  // modal: dialog, fokus masuk, Esc menutup (kecuali terkunci), Tab terkurung, fokus kembali
  sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');sheet.tabIndex=-1;
  let back=null;
  const focusables=()=>[...sheet.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(e=>!e.disabled&&e.offsetParent!==null);
  new MutationObserver(()=>{
    if(modal.classList.contains('show')){
      if(!back)back=document.activeElement;
      const f=focusables();(f[0]||sheet).focus({preventScroll:true});
    }else if(back){const b=back;back=null;if(document.contains(b)&&b!==document.body)b.focus({preventScroll:true});}
  }).observe(modal,{attributes:true,attributeFilter:['class']});
  document.addEventListener('keydown',e=>{
    if(!modal.classList.contains('show'))return;
    if(e.key==='Escape'&&typeof modalLocked!=='undefined'&&!modalLocked){e.preventDefault();closeModal();return;}
    if(e.key==='Tab'){
      const f=focusables();if(!f.length){e.preventDefault();sheet.focus();return;}
      const a=document.activeElement,first=f[0],last=f[f.length-1];
      if(e.shiftKey&&(a===first||!sheet.contains(a))){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&(a===last||!sheet.contains(a))){e.preventDefault();first.focus();}
    }
  });
})();
