/* PWA: pasang ke layar utama dan main tanpa internet (sw.js). Dimuat paling akhir; hanya mengisi kartu #appCard di Pengaturan.
   Hanya aktif di http/https: dari file:// semua berkas memang sudah ada di perangkat, jadi kartu tetap tersembunyi. */
(function(){
  if(!/^https?:$/.test(location.protocol))return;
  const $id=id=>document.getElementById(id),sw=navigator.serviceWorker;
  // lewat skrip, bukan di index.html: Chrome mencatat error CORS untuk manifest dari file://
  document.head.append(Object.assign(document.createElement('link'),{rel:'manifest',href:'manifest.webmanifest'}));

  /* ---------- pasang ---------- */
  const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
  let ask=null,installed=false; // ask: ajakan pasang dari browser (Chrome, Edge, Samsung Internet)
  function render(){
    $id('installBtn').hidden=!ask;
    $id('installNote').textContent=standalone()||installed?'Game sudah terpasang di perangkat ini.'
      :ask?'Pasang game ini supaya bisa dibuka dari layar utama seperti aplikasi.'
      :ios?'Untuk memasang di iPhone atau iPad: buka di Safari, ketuk Bagikan, lalu pilih "Tambah ke Layar Utama". Progres di aplikasi terpisah dari Safari; pindahkan lewat Cadangan progres di bawah.'
      :'Untuk memasang: buka menu browser, lalu pilih "Instal" atau "Tambahkan ke layar utama" bila tersedia.';
  }
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;render();});
  window.addEventListener('appinstalled',()=>{ask=null;installed=true;render();});
  $id('installBtn').onclick=async()=>{const e=ask;if(!e)return;ask=null;try{await e.prompt();}catch(err){}render();}; // ajakan hanya berlaku sekali
  $id('appCard').hidden=false;render();
  // aplikasi terpasang: minta browser tidak membuang progres saat penyimpanan penuh
  if(standalone()&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});

  /* ---------- offline ---------- */
  const note=t=>{$id('offlineNote').textContent=t;};
  const READY='Siap dimainkan tanpa internet.',FAILED='Belum bisa dimainkan tanpa internet. Akan dicoba lagi saat game dibuka berikutnya.';
  if(!sw){note('Browser ini tidak mendukung main tanpa internet.');return;}
  if(sw.controller)note(READY);
  // versi baru: semua skrip halaman ini sudah dimuat, jadi aman dipakai untuk pembukaan berikutnya
  const useNew=w=>w.postMessage('pakai-versi-baru');
  function watch(reg){
    const w=reg.installing;if(!w)return;
    w.addEventListener('statechange',()=>{
      if(w.state==='installed'&&reg.active)useNew(w);
      else if(w.state==='activated')note(READY);
      else if(w.state==='redundant'&&!reg.active)note(FAILED);
    });
  }
  function start(){
    sw.register('sw.js').then(reg=>{
      if(reg.waiting&&reg.active)useNew(reg.waiting);
      watch(reg);reg.addEventListener('updatefound',()=>watch(reg));
      if(reg.active)note(READY);
    }).catch(()=>{if(!sw.controller)note(FAILED);});
  }
  if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();
