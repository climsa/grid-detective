/* Data kasus (LEVELS): denah, ruangan, benda, orang. Tambah kasus di sini.
   Lihat README "Menambah kasus". Dimuat setelah floors.js. */
const LEVELS = [
  {
    id:'vila-kenanga',
    title:'Malam di Vila Kenanga',
    location:'Vila Kenanga, Lembang',
    intro:'Pak Gunawan ditemukan tak bernyawa saat hujan deras. Cocokkan keterangan semua orang, lalu ungkap pelakunya!',
    story:{
      nada:'dark',
      latar:'Pak Gunawan, pemilik vila tua di Lembang, ditemukan tak bernyawa saat hujan deras.',
      motif:'warisan vila yang sedang disengketakan.'
    },
    rooms:['LLLDDDD','LLLDDDD','LLLLLDD','PPMMMMM','PPMMMMM','PPPKKKK','PPPKKKK'],
    roomInfo:{
      L:{name:'Ruang Tamu',floor:'parquet'},
      D:{name:'Dapur',floor:'tiles'},
      P:{name:'Perpustakaan',floor:'darkwood'},
      M:{name:'Ruang Musik',floor:'stone'},
      K:{name:'Kamar Tidur',floor:'lilac'}
    },
    kinds:{
      sofa:{name:'sofa',emoji:'🛋️'}, lampu:{name:'lampu hias',emoji:'💡'},
      karpet:{name:'karpet',walkable:true,rug:true}, tanaman:{name:'tanaman',emoji:'🪴'},
      kompor:{name:'kompor',emoji:'🍳'}, wastafel:{name:'wastafel',emoji:'🚰'},
      meja:{name:'meja makan',emoji:'🍽️'}, kursi:{name:'kursi',emoji:'🪑',walkable:true,seat:true},
      rak:{name:'rak buku',emoji:'📚'}, mejatulis:{name:'meja tulis',emoji:'✒️'},
      piano:{name:'piano',emoji:'🎹'}, lemari:{name:'lemari',emoji:'🗄️'}, kasur:{name:'kasur',emoji:'🛏️'}
    },
    objects:[
      {kind:'sofa',r:0,c:0,w:2},{kind:'lampu',r:0,c:2},{kind:'karpet',r:1,c:1,w:2,h:2,color:'#b5523b'},
      {kind:'tanaman',r:2,c:0},{kind:'kompor',r:0,c:5},{kind:'wastafel',r:0,c:6},
      {kind:'meja',r:1,c:4,w:2},{kind:'kursi',r:2,c:5},{kind:'rak',r:3,c:0,h:2},
      {kind:'kursi',r:4,c:1},{kind:'mejatulis',r:6,c:0,w:2},{kind:'piano',r:3,c:4,w:2},
      {kind:'karpet',r:4,c:3,w:2,color:'#2f6f73'},{kind:'tanaman',r:3,c:6},{kind:'lemari',r:5,c:3},
      {kind:'kasur',r:5,c:5,w:2,h:2},{kind:'karpet',r:6,c:3,w:2,color:'#7a4f9a'}
    ],
    people:[
      {id:'ratna', name:'Bu Ratna', role:'pemilik vila', avatar:'👩‍🦳', color:'#f2c14e', clue:[{t:'beside',v:'lampu'}], story:{rahasia:'sudah menjual sebagian tanah diam-diam.', alibi:'menelepon notaris di kamar setelah pukul sembilan.', pengecoh:'tidak ada.'}},
      {id:'darto', name:'Pak Darto', role:'tukang kebun', avatar:'👨‍🌾', color:'#8fc97a', clue:[{t:'beside',v:'meja'}], story:{rahasia:'pernah bertengkar dengan Gunawan soal pohon tumbang.', alibi:'membersihkan gudang alat sampai larut.', pengecoh:null}},
      {id:'sinta', name:'Sinta', role:'keponakan', avatar:'👩', color:'#f29ac4', clue:[{t:'on',v:'karpet'}], story:{rahasia:'berutang ke Gunawan.', alibi:'ke warung dekat vila, pulang sebentar, lalu tidur.', pengecoh:null}},
      {id:'hendra',name:'Pak Hendra', role:'pengacara', avatar:'👨‍💼', color:'#7fa7e6', clue:[{t:'col',v:1}], story:{rahasia:'memegang surat wasiat.', alibi:'membaca berkas di ruang tamu sampai hujan reda.', pengecoh:null}},
      {id:'sumi',  name:'Mbok Sumi', role:'juru masak', avatar:'👩‍🍳', color:'#f39b7f', clue:[{t:'room',v:'D'}], story:{rahasia:'mendengar pertengkaran malam itu.', alibi:'menyiapkan teh hangat di dapur.', pengecoh:null}},
      {id:'rio',   name:'Rio', role:'pianis', avatar:'🧑‍🎤', color:'#b79ce6', clue:[{t:'col',v:5}], story:{rahasia:'tidak punya motif jelas.', alibi:'latihan piano sampai tengah malam.', pengecoh:'sering terlihat dekat piano.'}},
      {id:'gunawan',name:'Pak Gunawan', role:'korban', avatar:'🧓', color:'#bdb5ab', victim:true}
    ]
  },
  {"id": "kedai-senja", "title": "Kopi Terakhir di Kedai Senja", "location": "Kedai Kopi Senja, Yogyakarta", "intro": "Saat kedai hendak tutup, Mas Bayu sang manajer tergeletak di dekat cangkirnya. Lima orang lain masih ada di dalam. Siapa yang terakhir bersamanya?", "story": {"nada": "komedi", "latar": "Mas Bayu, manajer kedai, tergeletak dekat cangkir kopinya saat kedai hampir tutup.", "motif": "resep rahasia kopi yang akan dijual ke kompetitor.", "pengecoh": "kucing kedai selalu berada di tempat yang salah."}, "rooms": ["BBBDDD", "BBBDDD", "GGBDDD", "GGTTTT", "GGTTTT", "GGTTTT"], "roomInfo": {"B": {"name": "Bar Kopi", "floor": "darktile"}, "D": {"name": "Ruang Depan", "floor": "parquet"}, "G": {"name": "Gudang", "floor": "concrete"}, "T": {"name": "Teras", "floor": "deck"}}, "kinds": {"mesinkopi": {"name": "mesin kopi", "emoji": "☕"}, "kasir": {"name": "mesin kasir", "emoji": "🧾"}, "kursi": {"name": "kursi", "emoji": "🪑", "walkable": true, "seat": true}, "etalase": {"name": "etalase kue", "emoji": "🍰"}, "sofa": {"name": "sofa", "emoji": "🛋️"}, "karpet": {"name": "karpet", "walkable": true, "rug": true}, "tanaman": {"name": "tanaman", "emoji": "🪴"}, "kardus": {"name": "tumpukan kardus", "emoji": "📦"}, "payung": {"name": "meja payung", "emoji": "⛱️"}, "sepeda": {"name": "sepeda", "emoji": "🚲"}}, "objects": [{"kind": "mesinkopi", "r": 0, "c": 0}, {"kind": "kasir", "r": 0, "c": 2}, {"kind": "kursi", "r": 2, "c": 2}, {"kind": "etalase", "r": 1, "c": 3}, {"kind": "sofa", "r": 0, "c": 5, "h": 2}, {"kind": "karpet", "r": 2, "c": 3, "w": 2, "color": "#a2553a"}, {"kind": "tanaman", "r": 2, "c": 5}, {"kind": "kardus", "r": 3, "c": 0}, {"kind": "kardus", "r": 5, "c": 1}, {"kind": "payung", "r": 4, "c": 3, "w": 2}, {"kind": "sepeda", "r": 3, "c": 5}, {"kind": "tanaman", "r": 5, "c": 2}], "people": [{"id": "laras", "name": "Laras", "role": "barista", "avatar": "👩‍🍳", "color": "#f2a96b", "clue": [{"t": "room", "v": "B"}, {"t": "beside", "v": "mesinkopi"}], "story": {"rahasia": "satu-satunya yang tahu resep penuh.", "alibi": "membersihkan mesin kopi sambil memakai earphone, tidak mendengar apa-apa.", "pengecoh": null}}, {"id": "joko", "name": "Pak Joko", "role": "pemilik kedai", "avatar": "👨‍🦲", "color": "#e5c55a", "clue": [{"t": "room", "v": "G"}], "story": {"rahasia": "kesal pada Bayu soal laporan keuangan.", "alibi": "menghitung uang kas sendirian.", "pengecoh": null}}, {"id": "dimas", "name": "Dimas", "role": "pelanggan tetap", "avatar": "🧔", "color": "#7fb8e6", "clue": [{"t": "col", "v": 5}], "story": {"rahasia": "belum membayar tagihan sebulan.", "alibi": "tidur di kursi pojok setelah minum dua gelas kopi.", "pengecoh": null}}, {"id": "nadia", "name": "Nadia", "role": "penulis", "avatar": "👩‍💻", "color": "#c69be8", "clue": [{"t": "beside", "v": "sofa"}], "story": {"rahasia": "sedang menulis cerita tentang kedai ini.", "alibi": "mengetik di laptop dan mengirim naskah ke penerbit.", "pengecoh": null}}, {"id": "ujang", "name": "Ujang", "role": "kurir", "avatar": "🧑‍🔧", "color": "#8fd18b", "clue": [{"t": "row", "v": 5}], "story": {"rahasia": "mengantar kardus ke gudang.", "alibi": "menunggu tanda tangan di teras sampai hujan reda.", "pengecoh": null}}, {"id": "bayu", "name": "Mas Bayu", "role": "korban", "avatar": "👨", "color": "#bdb5ab", "victim": true}]},
  {"id": "galeri-kota-tua", "title": "Lukisan yang Hilang", "location": "Galeri Seni Kota Tua, Jakarta", "intro": "Malam pembukaan pameran berakhir tragis: Bu Melati, pemilik galeri, ditemukan tak bernyawa. Enam tamu terakhir masih tertahan di dalam gedung.", "story": {"nada": "campuran", "latar": "Bu Melati, pemilik galeri, ditemukan tak bernyawa saat pembukaan pameran.", "motif": "lukisan asli yang hilang diduga sudah diganti dengan palsu."}, "rooms": ["LLKKKGG", "LLKKKGG", "LLLLGGG", "PPLLGGG", "PPPPGGG", "PPPPUUU", "PPPPUUU"], "roomInfo": {"L": {"name": "Lobi", "floor": "marble"}, "K": {"name": "Kantor Kurator", "floor": "parquet"}, "G": {"name": "Galeri Lukisan", "floor": "lightwood"}, "P": {"name": "Galeri Patung", "floor": "stone"}, "U": {"name": "Gudang", "floor": "concrete"}}, "kinds": {"resepsionis": {"name": "meja resepsionis", "emoji": "🛎️"}, "tanaman": {"name": "tanaman", "emoji": "🪴"}, "karpet": {"name": "karpet", "walkable": true, "rug": true}, "mejakerja": {"name": "meja kerja", "emoji": "🖥️"}, "arsip": {"name": "lemari arsip", "emoji": "🗄️"}, "kursi": {"name": "kursi", "emoji": "🪑", "walkable": true, "seat": true}, "lukisan": {"name": "lukisan", "emoji": "🖼️"}, "vas": {"name": "vas antik", "emoji": "🏺"}, "bangku": {"name": "bangku", "emoji": "🪑", "walkable": true, "seat": true}, "patung": {"name": "patung", "emoji": "🗿"}, "peti": {"name": "peti kayu", "emoji": "📦"}, "tangga": {"name": "tangga", "emoji": "🪜"}}, "objects": [{"kind": "resepsionis", "r": 0, "c": 0, "w": 2}, {"kind": "tanaman", "r": 2, "c": 0}, {"kind": "karpet", "r": 2, "c": 2, "w": 2, "h": 2, "color": "#8c2f39"}, {"kind": "mejakerja", "r": 0, "c": 3, "w": 2}, {"kind": "arsip", "r": 1, "c": 2}, {"kind": "kursi", "r": 1, "c": 3}, {"kind": "lukisan", "r": 0, "c": 6}, {"kind": "lukisan", "r": 2, "c": 4}, {"kind": "vas", "r": 4, "c": 6}, {"kind": "bangku", "r": 3, "c": 5}, {"kind": "patung", "r": 3, "c": 0}, {"kind": "patung", "r": 5, "c": 2}, {"kind": "karpet", "r": 6, "c": 0, "w": 2, "color": "#2f5d8c"}, {"kind": "peti", "r": 5, "c": 5, "w": 2}, {"kind": "tangga", "r": 6, "c": 4}], "people": [{"id": "arif", "name": "Arif", "role": "kurator", "avatar": "🧑‍💼", "color": "#7fa7e6", "clue": [{"t": "on", "v": "kursi"}], "story": {"rahasia": "ketahuan memalsukan katalog.", "alibi": "mengatur pencahayaan di galeri lukisan.", "pengecoh": null}}, {"id": "sekar", "name": "Sekar", "role": "pelukis", "avatar": "👩‍🎨", "color": "#f29ac4", "clue": [{"t": "row", "v": 5}], "story": {"rahasia": "merasa karyanya diremehkan Melati.", "alibi": "menggambar sketsa di tangga dekat jendela.", "pengecoh": "Tangannya penuh cat biru, padahal katanya ia tidak menyentuh kanvas sejak pagi."}}, {"id": "tuantan", "name": "Tuan Tan", "role": "kolektor", "avatar": "👴", "color": "#e5c55a", "clue": [{"t": "room", "v": "U"}], "story": {"rahasia": "membayar Melati dengan cek kosong untuk pesanan lukisan palsu.", "alibi": "berbincang dengan tamu di lobi.", "pengecoh": null}}, {"id": "pakdin", "name": "Pak Udin", "role": "satpam", "avatar": "👮‍♂️", "color": "#6f8fb8", "clue": [{"t": "beside", "v": "patung"}], "story": {"rahasia": "lupa mengunci gudang.", "alibi": "berkeliling gedung dengan senter.", "pengecoh": "Ia menyimpan kunci cadangan gudang di sakunya sejak sore."}}, {"id": "rina", "name": "Rina", "role": "wartawan", "avatar": "👩‍💻", "color": "#c69be8", "clue": [{"t": "room", "v": "G"}, {"t": "beside", "v": "lukisan"}], "story": {"rahasia": "mencari berita besar.", "alibi": "mengetik catatan di meja kerja sambil menunggu wawancara.", "pengecoh": "Ia merekam diam-diam saat Melati berbicara di telepon."}}, {"id": "bima", "name": "Bima", "role": "mahasiswa seni", "avatar": "🧑‍🎨", "color": "#8fd18b", "clue": [{"t": "room", "v": "P"}, {"t": "col", "v": 0}], "story": {"rahasia": "ditolak beasiswa oleh Melati.", "alibi": "menggambar patung di bangku.", "pengecoh": null}}, {"id": "melati", "name": "Bu Melati", "role": "korban", "avatar": "👩‍🦳", "color": "#bdb5ab", "victim": true}]},
  {"id": "kapal-nusantara", "title": "Badai di Kapal Nusantara", "location": "Kapal Pesiar Nusantara, Laut Flores", "intro": "Di tengah badai, Pak Wiranto si pengusaha kapal ditemukan tak bernyawa. Tujuh orang tak bisa ke mana-mana sampai kapal berlabuh.", "story": {"nada": "dark", "latar": "Pak Wiranto, pengusaha kapal, ditemukan tak bernyawa di tengah badai.", "motif": "kontrak penjualan kapal yang curang dan utang kepada rekan bisnis."}, "rooms": ["KKKDDDDD", "KKKDDDDD", "RRRRDDDD", "RRRRBBBB", "RRRRBBBB", "MMRRBBBB", "MMMMSSSS", "MMMMSSSS"], "roomInfo": {"K": {"name": "Ruang Kemudi", "floor": "lightwood"}, "D": {"name": "Dek Atas", "floor": "deck"}, "R": {"name": "Restoran", "floor": "marble"}, "B": {"name": "Kabin", "floor": "lilac"}, "M": {"name": "Ruang Mesin", "floor": "grate"}, "S": {"name": "Area Kolam", "floor": "pooltile"}}, "kinds": {"radar": {"name": "radar", "emoji": "📡"}, "kemudi": {"name": "kemudi", "emoji": "☸️"}, "kursi": {"name": "kursi", "emoji": "🪑", "walkable": true, "seat": true}, "jangkar": {"name": "jangkar", "emoji": "⚓"}, "pelampung": {"name": "pelampung", "emoji": "🛟"}, "teropong": {"name": "teropong", "emoji": "🔭"}, "kue": {"name": "meja prasmanan", "emoji": "🎂"}, "mejamakan": {"name": "meja makan", "emoji": "🍽️"}, "karpet": {"name": "karpet", "walkable": true, "rug": true}, "kasur": {"name": "kasur", "emoji": "🛏️"}, "koper": {"name": "koper", "emoji": "🧳"}, "lemari": {"name": "lemari", "emoji": "🗄️"}, "mesin": {"name": "mesin kapal", "emoji": "⚙️"}, "tong": {"name": "tong oli", "emoji": "🛢️"}, "perkakas": {"name": "kotak perkakas", "emoji": "🧰"}, "kolam": {"name": "kolam renang", "emoji": "🌊"}, "payungpantai": {"name": "payung pantai", "emoji": "⛱️"}}, "objects": [{"kind": "radar", "r": 0, "c": 0}, {"kind": "kemudi", "r": 0, "c": 1}, {"kind": "kursi", "r": 1, "c": 2}, {"kind": "jangkar", "r": 0, "c": 4}, {"kind": "pelampung", "r": 0, "c": 7}, {"kind": "kursi", "r": 1, "c": 5}, {"kind": "teropong", "r": 2, "c": 7}, {"kind": "kue", "r": 2, "c": 0}, {"kind": "mejamakan", "r": 3, "c": 1, "w": 2}, {"kind": "karpet", "r": 4, "c": 0, "w": 2, "color": "#8c2f39"}, {"kind": "kursi", "r": 5, "c": 3}, {"kind": "lemari", "r": 3, "c": 4}, {"kind": "kasur", "r": 3, "c": 6, "w": 2, "h": 2}, {"kind": "koper", "r": 5, "c": 5}, {"kind": "tong", "r": 5, "c": 0}, {"kind": "mesin", "r": 6, "c": 0, "w": 2, "h": 2}, {"kind": "perkakas", "r": 7, "c": 3}, {"kind": "kolam", "r": 6, "c": 5, "w": 2, "h": 2}, {"kind": "payungpantai", "r": 7, "c": 7}], "people": [{"id": "kapten", "name": "Kapten Hasan", "role": "nakhoda", "avatar": "👨‍✈️", "color": "#7fa7e6", "clue": [{"t": "beside", "v": "mejamakan"}], "story": {"rahasia": "tahu kapal dalam kondisi buruk tapi tetap berlayar.", "alibi": "memantau cuaca di ruang kemudi.", "pengecoh": null}}, {"id": "ayu", "name": "Ayu", "role": "awak kabin", "avatar": "💁‍♀️", "color": "#f29ac4", "clue": [{"t": "room", "v": "S"}], "story": {"rahasia": "menerima bayaran tambahan untuk menutupi sesuatu.", "alibi": "merapikan kabin tamu, lalu istirahat.", "pengecoh": null}}, {"id": "chef", "name": "Chef Rudi", "role": "koki kapal", "avatar": "👨‍🍳", "color": "#f2a96b", "clue": [{"t": "room", "v": "R"}, {"t": "row", "v": 5}], "story": {"rahasia": "pernah dipecat oleh Wiranto.", "alibi": "menyiapkan makan malam di dapur.", "pengecoh": null}}, {"id": "dewi", "name": "dr. Dewi", "role": "dokter kapal", "avatar": "👩‍⚕️", "color": "#8fd1c8", "clue": [{"t": "room", "v": "B"}, {"t": "beside", "v": "lemari"}], "story": {"rahasia": "mengetahui Wiranto sakit parah dan menyembunyikannya.", "alibi": "memeriksa penumpang yang mabuk laut.", "pengecoh": null}}, {"id": "joni", "name": "Joni", "role": "teknisi mesin", "avatar": "🧑‍🔧", "color": "#e5c55a", "clue": [{"t": "beside", "v": "mesin"}], "story": {"rahasia": "menyabotase generator untuk mengulur waktu.", "alibi": "bekerja di ruang mesin sendirian.", "pengecoh": null}}, {"id": "kevin", "name": "Kevin", "role": "penyanyi", "avatar": "🧑‍🎤", "color": "#c69be8", "clue": [{"t": "row", "v": 3}], "story": {"rahasia": "berutang banyak pada Wiranto.", "alibi": "berlatih lagu di dek atas sambil basah kuyup.", "pengecoh": null}}, {"id": "santoso", "name": "Pak Santoso", "role": "rekan bisnis", "avatar": "🤵", "color": "#9aa5b5", "clue": [{"t": "beside", "v": "jangkar"}], "story": {"rahasia": "penandatangan kontrak yang curang.", "alibi": "duduk di restoran menunggu kopi.", "pengecoh": null}}, {"id": "wiranto", "name": "Pak Wiranto", "role": "korban", "avatar": "👨‍🦳", "color": "#bdb5ab", "victim": true}]},
  {"id":"arisan-kue-terakhir","title":"Kue Terakhir di Arisan Ibu-Ibu","location":"Rumah Bu Ratna, arisan bulanan","intro":"Arisan bulanan di rumah Bu Ratna mendadak kacau. Bu Melati, ketua arisan, tergeletak diam di tengah acara. Lima orang lain masih ada di sana. Siapa yang terakhir bersamanya?","story":{"nada":"komedi","latar":"arisan bulanan di rumah Bu Ratna, saat semua orang sibuk berebut potongan kue terakhir.","motif":"uang kas arisan yang selisih dan belum dijelaskan."},"rooms":["RRRDDD","RRRDDD","RRRTTT","KKKTTT","KKKTTT","KKKKKK"],"roomInfo":{"R":{"name":"Ruang Tamu","floor":"parquet"},"D":{"name":"Dapur","floor":"tiles"},"T":{"name":"Teras","floor":"deck"},"K":{"name":"Ruang Keluarga","floor":"lilac"}},"kinds":{"sofa":{"name":"sofa","emoji":"🛋️"},"lampu":{"name":"lampu hias","emoji":"💡"},"mejamakan":{"name":"meja makan","emoji":"🍽️"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"karpet":{"name":"karpet","emoji":"🟥","walkable":true,"rug":true},"kue":{"name":"kue-kue","emoji":"🍰"},"kompor":{"name":"kompor","emoji":"🍳"},"wastafel":{"name":"wastafel","emoji":"🚰"},"tanaman":{"name":"tanaman","emoji":"🪴"},"lemari":{"name":"lemari","emoji":"🗄️"}},"objects":[{"kind":"sofa","r":0,"c":0,"w":2},{"kind":"lampu","r":0,"c":2},{"kind":"mejamakan","r":1,"c":1,"w":2},{"kind":"kursi","r":2,"c":1},{"kind":"kompor","r":0,"c":4},{"kind":"wastafel","r":0,"c":5},{"kind":"kue","r":1,"c":4},{"kind":"tanaman","r":2,"c":5},{"kind":"kursi","r":4,"c":4},{"kind":"karpet","r":3,"c":1,"w":2,"h":2},{"kind":"lemari","r":5,"c":5}],"people":[{"id":"ratna","name":"Bu Ratna","role":"tuan rumah","avatar":"👩‍🦳","color":"#f2c14e","clue":[{"t":"row","v":4},{"t":"on","v":"karpet"}],"story":{"rahasia":"kas arisan ia pakai dulu untuk renovasi.","alibi":"menata hidangan untuk tamu.","pengecoh":null}},{"id":"sumi","name":"Mbok Sumi","role":"anggota arisan","avatar":"👩‍🍳","color":"#f39b7f","clue":[{"t":"room","v":"D"}],"story":{"rahasia":"diam-diam mencatat tiap utang anggota.","alibi":"membagikan teh ke para tamu.","pengecoh":null}},{"id":"tini","name":"Bu Tini","role":"anggota arisan","avatar":"👩‍🍳","color":"#f2a96b","clue":[{"t":"col","v":5}],"story":{"rahasia":"menukar nama di undian arisan.","alibi":"sibuk berfoto selfie dengan para tamu.","pengecoh":null}},{"id":"rina","name":"Rina","role":"anggota arisan","avatar":"👩‍💻","color":"#c69be8","clue":[{"t":"room","v":"T"}],"story":{"rahasia":"menulis kolom gosip tentang arisan ini.","alibi":"mencatat obrolan di buku kecilnya.","pengecoh":"terlihat berbisik dengan Melati sejak awal."}},{"id":"laras","name":"Laras","role":"anggota arisan","avatar":"👩‍🍳","color":"#f2a96b","clue":[{"t":"col","v":1}],"story":{"rahasia":"belum pernah membayar iuran.","alibi":"mencuci piring tanpa henti.","pengecoh":null}},{"id":"melati","name":"Bu Melati","role":"ketua arisan","avatar":"👩‍🦳","color":"#bdb5ab","victim":true}]},
  {"id":"penginapan-kaki-gunung","title":"Malam Terakhir di Penginapan Kaki Gunung","location":"Penginapan Kaki Gunung","intro":"Menjelang pagi, Pak Wiranto, tamu pengusaha, ditemukan tak bernyawa di penginapan kaki gunung. Lima orang lain masih berada di sana, dan kabut tebal menutup jalan turun. Siapa yang terakhir bersamanya?","story":{"nada":"dark","latar":"penginapan sepi di kaki gunung saat kabut tebal menutup jalan turun.","motif":"tanah penginapan yang akan dijual ke investor."},"rooms":["LLLDDK","LLLDDK","TTTKKK","TTTKKK","HHHHHH","HHHHHH"],"roomInfo":{"L":{"name":"Lobi","floor":"darkwood"},"D":{"name":"Dapur","floor":"tiles"},"K":{"name":"Kamar Tamu","floor":"lilac"},"T":{"name":"Teras","floor":"deck"},"H":{"name":"Halaman","floor":"grass"}},"kinds":{"sofa":{"name":"sofa","emoji":"🛋️"},"lampu":{"name":"lampu redup","emoji":"💡"},"mejamakan":{"name":"meja makan","emoji":"🍽️"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"karpet":{"name":"karpet","emoji":"🟥","walkable":true,"rug":true},"kasur":{"name":"kasur","emoji":"🛏️"},"lemari":{"name":"lemari","emoji":"🗄️"},"kompor":{"name":"kompor","emoji":"🍳"},"wastafel":{"name":"wastafel","emoji":"🚰"},"tanaman":{"name":"tanaman","emoji":"🪴"},"kayu":{"name":"tumpukan kayu","emoji":"🪵"}},"objects":[{"kind":"sofa","r":0,"c":0,"w":2},{"kind":"lampu","r":0,"c":2},{"kind":"mejamakan","r":1,"c":1},{"kind":"kursi","r":1,"c":2},{"kind":"kompor","r":0,"c":4},{"kind":"wastafel","r":1,"c":4},{"kind":"tanaman","r":2,"c":0},{"kind":"kursi","r":3,"c":1},{"kind":"kasur","r":2,"c":4,"w":2,"h":2},{"kind":"lemari","r":3,"c":3},{"kind":"kayu","r":4,"c":0,"w":2},{"kind":"karpet","r":4,"c":4,"w":2},{"kind":"tanaman","r":5,"c":0}],"people":[{"id":"hendra","name":"Pak Hendra","role":"pemilik tanah","avatar":"👨‍💼","color":"#7fa7e6","clue":[{"t":"row","v":5},{"t":"col","v":2}],"story":{"rahasia":"pemilik tanah yang berniat menjual diam-diam.","alibi":"membaca surat kontrak di bawah lampu redup.","pengecoh":"tangannya gemetar saat ditanya soal investor."}},{"id":"ayu","name":"Ayu","role":"pegawai penginapan","avatar":"💁‍♀️","color":"#f29ac4","clue":[{"t":"row","v":0}],"story":{"rahasia":"pernah dijanjikan bagian dari penjualan.","alibi":"merapikan perlengkapan tamu.","pengecoh":null}},{"id":"joni","name":"Joni","role":"penjaga penginapan","avatar":"🧑‍🔧","color":"#e5c55a","clue":[{"t":"room","v":"K"}],"story":{"rahasia":"pernah dilarang menginap oleh Wiranto.","alibi":"memperbaiki lampu yang berkedip.","pengecoh":null}},{"id":"dewi","name":"dr. Dewi","role":"pengelola penginapan","avatar":"👩‍⚕️","color":"#8fd1c8","clue":[{"t":"col","v":1}],"story":{"rahasia":"tahu kondisi kesehatan Wiranto.","alibi":"mengobati tamu yang demam.","pengecoh":null}},{"id":"ujang","name":"Ujang","role":"pemandu gunung","avatar":"🧑‍🔧","color":"#8fd18b","clue":[{"t":"beside","v":"tanaman"}],"story":{"rahasia":"membuka jalur gunung tanpa izin.","alibi":"berjaga di pintu masuk sampai kabut menebal.","pengecoh":"sepatunya penuh lumpur basah."}},{"id":"wiranto","name":"Pak Wiranto","role":"tamu pengusaha","avatar":"👨‍🦳","color":"#bdb5ab","victim":true}]},
  {"id":"siaran-terakhir-gunawan","title":"Siaran Terakhir Pak Gunawan","location":"Stasiun Radio Kecil","intro":"Selesai siaran malam, Pak Gunawan, penyiar senior, ditemukan tak bernyawa di stasiun radio kecil. Lima orang lain masih berada di gedung, dan suara tak dikenal sempat terdengar di sela siaran.","story":{"nada":"campuran","latar":"stasiun radio kecil yang hampir ditutup, dengan suara tak dikenal terdengar di sela siaran.","motif":"rekaman rahasia yang akan dibacakan Gunawan di udara."},"rooms":["SSSKKK","SSSKKK","LLLRRR","LLLRRR","LLLRRR","LLLRRR"],"roomInfo":{"S":{"name":"Studio Siaran","floor":"darktile"},"K":{"name":"Ruang Kontrol","floor":"concrete"},"L":{"name":"Lobi","floor":"parquet"},"R":{"name":"Ruang Rekam","floor":"stone"}},"kinds":{"mesin":{"name":"peralatan siaran","emoji":"🎚️"},"mejakerja":{"name":"meja kerja","emoji":"🖥️"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"rak":{"name":"rak piringan","emoji":"📀"},"lampu":{"name":"lampu","emoji":"💡"},"sofa":{"name":"sofa","emoji":"🛋️"},"karpet":{"name":"karpet","emoji":"🟥","walkable":true,"rug":true},"tanaman":{"name":"tanaman","emoji":"🪴"},"lemari":{"name":"lemari","emoji":"🗄️"}},"objects":[{"kind":"mesin","r":0,"c":0,"w":2},{"kind":"mejakerja","r":1,"c":1,"w":2},{"kind":"kursi","r":2,"c":1},{"kind":"lampu","r":0,"c":4},{"kind":"rak","r":1,"c":4,"w":2},{"kind":"mesin","r":0,"c":5},{"kind":"sofa","r":4,"c":0,"w":2},{"kind":"tanaman","r":5,"c":0},{"kind":"karpet","r":3,"c":2,"h":2},{"kind":"kursi","r":3,"c":4},{"kind":"lemari","r":4,"c":5},{"kind":"kursi","r":5,"c":3}],"people":[{"id":"nadia","name":"Nadia","role":"penyiar baru","avatar":"👩‍💻","color":"#c69be8","clue":[{"t":"row","v":2},{"t":"col","v":4}],"story":{"rahasia":"penyiar baru yang mengincar jam siarannya.","alibi":"berlatih membaca naskah dengan suara keras.","pengecoh":"bolak-balik melihat jam."}},{"id":"kevin","name":"Kevin","role":"pengisi lagu","avatar":"🧑‍🎤","color":"#c69be8","clue":[{"t":"col","v":5}],"story":{"rahasia":"lagunya dipakai tanpa izin.","alibi":"memilih lagu untuk jam berikutnya.","pengecoh":null}},{"id":"rio","name":"Rio","role":"teknisi siaran","avatar":"🧑‍🎤","color":"#b79ce6","clue":[{"t":"room","v":"R"}],"story":{"rahasia":"pernah merekam percakapan Gunawan diam-diam.","alibi":"mengatur suara dan peralatan siaran.","pengecoh":null}},{"id":"sinta","name":"Sinta","role":"penerima telepon","avatar":"👩","color":"#f29ac4","clue":[{"t":"col","v":2}],"story":{"rahasia":"berutang pada Gunawan.","alibi":"menjawab telepon pendengar.","pengecoh":null}},{"id":"darto","name":"Pak Darto","role":"operator","avatar":"👨‍🌾","color":"#8fc97a","clue":[{"t":"beside","v":"tanaman"}],"story":{"rahasia":"pernah dipecat Gunawan.","alibi":"membersihkan peralatan sampai larut.","pengecoh":null}},{"id":"gunawan","name":"Pak Gunawan","role":"penyiar senior","avatar":"🧓","color":"#bdb5ab","victim":true}]},
{"id":"hujan-kebun-teh","title":"Hujan di Kebun Teh","location":"Kebun Teh, Lereng Bukit","rooms":["KKKKGGG","KKKKGGG","KKTTGGG","KTTTRRD","TTTRRDD","TRRRRDD","RRRRDDD"],"roomInfo":{"K":{"name":"Kebun Teh","floor":"grass"},"T":{"name":"Teras","floor":"deck"},"R":{"name":"Ruang Tamu","floor":"darkwood"},"G":{"name":"Gudang Pengolahan","floor":"concrete"},"D":{"name":"Dapur","floor":"tiles"}},"kinds":{"pohon":{"name":"pohon teh","emoji":"🌳"},"tong":{"name":"tong air","emoji":"🛢️"},"sumur":{"name":"sumur","emoji":"🪣"},"kayu":{"name":"tumpukan kayu","emoji":"🪵"},"tikar":{"name":"tikar jemur","walkable":true,"rug":true},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"bangku":{"name":"bangku","emoji":"🪑","walkable":true,"seat":true},"mejamakan":{"name":"meja makan","emoji":"🍽️"},"mesin":{"name":"mesin pengering","emoji":"⚙️"},"peti":{"name":"peti kayu","emoji":"📦"},"kardus":{"name":"tumpukan kardus","emoji":"📦"},"lemari":{"name":"lemari","emoji":"🗄️"},"payung":{"name":"payung","emoji":"⛱️"},"tanaman":{"name":"tanaman","emoji":"🪴"},"sofa":{"name":"sofa","emoji":"🛋️"},"lampu":{"name":"lampu hias","emoji":"💡"},"rak":{"name":"rak","emoji":"📚"},"kompor":{"name":"kompor","emoji":"🍳"},"wastafel":{"name":"wastafel","emoji":"🚰"},"tungku":{"name":"tungku","emoji":"🔥"}},"objects":[{"kind":"pohon","r":0,"c":0},{"kind":"pohon","r":1,"c":2},{"kind":"tong","r":2,"c":1},{"kind":"kayu","r":0,"c":3},{"kind":"sumur","r":3,"c":0},{"kind":"tikar","r":1,"c":1},{"kind":"mesin","r":0,"c":5},{"kind":"peti","r":1,"c":6},{"kind":"kardus","r":2,"c":4},{"kind":"lemari","r":1,"c":4},{"kind":"payung","r":2,"c":2},{"kind":"bangku","r":4,"c":1},{"kind":"tanaman","r":5,"c":0},{"kind":"sofa","r":5,"c":2,"w":2},{"kind":"lampu","r":3,"c":4},{"kind":"rak","r":6,"c":0},{"kind":"kursi","r":6,"c":2},{"kind":"kompor","r":3,"c":6},{"kind":"wastafel","r":4,"c":6},{"kind":"mejamakan","r":5,"c":5,"w":2},{"kind":"tungku","r":6,"c":4}],"people":[{"id":"kusno","name":"Pak Kusno","role":"korban","avatar":"👴","color":"#bdb5ab","victim":true},{"id":"parjo","name":"Pak Parjo","role":"pekerja kebun","avatar":"👨‍🌾","color":"#b7a27a","clue":[{"t":"notRoom","v":"D"},{"t":"col","v":3}],"story":{"rahasia":"menggelapkan sebagian hasil panen.","alibi":"mengecek hasil petikan sampai gelap.","pengecoh":null}},{"id":"tini","name":"Bu Tini","role":"juru masak","avatar":"👩‍🍳","color":"#f2a96b","clue":[{"t":"beside","v":"kardus"}],"story":{"rahasia":"diam-diam meminjamkan uang pada Kusno.","alibi":"menyiapkan makan malam untuk para pekerja.","pengecoh":null}},{"id":"galih","name":"Galih","role":"perantara tanah","avatar":"🧑","color":"#8fd18b","clue":[{"t":"row","v":6}],"story":{"rahasia":"menawarkan tanah ke pembeli lain.","alibi":"duduk menghitung hasil timbangan.","pengecoh":"menyembunyikan surat dari pembeli itu."}},{"id":"herman","name":"Om Herman","role":"calon pembeli kebun","avatar":"🤵","color":"#9aa5b5","clue":[{"t":"notRoom","v":"T"}],"story":{"rahasia":"ingin membeli seluruh kebun.","alibi":"berbincang dengan tamu yang menginap.","pengecoh":null}},{"id":"sri","name":"Mbak Sri","role":"mandor kebun","avatar":"👩‍🎤","color":"#f29ac4","clue":[{"t":"beside","v":"tong"}],"story":{"rahasia":"tahu Kusno akan mengganti pengelola.","alibi":"menyanyi untuk para pekerja yang kelelahan.","pengecoh":null}},{"id":"bima","name":"Bima","role":"pekerja baru","avatar":"🧑‍🎨","color":"#8fd18b","clue":[{"t":"room","v":"G"}],"story":{"rahasia":"pekerja baru yang mencari pekerjaan lain.","alibi":"memperbaiki alat yang rusak.","pengecoh":"lari terburu-buru saat ditanya."}}],"intro":"Pak Kusno, juragan kebun teh, ditemukan tak bernyawa saat hujan tak berhenti. Jalan menuju kebun putus oleh longsor kecil. Enam orang lain masih berada di kebun.","story":{"nada":"dark","latar":"kebun teh di lereng bukit, jalan terputus oleh longsor kecil.","motif":"hak panen dan utang pupuk yang menumpuk."}},
{
    id:'kostum-pentas-tujuhbelasan',title:'Kostum yang Hilang di Pentas Tujuhbelasan',location:'Pentas 17-an Kampung',
    intro:'Mas Bayu, ketua panitia, jatuh pingsan setelah menyadari kostum hilang. Enam orang lain masih ada di area pentas.',
    story:{nada:'komedi',latar:'pentas 17 Agustusan di kampung, dengan lomba, panggung, dan kostum badut yang lenyap.',motif:'hadiah lomba yang tertukar dan merugikan salah satu peserta.'},
    rooms:[
      'SSSLLLL',
      'SSSLLLL',
      'RRLLLDD',
      'RRLLLDD',
      'RRLLDDD',
      'LLLLUUU',
      'LLLLUUU',
    ],
    roomInfo:{S:{name:'Panggung',floor:'lightwood'},L:{name:'Lapangan',floor:'grass'},R:{name:'Ruang Rias',floor:'lilac'},D:{name:'Tenda Panitia',floor:'deck'},U:{name:'Gudang Kostum',floor:'concrete'}},
    kinds:{lampu:{name:'lampu',emoji:'💡'},karpet:{name:'karpet',emoji:'🟥',walkable:true,rug:true},tangga:{name:'tangga',emoji:'🪜'},bangku:{name:'bangku',emoji:'🪑',walkable:true,seat:true},tanaman:{name:'tanaman',emoji:'🪴'},payungpantai:{name:'payung pantai',emoji:'⛱️'},tikar:{name:'tikar',walkable:true,rug:true},kardus:{name:'tumpukan kardus',emoji:'📦'},lemari:{name:'lemari',emoji:'🗄️'},kursi:{name:'kursi',emoji:'🪑',walkable:true,seat:true},mejatulis:{name:'meja tulis',emoji:'✒️'},kue:{name:'kue-kue',emoji:'🍰'},peti:{name:'peti kayu',emoji:'📦'},perkakas:{name:'kotak perkakas',emoji:'🧰'},rak:{name:'rak',emoji:'📚'}},
    objects:[
      {kind:'lampu',r:0,c:0},
      {kind:'karpet',r:0,c:1,w:2,color:'#8c2f39'},
      {kind:'tangga',r:1,c:2},
      {kind:'bangku',r:0,c:4},
      {kind:'tanaman',r:0,c:6},
      {kind:'payungpantai',r:1,c:6},
      {kind:'tikar',r:2,c:3,w:2,h:2,color:'#2f6f73'},
      {kind:'kardus',r:5,c:2},
      {kind:'bangku',r:6,c:2},
      {kind:'lemari',r:2,c:0},
      {kind:'kursi',r:3,c:1},
      {kind:'mejatulis',r:4,c:0,w:2},
      {kind:'mejatulis',r:2,c:5,w:2},
      {kind:'kue',r:3,c:5},
      {kind:'kursi',r:3,c:6},
      {kind:'peti',r:5,c:4,w:2},
      {kind:'kardus',r:5,c:6},
      {kind:'perkakas',r:6,c:4},
      {kind:'rak',r:6,c:5},
    ],
    people:[
      {id:'joko',name:'Pak Joko',role:'panitia hadiah',avatar:'👨‍🦲',color:'#e5c55a',clue:[{t:'notRoom',v:'S'}],story:{rahasia:'menyembunyikan hadiah utama untuk anaknya.',alibi:'menyiapkan lomba panjat pinang.',pengecoh:'mengaku tak tahu apa pun, tapi tersenyum terus.'}},
      {id:'dimas',name:'Dimas',role:'peserta lomba',avatar:'🧔',color:'#7fb8e6',clue:[{t:'room',v:'S'},{t:'on',v:'karpet'}],story:{rahasia:'peserta yang selalu curang di lomba.',alibi:'berlatih lomba makan kerupuk.',pengecoh:null}},
      {id:'ujang',name:'Ujang',role:'panitia tikar',avatar:'🧑‍🔧',color:'#8fd18b',clue:[{t:'beside',v:'lampu'}],story:{rahasia:'membawa pulang kostum untuk latihan.',alibi:'mengatur penonton dan tikar.',pengecoh:null}},
      {id:'sekar',name:'Sekar',role:'penulis naskah',avatar:'👩‍🎨',color:'#f29ac4',clue:[{t:'row',v:2}],story:{rahasia:'menulis naskah pidato untuk Bayu.',alibi:'mengecek tata rias para peserta.',pengecoh:null}},
      {id:'anton',name:'Anton',role:'tukang foto',avatar:'🧑‍💻',color:'#7fa7e6',clue:[{t:'col',v:2}],story:{rahasia:'memotret semua orang, termasuk pada saat yang salah.',alibi:'memotret persiapan panggung.',pengecoh:null}},
      {id:'ratih',name:'Ratih',role:'juri lomba',avatar:'👩',color:'#c69be8',clue:[{t:'row',v:3}],story:{rahasia:'menjadi juri tapi memihak.',alibi:'menghitung nilai peserta.',pengecoh:null}},
      {id:'bayu',name:'Mas Bayu',role:'korban',avatar:'👨',color:'#bdb5ab',victim:true},
    ]
  },
  {
    id:'kain-batik-tertukar',title:'Kain Batik yang Tertukar',location:'Galeri Kota, Pameran Batik Tua',
    intro:'Bu Melati, kurator pameran batik, ditemukan tak bernyawa sebelum pembukaan. Enam orang lain masih ada di galeri.',
    story:{nada:'campuran',latar:'pameran batik tua di galeri kota dengan kain langka yang diduga tertukar.',motif:'kain batik asli milik keluarga yang ternyata sudah diganti tiruan.'},
    rooms:[
      'LLLRRRR',
      'LLLRRRR',
      'AAARRKK',
      'AAAKKKK',
      'AAAKKKK',
      'GGGGTTT',
      'GGGGTTT',
    ],
    roomInfo:{L:{name:'Lobi',floor:'marble'},R:{name:'Ruang Pamer',floor:'lightwood'},A:{name:'Kantor Kurator',floor:'parquet'},K:{name:'Ruang Kain Langka',floor:'darkwood'},G:{name:'Gudang',floor:'concrete'},T:{name:'Teras',floor:'deck'}},
    kinds:{resepsionis:{name:'meja resepsionis',emoji:'🛎️'},tanaman:{name:'tanaman',emoji:'🪴'},vas:{name:'vas antik',emoji:'🏺'},lukisan:{name:'lukisan',emoji:'🖼️'},patung:{name:'patung',emoji:'🗿'},bangku:{name:'bangku',emoji:'🪑',walkable:true,seat:true},mejakerja:{name:'meja kerja',emoji:'🖥️'},arsip:{name:'lemari arsip',emoji:'🗄️'},kursi:{name:'kursi',emoji:'🪑',walkable:true,seat:true},lampu:{name:'lampu',emoji:'💡'},etalase:{name:'etalase kaca',emoji:'🪟'},karpet:{name:'karpet',emoji:'🟥',walkable:true,rug:true},lemari:{name:'lemari',emoji:'🗄️'},jam:{name:'jam antik',emoji:'🕰️'},peti:{name:'peti kayu',emoji:'📦'},kardus:{name:'tumpukan kardus',emoji:'📦'},tangga:{name:'tangga',emoji:'🪜'}},
    objects:[
      {kind:'resepsionis',r:0,c:0,w:2},
      {kind:'tanaman',r:1,c:0},
      {kind:'vas',r:1,c:2},
      {kind:'lukisan',r:0,c:6},
      {kind:'patung',r:0,c:4},
      {kind:'vas',r:1,c:6},
      {kind:'bangku',r:1,c:5},
      {kind:'mejakerja',r:2,c:0,w:2},
      {kind:'arsip',r:3,c:0},
      {kind:'kursi',r:3,c:1},
      {kind:'lampu',r:4,c:2},
      {kind:'etalase',r:3,c:5,w:2},
      {kind:'karpet',r:3,c:3,h:2,color:'#8c2f39'},
      {kind:'lemari',r:4,c:6},
      {kind:'jam',r:2,c:6},
      {kind:'peti',r:5,c:0,w:2},
      {kind:'kardus',r:5,c:2},
      {kind:'tangga',r:6,c:1},
      {kind:'etalase',r:5,c:5},
      {kind:'tanaman',r:6,c:4},
      {kind:'bangku',r:6,c:6},
    ],
    people:[
      {id:'arif',name:'Arif',role:'petugas label',avatar:'🧑‍💼',color:'#7fa7e6',clue:[{t:'beside',v:'etalase'}],story:{rahasia:'pernah memalsukan label kain.',alibi:'memeriksa label dan pencahayaan.',pengecoh:'menutup labelnya dengan tangan.'}},
      {id:'sri',name:'Mbak Sri',role:'pewaris kain',avatar:'👩‍🎤',color:'#f29ac4',clue:[{t:'room',v:'K'}],story:{rahasia:'pewaris sah kain tua itu.',alibi:'menyambut tamu yang datang lebih awal.',pengecoh:null}},
      {id:'rina',name:'Rina',role:'wartawan',avatar:'👩‍💻',color:'#c69be8',clue:[{t:'col',v:2}],story:{rahasia:'ingin menulis berita tentang tiruan kain.',alibi:'wawancara dengan perajin.',pengecoh:null}},
      {id:'tuantan',name:'Tuan Tan',role:'kolektor',avatar:'👴',color:'#e5c55a',clue:[{t:'col',v:0}],story:{rahasia:'kolektor yang membeli kain tanpa surat.',alibi:'mengamati koleksi sendirian.',pengecoh:null}},
      {id:'bima',name:'Bima',role:'perajin batik',avatar:'🧑‍🎨',color:'#8fd18b',clue:[{t:'room',v:'R'}],story:{rahasia:'perajin muda yang kainnya tidak dipamerkan.',alibi:'menata benang dan alat.',pengecoh:null}},
      {id:'sumi',name:'Mbok Sumi',role:'penjaga kain keluarga',avatar:'👩‍🍳',color:'#f39b7f',clue:[{t:'notRoom',v:'R'},{t:'on',v:'bangku'}],story:{rahasia:'menyimpan kain lama peninggalan keluarga.',alibi:'menyiapkan makanan untuk tamu.',pengecoh:null}},
      {id:'melati',name:'Bu Melati',role:'korban',avatar:'👩‍🦳',color:'#bdb5ab',victim:true},
    ]
  },
  {
    id:'kereta-malam-surabaya',title:'Kereta Malam ke Surabaya',location:'Kereta Malam ke Surabaya',
    intro:'Pak Santoso, penumpang, ditemukan tak bernyawa saat kereta berhenti di tengah malam. Enam orang lain masih terjebak di dalam kereta.',
    story:{nada:'dark',latar:'kereta malam jarak jauh, dengan sinyal padam dan penumpang terjebak.',motif:'berkas yang dibawa Santoso bisa menjatuhkan banyak orang.'},
    rooms:[
      'EEESBBB',
      'EEESBBB',
      'EEESMMM',
      'EEESMMM',
      'CCCSMMM',
      'CCCSMMM',
      'CCCSMMM',
    ],
    roomInfo:{E:{name:'Gerbong Ekonomi',floor:'lightwood'},S:{name:'Sambungan Gerbong',floor:'grate'},B:{name:'Kompartemen Tidur',floor:'lilac'},M:{name:'Gerbong Restorasi',floor:'tiles'},C:{name:'Kabin Kondektur',floor:'concrete'}},
    kinds:{bangku:{name:'bangku',emoji:'🪑',walkable:true,seat:true},kursi:{name:'kursi',emoji:'🪑',walkable:true,seat:true},tanaman:{name:'tanaman',emoji:'🪴'},kardus:{name:'tumpukan kardus',emoji:'📦'},koper:{name:'koper',emoji:'🧳'},lampu:{name:'lampu',emoji:'💡'},kasur:{name:'kasur',emoji:'🛏️'},lemari:{name:'lemari',emoji:'🗄️'},kompor:{name:'kompor',emoji:'🍳'},mejamakan:{name:'meja makan',emoji:'🍽️'},wastafel:{name:'wastafel',emoji:'🚰'},kue:{name:'kue-kue',emoji:'🍰'},mejatulis:{name:'meja tulis',emoji:'✒️'},arsip:{name:'lemari arsip',emoji:'🗄️'},peti:{name:'peti kayu',emoji:'📦'}},
    objects:[
      {kind:'bangku',r:0,c:0,w:2},
      {kind:'kursi',r:1,c:1},
      {kind:'tanaman',r:0,c:2},
      {kind:'kardus',r:2,c:0},
      {kind:'koper',r:2,c:2},
      {kind:'lampu',r:3,c:0},
      {kind:'kasur',r:0,c:5,w:2},
      {kind:'kursi',r:1,c:5},
      {kind:'lemari',r:1,c:6},
      {kind:'kompor',r:2,c:4},
      {kind:'mejamakan',r:2,c:5,w:2},
      {kind:'kursi',r:3,c:5},
      {kind:'wastafel',r:3,c:6},
      {kind:'mejamakan',r:4,c:5,w:2},
      {kind:'kursi',r:5,c:5},
      {kind:'kue',r:6,c:4},
      {kind:'mejatulis',r:4,c:0,w:2},
      {kind:'kursi',r:5,c:1},
      {kind:'arsip',r:4,c:2},
      {kind:'kardus',r:5,c:0},
      {kind:'peti',r:6,c:0,w:2},
    ],
    people:[
      {id:'kapten',name:'Kapten Hasan',role:'kondektur',avatar:'👨‍✈️',color:'#7fa7e6',clue:[{t:'row',v:0}],story:{rahasia:'kondektur yang pernah menutupi kecelakaan.',alibi:'mengecek tiket di sepanjang rangkaian.',pengecoh:null}},
      {id:'dewi',name:'dr. Dewi',role:'penumpang',avatar:'👩‍⚕️',color:'#8fd1c8',clue:[{t:'row',v:3}],story:{rahasia:'penumpang yang menyamar.',alibi:'membantu penumpang yang pusing.',pengecoh:null}},
      {id:'chef',name:'Chef Rudi',role:'pelayan restorasi',avatar:'👨‍🍳',color:'#f2a96b',clue:[{t:'beside',v:'peti'}],story:{rahasia:'mengantar berkas ke tempat yang salah.',alibi:'menyiapkan makanan untuk penumpang.',pengecoh:null}},
      {id:'kevin',name:'Kevin',role:'penumpang',avatar:'🧑‍🎤',color:'#c69be8',clue:[{t:'room',v:'E'},{t:'row',v:1}],story:{rahasia:'berutang pada Santoso.',alibi:'tertidur di kursinya sambil memeluk tas.',pengecoh:'terlihat membawa tas yang bukan miliknya.'}},
      {id:'laras',name:'Laras',role:'penumpang',avatar:'👩‍🍳',color:'#f2a96b',clue:[{t:'col',v:4}],story:{rahasia:'menyimpan salinan berkas.',alibi:'membaca buku sampai larut.',pengecoh:null}},
      {id:'hendra',name:'Pak Hendra',role:'pengacara',avatar:'👨‍💼',color:'#7fa7e6',clue:[{t:'room',v:'M'}],story:{rahasia:'pengacara yang pernah membela Santoso.',alibi:'menelepon klien walau sinyal lemah.',pengecoh:null}},
      {id:'santoso',name:'Pak Santoso',role:'korban',avatar:'🤵',color:'#9aa5b5',victim:true},
    ]
  },
  {"id": "joglo-lurah", "title": "Malam Pusaka di Rumah Joglo", "location": "Rumah Joglo Keluarga Hadi, Solo", "intro": "Selepas pagelaran wayang, Pak Kusno ditemukan tak bernyawa dan keris pusaka keluarga menghilang. Delapan orang masih berada di kompleks rumah.", "story": {"nada": "campuran", "latar": "Pak Kusno ditemukan tak bernyawa setelah pagelaran wayang. Keris pusaka keluarga hilang.", "motif": "perebutan warisan keris pusaka."}, "rooms": ["TTTTTTTTT", "TPPPPPPGG", "TPPPPPPGG", "TPPPPPPGG", "DDDDDWWGG", "DDDDDWWWW", "DDDDDWWWW", "BBDDDWWWW", "BBBBBBBBB"], "roomInfo": {"T": {"name": "Taman Depan", "floor": "grass"}, "P": {"name": "Pendopo", "floor": "marble"}, "G": {"name": "Gandok", "floor": "lightwood"}, "D": {"name": "Dalem", "floor": "darkwood"}, "W": {"name": "Pawon", "floor": "terracotta"}, "B": {"name": "Taman Belakang", "floor": "grass2"}}, "kinds": {"pohon": {"name": "pohon", "emoji": "🌳"}, "pot": {"name": "pot bunga", "emoji": "🪴"}, "airmancur": {"name": "air mancur", "emoji": "⛲"}, "bangku": {"name": "bangku", "emoji": "🪑", "walkable": true, "seat": true}, "gamelan": {"name": "gamelan", "emoji": "🥁"}, "tikar": {"name": "tikar", "walkable": true, "rug": true}, "kursi": {"name": "kursi", "emoji": "🪑", "walkable": true, "seat": true}, "kasur": {"name": "kasur", "emoji": "🛏️"}, "lemari": {"name": "lemari", "emoji": "🗄️"}, "mejamakan": {"name": "meja makan", "emoji": "🍽️"}, "jam": {"name": "jam antik", "emoji": "🕰️"}, "tungku": {"name": "tungku", "emoji": "🔥"}, "gentong": {"name": "gentong air", "emoji": "🏺"}, "kayu": {"name": "tumpukan kayu", "emoji": "🪵"}, "sumur": {"name": "sumur", "emoji": "🪣"}, "kandang": {"name": "kandang ayam", "emoji": "🐓"}}, "objects": [{"kind": "pohon", "r": 0, "c": 0}, {"kind": "bangku", "r": 0, "c": 3, "w": 2}, {"kind": "pot", "r": 0, "c": 6}, {"kind": "airmancur", "r": 0, "c": 8}, {"kind": "gamelan", "r": 1, "c": 1, "w": 2}, {"kind": "tikar", "r": 2, "c": 3, "w": 3, "h": 2, "color": "#b0773a"}, {"kind": "kursi", "r": 3, "c": 1}, {"kind": "kasur", "r": 1, "c": 7, "w": 2, "h": 2}, {"kind": "kursi", "r": 3, "c": 7}, {"kind": "lemari", "r": 4, "c": 8}, {"kind": "lemari", "r": 4, "c": 0}, {"kind": "mejamakan", "r": 5, "c": 1, "w": 2}, {"kind": "jam", "r": 4, "c": 4}, {"kind": "tikar", "r": 6, "c": 3, "w": 2, "h": 2, "color": "#6b3f8a"}, {"kind": "gentong", "r": 4, "c": 5}, {"kind": "tungku", "r": 5, "c": 7, "w": 2}, {"kind": "kursi", "r": 7, "c": 6}, {"kind": "kayu", "r": 7, "c": 8}, {"kind": "sumur", "r": 8, "c": 0}, {"kind": "pohon", "r": 8, "c": 4}, {"kind": "kandang", "r": 8, "c": 7, "w": 2}], "people": [{"id": "sri", "name": "Mbak Sri", "role": "sinden", "avatar": "👩‍🎤", "color": "#f29ac4", "clue": [{"t": "beside", "v": "airmancur"}], "story": {"rahasia": "dulu dekat dengan Eyang.", "alibi": "menyanyi di pendopo sampai akhir pagelaran.", "pengecoh": null}}, {"id": "darmo", "name": "Ki Darmo", "role": "dalang", "avatar": "🧓", "color": "#e5c55a", "clue": [{"t": "room", "v": "P"}, {"t": "col", "v": 4}], "story": {"rahasia": "dipecat dari pagelaran tahun lalu.", "alibi": "membereskan wayang di pendopo.", "pengecoh": null}}, {"id": "tini", "name": "Bu Tini", "role": "juru masak", "avatar": "👩‍🍳", "color": "#f2a96b", "clue": [{"t": "on", "v": "kursi"}], "story": {"rahasia": "menyimpan rahasia keluarga tentang keris.", "alibi": "menyiapkan wedang di pawon.", "pengecoh": null}}, {"id": "anton", "name": "Anton", "role": "fotografer", "avatar": "🧑‍💻", "color": "#7fa7e6", "clue": [{"t": "room", "v": "G"}], "story": {"rahasia": "fotonya memperlihatkan seseorang di taman belakang.", "alibi": "memotret gamelan di taman depan.", "pengecoh": null}}, {"id": "galih", "name": "Galih", "role": "cucu Eyang", "avatar": "🧑", "color": "#8fd18b", "clue": [{"t": "row", "v": 5}], "story": {"rahasia": "ingin keris itu dijual.", "alibi": "duduk di bangku taman sambil bermain ponsel.", "pengecoh": null}}, {"id": "ratih", "name": "Ratih", "role": "menantu", "avatar": "👩", "color": "#c69be8", "clue": [{"t": "beside", "v": "sumur"}], "story": {"rahasia": "bertengkar dengan Eyang soal rumah.", "alibi": "di kamar tidur bersama bayinya.", "pengecoh": null}}, {"id": "parjo", "name": "Pak Parjo", "role": "abdi dalem", "avatar": "👨‍🌾", "color": "#b7a27a", "clue": [{"t": "beside", "v": "pohon"}], "story": {"rahasia": "tahu jalur rahasia ke sumur.", "alibi": "membersihkan kandang ayam.", "pengecoh": null}}, {"id": "herman", "name": "Om Herman", "role": "tamu dari kota", "avatar": "🤵", "color": "#9aa5b5", "clue": [{"t": "on", "v": "tikar"}], "story": {"rahasia": "tertarik pada keris untuk koleksi.", "alibi": "duduk di tikar sambil minum kopi bersama tamu lain.", "pengecoh": null}}, {"id": "kusno", "name": "Pak Kusno", "role": "korban", "avatar": "👴", "color": "#bdb5ab", "victim": true}]},
  {"id": "pesta-pernikahan-sunyi", "title": "Pesta Pernikahan yang Berakhir Sunyi", "location": "Gedung Serbaguna, Pesta Pernikahan", "intro": "Pak Gunawan, ayah pengantin, ditemukan tak bernyawa saat tamu bubar. Tujuh orang lain masih berada di gedung.", "story": {"nada": "campuran", "latar": "pesta pernikahan besar di gedung serbaguna, dengan keluarga dari dua kampung yang punya sejarah.", "motif": "mahar dan warisan keluarga yang belum disepakati."}, "rooms": ["TTAAAAKK", "TTAAAAKK", "AAAAAAKK", "AAAADDKK", "AAAADDDD", "AAAADDDD", "AAHHHHDD", "AAHHHHDD"], "roomInfo": {"T": {"name": "Teras Depan", "floor": "deck"}, "A": {"name": "Aula Pesta", "floor": "marble"}, "K": {"name": "Ruang Rias", "floor": "lilac"}, "D": {"name": "Dapur Katering", "floor": "tiles"}, "H": {"name": "Halaman Belakang", "floor": "grass"}}, "kinds": {"tanaman": {"name": "tanaman", "emoji": "🪴"}, "lampu": {"name": "lampu gantung", "emoji": "💡"}, "kursi": {"name": "kursi", "emoji": "🪑", "walkable": true, "seat": true}, "meja": {"name": "meja hidangan", "emoji": "🍽️"}, "karpet": {"name": "karpet", "emoji": "🟥", "walkable": true, "rug": true}, "kue": {"name": "meja kue", "emoji": "🍰"}, "kasur": {"name": "kasur pengantin", "emoji": "🛏️"}, "lemari": {"name": "lemari", "emoji": "🗄️"}, "kompor": {"name": "kompor", "emoji": "🍳"}, "wastafel": {"name": "wastafel", "emoji": "🚰"}}, "objects": [{"kind": "tanaman", "r": 0, "c": 0}, {"kind": "lampu", "r": 0, "c": 4}, {"kind": "kursi", "r": 1, "c": 1}, {"kind": "meja", "r": 2, "c": 2, "w": 2}, {"kind": "kursi", "r": 1, "c": 4}, {"kind": "karpet", "r": 4, "c": 1, "w": 2, "h": 2, "color": "#8c2f39"}, {"kind": "kue", "r": 3, "c": 0}, {"kind": "kursi", "r": 6, "c": 4}, {"kind": "kasur", "r": 1, "c": 6, "h": 2}, {"kind": "lemari", "r": 3, "c": 7}, {"kind": "kompor", "r": 4, "c": 4}, {"kind": "wastafel", "r": 5, "c": 7}], "people": [{"id": "ratna", "name": "Bu Ratna", "role": "bibi pengantin", "avatar": "👩‍🦳", "color": "#f2c14e", "clue": [{"t": "room", "v": "H"}, {"t": "col", "v": 4}], "story": {"rahasia": "bibi pengantin yang tahu mahar kurang.", "alibi": "menyambut para tamu di pintu masuk.", "pengecoh": "menukar kartu undangan."}}, {"id": "darto", "name": "Pak Darto", "role": "paman pengantin", "avatar": "👨‍🌾", "color": "#8fc97a", "clue": [{"t": "on", "v": "karpet"}], "story": {"rahasia": "paman yang menolak pernikahan ini.", "alibi": "duduk berbincang dengan tetangga.", "pengecoh": null}}, {"id": "sinta", "name": "Sinta", "role": "sepupu pengantin", "avatar": "👩", "color": "#f29ac4", "clue": [{"t": "beside", "v": "wastafel"}], "story": {"rahasia": "sepupu yang menyukai calon mempelai.", "alibi": "menemani pengantin berfoto.", "pengecoh": null}}, {"id": "anton", "name": "Anton", "role": "fotografer", "avatar": "🧑‍💻", "color": "#7fa7e6", "clue": [{"t": "beside", "v": "kasur"}], "story": {"rahasia": "fotografer yang melihat sesuatu.", "alibi": "memotret keluarga satu per satu.", "pengecoh": null}}, {"id": "ratih", "name": "Ratih", "role": "penjahit", "avatar": "👩", "color": "#c69be8", "clue": [{"t": "beside", "v": "lampu"}], "story": {"rahasia": "berutang pada keluarga mempelai.", "alibi": "merapikan baju pengantin.", "pengecoh": null}}, {"id": "nadia", "name": "Nadia", "role": "penulis acara", "avatar": "👩‍💻", "color": "#c69be8", "clue": [{"t": "row", "v": 6}], "story": {"rahasia": "penulis acara yang mengubah susunan.", "alibi": "mengatur urutan acara dengan pengeras suara.", "pengecoh": null}}, {"id": "galih", "name": "Galih", "role": "musisi", "avatar": "🧑", "color": "#8fd18b", "clue": [{"t": "on", "v": "kursi"}], "story": {"rahasia": "musisi yang dibayar kurang.", "alibi": "bermain musik sampai acara bubar.", "pengecoh": null}}, {"id": "gunawan", "name": "Pak Gunawan", "role": "ayah pengantin", "avatar": "🧓", "color": "#bdb5ab", "victim": true}]},
  {"id": "rahasia-bioskop-tua", "title": "Rahasia di Balik Layar Bioskop Tua", "location": "Bioskop Tua Kota", "intro": "Pak Wiranto, pemilik bioskop, ditemukan tak bernyawa setelah putaran film terakhir. Tujuh orang lain masih berada di dalam gedung.", "story": {"nada": "dark", "latar": "bioskop tua yang akan dibongkar, dengan film lama yang tak pernah ditayangkan.", "motif": "film itu menyimpan rekaman yang bisa membuka aib lama."}, "rooms": ["LLLNNNPP", "LLLNNNPP", "NNNNNNPP", "NNNNNNNN", "NNNNNNNN", "GGNNNNSS", "GGNNNNSS", "GGNNNNSS"], "roomInfo": {"L": {"name": "Lobi", "floor": "parquet"}, "N": {"name": "Ruang Penonton", "floor": "darkwood"}, "P": {"name": "Ruang Proyektor", "floor": "grate"}, "G": {"name": "Gudang Film", "floor": "concrete"}, "S": {"name": "Studio Poster", "floor": "darktile"}}, "kinds": {"kasir": {"name": "loket tiket", "emoji": "🧾"}, "tanaman": {"name": "tanaman", "emoji": "🪴"}, "kursi": {"name": "kursi", "emoji": "🪑", "walkable": true, "seat": true}, "lampu": {"name": "lampu", "emoji": "💡"}, "karpet": {"name": "karpet", "emoji": "🟥", "walkable": true, "rug": true}, "mesin": {"name": "proyektor", "emoji": "🎞️"}, "rak": {"name": "rak film", "emoji": "📀"}, "peti": {"name": "peti film", "emoji": "📦"}, "kardus": {"name": "tumpukan kardus", "emoji": "📦"}, "mejakerja": {"name": "meja lukis", "emoji": "🖌️"}, "lukisan": {"name": "poster", "emoji": "🖼️"}}, "objects": [{"kind": "kasir", "r": 0, "c": 0, "w": 2}, {"kind": "tanaman", "r": 1, "c": 2}, {"kind": "kursi", "r": 1, "c": 0}, {"kind": "lampu", "r": 0, "c": 4}, {"kind": "karpet", "r": 2, "c": 2, "w": 3, "color": "#8c2f39"}, {"kind": "kursi", "r": 3, "c": 1}, {"kind": "kursi", "r": 3, "c": 3}, {"kind": "kursi", "r": 3, "c": 5}, {"kind": "kursi", "r": 4, "c": 2}, {"kind": "kursi", "r": 4, "c": 4}, {"kind": "kursi", "r": 4, "c": 6}, {"kind": "mesin", "r": 0, "c": 6, "w": 2}, {"kind": "rak", "r": 2, "c": 6}, {"kind": "rak", "r": 2, "c": 7}, {"kind": "peti", "r": 5, "c": 0, "w": 2}, {"kind": "kardus", "r": 7, "c": 0, "w": 2}, {"kind": "mejakerja", "r": 5, "c": 6, "w": 2}, {"kind": "lukisan", "r": 6, "c": 6}, {"kind": "kursi", "r": 7, "c": 7}], "people": [{"id": "pakdin", "name": "Pak Udin", "role": "penjaga bioskop", "avatar": "👮‍♂️", "color": "#6f8fb8", "clue": [{"t": "col", "v": 4}], "story": {"rahasia": "penjaga yang menyimpan rol film.", "alibi": "berkeliling sambil mengecek keamanan.", "pengecoh": null}}, {"id": "arif", "name": "Arif", "role": "mantan kru studio", "avatar": "🧑‍💼", "color": "#7fa7e6", "clue": [{"t": "beside", "v": "tanaman"}], "story": {"rahasia": "dulu bekerja di studio yang membuat film itu.", "alibi": "mengatur lampu sorot.", "pengecoh": null}}, {"id": "joni", "name": "Joni", "role": "teknisi proyektor", "avatar": "🧑‍🔧", "color": "#e5c55a", "clue": [{"t": "on", "v": "kursi"}], "story": {"rahasia": "teknisi yang pernah menyalin rekaman.", "alibi": "memperbaiki proyektor.", "pengecoh": "bau bahan kimia di bajunya."}}, {"id": "rio", "name": "Rio", "role": "pemain film lama", "avatar": "🧑‍🎤", "color": "#b79ce6", "clue": [{"t": "on", "v": "karpet"}], "story": {"rahasia": "pemain di film itu semasa kecil.", "alibi": "membersihkan kursi penonton.", "pengecoh": null}}, {"id": "sekar", "name": "Sekar", "role": "pelukis poster", "avatar": "👩‍🎨", "color": "#f29ac4", "clue": [{"t": "col", "v": 1}], "story": {"rahasia": "pelukis poster yang tahu isi film.", "alibi": "melukis poster baru sampai larut.", "pengecoh": null}}, {"id": "tuantan", "name": "Tuan Tan", "role": "calon pembeli", "avatar": "👴", "color": "#e5c55a", "clue": [{"t": "room", "v": "S"}], "story": {"rahasia": "pembeli bioskop yang ingin film itu hilang.", "alibi": "berbincang dengan pemilik lama.", "pengecoh": "terlihat membawa kunci cadangan."}}, {"id": "chef", "name": "Chef Rudi", "role": "pedagang kecil", "avatar": "👨‍🍳", "color": "#f2a96b", "clue": [{"t": "room", "v": "S"}, {"t": "row", "v": 7}], "story": {"rahasia": "pedagang kecil yang melihat tamu asing.", "alibi": "berjualan makanan ringan.", "pengecoh": null}}, {"id": "wiranto", "name": "Pak Wiranto", "role": "pemilik bioskop", "avatar": "👨‍🦳", "color": "#bdb5ab", "victim": true}]},
  {"id": "lomba-masak-kacau", "title": "Lomba Masak yang Kacau", "location": "Lapangan Lomba Masak Kampung", "intro": "Om Herman, juri lomba, jatuh pingsan setelah mencicipi satu hidangan. Tujuh orang lain masih berada di area lomba.", "story": {"nada": "komedi", "latar": "lomba masak kampung dengan hidangan aneh, juri yang cerewet, dan hadiah besar.", "motif": "hadiah utama yang diduga sudah diatur lebih dulu."}, "rooms": ["TTTJJJJJ", "TTTJJJJJ", "DDDDDDHH", "DDDDDDHH", "GGDDDDHH", "GGDDDDHH", "GGDDDDHH", "GGDDHHHH"], "roomInfo": {"T": {"name": "Tenda Peserta", "floor": "grass2"}, "J": {"name": "Area Juri", "floor": "marble"}, "D": {"name": "Dapur Umum", "floor": "tiles"}, "H": {"name": "Halaman Makan", "floor": "deck"}, "G": {"name": "Gudang Bahan", "floor": "concrete"}}, "kinds": {"payungpantai": {"name": "payung pantai", "emoji": "⛱️"}, "tanaman": {"name": "tanaman", "emoji": "🪴"}, "kursi": {"name": "kursi", "emoji": "🪑", "walkable": true, "seat": true}, "meja": {"name": "meja juri", "emoji": "📋"}, "vas": {"name": "vas", "emoji": "🏺"}, "lampu": {"name": "lampu", "emoji": "💡"}, "kompor": {"name": "kompor", "emoji": "🍳"}, "wastafel": {"name": "wastafel", "emoji": "🚰"}, "mejakerja": {"name": "meja persiapan", "emoji": "🥣"}, "tungku": {"name": "tungku", "emoji": "🔥"}, "tong": {"name": "tong bumbu", "emoji": "🛢️"}, "gentong": {"name": "gentong air", "emoji": "🏺"}, "kardus": {"name": "kardus bahan", "emoji": "📦"}, "peti": {"name": "peti bahan", "emoji": "📦"}, "mejamakan": {"name": "meja makan", "emoji": "🍽️"}, "kue": {"name": "kue-kue", "emoji": "🍰"}}, "objects": [{"kind": "payungpantai", "r": 0, "c": 2}, {"kind": "tanaman", "r": 0, "c": 0}, {"kind": "kursi", "r": 1, "c": 2}, {"kind": "meja", "r": 0, "c": 4, "w": 2}, {"kind": "vas", "r": 0, "c": 7}, {"kind": "lampu", "r": 1, "c": 7}, {"kind": "kursi", "r": 1, "c": 5}, {"kind": "kompor", "r": 2, "c": 2}, {"kind": "wastafel", "r": 2, "c": 4}, {"kind": "mejakerja", "r": 3, "c": 2, "w": 2}, {"kind": "tungku", "r": 5, "c": 3}, {"kind": "tong", "r": 3, "c": 5}, {"kind": "gentong", "r": 6, "c": 2}, {"kind": "kardus", "r": 4, "c": 0, "w": 2}, {"kind": "peti", "r": 6, "c": 0}, {"kind": "mejamakan", "r": 3, "c": 6, "w": 2}, {"kind": "kursi", "r": 2, "c": 6}, {"kind": "kursi", "r": 5, "c": 6}, {"kind": "kue", "r": 6, "c": 6}, {"kind": "kursi", "r": 7, "c": 4}], "people": [{"id": "sumi", "name": "Mbok Sumi", "role": "peserta lomba", "avatar": "👩‍🍳", "color": "#f39b7f", "clue": [{"t": "beside", "v": "tong"}], "story": {"rahasia": "peserta yang menyontek resep.", "alibi": "mengaduk panci besar.", "pengecoh": "bumbu rahasianya tidak pernah ia ceritakan."}}, {"id": "chef", "name": "Chef Rudi", "role": "peserta bayaran", "avatar": "👨‍🍳", "color": "#f2a96b", "clue": [{"t": "room", "v": "D"}, {"t": "row", "v": 5}], "story": {"rahasia": "peserta bayaran yang tak mau kalah.", "alibi": "memotong bahan dengan cepat.", "pengecoh": null}}, {"id": "tini", "name": "Bu Tini", "role": "peserta lomba", "avatar": "👩‍🍳", "color": "#f2a96b", "clue": [{"t": "beside", "v": "kue"}], "story": {"rahasia": "menukar nomor peserta.", "alibi": "menghias hidangan sampai cantik.", "pengecoh": null}}, {"id": "parjo", "name": "Pak Parjo", "role": "peserta lomba", "avatar": "👨‍🌾", "color": "#b7a27a", "clue": [{"t": "col", "v": 4}], "story": {"rahasia": "hanya ikut karena penasaran hadiah.", "alibi": "menunggu masakan matang.", "pengecoh": null}}, {"id": "ayu", "name": "Ayu", "role": "asisten peserta", "avatar": "💁‍♀️", "color": "#f29ac4", "clue": [{"t": "room", "v": "D"}], "story": {"rahasia": "pernah dikritik pedas oleh Herman.", "alibi": "membantu peserta menyiapkan bahan.", "pengecoh": null}}, {"id": "ujang", "name": "Ujang", "role": "panitia", "avatar": "🧑‍🔧", "color": "#8fd18b", "clue": [{"t": "beside", "v": "peti"}], "story": {"rahasia": "panitia yang menghitung nilai.", "alibi": "mencatat nilai peserta.", "pengecoh": null}}, {"id": "dimas", "name": "Dimas", "role": "pemakan gratis", "avatar": "🧔", "color": "#7fb8e6", "clue": [{"t": "beside", "v": "wastafel"}], "story": {"rahasia": "pemakan gratis yang mencicipi semua.", "alibi": "antre mencicipi hidangan.", "pengecoh": null}}, {"id": "herman", "name": "Om Herman", "role": "juri lomba", "avatar": "🤵", "color": "#9aa5b5", "victim": true}]},
  {"id": "festival-wayang-terakhir", "title": "Malam Terakhir Festival Wayang Kota", "location": "Panggung Festival Wayang Kota", "intro": "Pak Kusno, sesepuh panitia, ditemukan tak bernyawa setelah pertunjukan. Tujuh orang lain masih berada di area festival.", "story": {"nada": "campuran", "latar": "festival wayang tahunan di kota, dengan penonton ramai dan panitia yang diam-diam berselisih.", "motif": "hak mengelola festival tahun depan dan dana yang tak jelas."}, "rooms": ["PPPPKKKK", "PPPPKKKK", "PPPPBBKK", "NNNNBBNN", "NNNNNNNN", "NNNNNNNN", "AANNNNNN", "AANNNNNN"], "roomInfo": {"P": {"name": "Panggung Wayang", "floor": "darkwood"}, "N": {"name": "Area Penonton", "floor": "grass"}, "K": {"name": "Kantor Panitia", "floor": "lightwood"}, "B": {"name": "Belakang Panggung", "floor": "darktile"}, "A": {"name": "Ruang Arsip", "floor": "concrete"}}, "kinds": {"gamelan": {"name": "gamelan", "emoji": "🥁"}, "tikar": {"name": "tikar", "emoji": "", "walkable": true, "rug": true}, "mejakerja": {"name": "meja panitia", "emoji": "🖥️"}, "kursi": {"name": "kursi", "emoji": "🪑", "walkable": true, "seat": true}, "arsip": {"name": "lemari arsip", "emoji": "🗄️"}, "lampu": {"name": "lampu", "emoji": "💡"}, "perkakas": {"name": "kotak perkakas", "emoji": "🧰"}, "tangga": {"name": "tangga", "emoji": "🪜"}, "payung": {"name": "payung", "emoji": "☂️"}, "pohon": {"name": "pohon", "emoji": "🌳"}, "bangku": {"name": "bangku", "emoji": "🪑", "walkable": true, "seat": true}, "kue": {"name": "kue-kue", "emoji": "🍰"}, "tanaman": {"name": "tanaman", "emoji": "🪴"}, "kardus": {"name": "tumpukan kardus", "emoji": "📦"}}, "objects": [{"kind": "gamelan", "r": 0, "c": 0, "w": 2, "h": 2}, {"kind": "tikar", "r": 1, "c": 2, "w": 2, "h": 2, "color": "#6b3f8a"}, {"kind": "mejakerja", "r": 0, "c": 4, "w": 2}, {"kind": "kursi", "r": 1, "c": 5}, {"kind": "arsip", "r": 0, "c": 7}, {"kind": "lampu", "r": 2, "c": 7}, {"kind": "perkakas", "r": 3, "c": 4}, {"kind": "tangga", "r": 2, "c": 5}, {"kind": "payung", "r": 3, "c": 0}, {"kind": "pohon", "r": 3, "c": 1}, {"kind": "bangku", "r": 4, "c": 1}, {"kind": "bangku", "r": 4, "c": 3}, {"kind": "bangku", "r": 4, "c": 5}, {"kind": "bangku", "r": 4, "c": 7}, {"kind": "bangku", "r": 5, "c": 2}, {"kind": "bangku", "r": 5, "c": 4}, {"kind": "bangku", "r": 5, "c": 6}, {"kind": "kue", "r": 6, "c": 4}, {"kind": "tanaman", "r": 7, "c": 6}, {"kind": "kardus", "r": 3, "c": 7}, {"kind": "arsip", "r": 6, "c": 0}, {"kind": "kardus", "r": 7, "c": 1}], "people": [{"id": "sri", "name": "Mbak Sri", "role": "calon ketua panitia", "avatar": "👩‍🎤", "color": "#f29ac4", "clue": [{"t": "on", "v": "bangku"}], "story": {"rahasia": "ingin menjadi ketua panitia.", "alibi": "menyanyi sampai pertunjukan usai.", "pengecoh": null}}, {"id": "darmo", "name": "Ki Darmo", "role": "dalang", "avatar": "🧓", "color": "#e5c55a", "clue": [{"t": "row", "v": 7}], "story": {"rahasia": "dalang yang ingin tampil tanpa batasan.", "alibi": "merapikan wayang sesudah pertunjukan.", "pengecoh": null}}, {"id": "melati", "name": "Bu Melati", "role": "bendahara", "avatar": "👩‍🦳", "color": "#bdb5ab", "clue": [{"t": "room", "v": "P"}], "story": {"rahasia": "bendahara yang menahan dana.", "alibi": "menghitung hasil penjualan karcis.", "pengecoh": "menyembunyikan buku catatan."}}, {"id": "kevin", "name": "Kevin", "role": "musisi pengganti", "avatar": "🧑‍🎤", "color": "#c69be8", "clue": [{"t": "on", "v": "kursi"}], "story": {"rahasia": "musisi pengganti yang digaji kurang.", "alibi": "menata alat musik.", "pengecoh": null}}, {"id": "hendra", "name": "Pak Hendra", "role": "penasihat hukum", "avatar": "👨‍💼", "color": "#7fa7e6", "clue": [{"t": "room", "v": "N"}, {"t": "col", "v": 3}], "story": {"rahasia": "penasihat hukum yang tahu soal dana.", "alibi": "membaca dokumen sampai larut.", "pengecoh": null}}, {"id": "nadia", "name": "Nadia", "role": "penulis ulasan", "avatar": "👩‍💻", "color": "#c69be8", "clue": [{"t": "beside", "v": "payung"}], "story": {"rahasia": "menulis ulasan yang menyindir panitia.", "alibi": "mengetik ulasan sambil menonton.", "pengecoh": null}}, {"id": "joko", "name": "Pak Joko", "role": "penjaga", "avatar": "👨‍🦲", "color": "#e5c55a", "clue": [{"t": "beside", "v": "pohon"}], "story": {"rahasia": "penjaga yang dilarang masuk tempat tertentu.", "alibi": "berkeliling menjaga keamanan.", "pengecoh": null}}, {"id": "kusno", "name": "Pak Kusno", "role": "sesepuh panitia", "avatar": "👴", "color": "#bdb5ab", "victim": true}]},
  {
    "id": "lampu-padam-perpustakaan",
    "title": "Lampu Padam di Perpustakaan Desa",
    "location": "Perpustakaan Desa",
    "intro": "Pak Udin ditemukan tak bernyawa saat listrik padam, dan enam orang lain masih ada di sekitarnya.",
    "story": {
      "nada": "dark",
      "latar": "perpustakaan desa saat listrik padam menjelang malam.",
      "motif": "buku tua bernilai yang hilang dari rak."
    },
    "rooms": [
      "BBBAAAL",
      "BBBAAAL",
      "BBNNAAL",
      "BBNNAAL",
      "NNNNLLL",
      "NNNNLLL",
      "NNNNLLL"
    ],
    "roomInfo": {
      "B": {
        "name": "Ruang Baca",
        "floor": "parquet"
      },
      "A": {
        "name": "Rak Arsip",
        "floor": "darkwood"
      },
      "N": {
        "name": "Ruang Anak",
        "floor": "lilac"
      },
      "L": {
        "name": "Meja Penjaga",
        "floor": "marble"
      }
    },
    "kinds": {
      "rak": {
        "name": "rak buku",
        "emoji": "📚"
      },
      "mejatulis": {
        "name": "meja tulis",
        "emoji": "✒️"
      },
      "kursi": {
        "name": "kursi",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "karpet": {
        "name": "karpet",
        "walkable": true,
        "rug": true
      },
      "lampu": {
        "name": "lampu baca",
        "emoji": "💡"
      },
      "arsip": {
        "name": "lemari arsip",
        "emoji": "🗄️"
      },
      "resepsionis": {
        "name": "meja penjaga",
        "emoji": "🛎️"
      },
      "tanaman": {
        "name": "tanaman",
        "emoji": "🪴"
      },
      "bangku": {
        "name": "bangku",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      }
    },
    "objects": [
      {
        "kind": "mejatulis",
        "r": 0,
        "c": 0,
        "w": 2
      },
      {
        "kind": "kursi",
        "r": 1,
        "c": 1
      },
      {
        "kind": "lampu",
        "r": 1,
        "c": 2
      },
      {
        "kind": "karpet",
        "r": 2,
        "c": 0,
        "w": 2,
        "color": "#8c5a3a"
      },
      {
        "kind": "tanaman",
        "r": 3,
        "c": 0
      },
      {
        "kind": "rak",
        "r": 0,
        "c": 3,
        "h": 2
      },
      {
        "kind": "rak",
        "r": 0,
        "c": 5,
        "h": 2
      },
      {
        "kind": "arsip",
        "r": 2,
        "c": 5
      },
      {
        "kind": "kursi",
        "r": 3,
        "c": 4
      },
      {
        "kind": "resepsionis",
        "r": 4,
        "c": 4,
        "w": 2
      },
      {
        "kind": "tanaman",
        "r": 6,
        "c": 6
      },
      {
        "kind": "bangku",
        "r": 5,
        "c": 6
      },
      {
        "kind": "karpet",
        "r": 5,
        "c": 1,
        "w": 2,
        "h": 2,
        "color": "#2f6f73"
      },
      {
        "kind": "bangku",
        "r": 4,
        "c": 0
      },
      {
        "kind": "lampu",
        "r": 6,
        "c": 3
      }
    ],
    "people": [
      {
        "id": "pakdin",
        "name": "Pak Udin",
        "role": "penjaga perpustakaan",
        "avatar": "👮‍♂️",
        "color": "#bdb5ab",
        "victim": true
      },
      {
        "id": "sekar",
        "name": "Sekar",
        "role": "pengunjung",
        "avatar": "👩‍🎨",
        "color": "#f29ac4",
        "clue": [
          {
            "t": "room",
            "v": "B"
          },
          {
            "t": "on",
            "v": "kursi"
          }
        ],
        "story": {
          "rahasia": "menjual buku lama lewat daring.",
          "alibi": "mendata buku pinjaman.",
          "pengecoh": null
        }
      },
      {
        "id": "rina",
        "name": "Rina",
        "role": "wartawan",
        "avatar": "👩‍💻",
        "color": "#c69be8",
        "clue": [
          {
            "t": "on",
            "v": "karpet"
          }
        ],
        "story": {
          "rahasia": "menyalin arsip desa untuk tulisannya.",
          "alibi": "membaca di bawah lilin.",
          "pengecoh": "menutup tas saat didekati."
        }
      },
      {
        "id": "joko",
        "name": "Pak Joko",
        "role": "warga",
        "avatar": "👨‍🦲",
        "color": "#e5c55a",
        "clue": [
          {
            "t": "row",
            "v": 2
          }
        ],
        "story": {
          "rahasia": "pernah diusir karena merusak buku.",
          "alibi": "memperbaiki sakelar listrik.",
          "pengecoh": null
        }
      },
      {
        "id": "herman",
        "name": "Om Herman",
        "role": "kolektor",
        "avatar": "🤵",
        "color": "#9aa5b5",
        "clue": [
          {
            "t": "on",
            "v": "bangku"
          }
        ],
        "story": {
          "rahasia": "kolektor yang menawar buku itu.",
          "alibi": "berbincang dengan pengunjung.",
          "pengecoh": null
        }
      },
      {
        "id": "dewi",
        "name": "dr. Dewi",
        "role": "pengajar anak",
        "avatar": "👩‍⚕️",
        "color": "#8fd1c8",
        "clue": [
          {
            "t": "beside",
            "v": "tanaman"
          }
        ],
        "story": {
          "rahasia": "meminjam buku tanpa dicatat.",
          "alibi": "mengajar anak membaca.",
          "pengecoh": null
        }
      },
      {
        "id": "bima",
        "name": "Bima",
        "role": "magang",
        "avatar": "🧑‍🎨",
        "color": "#8fd18b",
        "clue": [
          {
            "t": "room",
            "v": "N"
          }
        ],
        "story": {
          "rahasia": "magang yang salah mencatat koleksi.",
          "alibi": "menyusun buku.",
          "pengecoh": "gugup saat ditanya catatan."
        }
      }
    ]
  },
  {
    "id": "opor-hilang-hajatan",
    "title": "Opor Hilang di Hajatan Sunatan",
    "location": "Hajatan Sunatan Kampung",
    "intro": "Mbok Sumi ditemukan tak bernyawa di tengah hajatan sunatan, dan enam orang lain masih ada di sekitarnya.",
    "story": {
      "nada": "komedi",
      "latar": "hajatan sunatan di kampung, tenda penuh tamu.",
      "motif": "resep rahasia opor yang diincar banyak orang."
    },
    "rooms": [
      "TTTTKKK",
      "TTTTKKK",
      "TTEEKKK",
      "OOOEEGG",
      "OOOEEGG",
      "OOOGGGG",
      "OOOGGGG"
    ],
    "roomInfo": {
      "T": {
        "name": "Tenda Tamu",
        "floor": "parquet"
      },
      "K": {
        "name": "Dapur",
        "floor": "tiles"
      },
      "E": {
        "name": "Teras Rumah",
        "floor": "deck"
      },
      "O": {
        "name": "Panggung Organ",
        "floor": "stone"
      },
      "G": {
        "name": "Halaman Parkir",
        "floor": "grass2"
      }
    },
    "kinds": {
      "kompor": {
        "name": "kompor",
        "emoji": "🍳"
      },
      "wastafel": {
        "name": "wastafel",
        "emoji": "🚰"
      },
      "meja": {
        "name": "meja makan",
        "emoji": "🍽️"
      },
      "kursi": {
        "name": "kursi",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "tikar": {
        "name": "tikar",
        "walkable": true,
        "rug": true
      },
      "tanaman": {
        "name": "tanaman",
        "emoji": "🪴"
      },
      "gentong": {
        "name": "gentong",
        "emoji": "🫙"
      },
      "piano": {
        "name": "organ tunggal",
        "emoji": "🎹"
      },
      "sepeda": {
        "name": "sepeda",
        "emoji": "🚲"
      },
      "kardus": {
        "name": "tumpukan kardus",
        "emoji": "📦"
      }
    },
    "objects": [
      {
        "kind": "kompor",
        "r": 0,
        "c": 5,
        "w": 2
      },
      {
        "kind": "wastafel",
        "r": 1,
        "c": 6
      },
      {
        "kind": "meja",
        "r": 2,
        "c": 5,
        "w": 2
      },
      {
        "kind": "kursi",
        "r": 0,
        "c": 1
      },
      {
        "kind": "kursi",
        "r": 1,
        "c": 3
      },
      {
        "kind": "tikar",
        "r": 0,
        "c": 2,
        "h": 2
      },
      {
        "kind": "tanaman",
        "r": 0,
        "c": 0
      },
      {
        "kind": "gentong",
        "r": 4,
        "c": 3
      },
      {
        "kind": "kursi",
        "r": 2,
        "c": 3
      },
      {
        "kind": "piano",
        "r": 3,
        "c": 0,
        "w": 2,
        "h": 2
      },
      {
        "kind": "tanaman",
        "r": 5,
        "c": 2
      },
      {
        "kind": "sepeda",
        "r": 5,
        "c": 5,
        "w": 2
      },
      {
        "kind": "kardus",
        "r": 6,
        "c": 6
      },
      {
        "kind": "kardus",
        "r": 6,
        "c": 4
      },
      {
        "kind": "kursi",
        "r": 3,
        "c": 5
      }
    ],
    "people": [
      {
        "id": "sumi",
        "name": "Mbok Sumi",
        "role": "juru masak hajatan",
        "avatar": "👩‍🍳",
        "color": "#bdb5ab",
        "victim": true
      },
      {
        "id": "ratna",
        "name": "Bu Ratna",
        "role": "tetangga",
        "avatar": "👩‍🦳",
        "color": "#f2c14e",
        "clue": [
          {
            "t": "room",
            "v": "G"
          }
        ],
        "story": {
          "rahasia": "ingin membuka katering sendiri.",
          "alibi": "menata kursi tamu.",
          "pengecoh": null
        }
      },
      {
        "id": "laras",
        "name": "Laras",
        "role": "tetangga",
        "avatar": "👩‍🍳",
        "color": "#f2a96b",
        "clue": [
          {
            "t": "room",
            "v": "O"
          }
        ],
        "story": {
          "rahasia": "pernah gagal membuat opor di rumah.",
          "alibi": "mencuci panci.",
          "pengecoh": "tangannya berbau santan."
        }
      },
      {
        "id": "parjo",
        "name": "Pak Parjo",
        "role": "panitia parkir",
        "avatar": "👨‍🌾",
        "color": "#b7a27a",
        "clue": [
          {
            "t": "beside",
            "v": "kompor"
          }
        ],
        "story": {
          "rahasia": "menjual sisa nasi ke tetangga.",
          "alibi": "mengatur parkir.",
          "pengecoh": null
        }
      },
      {
        "id": "kevin",
        "name": "Kevin",
        "role": "pemain organ tunggal",
        "avatar": "🧑‍🎤",
        "color": "#c69be8",
        "clue": [
          {
            "t": "room",
            "v": "T"
          },
          {
            "t": "beside",
            "v": "tanaman"
          }
        ],
        "story": {
          "rahasia": "pemain organ tunggal yang digaji kurang.",
          "alibi": "mengetes pengeras suara.",
          "pengecoh": null
        }
      },
      {
        "id": "galih",
        "name": "Galih",
        "role": "penerima tamu",
        "avatar": "🧑",
        "color": "#8fd18b",
        "clue": [
          {
            "t": "beside",
            "v": "tanaman"
          }
        ],
        "story": {
          "rahasia": "diam-diam sudah makan tiga porsi.",
          "alibi": "menyambut tamu.",
          "pengecoh": "piringnya tidak pernah kosong."
        }
      },
      {
        "id": "tini",
        "name": "Bu Tini",
        "role": "tetangga",
        "avatar": "👩‍🍳",
        "color": "#f2a96b",
        "clue": [
          {
            "t": "beside",
            "v": "kardus"
          }
        ],
        "story": {
          "rahasia": "pernah dilarang membantu masak.",
          "alibi": "memotong sayur.",
          "pengecoh": null
        }
      }
    ]
  },
  {
    "id": "pelatih-terakhir-futsal",
    "title": "Pelatih Terakhir di Turnamen Futsal",
    "location": "Lapangan Futsal Kampung",
    "intro": "Arif ditemukan tak bernyawa pada malam turnamen, dan enam orang lain masih berada di sekitarnya.",
    "story": {
      "nada": "campuran",
      "latar": "lapangan futsal kampung pada malam turnamen.",
      "motif": "ban kapten dan uang taruhan."
    },
    "rooms": [
      "TTTSSRR",
      "TTTSSRR",
      "LLLLLLL",
      "LLLLLLL",
      "LLLLLBB",
      "LLLLLBB",
      "LLLLLBB"
    ],
    "roomInfo": {
      "T": {
        "name": "Tribun",
        "floor": "grate"
      },
      "S": {
        "name": "Meja Skor",
        "floor": "concrete"
      },
      "R": {
        "name": "Ruang Ganti",
        "floor": "tiles"
      },
      "L": {
        "name": "Lapangan",
        "floor": "grass"
      },
      "B": {
        "name": "Bangku Cadangan",
        "floor": "deck"
      }
    },
    "kinds": {
      "tangga": {
        "name": "tangga",
        "emoji": "🪜"
      },
      "kursi": {
        "name": "kursi",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "mesin": {
        "name": "papan skor",
        "emoji": "🔢"
      },
      "tong": {
        "name": "tong bola",
        "emoji": "⚽"
      },
      "lemari": {
        "name": "loker",
        "emoji": "🗄️"
      },
      "wastafel": {
        "name": "wastafel",
        "emoji": "🚰"
      },
      "pohon": {
        "name": "pohon",
        "emoji": "🌳"
      },
      "tanaman": {
        "name": "tanaman",
        "emoji": "🪴"
      },
      "bangku": {
        "name": "bangku",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      }
    },
    "objects": [
      {
        "kind": "tangga",
        "r": 0,
        "c": 0
      },
      {
        "kind": "kursi",
        "r": 1,
        "c": 0
      },
      {
        "kind": "kursi",
        "r": 1,
        "c": 2
      },
      {
        "kind": "mesin",
        "r": 0,
        "c": 3,
        "w": 2
      },
      {
        "kind": "tong",
        "r": 1,
        "c": 4
      },
      {
        "kind": "lemari",
        "r": 0,
        "c": 5
      },
      {
        "kind": "wastafel",
        "r": 1,
        "c": 6
      },
      {
        "kind": "pohon",
        "r": 2,
        "c": 0
      },
      {
        "kind": "tanaman",
        "r": 3,
        "c": 4
      },
      {
        "kind": "bangku",
        "r": 4,
        "c": 6
      },
      {
        "kind": "bangku",
        "r": 6,
        "c": 6
      },
      {
        "kind": "kursi",
        "r": 6,
        "c": 4
      },
      {
        "kind": "tong",
        "r": 6,
        "c": 0
      }
    ],
    "people": [
      {
        "id": "arif",
        "name": "Arif",
        "role": "pelatih tim kampung",
        "avatar": "🧑‍💼",
        "color": "#bdb5ab",
        "victim": true
      },
      {
        "id": "kevin",
        "name": "Kevin",
        "role": "pemain",
        "avatar": "🧑‍🎤",
        "color": "#c69be8",
        "clue": [
          {
            "t": "beside",
            "v": "pohon"
          }
        ],
        "story": {
          "rahasia": "kapten yang akan dicopot.",
          "alibi": "memanaskan badan.",
          "pengecoh": null
        }
      },
      {
        "id": "rio",
        "name": "Rio",
        "role": "pemain",
        "avatar": "🧑‍🎤",
        "color": "#b79ce6",
        "clue": [
          {
            "t": "room",
            "v": "L"
          },
          {
            "t": "row",
            "v": 2
          }
        ],
        "story": {
          "rahasia": "bertaruh melawan timnya sendiri.",
          "alibi": "memegang botol minum tim.",
          "pengecoh": "menghindari tatapan pelatih."
        }
      },
      {
        "id": "bima",
        "name": "Bima",
        "role": "pemain cadangan",
        "avatar": "🧑‍🎨",
        "color": "#8fd18b",
        "clue": [
          {
            "t": "on",
            "v": "bangku"
          }
        ],
        "story": {
          "rahasia": "pemain cadangan yang ingin jadi kapten.",
          "alibi": "duduk di bangku cadangan.",
          "pengecoh": null
        }
      },
      {
        "id": "ujang",
        "name": "Ujang",
        "role": "wasit",
        "avatar": "🧑‍🔧",
        "color": "#8fd18b",
        "clue": [
          {
            "t": "beside",
            "v": "tanaman"
          }
        ],
        "story": {
          "rahasia": "wasit yang dijanjikan bayaran.",
          "alibi": "mengatur papan skor.",
          "pengecoh": null
        }
      },
      {
        "id": "nadia",
        "name": "Nadia",
        "role": "penyiar",
        "avatar": "👩‍💻",
        "color": "#c69be8",
        "clue": [
          {
            "t": "beside",
            "v": "tangga"
          }
        ],
        "story": {
          "rahasia": "penyiar acara yang tahu soal taruhan.",
          "alibi": "mengomentari pertandingan.",
          "pengecoh": null
        }
      },
      {
        "id": "hendra",
        "name": "Pak Hendra",
        "role": "penyandang dana",
        "avatar": "👨‍💼",
        "color": "#7fa7e6",
        "clue": [
          {
            "t": "beside",
            "v": "tong"
          }
        ],
        "story": {
          "rahasia": "penyandang dana yang menarik sponsor.",
          "alibi": "menandatangani kuitansi.",
          "pengecoh": null
        }
      }
    ]
  },
  {
    "id": "kapal-terakhir-badai",
    "title": "Kapal Terakhir Sebelum Badai",
    "location": "Dermaga Kecil",
    "intro": "Ki Darmo ditemukan tak bernyawa menjelang badai, dan enam orang lain masih berada di sekitar kapal.",
    "story": {
      "nada": "dark",
      "latar": "dermaga kecil menjelang badai, kapal terakhir hendak berangkat.",
      "motif": "klaim asuransi kapal dan jadwal pelayaran."
    },
    "rooms": [
      "OOOLLLL",
      "OOOLLLL",
      "GGGDDDD",
      "GGGDDDD",
      "DDDDDKK",
      "DDDDDKK",
      "DDDDDKK"
    ],
    "roomInfo": {
      "O": {
        "name": "Ruang Tunggu",
        "floor": "lightwood"
      },
      "L": {
        "name": "Loket Tiket",
        "floor": "marble"
      },
      "G": {
        "name": "Ruang Mesin",
        "floor": "grate"
      },
      "D": {
        "name": "Dermaga",
        "floor": "concrete"
      },
      "K": {
        "name": "Geladak Kapal",
        "floor": "deck"
      }
    },
    "kinds": {
      "bangku": {
        "name": "bangku",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "kursi": {
        "name": "kursi",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "jangkar": {
        "name": "jangkar",
        "emoji": "⚓"
      },
      "kemudi": {
        "name": "kemudi kapal",
        "emoji": "🛞"
      },
      "tong": {
        "name": "drum bahan bakar",
        "emoji": "🛢️"
      },
      "mesin": {
        "name": "mesin kapal",
        "emoji": "⚙️"
      },
      "kasir": {
        "name": "mesin tiket",
        "emoji": "🧾"
      },
      "pelampung": {
        "name": "pelampung",
        "emoji": "🛟"
      },
      "koper": {
        "name": "koper",
        "emoji": "🧳"
      },
      "kayu": {
        "name": "tumpukan kayu",
        "emoji": "🪵"
      },
      "peti": {
        "name": "peti muatan",
        "emoji": "📦"
      },
      "radar": {
        "name": "radar",
        "emoji": "📡"
      }
    },
    "objects": [
      {
        "kind": "bangku",
        "r": 0,
        "c": 0,
        "w": 2
      },
      {
        "kind": "bangku",
        "r": 1,
        "c": 2
      },
      {
        "kind": "koper",
        "r": 0,
        "c": 2
      },
      {
        "kind": "kasir",
        "r": 0,
        "c": 4
      },
      {
        "kind": "peti",
        "r": 0,
        "c": 6
      },
      {
        "kind": "pelampung",
        "r": 1,
        "c": 6
      },
      {
        "kind": "mesin",
        "r": 2,
        "c": 0,
        "w": 2,
        "h": 2
      },
      {
        "kind": "tong",
        "r": 3,
        "c": 2
      },
      {
        "kind": "kayu",
        "r": 2,
        "c": 2
      },
      {
        "kind": "jangkar",
        "r": 4,
        "c": 0
      },
      {
        "kind": "pelampung",
        "r": 5,
        "c": 1
      },
      {
        "kind": "peti",
        "r": 6,
        "c": 0
      },
      {
        "kind": "kayu",
        "r": 3,
        "c": 5
      },
      {
        "kind": "kemudi",
        "r": 5,
        "c": 6
      },
      {
        "kind": "radar",
        "r": 4,
        "c": 6
      },
      {
        "kind": "tong",
        "r": 6,
        "c": 5
      },
      {
        "kind": "bangku",
        "r": 5,
        "c": 5
      }
    ],
    "people": [
      {
        "id": "darmo",
        "name": "Ki Darmo",
        "role": "nahkoda kapal kecil",
        "avatar": "🧓",
        "color": "#bdb5ab",
        "victim": true
      },
      {
        "id": "parjo",
        "name": "Pak Parjo",
        "role": "awak kapal",
        "avatar": "👨‍🌾",
        "color": "#b7a27a",
        "clue": [
          {
            "t": "beside",
            "v": "kayu"
          }
        ],
        "story": {
          "rahasia": "menurunkan muatan tanpa izin.",
          "alibi": "mengikat tali kapal.",
          "pengecoh": null
        }
      },
      {
        "id": "tini",
        "name": "Bu Tini",
        "role": "penjaga loket",
        "avatar": "👩‍🍳",
        "color": "#f2a96b",
        "clue": [
          {
            "t": "room",
            "v": "O"
          }
        ],
        "story": {
          "rahasia": "menjual tiket lebih dari kursi.",
          "alibi": "menjaga loket.",
          "pengecoh": null
        }
      },
      {
        "id": "galih",
        "name": "Galih",
        "role": "awak kapal",
        "avatar": "🧑",
        "color": "#8fd18b",
        "clue": [
          {
            "t": "room",
            "v": "K"
          },
          {
            "t": "on",
            "v": "bangku"
          }
        ],
        "story": {
          "rahasia": "mengetahui kerusakan mesin dan diam.",
          "alibi": "mengecek bahan bakar.",
          "pengecoh": "tangannya berminyak dan gemetar."
        }
      },
      {
        "id": "ratih",
        "name": "Ratih",
        "role": "penumpang",
        "avatar": "👩",
        "color": "#c69be8",
        "clue": [
          {
            "t": "col",
            "v": 2
          }
        ],
        "story": {
          "rahasia": "penumpang yang menyembunyikan identitas.",
          "alibi": "Ratih mengaku sedang sendirian saat itu.",
          "pengecoh": null
        }
      },
      {
        "id": "joni",
        "name": "Joni",
        "role": "awak kapal",
        "avatar": "🧑‍🔧",
        "color": "#e5c55a",
        "clue": [
          {
            "t": "col",
            "v": 3
          }
        ],
        "story": {
          "rahasia": "pernah dipecat dari pelayaran.",
          "alibi": "memperbaiki jaring.",
          "pengecoh": null
        }
      },
      {
        "id": "laras",
        "name": "Laras",
        "role": "pengurus administrasi",
        "avatar": "👩‍🍳",
        "color": "#f2a96b",
        "clue": [
          {
            "t": "beside",
            "v": "koper"
          }
        ],
        "story": {
          "rahasia": "mengurus asuransi diam-diam.",
          "alibi": "menghitung penumpang.",
          "pengecoh": null
        }
      }
    ]
  },
  {
    "id": "piala-hilang-hari-lomba",
    "title": "Piala Hilang di Hari Lomba Sekolah",
    "location": "Sekolah Dasar, Hari Lomba Antarkelas",
    "intro": "Rina ditemukan tak bernyawa di tengah lomba antarkelas, dan enam orang lain masih berada di sekitarnya.",
    "story": {
      "nada": "campuran",
      "latar": "sekolah pada hari lomba antarkelas, halaman ramai.",
      "motif": "piala bergilir dan nilai rapor yang dipertaruhkan."
    },
    "rooms": [
      "HHHGGGG",
      "HHHGGGG",
      "HHHGGGG",
      "HHHPPPP",
      "HHHPPPP",
      "HHHPPPP",
      "HHHPPPP"
    ],
    "roomInfo": {
      "H": {
        "name": "Halaman Sekolah",
        "floor": "grass"
      },
      "G": {
        "name": "Ruang Guru",
        "floor": "tiles"
      },
      "P": {
        "name": "Ruang Piala",
        "floor": "marble"
      }
    },
    "kinds": {
      "pohon": {
        "name": "pohon besar",
        "emoji": "🌳"
      },
      "bangku": {
        "name": "bangku",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "tikar": {
        "name": "tikar lomba",
        "walkable": true,
        "rug": true
      },
      "meja": {
        "name": "meja guru",
        "emoji": "✒️"
      },
      "lemari": {
        "name": "lemari alat olahraga",
        "emoji": "🗄️"
      },
      "rak": {
        "name": "rak bola",
        "emoji": "📚"
      },
      "kursi": {
        "name": "kursi",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "etalase": {
        "name": "etalase piala",
        "emoji": "🏆"
      }
    },
    "objects": [
      {
        "kind": "pohon",
        "r": 0,
        "c": 1
      },
      {
        "kind": "pohon",
        "r": 4,
        "c": 0
      },
      {
        "kind": "bangku",
        "r": 2,
        "c": 2
      },
      {
        "kind": "bangku",
        "r": 6,
        "c": 3
      },
      {
        "kind": "tikar",
        "r": 3,
        "c": 1,
        "w": 2,
        "h": 2
      },
      {
        "kind": "lemari",
        "r": 0,
        "c": 6,
        "h": 2
      },
      {
        "kind": "meja",
        "r": 2,
        "c": 5
      },
      {
        "kind": "rak",
        "r": 3,
        "c": 4
      },
      {
        "kind": "kursi",
        "r": 0,
        "c": 5
      },
      {
        "kind": "etalase",
        "r": 4,
        "c": 5
      },
      {
        "kind": "kursi",
        "r": 6,
        "c": 6
      }
    ],
    "people": [
      {
        "id": "ujang",
        "name": "Ujang",
        "role": "penjaga sekolah",
        "avatar": "🧑‍🔧",
        "color": "#8fd18b",
        "clue": [
          {
            "t": "row",
            "v": 1
          }
        ],
        "story": {
          "rahasia": "penjaga sekolah yang menyimpan kunci piala.",
          "alibi": "menyapu halaman.",
          "pengecoh": null
        }
      },
      {
        "id": "ayu",
        "name": "Ayu",
        "role": "guru",
        "avatar": "💁‍♀️",
        "color": "#f29ac4",
        "clue": [
          {
            "t": "on",
            "v": "kursi"
          }
        ],
        "story": {
          "rahasia": "guru yang menaikkan nilai muridnya.",
          "alibi": "membagikan nomor lomba.",
          "pengecoh": "tersenyum terlalu lebar."
        }
      },
      {
        "id": "kevin",
        "name": "Kevin",
        "role": "murid senior",
        "avatar": "🧑‍🎤",
        "color": "#c69be8",
        "clue": [
          {
            "t": "on",
            "v": "bangku"
          }
        ],
        "story": {
          "rahasia": "murid senior yang ingin menang.",
          "alibi": "menjadi pemandu sorak.",
          "pengecoh": null
        }
      },
      {
        "id": "sumi",
        "name": "Mbok Sumi",
        "role": "orang tua murid",
        "avatar": "👩‍🍳",
        "color": "#f39b7f",
        "clue": [
          {
            "t": "row",
            "v": 4
          }
        ],
        "story": {
          "rahasia": "orang tua murid yang menekan juri.",
          "alibi": "duduk di tribun.",
          "pengecoh": null
        }
      },
      {
        "id": "hendra",
        "name": "Pak Hendra",
        "role": "kepala sekolah",
        "avatar": "👨‍💼",
        "color": "#7fa7e6",
        "clue": [
          {
            "t": "col",
            "v": 1
          }
        ],
        "story": {
          "rahasia": "kepala sekolah yang menyembunyikan anggaran.",
          "alibi": "memberi sambutan.",
          "pengecoh": null
        }
      },
      {
        "id": "joko",
        "name": "Pak Joko",
        "role": "petugas keamanan",
        "avatar": "👨‍🦲",
        "color": "#e5c55a",
        "clue": [
          {
            "t": "room",
            "v": "P"
          },
          {
            "t": "col",
            "v": 4
          }
        ],
        "story": {
          "rahasia": "petugas keamanan yang tertidur saat jaga.",
          "alibi": "berkeliling halaman.",
          "pengecoh": null
        }
      },
      {
        "id": "rina",
        "name": "Rina",
        "role": "guru olahraga",
        "avatar": "👩‍💻",
        "color": "#c69be8",
        "victim": true
      }
    ]
  },
  {
    "id": "kondangan-salah-alamat",
    "title": "Kondangan Salah Alamat",
    "location": "Gedung Pernikahan, Dua Resepsi",
    "intro": "Ratih ditemukan tak bernyawa di tengah dua resepsi yang kacau, dan tujuh orang lain masih berada di sana.",
    "story": {
      "nada": "komedi",
      "latar": "gedung dengan dua resepsi pada jam yang sama dan tamu bingung.",
      "motif": "amplop sumbangan yang tertukar."
    },
    "rooms": [
      "LLLLRRRR",
      "LLLLRRRR",
      "LLLLRRRR",
      "LLLLRRRR",
      "DDDDKKKK",
      "DDDDKKKK",
      "DDDDKKKK",
      "DDDDKKKK"
    ],
    "roomInfo": {
      "L": {
        "name": "Lobi",
        "floor": "marble"
      },
      "R": {
        "name": "Resepsi Melati",
        "floor": "lilac"
      },
      "K": {
        "name": "Resepsi Mawar",
        "floor": "lightwood"
      },
      "D": {
        "name": "Area Parkir",
        "floor": "concrete"
      }
    },
    "kinds": {
      "kursi": {
        "name": "kursi",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "bangku": {
        "name": "bangku",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "karpet": {
        "name": "karpet",
        "walkable": true,
        "rug": true
      },
      "tikar": {
        "name": "tikar",
        "walkable": true,
        "rug": true
      },
      "tanaman": {
        "name": "tanaman",
        "emoji": "🪴"
      },
      "mejamakan": {
        "name": "meja makan",
        "emoji": "🍽️"
      },
      "kue": {
        "name": "meja prasmanan",
        "emoji": "🎂"
      },
      "resepsionis": {
        "name": "meja tamu",
        "emoji": "🛎️"
      },
      "peti": {
        "name": "kotak amplop",
        "emoji": "📦"
      },
      "piano": {
        "name": "piano",
        "emoji": "🎹"
      },
      "sepeda": {
        "name": "sepeda",
        "emoji": "🚲"
      },
      "payung": {
        "name": "meja payung",
        "emoji": "⛱️"
      },
      "kardus": {
        "name": "tumpukan kardus",
        "emoji": "📦"
      }
    },
    "objects": [
      {
        "kind": "resepsionis",
        "r": 0,
        "c": 1,
        "w": 2
      },
      {
        "kind": "tanaman",
        "r": 2,
        "c": 0
      },
      {
        "kind": "kursi",
        "r": 1,
        "c": 3
      },
      {
        "kind": "bangku",
        "r": 3,
        "c": 3
      },
      {
        "kind": "kue",
        "r": 0,
        "c": 6,
        "w": 2
      },
      {
        "kind": "karpet",
        "r": 1,
        "c": 6,
        "w": 2
      },
      {
        "kind": "mejamakan",
        "r": 2,
        "c": 4,
        "w": 2
      },
      {
        "kind": "peti",
        "r": 3,
        "c": 7
      },
      {
        "kind": "piano",
        "r": 4,
        "c": 6,
        "w": 2
      },
      {
        "kind": "kursi",
        "r": 5,
        "c": 4
      },
      {
        "kind": "tikar",
        "r": 6,
        "c": 4,
        "w": 2,
        "h": 2
      },
      {
        "kind": "sepeda",
        "r": 5,
        "c": 0,
        "h": 2
      },
      {
        "kind": "payung",
        "r": 4,
        "c": 2
      },
      {
        "kind": "kardus",
        "r": 7,
        "c": 1
      },
      {
        "kind": "tikar",
        "r": 6,
        "c": 2,
        "h": 2
      }
    ],
    "people": [
      {
        "id": "sinta",
        "name": "Sinta",
        "role": "pengantar tamu",
        "avatar": "👩",
        "color": "#f29ac4",
        "clue": [
          {
            "t": "beside",
            "v": "sepeda"
          }
        ],
        "story": {
          "rahasia": "pengantar tamu yang salah mengarahkan.",
          "alibi": "mendata buku tamu.",
          "pengecoh": null
        }
      },
      {
        "id": "arif",
        "name": "Arif",
        "role": "tamu tidak diundang",
        "avatar": "🧑‍💼",
        "color": "#7fa7e6",
        "clue": [
          {
            "t": "on",
            "v": "bangku"
          }
        ],
        "story": {
          "rahasia": "tamu yang tidak diundang.",
          "alibi": "mengantre makanan.",
          "pengecoh": null
        }
      },
      {
        "id": "parjo",
        "name": "Pak Parjo",
        "role": "penata parkir",
        "avatar": "👨‍🌾",
        "color": "#b7a27a",
        "clue": [
          {
            "t": "row",
            "v": 1
          }
        ],
        "story": {
          "rahasia": "menukar kotak amplop.",
          "alibi": "menata parkir.",
          "pengecoh": "ada amplop di sakunya."
        }
      },
      {
        "id": "laras",
        "name": "Laras",
        "role": "penyanyi",
        "avatar": "👩‍🍳",
        "color": "#f2a96b",
        "clue": [
          {
            "t": "beside",
            "v": "piano"
          }
        ],
        "story": {
          "rahasia": "penyanyi yang salah menyanyikan lagu.",
          "alibi": "bernyanyi di panggung.",
          "pengecoh": null
        }
      },
      {
        "id": "galih",
        "name": "Galih",
        "role": "juru foto",
        "avatar": "🧑",
        "color": "#8fd18b",
        "clue": [
          {
            "t": "col",
            "v": 6
          }
        ],
        "story": {
          "rahasia": "memotret tamu yang tidak seharusnya hadir.",
          "alibi": "memotret pelaminan.",
          "pengecoh": null
        }
      },
      {
        "id": "nadia",
        "name": "Nadia",
        "role": "pembawa acara",
        "avatar": "👩‍💻",
        "color": "#c69be8",
        "clue": [
          {
            "t": "col",
            "v": 2
          }
        ],
        "story": {
          "rahasia": "pembawa acara yang salah menyebut nama.",
          "alibi": "memandu acara.",
          "pengecoh": null
        }
      },
      {
        "id": "tuantan",
        "name": "Tuan Tan",
        "role": "sepupu jauh",
        "avatar": "👴",
        "color": "#e5c55a",
        "clue": [
          {
            "t": "room",
            "v": "D"
          },
          {
            "t": "row",
            "v": 5
          }
        ],
        "story": {
          "rahasia": "sepupu jauh yang menagih utang.",
          "alibi": "bersalaman dengan tamu.",
          "pengecoh": null
        }
      },
      {
        "id": "ratih",
        "name": "Ratih",
        "role": "tuan rumah resepsi",
        "avatar": "👩",
        "color": "#c69be8",
        "victim": true
      }
    ]
  },
  {
    "id": "rumah-sakit-tua",
    "title": "Rumah Sakit Tua Sebelum Dirobohkan",
    "location": "Rumah Sakit Tua, Menunggu Dirobohkan",
    "intro": "Pak Hendra ditemukan tak bernyawa di antara reruntuhan, dan tujuh orang lain masih berada di sana.",
    "story": {
      "nada": "dark",
      "latar": "rumah sakit tua yang tinggal menunggu dirobohkan, lorongnya gelap.",
      "motif": "berkas pasien lama yang membuka aib."
    },
    "rooms": [
      "RRRRCCCC",
      "RRRRCCCC",
      "RRRRCCCC",
      "RRRRCCCC",
      "DDDDDDDD",
      "TTTTUUUU",
      "TTTTUUUU",
      "TTTTUUUU"
    ],
    "roomInfo": {
      "R": {
        "name": "Ruang Periksa",
        "floor": "tiles"
      },
      "C": {
        "name": "Kamar Rawat",
        "floor": "darkwood"
      },
      "D": {
        "name": "Lorong",
        "floor": "darktile"
      },
      "T": {
        "name": "Ruang Tunggu",
        "floor": "lightwood"
      },
      "U": {
        "name": "Gudang Berkas",
        "floor": "concrete"
      }
    },
    "kinds": {
      "kasur": {
        "name": "ranjang pasien",
        "emoji": "🛏️"
      },
      "arsip": {
        "name": "lemari arsip",
        "emoji": "🗄️"
      },
      "lemari": {
        "name": "lemari obat",
        "emoji": "🗄️"
      },
      "kursi": {
        "name": "kursi",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "bangku": {
        "name": "bangku",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "perkakas": {
        "name": "kotak perkakas",
        "emoji": "🧰"
      },
      "tong": {
        "name": "drum bekas",
        "emoji": "🛢️"
      },
      "kardus": {
        "name": "tumpukan kardus",
        "emoji": "📦"
      },
      "peti": {
        "name": "peti kayu",
        "emoji": "📦"
      },
      "tanaman": {
        "name": "tanaman",
        "emoji": "🪴"
      },
      "lampu": {
        "name": "lampu gantung",
        "emoji": "💡"
      },
      "tikar": {
        "name": "tikar",
        "walkable": true,
        "rug": true
      }
    },
    "objects": [
      {
        "kind": "kasur",
        "r": 0,
        "c": 0,
        "h": 2
      },
      {
        "kind": "arsip",
        "r": 0,
        "c": 2,
        "w": 2
      },
      {
        "kind": "kursi",
        "r": 2,
        "c": 2
      },
      {
        "kind": "perkakas",
        "r": 3,
        "c": 3
      },
      {
        "kind": "kasur",
        "r": 0,
        "c": 7
      },
      {
        "kind": "lemari",
        "r": 0,
        "c": 5
      },
      {
        "kind": "tong",
        "r": 1,
        "c": 6
      },
      {
        "kind": "kardus",
        "r": 2,
        "c": 4,
        "w": 2
      },
      {
        "kind": "bangku",
        "r": 3,
        "c": 6
      },
      {
        "kind": "tanaman",
        "r": 4,
        "c": 0
      },
      {
        "kind": "tikar",
        "r": 4,
        "c": 3
      },
      {
        "kind": "lampu",
        "r": 4,
        "c": 6
      },
      {
        "kind": "kursi",
        "r": 5,
        "c": 3
      },
      {
        "kind": "bangku",
        "r": 6,
        "c": 0
      },
      {
        "kind": "lemari",
        "r": 7,
        "c": 1
      },
      {
        "kind": "lemari",
        "r": 5,
        "c": 4
      },
      {
        "kind": "peti",
        "r": 5,
        "c": 6,
        "h": 2
      },
      {
        "kind": "kardus",
        "r": 6,
        "c": 4
      },
      {
        "kind": "arsip",
        "r": 7,
        "c": 4,
        "w": 2
      }
    ],
    "people": [
      {
        "id": "dewi",
        "name": "dr. Dewi",
        "role": "mantan perawat",
        "avatar": "👩‍⚕️",
        "color": "#8fd1c8",
        "clue": [
          {
            "t": "beside",
            "v": "tong"
          }
        ],
        "story": {
          "rahasia": "mantan perawat yang menyimpan berkas.",
          "alibi": "merapikan kotak obat.",
          "pengecoh": null
        }
      },
      {
        "id": "ayu",
        "name": "Ayu",
        "role": "keluarga pasien",
        "avatar": "💁‍♀️",
        "color": "#f29ac4",
        "clue": [
          {
            "t": "room",
            "v": "T"
          },
          {
            "t": "row",
            "v": 5
          }
        ],
        "story": {
          "rahasia": "keluarga pasien yang mencari kebenaran.",
          "alibi": "menunggu di ruang tunggu.",
          "pengecoh": null
        }
      },
      {
        "id": "joni",
        "name": "Joni",
        "role": "teknisi",
        "avatar": "🧑‍🔧",
        "color": "#e5c55a",
        "clue": [
          {
            "t": "col",
            "v": 0
          }
        ],
        "story": {
          "rahasia": "teknisi yang menyalakan genset diam-diam.",
          "alibi": "memperbaiki lampu.",
          "pengecoh": "bajunya bau solar."
        }
      },
      {
        "id": "rio",
        "name": "Rio",
        "role": "wartawan",
        "avatar": "🧑‍🎤",
        "color": "#b79ce6",
        "clue": [
          {
            "t": "col",
            "v": 5
          }
        ],
        "story": {
          "rahasia": "wartawan yang menyusup masuk.",
          "alibi": "mencatat di lorong.",
          "pengecoh": null
        }
      },
      {
        "id": "sekar",
        "name": "Sekar",
        "role": "dokter muda",
        "avatar": "👩‍🎨",
        "color": "#f29ac4",
        "clue": [
          {
            "t": "col",
            "v": 6
          }
        ],
        "story": {
          "rahasia": "dokter muda yang pernah salah tulis diagnosis.",
          "alibi": "mengecek ruang periksa.",
          "pengecoh": null
        }
      },
      {
        "id": "bima",
        "name": "Bima",
        "role": "pekerja bongkar",
        "avatar": "🧑‍🎨",
        "color": "#8fd18b",
        "clue": [
          {
            "t": "beside",
            "v": "arsip"
          }
        ],
        "story": {
          "rahasia": "pekerja bongkar yang menemukan peti.",
          "alibi": "memindahkan kardus.",
          "pengecoh": null
        }
      },
      {
        "id": "darto",
        "name": "Pak Darto",
        "role": "penjaga lama",
        "avatar": "👨‍🌾",
        "color": "#8fc97a",
        "clue": [
          {
            "t": "beside",
            "v": "perkakas"
          }
        ],
        "story": {
          "rahasia": "penjaga lama yang tahu semuanya.",
          "alibi": "berjaga di gerbang.",
          "pengecoh": null
        }
      },
      {
        "id": "hendra",
        "name": "Pak Hendra",
        "role": "pengawas pembongkaran",
        "avatar": "👨‍💼",
        "color": "#7fa7e6",
        "victim": true
      }
    ]
  },
  {
    "id": "pasar-malam-keliling",
    "title": "Pasar Malam Keliling",
    "location": "Pasar Malam Keliling, Lapangan Kota",
    "intro": "Om Herman ditemukan tak bernyawa di tengah keramaian pasar malam, dan tujuh orang lain masih berada di sana.",
    "story": {
      "nada": "campuran",
      "latar": "pasar malam keliling yang ramai dengan lampu warna-warni.",
      "motif": "sewa lapak yang naik mendadak."
    },
    "rooms": [
      "LLLLWWWW",
      "LLLLWWWW",
      "LLLLWWWW",
      "LLLLWWWW",
      "AAAAPPPP",
      "AAAAPPPP",
      "AAAAKKKK",
      "AAAAKKKK"
    ],
    "roomInfo": {
      "L": {
        "name": "Area Jajanan",
        "floor": "terracotta"
      },
      "W": {
        "name": "Area Baju",
        "floor": "darkwood"
      },
      "A": {
        "name": "Area Wahana",
        "floor": "grass"
      },
      "P": {
        "name": "Panggung",
        "floor": "stone"
      },
      "K": {
        "name": "Kantor Pengelola",
        "floor": "marble"
      }
    },
    "kinds": {
      "tungku": {
        "name": "tungku goreng",
        "emoji": "🔥"
      },
      "mejamakan": {
        "name": "meja lapak",
        "emoji": "🍽️"
      },
      "kursi": {
        "name": "kursi",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "bangku": {
        "name": "bangku",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "tikar": {
        "name": "tikar",
        "walkable": true,
        "rug": true
      },
      "gentong": {
        "name": "gentong air",
        "emoji": "🏺"
      },
      "etalase": {
        "name": "etalase baju",
        "emoji": "👕"
      },
      "rak": {
        "name": "rak baju",
        "emoji": "📚"
      },
      "lemari": {
        "name": "lemari baju",
        "emoji": "🗄️"
      },
      "kolam": {
        "name": "kolam bola",
        "emoji": "🌊"
      },
      "tangga": {
        "name": "tangga wahana",
        "emoji": "🪜"
      },
      "tanaman": {
        "name": "tanaman",
        "emoji": "🪴"
      },
      "sepeda": {
        "name": "sepeda kayuh",
        "emoji": "🚲"
      },
      "gamelan": {
        "name": "gamelan",
        "emoji": "🥁"
      },
      "mejakerja": {
        "name": "meja kantor",
        "emoji": "🖥️"
      },
      "arsip": {
        "name": "lemari arsip",
        "emoji": "🗄️"
      },
      "kasir": {
        "name": "mesin kasir",
        "emoji": "🧾"
      },
      "kardus": {
        "name": "tumpukan kardus",
        "emoji": "📦"
      }
    },
    "objects": [
      {
        "kind": "tungku",
        "r": 0,
        "c": 0
      },
      {
        "kind": "mejamakan",
        "r": 0,
        "c": 2
      },
      {
        "kind": "kursi",
        "r": 2,
        "c": 1
      },
      {
        "kind": "gentong",
        "r": 1,
        "c": 3
      },
      {
        "kind": "tikar",
        "r": 3,
        "c": 2,
        "w": 2
      },
      {
        "kind": "etalase",
        "r": 0,
        "c": 6,
        "w": 2
      },
      {
        "kind": "rak",
        "r": 2,
        "c": 4
      },
      {
        "kind": "lemari",
        "r": 3,
        "c": 7
      },
      {
        "kind": "bangku",
        "r": 1,
        "c": 5
      },
      {
        "kind": "kolam",
        "r": 4,
        "c": 0,
        "w": 2
      },
      {
        "kind": "tangga",
        "r": 6,
        "c": 0,
        "h": 2
      },
      {
        "kind": "tanaman",
        "r": 4,
        "c": 3
      },
      {
        "kind": "sepeda",
        "r": 7,
        "c": 2
      },
      {
        "kind": "gamelan",
        "r": 4,
        "c": 4,
        "w": 2
      },
      {
        "kind": "bangku",
        "r": 5,
        "c": 6
      },
      {
        "kind": "kursi",
        "r": 4,
        "c": 7
      },
      {
        "kind": "mejakerja",
        "r": 6,
        "c": 4
      },
      {
        "kind": "arsip",
        "r": 6,
        "c": 7
      },
      {
        "kind": "kasir",
        "r": 7,
        "c": 4
      },
      {
        "kind": "kardus",
        "r": 7,
        "c": 6,
        "w": 2
      }
    ],
    "people": [
      {
        "id": "tini",
        "name": "Bu Tini",
        "role": "pedagang",
        "avatar": "👩‍🍳",
        "color": "#f2a96b",
        "clue": [
          {
            "t": "row",
            "v": 2
          }
        ],
        "story": {
          "rahasia": "pedagang yang menunggak sewa.",
          "alibi": "menggoreng pisang.",
          "pengecoh": null
        }
      },
      {
        "id": "ratna",
        "name": "Bu Ratna",
        "role": "pedagang baju",
        "avatar": "👩‍🦳",
        "color": "#f2c14e",
        "clue": [
          {
            "t": "beside",
            "v": "mejakerja"
          }
        ],
        "story": {
          "rahasia": "pedagang baju yang mencari lapak lebih strategis.",
          "alibi": "menawarkan dagangan.",
          "pengecoh": null
        }
      },
      {
        "id": "ujang",
        "name": "Ujang",
        "role": "operator wahana",
        "avatar": "🧑‍🔧",
        "color": "#8fd18b",
        "clue": [
          {
            "t": "beside",
            "v": "kolam"
          }
        ],
        "story": {
          "rahasia": "operator wahana yang mengurangi putaran.",
          "alibi": "menjaga wahana.",
          "pengecoh": null
        }
      },
      {
        "id": "kevin",
        "name": "Kevin",
        "role": "pemain sulap",
        "avatar": "🧑‍🎤",
        "color": "#c69be8",
        "clue": [
          {
            "t": "room",
            "v": "L"
          },
          {
            "t": "beside",
            "v": "tungku"
          }
        ],
        "story": {
          "rahasia": "pemain sulap yang digaji kurang.",
          "alibi": "tampil di panggung kecil.",
          "pengecoh": "topinya penuh uang receh."
        }
      },
      {
        "id": "sri",
        "name": "Mbak Sri",
        "role": "penyanyi dangdut",
        "avatar": "👩‍🎤",
        "color": "#f29ac4",
        "clue": [
          {
            "t": "col",
            "v": 7
          }
        ],
        "story": {
          "rahasia": "penyanyi dangdut yang kabur dari kontrak.",
          "alibi": "bernyanyi.",
          "pengecoh": null
        }
      },
      {
        "id": "joko",
        "name": "Pak Joko",
        "role": "petugas karcis",
        "avatar": "👨‍🦲",
        "color": "#e5c55a",
        "clue": [
          {
            "t": "col",
            "v": 1
          }
        ],
        "story": {
          "rahasia": "petugas karcis yang menahan sebagian uang.",
          "alibi": "menyobek karcis.",
          "pengecoh": null
        }
      },
      {
        "id": "sumi",
        "name": "Mbok Sumi",
        "role": "penjual jamu",
        "avatar": "👩‍🍳",
        "color": "#f39b7f",
        "clue": [
          {
            "t": "beside",
            "v": "gentong"
          }
        ],
        "story": {
          "rahasia": "penjual jamu yang tahu soal sewa.",
          "alibi": "meracik jamu.",
          "pengecoh": null
        }
      },
      {
        "id": "herman",
        "name": "Om Herman",
        "role": "pengelola pasar malam",
        "avatar": "🤵",
        "color": "#9aa5b5",
        "victim": true
      }
    ]
  },
  {
    "id": "reuni-sekolah-foto",
    "title": "Reuni Sekolah dan Foto Memalukan",
    "location": "Aula SMA, Reuni Angkatan",
    "intro": "Bu Laras ditemukan tak bernyawa di tengah reuni sekolah, dan tujuh orang lain masih berada di sana.",
    "story": {
      "nada": "komedi",
      "latar": "reuni sekolah dengan layar besar yang akan memutar foto lama.",
      "motif": "foto lama memalukan yang akan ditayangkan."
    },
    "rooms": [
      "AAAAKKKK",
      "AAAAKKKK",
      "AAAAKKKK",
      "AAAAKKKK",
      "HHHHTTTT",
      "HHHHTTTT",
      "HHHHTTTT",
      "HHHHTTTT"
    ],
    "roomInfo": {
      "A": {
        "name": "Aula Reuni",
        "floor": "lightwood"
      },
      "K": {
        "name": "Ruang Kelas",
        "floor": "concrete"
      },
      "H": {
        "name": "Halaman Sekolah",
        "floor": "grass"
      },
      "T": {
        "name": "Kantin Sekolah",
        "floor": "tiles"
      }
    },
    "kinds": {
      "piano": {
        "name": "piano",
        "emoji": "🎹"
      },
      "lampu": {
        "name": "lampu hias",
        "emoji": "💡"
      },
      "kursi": {
        "name": "kursi",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "karpet": {
        "name": "karpet",
        "walkable": true,
        "rug": true
      },
      "tanaman": {
        "name": "tanaman",
        "emoji": "🪴"
      },
      "mejatulis": {
        "name": "meja tulis",
        "emoji": "✒️"
      },
      "rak": {
        "name": "rak buku",
        "emoji": "📚"
      },
      "arsip": {
        "name": "lemari arsip",
        "emoji": "🗃️"
      },
      "etalase": {
        "name": "etalase kue",
        "emoji": "🍰"
      },
      "mejamakan": {
        "name": "meja makan",
        "emoji": "🍽️"
      },
      "kue": {
        "name": "kue",
        "emoji": "🎂"
      },
      "wastafel": {
        "name": "wastafel",
        "emoji": "🚰"
      },
      "pohon": {
        "name": "pohon",
        "emoji": "🌳"
      },
      "bangku": {
        "name": "bangku",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "sepeda": {
        "name": "sepeda",
        "emoji": "🚲"
      },
      "pot": {
        "name": "pot bunga",
        "emoji": "🪴"
      }
    },
    "objects": [
      {
        "kind": "piano",
        "r": 0,
        "c": 0,
        "w": 2
      },
      {
        "kind": "lampu",
        "r": 0,
        "c": 3
      },
      {
        "kind": "karpet",
        "r": 2,
        "c": 1,
        "w": 2,
        "h": 2
      },
      {
        "kind": "kursi",
        "r": 2,
        "c": 0
      },
      {
        "kind": "tanaman",
        "r": 3,
        "c": 3
      },
      {
        "kind": "mejatulis",
        "r": 0,
        "c": 5,
        "w": 2
      },
      {
        "kind": "rak",
        "r": 0,
        "c": 7
      },
      {
        "kind": "kursi",
        "r": 2,
        "c": 5
      },
      {
        "kind": "arsip",
        "r": 3,
        "c": 7
      },
      {
        "kind": "etalase",
        "r": 4,
        "c": 5,
        "w": 2
      },
      {
        "kind": "mejamakan",
        "r": 4,
        "c": 7
      },
      {
        "kind": "kursi",
        "r": 6,
        "c": 5
      },
      {
        "kind": "kue",
        "r": 6,
        "c": 7
      },
      {
        "kind": "wastafel",
        "r": 7,
        "c": 4
      },
      {
        "kind": "pohon",
        "r": 4,
        "c": 0
      },
      {
        "kind": "bangku",
        "r": 5,
        "c": 2,
        "w": 2
      },
      {
        "kind": "sepeda",
        "r": 7,
        "c": 0
      },
      {
        "kind": "pot",
        "r": 7,
        "c": 3
      },
      {
        "kind": "tanaman",
        "r": 6,
        "c": 1
      }
    ],
    "people": [
      {
        "id": "arif",
        "name": "Arif",
        "role": "teman sekelas",
        "avatar": "🧑‍💼",
        "color": "#7fa7e6",
        "clue": [
          {
            "t": "row",
            "v": 5
          }
        ],
        "story": {
          "rahasia": "pernah jadi badut kelas.",
          "alibi": "menyapa teman lama.",
          "pengecoh": null
        }
      },
      {
        "id": "galih",
        "name": "Galih",
        "role": "teman sekelas",
        "avatar": "🧑",
        "color": "#8fd18b",
        "clue": [
          {
            "t": "beside",
            "v": "piano"
          }
        ],
        "story": {
          "rahasia": "pernah mencontek ujian.",
          "alibi": "memotret tamu.",
          "pengecoh": null
        }
      },
      {
        "id": "melati",
        "name": "Bu Melati",
        "role": "anggota reuni",
        "avatar": "👩‍🦳",
        "color": "#bdb5ab",
        "clue": [
          {
            "t": "room",
            "v": "K"
          },
          {
            "t": "col",
            "v": 6
          }
        ],
        "story": {
          "rahasia": "pernah mengirim surat cinta salah alamat.",
          "alibi": "mengatur kursi.",
          "pengecoh": "wajahnya memerah saat melihat layar."
        }
      },
      {
        "id": "nadia",
        "name": "Nadia",
        "role": "ketua kelas",
        "avatar": "👩‍💻",
        "color": "#c69be8",
        "clue": [
          {
            "t": "beside",
            "v": "etalase"
          }
        ],
        "story": {
          "rahasia": "ketua kelas yang menyimpan foto itu.",
          "alibi": "membawakan acara.",
          "pengecoh": null
        }
      },
      {
        "id": "rio",
        "name": "Rio",
        "role": "panitia musik",
        "avatar": "🧑‍🎤",
        "color": "#b79ce6",
        "clue": [
          {
            "t": "beside",
            "v": "pot"
          }
        ],
        "story": {
          "rahasia": "pernah ketahuan membolos.",
          "alibi": "mengatur musik.",
          "pengecoh": null
        }
      },
      {
        "id": "parjo",
        "name": "Pak Parjo",
        "role": "peserta kemah",
        "avatar": "👨‍🌾",
        "color": "#b7a27a",
        "clue": [
          {
            "t": "beside",
            "v": "arsip"
          }
        ],
        "story": {
          "rahasia": "pernah mengompol di kemah sekolah.",
          "alibi": "membagikan kaus.",
          "pengecoh": null
        }
      },
      {
        "id": "ratih",
        "name": "Ratih",
        "role": "alumni drama",
        "avatar": "👩",
        "color": "#c69be8",
        "clue": [
          {
            "t": "on",
            "v": "karpet"
          }
        ],
        "story": {
          "rahasia": "pernah jadi bintang drama sekolah yang gagal.",
          "alibi": "membagikan minuman.",
          "pengecoh": null
        }
      },
      {
        "id": "laras",
        "name": "Laras",
        "role": "panitia reuni",
        "avatar": "👩‍🍳",
        "color": "#f2a96b",
        "victim": true
      }
    ]
  },
  {
    "id": "surat-wasiat-villa-puncak",
    "title": "Surat Wasiat di Villa Puncak",
    "location": "Villa Puncak Bukit",
    "intro": "Bu Melati, pemilik villa, ditemukan tak bernyawa saat kabut turun, dan tujuh orang lain masih berada di sana.",
    "story": {
      "nada": "dark",
      "latar": "villa di puncak bukit saat kabut turun, para kerabat berkumpul.",
      "motif": "warisan dan surat wasiat yang berubah."
    },
    "rooms": [
      "TTTTRRPP",
      "DDRRRRPP",
      "DDRRRRKK",
      "DDRRKKKK",
      "GGGGKKKK",
      "GGGGKKKK",
      "GGGGKKKK",
      "GGGGGGGG"
    ],
    "roomInfo": {
      "T": {
        "name": "Teras Depan",
        "floor": "deck"
      },
      "R": {
        "name": "Ruang Tamu",
        "floor": "parquet"
      },
      "P": {
        "name": "Perpustakaan",
        "floor": "darkwood"
      },
      "D": {
        "name": "Dapur",
        "floor": "tiles"
      },
      "K": {
        "name": "Kamar Tamu",
        "floor": "lilac"
      },
      "G": {
        "name": "Garasi",
        "floor": "concrete"
      }
    },
    "kinds": {
      "pohon": {
        "name": "pohon",
        "emoji": "🌳"
      },
      "tanaman": {
        "name": "tanaman",
        "emoji": "🪴"
      },
      "sofa": {
        "name": "sofa",
        "emoji": "🛋️"
      },
      "karpet": {
        "name": "karpet",
        "walkable": true,
        "rug": true
      },
      "kursi": {
        "name": "kursi",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "lampu": {
        "name": "lampu hias",
        "emoji": "💡"
      },
      "meja": {
        "name": "meja",
        "emoji": "🪵"
      },
      "rak": {
        "name": "rak buku",
        "emoji": "📚"
      },
      "mejatulis": {
        "name": "meja tulis",
        "emoji": "✒️"
      },
      "kasur": {
        "name": "kasur",
        "emoji": "🛏️"
      },
      "lemari": {
        "name": "lemari",
        "emoji": "🗄️"
      },
      "mejamakan": {
        "name": "meja makan",
        "emoji": "🍽️"
      },
      "kompor": {
        "name": "kompor",
        "emoji": "🍳"
      },
      "wastafel": {
        "name": "wastafel",
        "emoji": "🚰"
      },
      "bangku": {
        "name": "bangku",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "kayu": {
        "name": "tumpukan kayu",
        "emoji": "🪵"
      },
      "sepeda": {
        "name": "sepeda",
        "emoji": "🚲"
      },
      "peti": {
        "name": "peti",
        "emoji": "🧰"
      },
      "kardus": {
        "name": "tumpukan kardus",
        "emoji": "📦"
      }
    },
    "objects": [
      {
        "kind": "pohon",
        "r": 0,
        "c": 0
      },
      {
        "kind": "tanaman",
        "r": 0,
        "c": 3
      },
      {
        "kind": "sofa",
        "r": 1,
        "c": 2,
        "w": 2
      },
      {
        "kind": "karpet",
        "r": 2,
        "c": 2,
        "w": 2
      },
      {
        "kind": "kursi",
        "r": 2,
        "c": 4
      },
      {
        "kind": "lampu",
        "r": 0,
        "c": 4
      },
      {
        "kind": "meja",
        "r": 3,
        "c": 2
      },
      {
        "kind": "rak",
        "r": 0,
        "c": 6,
        "w": 2
      },
      {
        "kind": "mejatulis",
        "r": 1,
        "c": 6
      },
      {
        "kind": "kursi",
        "r": 1,
        "c": 7
      },
      {
        "kind": "kasur",
        "r": 2,
        "c": 6,
        "w": 2,
        "h": 2
      },
      {
        "kind": "lemari",
        "r": 3,
        "c": 4
      },
      {
        "kind": "lampu",
        "r": 4,
        "c": 7
      },
      {
        "kind": "karpet",
        "r": 5,
        "c": 4,
        "w": 2,
        "h": 2
      },
      {
        "kind": "tanaman",
        "r": 6,
        "c": 7
      },
      {
        "kind": "mejamakan",
        "r": 1,
        "c": 0,
        "w": 2
      },
      {
        "kind": "kompor",
        "r": 2,
        "c": 0
      },
      {
        "kind": "wastafel",
        "r": 3,
        "c": 1
      },
      {
        "kind": "kursi",
        "r": 3,
        "c": 0
      },
      {
        "kind": "kayu",
        "r": 4,
        "c": 0,
        "w": 2
      },
      {
        "kind": "kardus",
        "r": 4,
        "c": 3
      },
      {
        "kind": "sepeda",
        "r": 5,
        "c": 1
      },
      {
        "kind": "peti",
        "r": 6,
        "c": 0
      },
      {
        "kind": "kardus",
        "r": 6,
        "c": 3
      },
      {
        "kind": "bangku",
        "r": 7,
        "c": 2
      }
    ],
    "people": [
      {
        "id": "wiranto",
        "name": "Pak Wiranto",
        "role": "kakak",
        "avatar": "👨‍🦳",
        "color": "#bdb5ab",
        "clue": [
          {
            "t": "on",
            "v": "kursi"
          }
        ],
        "story": {
          "rahasia": "kakak yang merasa dilangkahi.",
          "alibi": "membaca koran.",
          "pengecoh": null
        }
      },
      {
        "id": "hendra",
        "name": "Pak Hendra",
        "role": "pengacara",
        "avatar": "👨‍💼",
        "color": "#7fa7e6",
        "clue": [
          {
            "t": "on",
            "v": "karpet"
          }
        ],
        "story": {
          "rahasia": "pengacara yang mengubah draf.",
          "alibi": "menyiapkan dokumen.",
          "pengecoh": null
        }
      },
      {
        "id": "ayu",
        "name": "Ayu",
        "role": "keponakan",
        "avatar": "💁‍♀️",
        "color": "#f29ac4",
        "clue": [
          {
            "t": "beside",
            "v": "wastafel"
          }
        ],
        "story": {
          "rahasia": "keponakan yang berutang.",
          "alibi": "menyeduh teh.",
          "pengecoh": null
        }
      },
      {
        "id": "sinta",
        "name": "Sinta",
        "role": "asisten",
        "avatar": "👩",
        "color": "#f29ac4",
        "clue": [
          {
            "t": "beside",
            "v": "sepeda"
          }
        ],
        "story": {
          "rahasia": "asisten yang dijanjikan bagian.",
          "alibi": "merapikan kamar tamu.",
          "pengecoh": "membawa map tebal."
        }
      },
      {
        "id": "kevin",
        "name": "Kevin",
        "role": "suami keponakan",
        "avatar": "🧑‍🎤",
        "color": "#c69be8",
        "clue": [
          {
            "t": "room",
            "v": "R"
          },
          {
            "t": "col",
            "v": 4
          }
        ],
        "story": {
          "rahasia": "suami keponakan yang mengincar villa.",
          "alibi": "bermain kartu.",
          "pengecoh": null
        }
      },
      {
        "id": "dewi",
        "name": "dr. Dewi",
        "role": "perawat pribadi",
        "avatar": "👩‍⚕️",
        "color": "#8fd1c8",
        "clue": [
          {
            "t": "beside",
            "v": "tanaman"
          }
        ],
        "story": {
          "rahasia": "perawat pribadi yang tahu kondisi Melati.",
          "alibi": "menyiapkan obat.",
          "pengecoh": null
        }
      },
      {
        "id": "darmo",
        "name": "Ki Darmo",
        "role": "sopir",
        "avatar": "🧓",
        "color": "#e5c55a",
        "clue": [
          {
            "t": "beside",
            "v": "kardus"
          }
        ],
        "story": {
          "rahasia": "sopir yang pernah membawa pembeli diam-diam.",
          "alibi": "mencuci mobil.",
          "pengecoh": null
        }
      },
      {
        "id": "melati",
        "name": "Bu Melati",
        "role": "pemilik villa",
        "avatar": "👩‍🦳",
        "color": "#bdb5ab",
        "victim": true
      }
    ]
  },
  {
    "id": "warung-kelontong-rebutan",
    "title": "Warung Kelontong Rebutan",
    "location": "Warung Kelontong Tua",
    "intro": "Pak Darto ditemukan tak bernyawa di tengah ramainya warung, dan tujuh orang lain masih berada di sana.",
    "story": {
      "nada": "komedi",
      "latar": "warung kelontong tua yang diperebutkan dua keluarga.",
      "motif": "sertifikat warung dan tabungan di toples."
    },
    "rooms": [
      "WWWWBBBB",
      "WWWWBBBB",
      "WWWWGGGG",
      "WWWWGGGG",
      "WWWWGGGG",
      "PPPPGGGG",
      "PPPPPPPP",
      "PPPPPPPP"
    ],
    "roomInfo": {
      "W": {
        "name": "Warung",
        "floor": "darkwood"
      },
      "B": {
        "name": "Bangku Depan",
        "floor": "deck"
      },
      "G": {
        "name": "Gudang",
        "floor": "concrete"
      },
      "P": {
        "name": "Pekarangan",
        "floor": "grass"
      }
    },
    "kinds": {
      "etalase": {
        "name": "etalase kue",
        "emoji": "🍰"
      },
      "kasir": {
        "name": "mesin kasir",
        "emoji": "🧾"
      },
      "tong": {
        "name": "toples tabungan",
        "emoji": "🫙"
      },
      "meja": {
        "name": "meja",
        "emoji": "🪵"
      },
      "kursi": {
        "name": "kursi",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "gentong": {
        "name": "gentong air",
        "emoji": "🏺"
      },
      "bangku": {
        "name": "bangku",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "pot": {
        "name": "pot bunga",
        "emoji": "🪴"
      },
      "payung": {
        "name": "meja payung",
        "emoji": "⛱️"
      },
      "rak": {
        "name": "rak buku",
        "emoji": "📚"
      },
      "kardus": {
        "name": "tumpukan kardus",
        "emoji": "📦"
      },
      "peti": {
        "name": "peti",
        "emoji": "🧰"
      },
      "arsip": {
        "name": "lemari arsip",
        "emoji": "🗃️"
      },
      "lemari": {
        "name": "lemari",
        "emoji": "🗄️"
      },
      "kandang": {
        "name": "kandang kucing",
        "emoji": "🐈"
      },
      "pohon": {
        "name": "pohon",
        "emoji": "🌳"
      },
      "sumur": {
        "name": "sumur",
        "emoji": "🪣"
      },
      "sepeda": {
        "name": "sepeda",
        "emoji": "🚲"
      },
      "kayu": {
        "name": "tumpukan kayu",
        "emoji": "🪵"
      },
      "tanaman": {
        "name": "tanaman",
        "emoji": "🪴"
      }
    },
    "objects": [
      {
        "kind": "etalase",
        "r": 0,
        "c": 0,
        "w": 2
      },
      {
        "kind": "kasir",
        "r": 0,
        "c": 3
      },
      {
        "kind": "tong",
        "r": 1,
        "c": 0
      },
      {
        "kind": "meja",
        "r": 2,
        "c": 1,
        "w": 2
      },
      {
        "kind": "kursi",
        "r": 3,
        "c": 3
      },
      {
        "kind": "gentong",
        "r": 1,
        "c": 3
      },
      {
        "kind": "bangku",
        "r": 0,
        "c": 5,
        "w": 2
      },
      {
        "kind": "pot",
        "r": 1,
        "c": 7
      },
      {
        "kind": "payung",
        "r": 1,
        "c": 4
      },
      {
        "kind": "rak",
        "r": 2,
        "c": 4,
        "w": 2
      },
      {
        "kind": "kardus",
        "r": 2,
        "c": 7
      },
      {
        "kind": "peti",
        "r": 3,
        "c": 6,
        "w": 2
      },
      {
        "kind": "arsip",
        "r": 4,
        "c": 5
      },
      {
        "kind": "lemari",
        "r": 4,
        "c": 7
      },
      {
        "kind": "kandang",
        "r": 5,
        "c": 4
      },
      {
        "kind": "pohon",
        "r": 5,
        "c": 0
      },
      {
        "kind": "sumur",
        "r": 6,
        "c": 0
      },
      {
        "kind": "sepeda",
        "r": 5,
        "c": 2
      },
      {
        "kind": "kayu",
        "r": 6,
        "c": 3
      },
      {
        "kind": "tanaman",
        "r": 7,
        "c": 6
      },
      {
        "kind": "kardus",
        "r": 7,
        "c": 1
      }
    ],
    "people": [
      {
        "id": "tini",
        "name": "Bu Tini",
        "role": "istri kakak",
        "avatar": "👩‍🍳",
        "color": "#f2a96b",
        "clue": [
          {
            "t": "beside",
            "v": "tong"
          }
        ],
        "story": {
          "rahasia": "istri kakak yang sering mengutang.",
          "alibi": "menata dagangan.",
          "pengecoh": null
        }
      },
      {
        "id": "sumi",
        "name": "Mbok Sumi",
        "role": "tetangga",
        "avatar": "👩‍🍳",
        "color": "#f39b7f",
        "clue": [
          {
            "t": "beside",
            "v": "pot"
          }
        ],
        "story": {
          "rahasia": "tetangga yang menggeser patok.",
          "alibi": "membeli gula.",
          "pengecoh": null
        }
      },
      {
        "id": "joni",
        "name": "Joni",
        "role": "pemasok",
        "avatar": "🧑‍🔧",
        "color": "#e5c55a",
        "clue": [
          {
            "t": "beside",
            "v": "peti"
          }
        ],
        "story": {
          "rahasia": "pemasok yang mengurangi timbangan.",
          "alibi": "menurunkan karung.",
          "pengecoh": null
        }
      },
      {
        "id": "ujang",
        "name": "Ujang",
        "role": "pembeli tetap",
        "avatar": "🧑‍🔧",
        "color": "#8fd18b",
        "clue": [
          {
            "t": "room",
            "v": "W"
          },
          {
            "t": "col",
            "v": 2
          }
        ],
        "story": {
          "rahasia": "pembeli tetap yang berutang rokok.",
          "alibi": "Ujang mengaku duduk tenang sepanjang acara.",
          "pengecoh": "membawa buku catatan utang."
        }
      },
      {
        "id": "rina",
        "name": "Rina",
        "role": "wartawan",
        "avatar": "👩‍💻",
        "color": "#c69be8",
        "clue": [
          {
            "t": "beside",
            "v": "kandang"
          }
        ],
        "story": {
          "rahasia": "wartawan gosip yang mengincar kabar.",
          "alibi": "mengobrol dengan pembeli.",
          "pengecoh": null
        }
      },
      {
        "id": "bima",
        "name": "Bima",
        "role": "anak pemilik",
        "avatar": "🧑‍🎨",
        "color": "#8fd18b",
        "clue": [
          {
            "t": "beside",
            "v": "sumur"
          }
        ],
        "story": {
          "rahasia": "anak pemilik yang ingin menjual warung.",
          "alibi": "menjaga kasir.",
          "pengecoh": null
        }
      },
      {
        "id": "sekar",
        "name": "Sekar",
        "role": "pengunjung",
        "avatar": "👩‍🎨",
        "color": "#f29ac4",
        "clue": [
          {
            "t": "beside",
            "v": "gentong"
          }
        ],
        "story": {
          "rahasia": "menyembunyikan kucing warung.",
          "alibi": "menyapu lantai.",
          "pengecoh": null
        }
      },
      {
        "id": "darto",
        "name": "Pak Darto",
        "role": "pemilik warung",
        "avatar": "👨‍🌾",
        "color": "#8fc97a",
        "victim": true
      }
    ]
  },
  {
    "id": "foto-pernikahan-terlarang",
    "title": "Foto Pernikahan yang Tak Boleh Terbit",
    "location": "Studio Foto Kecil",
    "intro": "Bu Nadia ditemukan tak bernyawa saat studio sibuk menjelang akhir pekan, dan tujuh orang lain masih berada di sana.",
    "story": {
      "nada": "campuran",
      "latar": "studio foto kecil yang sibuk menjelang akhir pekan.",
      "motif": "foto yang menunjukkan siapa hadir di tempat yang tidak seharusnya."
    },
    "rooms": [
      "LLLLSSSS",
      "LLLLSSSS",
      "LLRRSSSS",
      "LLRRSSSS",
      "LLRRCCCC",
      "LLRRCCCC",
      "LLCCCCCC",
      "LLCCCCCC"
    ],
    "roomInfo": {
      "L": {
        "name": "Lobi Studio",
        "floor": "parquet"
      },
      "S": {
        "name": "Ruang Studio",
        "floor": "marble"
      },
      "R": {
        "name": "Ruang Rias",
        "floor": "lilac"
      },
      "C": {
        "name": "Ruang Cetak",
        "floor": "darktile"
      }
    },
    "kinds": {
      "lampu": {
        "name": "lampu hias",
        "emoji": "💡"
      },
      "resepsionis": {
        "name": "meja resepsionis",
        "emoji": "🛎️"
      },
      "kursi": {
        "name": "kursi",
        "emoji": "🪑",
        "walkable": true,
        "seat": true
      },
      "sofa": {
        "name": "sofa",
        "emoji": "🛋️"
      },
      "tanaman": {
        "name": "tanaman",
        "emoji": "🪴"
      },
      "lukisan": {
        "name": "lukisan",
        "emoji": "🖼️"
      },
      "karpet": {
        "name": "karpet",
        "walkable": true,
        "rug": true
      },
      "teropong": {
        "name": "kamera tripod",
        "emoji": "📷"
      },
      "patung": {
        "name": "patung",
        "emoji": "🗿"
      },
      "lemari": {
        "name": "lemari",
        "emoji": "🗄️"
      },
      "meja": {
        "name": "meja",
        "emoji": "🪵"
      },
      "mesin": {
        "name": "mesin cetak",
        "emoji": "🖨️"
      },
      "arsip": {
        "name": "lemari arsip",
        "emoji": "🗃️"
      },
      "jam": {
        "name": "jam dinding",
        "emoji": "🕰️"
      },
      "rak": {
        "name": "rak buku",
        "emoji": "📚"
      },
      "kardus": {
        "name": "tumpukan kardus",
        "emoji": "📦"
      },
      "pot": {
        "name": "pot bunga",
        "emoji": "🪴"
      }
    },
    "objects": [
      {
        "kind": "lampu",
        "r": 0,
        "c": 0
      },
      {
        "kind": "resepsionis",
        "r": 0,
        "c": 2,
        "w": 2
      },
      {
        "kind": "kursi",
        "r": 1,
        "c": 0
      },
      {
        "kind": "sofa",
        "r": 1,
        "c": 2,
        "w": 2
      },
      {
        "kind": "tanaman",
        "r": 1,
        "c": 1
      },
      {
        "kind": "lukisan",
        "r": 0,
        "c": 4,
        "w": 2
      },
      {
        "kind": "karpet",
        "r": 1,
        "c": 4,
        "w": 2
      },
      {
        "kind": "lampu",
        "r": 1,
        "c": 7
      },
      {
        "kind": "teropong",
        "r": 2,
        "c": 6
      },
      {
        "kind": "patung",
        "r": 2,
        "c": 4
      },
      {
        "kind": "kursi",
        "r": 3,
        "c": 5
      },
      {
        "kind": "lemari",
        "r": 2,
        "c": 2
      },
      {
        "kind": "kursi",
        "r": 3,
        "c": 3
      },
      {
        "kind": "meja",
        "r": 4,
        "c": 2,
        "w": 2
      },
      {
        "kind": "lemari",
        "r": 5,
        "c": 2
      },
      {
        "kind": "mesin",
        "r": 4,
        "c": 4,
        "w": 2
      },
      {
        "kind": "arsip",
        "r": 4,
        "c": 7
      },
      {
        "kind": "arsip",
        "r": 5,
        "c": 6
      },
      {
        "kind": "jam",
        "r": 5,
        "c": 4
      },
      {
        "kind": "rak",
        "r": 6,
        "c": 3
      },
      {
        "kind": "kardus",
        "r": 6,
        "c": 6
      },
      {
        "kind": "kursi",
        "r": 7,
        "c": 4
      },
      {
        "kind": "pot",
        "r": 7,
        "c": 2
      }
    ],
    "people": [
      {
        "id": "kevin",
        "name": "Kevin",
        "role": "pengantin pria",
        "avatar": "🧑‍🎤",
        "color": "#c69be8",
        "clue": [
          {
            "t": "col",
            "v": 5
          }
        ],
        "story": {
          "rahasia": "pengantin pria yang tidak ingin foto itu terbit.",
          "alibi": "menunggu giliran difoto.",
          "pengecoh": null
        }
      },
      {
        "id": "sri",
        "name": "Mbak Sri",
        "role": "penata rias",
        "avatar": "👩‍🎤",
        "color": "#f29ac4",
        "clue": [
          {
            "t": "beside",
            "v": "tanaman"
          }
        ],
        "story": {
          "rahasia": "penata rias yang tahu isi foto.",
          "alibi": "merias pelanggan.",
          "pengecoh": null
        }
      },
      {
        "id": "galih",
        "name": "Galih",
        "role": "asisten fotografer",
        "avatar": "🧑",
        "color": "#8fd18b",
        "clue": [
          {
            "t": "beside",
            "v": "kardus"
          }
        ],
        "story": {
          "rahasia": "asisten yang menyalin berkas foto.",
          "alibi": "mengatur lampu.",
          "pengecoh": null
        }
      },
      {
        "id": "herman",
        "name": "Om Herman",
        "role": "klien",
        "avatar": "🤵",
        "color": "#9aa5b5",
        "clue": [
          {
            "t": "row",
            "v": 5
          }
        ],
        "story": {
          "rahasia": "klien yang menolak membayar.",
          "alibi": "memilih bingkai.",
          "pengecoh": "membawa dompet tebal."
        }
      },
      {
        "id": "melati",
        "name": "Bu Melati",
        "role": "saksi",
        "avatar": "👩‍🦳",
        "color": "#bdb5ab",
        "clue": [
          {
            "t": "room",
            "v": "C"
          },
          {
            "t": "row",
            "v": 4
          }
        ],
        "story": {
          "rahasia": "saksi yang terlihat di foto.",
          "alibi": "mengecek gaun.",
          "pengecoh": null
        }
      },
      {
        "id": "tuantan",
        "name": "Tuan Tan",
        "role": "kakek pengantin",
        "avatar": "👴",
        "color": "#e5c55a",
        "clue": [
          {
            "t": "room",
            "v": "L"
          }
        ],
        "story": {
          "rahasia": "kakek pengantin yang menyimpan foto lama.",
          "alibi": "duduk menunggu.",
          "pengecoh": null
        }
      },
      {
        "id": "ratih",
        "name": "Ratih",
        "role": "pengantin wanita",
        "avatar": "👩",
        "color": "#c69be8",
        "clue": [
          {
            "t": "beside",
            "v": "meja"
          }
        ],
        "story": {
          "rahasia": "pengantin wanita yang ragu.",
          "alibi": "mencoba kerudung.",
          "pengecoh": null
        }
      },
      {
        "id": "nadia",
        "name": "Nadia",
        "role": "fotografer",
        "avatar": "👩‍💻",
        "color": "#c69be8",
        "victim": true
      }
    ]
  },
  {"id":"tambang-pasir-tanpa-izin","title":"Tambang Pasir Tanpa Izin","location":"Tambang Pasir di Tepi Sungai","intro":"Galih ditemukan tak bernyawa saat hujan turun di tambang pasir, dan tujuh orang lain masih berada di sana.","story":{"nada":"dark","latar":"tambang pasir di tepi sungai saat hujan, alat berat berhenti.","motif":"izin tambang dan laporan yang dipalsukan."},"rooms":["GGGGSSSS","GGGGSSSS","GGKKSSSS","GGKKSSSS","JJKKKKKK","JJKKKKKK","JJJJJJJJ","JJJJJJJJ"],"roomInfo":{"G":{"name":"Gudang Alat","floor":"concrete"},"S":{"name":"Tepi Sungai","floor":"stone"},"K":{"name":"Kantor Tambang","floor":"darkwood"},"J":{"name":"Jalan Truk","floor":"grate"}},"kinds":{"mesin":{"name":"mesin kapal","emoji":"⚙️"},"tong":{"name":"tong oli","emoji":"🛢️"},"kardus":{"name":"tumpukan kardus","emoji":"📦"},"kayu":{"name":"tumpukan kayu","emoji":"🪵"},"perkakas":{"name":"kotak perkakas","emoji":"🧰"},"kolam":{"name":"kolam renang","emoji":"🌊"},"pohon":{"name":"pohon teh","emoji":"🌳"},"bangku":{"name":"bangku","emoji":"🪑","walkable":true,"seat":true},"pelampung":{"name":"pelampung","emoji":"🛟"},"meja":{"name":"meja makan","emoji":"🍽️"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"lemari":{"name":"lemari","emoji":"🗄️"},"arsip":{"name":"lemari arsip","emoji":"🗄️"},"karpet":{"name":"karpet","walkable":true,"rug":true},"rak":{"name":"rak buku","emoji":"📚"},"peti":{"name":"peti kayu","emoji":"📦"}},"objects":[{"kind":"mesin","r":0,"c":0,"w":2},{"kind":"tong","r":0,"c":2},{"kind":"kardus","r":1,"c":3},{"kind":"kayu","r":2,"c":0},{"kind":"perkakas","r":3,"c":1},{"kind":"kolam","r":0,"c":5,"w":2},{"kind":"pohon","r":2,"c":7},{"kind":"bangku","r":3,"c":6},{"kind":"pelampung","r":1,"c":7},{"kind":"meja","r":2,"c":2,"w":2},{"kind":"kursi","r":3,"c":3},{"kind":"lemari","r":4,"c":2},{"kind":"arsip","r":5,"c":5},{"kind":"karpet","r":4,"c":4,"w":2},{"kind":"rak","r":5,"c":3},{"kind":"peti","r":7,"c":0},{"kind":"tong","r":5,"c":0},{"kind":"kardus","r":6,"c":7}],"people":[{"id":"parjo","name":"Pak Parjo","role":"sopir truk","avatar":"👨‍🌾","color":"#b7a27a","clue":[{"t":"beside","v":"pohon"}],"story":{"rahasia":"sopir truk yang mengangkut lebih dari batas.","alibi":"mengecek truk.","pengecoh":null}},{"id":"ujang","name":"Ujang","role":"pengawas tambang","avatar":"🧑‍🔧","color":"#8fd18b","clue":[{"t":"row","v":3}],"story":{"rahasia":"pengawas yang menutup mata.","alibi":"mencatat muatan.","pengecoh":null}},{"id":"darto","name":"Pak Darto","role":"pekerja lama","avatar":"👨‍🌾","color":"#8fc97a","clue":[{"t":"row","v":0}],"story":{"rahasia":"pekerja lama yang akan melapor.","alibi":"mengisi bahan bakar.","pengecoh":null}},{"id":"herman","name":"Om Herman","role":"pembeli pasir","avatar":"🤵","color":"#9aa5b5","clue":[{"t":"beside","v":"lemari"}],"story":{"rahasia":"pembeli besar yang membayar tunai.","alibi":"menghitung uang.","pengecoh":null}},{"id":"sinta","name":"Sinta","role":"pegawai kecamatan","avatar":"👩","color":"#f29ac4","clue":[{"t":"beside","v":"kardus"}],"story":{"rahasia":"pegawai kecamatan yang menandatangani izin.","alibi":"memeriksa dokumen.","pengecoh":"menolak ditanya soal tanda tangan."}},{"id":"joko","name":"Pak Joko","role":"petugas keamanan","avatar":"👨‍🦲","color":"#e5c55a","clue":[{"t":"room","v":"J"}],"story":{"rahasia":"petugas keamanan yang dibayar diam.","alibi":"berjaga di gerbang.","pengecoh":null}},{"id":"rio","name":"Rio","role":"wartawan","avatar":"🧑‍🎤","color":"#b79ce6","clue":[{"t":"col","v":3}],"story":{"rahasia":"wartawan yang memotret tambang.","alibi":"memotret sungai.","pengecoh":null}},{"id":"galih","name":"Galih","role":"mandor tambang","avatar":"🧑","color":"#8fd18b","victim":true}]},
  {"id":"surat-suara-kantor-desa","title":"Surat Suara di Kantor Desa","location":"Kantor Desa","intro":"Tuan Tan ditemukan tak bernyawa saat penghitungan suara malam hari, dan tujuh orang lain masih berada di sana.","story":{"nada":"campuran","latar":"kantor desa saat penghitungan suara malam hari.","motif":"surat suara dan janji proyek."},"rooms":["RRRRBBBB","RRRRBBBB","RRRRBBBB","RRRRBBBB","AAALLLLL","AAALLLLL","AAALLLLL","AAALLLLL"],"roomInfo":{"R":{"name":"Ruang Hitung","floor":"tiles"},"B":{"name":"Balai Warga","floor":"lightwood"},"A":{"name":"Ruang Arsip","floor":"darkwood"},"L":{"name":"Lobi Desa","floor":"parquet"}},"kinds":{"meja":{"name":"meja makan","emoji":"🍽️"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"peti":{"name":"peti kayu","emoji":"📦"},"lampu":{"name":"lampu hias","emoji":"💡"},"bangku":{"name":"bangku","emoji":"🪑","walkable":true,"seat":true},"etalase":{"name":"etalase kue","emoji":"🍰"},"tikar":{"name":"tikar jemur","walkable":true,"rug":true},"tanaman":{"name":"tanaman","emoji":"🪴"},"sofa":{"name":"sofa","emoji":"🛋️"},"lemari":{"name":"lemari","emoji":"🗄️"},"arsip":{"name":"lemari arsip","emoji":"🗄️"},"rak":{"name":"rak buku","emoji":"📚"},"kardus":{"name":"tumpukan kardus","emoji":"📦"},"jam":{"name":"jam antik","emoji":"🕰️"}},"objects":[{"kind":"meja","r":0,"c":1,"w":2},{"kind":"kursi","r":1,"c":0},{"kind":"peti","r":2,"c":3},{"kind":"kursi","r":3,"c":2},{"kind":"lampu","r":0,"c":3},{"kind":"bangku","r":0,"c":6},{"kind":"etalase","r":1,"c":7},{"kind":"tikar","r":3,"c":5},{"kind":"tanaman","r":3,"c":7},{"kind":"sofa","r":1,"c":4,"w":2},{"kind":"lemari","r":4,"c":0},{"kind":"arsip","r":5,"c":1},{"kind":"rak","r":6,"c":2},{"kind":"arsip","r":7,"c":0},{"kind":"kardus","r":7,"c":2},{"kind":"meja","r":5,"c":5,"w":2},{"kind":"tanaman","r":6,"c":7},{"kind":"kursi","r":4,"c":6},{"kind":"jam","r":7,"c":4}],"people":[{"id":"ratna","name":"Bu Ratna","role":"calon lurah","avatar":"👩‍🦳","color":"#f2c14e","clue":[{"t":"col","v":5}],"story":{"rahasia":"calon lurah yang menjanjikan proyek.","alibi":"menunggu hasil.","pengecoh":null}},{"id":"wiranto","name":"Pak Wiranto","role":"calon lurah saingan","avatar":"👨‍🦳","color":"#bdb5ab","clue":[{"t":"beside","v":"kardus"}],"story":{"rahasia":"calon lurah saingan yang menyiapkan protes.","alibi":"berbincang dengan warga.","pengecoh":null}},{"id":"sekar","name":"Sekar","role":"saksi","avatar":"👩‍🎨","color":"#f29ac4","clue":[{"t":"room","v":"R"}],"story":{"rahasia":"saksi yang mencatat jumlah suara berbeda.","alibi":"mencatat hitungan.","pengecoh":null}},{"id":"sumi","name":"Mbok Sumi","role":"warga","avatar":"👩‍🍳","color":"#f39b7f","clue":[{"t":"row","v":3}],"story":{"rahasia":"warga yang memilih dua kali.","alibi":"membagikan makanan.","pengecoh":null}},{"id":"darmo","name":"Ki Darmo","role":"petugas","avatar":"🧓","color":"#e5c55a","clue":[{"t":"beside","v":"lemari"}],"story":{"rahasia":"petugas yang menukar kotak suara.","alibi":"menjaga kotak suara.","pengecoh":"bajunya basah."}},{"id":"ayu","name":"Ayu","role":"sekretaris","avatar":"💁‍♀️","color":"#f29ac4","clue":[{"t":"on","v":"bangku"}],"story":{"rahasia":"sekretaris yang menyimpan daftar pemilih.","alibi":"menyusun daftar.","pengecoh":null}},{"id":"kevin","name":"Kevin","role":"pengusaha","avatar":"🧑‍🎤","color":"#c69be8","clue":[{"t":"col","v":2}],"story":{"rahasia":"pengusaha yang membiayai kampanye.","alibi":"menyumbang konsumsi.","pengecoh":null}},{"id":"tuantan","name":"Tuan Tan","role":"ketua panitia pemilihan lurah","avatar":"👴","color":"#e5c55a","victim":true}]},
  {"id":"kontes-kucing-se-kecamatan","title":"Kontes Kucing Se-Kecamatan","location":"Balai Kecamatan","intro":"Bu Ratna ditemukan tak bernyawa di tengah kontes kucing, dan tujuh orang lain masih berada di sana.","story":{"nada":"komedi","latar":"kontes kucing di balai kecamatan, bulu dan pita berhamburan.","motif":"kucing juara dan hadiah uang."},"rooms":["AAAAPPPP","AAAAPPPP","AAAARRRR","AAAARRRR","TTTTRRRR","TTTTRRRR","TTTTTTTT","TTTTTTTT"],"roomInfo":{"A":{"name":"Aula Kontes","floor":"parquet"},"P":{"name":"Panggung Juri","floor":"marble"},"R":{"name":"Ruang Peserta","floor":"lilac"},"T":{"name":"Teras Pendaftaran","floor":"deck"}},"kinds":{"kandang":{"name":"kandang ayam","emoji":"🐓"},"bangku":{"name":"bangku","emoji":"🪑","walkable":true,"seat":true},"lampu":{"name":"lampu hias","emoji":"💡"},"meja":{"name":"meja makan","emoji":"🍽️"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"tikar":{"name":"tikar jemur","walkable":true,"rug":true},"kardus":{"name":"tumpukan kardus","emoji":"📦"},"pot":{"name":"pot bunga","emoji":"🪴"},"tanaman":{"name":"tanaman","emoji":"🪴"},"koper":{"name":"koper","emoji":"🧳"}},"objects":[{"kind":"kandang","r":0,"c":0},{"kind":"kandang","r":0,"c":2},{"kind":"kandang","r":2,"c":1},{"kind":"bangku","r":3,"c":3},{"kind":"lampu","r":1,"c":3},{"kind":"meja","r":0,"c":5,"w":2},{"kind":"kursi","r":1,"c":7},{"kind":"lampu","r":0,"c":7},{"kind":"tikar","r":2,"c":5,"w":2},{"kind":"kardus","r":3,"c":6},{"kind":"pot","r":2,"c":7},{"kind":"tanaman","r":5,"c":7},{"kind":"kursi","r":4,"c":4},{"kind":"koper","r":5,"c":5},{"kind":"pot","r":4,"c":0},{"kind":"meja","r":6,"c":1,"w":2},{"kind":"kursi","r":7,"c":3},{"kind":"tanaman","r":7,"c":0},{"kind":"kardus","r":6,"c":6}],"people":[{"id":"sumi","name":"Mbok Sumi","role":"peserta kontes","avatar":"👩‍🍳","color":"#f39b7f","clue":[{"t":"col","v":1}],"story":{"rahasia":"memberi kucing makanan khusus.","alibi":"menyisir kucing.","pengecoh":null}},{"id":"laras","name":"Laras","role":"peserta kontes","avatar":"👩‍🍳","color":"#f2a96b","clue":[{"t":"beside","v":"pot"}],"story":{"rahasia":"kucingnya sebenarnya dipinjam.","alibi":"menggendong kucing.","pengecoh":null}},{"id":"bima","name":"Bima","role":"juri","avatar":"🧑‍🎨","color":"#8fd18b","clue":[{"t":"room","v":"R"}],"story":{"rahasia":"juri yang mengenal salah satu peserta.","alibi":"menilai kucing.","pengecoh":null}},{"id":"hendra","name":"Pak Hendra","role":"sponsor","avatar":"👨‍💼","color":"#7fa7e6","clue":[{"t":"beside","v":"tanaman"}],"story":{"rahasia":"sponsor yang ingin kucingnya menang.","alibi":"menyerahkan hadiah.","pengecoh":null}},{"id":"joko","name":"Pak Joko","role":"penjaga","avatar":"👨‍🦲","color":"#e5c55a","clue":[{"t":"col","v":7}],"story":{"rahasia":"penjaga yang menemukan kucing lepas dan diam.","alibi":"menjaga pintu.","pengecoh":"cakar di lengannya."}},{"id":"tini","name":"Bu Tini","role":"panitia pendaftaran","avatar":"👩‍🍳","color":"#f2a96b","clue":[{"t":"row","v":0}],"story":{"rahasia":"pernah mendaftarkan kucing tetangga.","alibi":"mengisi formulir.","pengecoh":null}},{"id":"ratih","name":"Ratih","role":"pemilik kucing juara tahun lalu","avatar":"👩","color":"#c69be8","clue":[{"t":"on","v":"kursi"}],"story":{"rahasia":"pemilik kucing juara tahun lalu.","alibi":"memberi tepuk tangan.","pengecoh":null}},{"id":"ratna","name":"Bu Ratna","role":"ketua panitia kontes","avatar":"👩‍🦳","color":"#f2c14e","victim":true}]},
  {"id":"warung-kopi-cak-sidik","title":"Gelas Pecah di Warung Kopi","location":"Warung Kopi Cak Sidik","intro":"Cak Sidik, pemilik warung, ditemukan tak bernyawa di antara gelas yang pecah. Lima orang lain masih ada di warung.","story":{"nada":"komedi","latar":"warung kopi ramai sebelum subuh, bau gorengan dan radio yang tak pernah mati.","motif":"resep kopi rahasia yang hendak dijual."},"rooms":["WWWWDD","WWWWDD","WWWGGG","TTTGGG","TTTGGG","TTTTTT"],"roomInfo":{"W":{"name":"Ruang Warung","floor":"parquet"},"D":{"name":"Dapur","floor":"tiles"},"G":{"name":"Gudang","floor":"concrete"},"T":{"name":"Teras","floor":"deck"}},"kinds":{"meja":{"name":"meja makan","emoji":"🍽️"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"lampu":{"name":"lampu hias","emoji":"💡"},"kompor":{"name":"kompor","emoji":"🍳"},"wastafel":{"name":"wastafel","emoji":"🚰"},"kardus":{"name":"tumpukan kardus","emoji":"📦"},"lemari":{"name":"lemari","emoji":"🗄️"},"tanaman":{"name":"tanaman","emoji":"🪴"},"tikar":{"name":"tikar","walkable":true,"rug":true},"bangku":{"name":"bangku","emoji":"🪑","walkable":true,"seat":true},"radio":{"name":"radio tua","emoji":"📻"}},"objects":[{"kind":"meja","r":0,"c":0,"w":2},{"kind":"kursi","r":1,"c":0},{"kind":"radio","r":0,"c":3},{"kind":"lampu","r":1,"c":3},{"kind":"kompor","r":0,"c":4},{"kind":"wastafel","r":0,"c":5},{"kind":"kardus","r":2,"c":3},{"kind":"lemari","r":2,"c":5},{"kind":"kardus","r":4,"c":3},{"kind":"tikar","r":3,"c":0,"w":2,"color":"#b5523b"},{"kind":"bangku","r":4,"c":1},{"kind":"tanaman","r":5,"c":4},{"kind":"tanaman","r":3,"c":2}],"people":[{"id":"yati","name":"Bu Yati","role":"penjual gorengan","avatar":"👩‍🍳","color":"#f2c14e","clue":[{"t":"room","v":"G"},{"t":"row","v":4}],"story":{"rahasia":"menjual gorengan di warung tanpa izin Cak Sidik.","alibi":"menggoreng pisang di dapur.","pengecoh":null}},{"id":"rahmat","name":"Pak Rahmat","role":"tukang ojek","avatar":"👨‍🦲","color":"#8fc97a","clue":[{"t":"beside","v":"radio"}],"story":{"rahasia":"berutang kopi berbulan-bulan.","alibi":"menunggu penumpang di teras.","pengecoh":null}},{"id":"wulan","name":"Mbak Wulan","role":"mahasiswi","avatar":"👩","color":"#f29ac4","clue":[{"t":"beside","v":"lemari"}],"story":{"rahasia":"mengerjakan tugas sambil menumpang listrik.","alibi":"mengetik skripsi di pojok warung.","pengecoh":null}},{"id":"slamet","name":"Pak Slamet","role":"guru pensiunan","avatar":"🧓","color":"#7fa7e6","clue":[{"t":"on","v":"kursi"}],"story":{"rahasia":"pernah menegur Cak Sidik soal timbangan gula.","alibi":"membaca koran dekat radio.","pengecoh":null}},{"id":"dimas","name":"Dimas","role":"kurir","avatar":"🧑","color":"#f39b7f","clue":[{"t":"row","v":5}],"story":{"rahasia":"mengantar paket yang isinya biji kopi.","alibi":"menunggu tanda tangan di teras.","pengecoh":"topinya basah kuyup."}},{"id":"sidik","name":"Cak Sidik","role":"korban","avatar":"🧔","color":"#bdb5ab","victim":true}]},
  {"id":"rumah-baca-bu-lastri","title":"Buku Terakhir di Rumah Baca","location":"Rumah Baca Lestari","intro":"Bu Lastri, penjaga rumah baca, ditemukan tak bernyawa di dekat rak. Lima orang lain masih berada di sana.","story":{"nada":"campuran","latar":"rumah baca kampung dengan rak penuh buku sumbangan.","motif":"buku langka yang hilang dari rak."},"rooms":["RRRRBB","RRRRBB","RRRRBB","TTTSSS","TTTSSS","TTTSSS"],"roomInfo":{"R":{"name":"Ruang Baca","floor":"lightwood"},"B":{"name":"Gudang Buku","floor":"concrete"},"T":{"name":"Teras","floor":"deck"},"S":{"name":"Pojok Anak","floor":"lilac"}},"kinds":{"rak":{"name":"rak buku","emoji":"📚"},"mejatulis":{"name":"meja tulis","emoji":"✒️"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"sofa":{"name":"sofa","emoji":"🛋️"},"karpet":{"name":"karpet","walkable":true,"rug":true},"tanaman":{"name":"tanaman","emoji":"🪴"},"kardus":{"name":"tumpukan kardus","emoji":"📦"},"lampu":{"name":"lampu hias","emoji":"💡"},"globe":{"name":"globe","emoji":"🌐"},"lemari":{"name":"lemari","emoji":"🗄️"}},"objects":[{"kind":"rak","r":0,"c":0,"h":2},{"kind":"rak","r":0,"c":2,"w":2},{"kind":"mejatulis","r":2,"c":1,"w":2},{"kind":"kursi","r":2,"c":3},{"kind":"lampu","r":1,"c":3},{"kind":"kardus","r":0,"c":4},{"kind":"kardus","r":0,"c":5},{"kind":"lemari","r":2,"c":5},{"kind":"tanaman","r":3,"c":0},{"kind":"sofa","r":5,"c":0,"w":2},{"kind":"karpet","r":3,"c":1,"w":2,"color":"#2f6f73"},{"kind":"globe","r":3,"c":4},{"kind":"rak","r":4,"c":5},{"kind":"karpet","r":4,"c":3,"w":2,"color":"#7a4f9a"}],"people":[{"id":"karto","name":"Pak Karto","role":"sopir pustaka keliling","avatar":"👨‍🌾","color":"#f2c14e","clue":[{"t":"row","v":3}],"story":{"rahasia":"menemukan buku langka lebih dulu dan menyimpannya.","alibi":"membongkar kardus di gudang.","pengecoh":null}},{"id":"nana","name":"Nana","role":"relawan remaja","avatar":"👩","color":"#8fc97a","clue":[{"t":"room","v":"R"},{"t":"row","v":2}],"story":{"rahasia":"takut ketahuan salah mencatat peminjaman.","alibi":"membacakan dongeng untuk anak-anak.","pengecoh":null}},{"id":"bambang","name":"Pak Bambang","role":"donatur","avatar":"👨‍💼","color":"#f29ac4","clue":[{"t":"beside","v":"lemari"}],"story":{"rahasia":"menyumbang buku bekas yang sebenarnya rusak.","alibi":"mengobrol di teras.","pengecoh":null}},{"id":"sekar","name":"Ibu Sekar","role":"guru SD","avatar":"👩‍🦳","color":"#7fa7e6","clue":[{"t":"beside","v":"sofa"}],"story":{"rahasia":"ingin memindahkan rumah baca ke sekolah.","alibi":"memilih buku di rak.","pengecoh":null}},{"id":"fajar","name":"Fajar","role":"mahasiswa","avatar":"🧑‍🎨","color":"#f39b7f","clue":[{"t":"room","v":"R"}],"story":{"rahasia":"meminjam buku langka tanpa mencatat.","alibi":"duduk menyalin di meja tulis.","pengecoh":"tasnya penuh buku."}},{"id":"lastri","name":"Bu Lastri","role":"korban","avatar":"👩‍🦳","color":"#bdb5ab","victim":true}]},
  {"id":"homestay-kabut-dieng","title":"Sunyi di Homestay Dieng","location":"Homestay Kabut, Dieng","intro":"Pagi berkabut, Pak Anwar pemilik homestay ditemukan tak bernyawa. Enam orang lain terjebak kabut tebal di dalam homestay.","story":{"nada":"dark","latar":"homestay di dataran tinggi, kabut menutup jalan turun.","motif":"sertifikat tanah homestay yang diperebutkan."},"rooms":["LLLLDDD","LLLLDDD","LLLLKKK","TTTGGKK","TTTGGKK","TTTGGPP","TTTGGPP"],"roomInfo":{"L":{"name":"Ruang Tamu","floor":"parquet"},"D":{"name":"Dapur","floor":"tiles"},"K":{"name":"Kamar Tamu","floor":"lilac"},"T":{"name":"Teras Depan","floor":"deck"},"G":{"name":"Gudang Kayu","floor":"darkwood"},"P":{"name":"Kamar Mandi","floor":"pooltile"}},"kinds":{"sofa":{"name":"sofa","emoji":"🛋️"},"meja":{"name":"meja makan","emoji":"🍽️"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"lampu":{"name":"lampu hias","emoji":"💡"},"tungku":{"name":"tungku","emoji":"🔥"},"wastafel":{"name":"wastafel","emoji":"🚰"},"lemari":{"name":"lemari","emoji":"🗄️"},"kasur":{"name":"kasur","emoji":"🛏️"},"tanaman":{"name":"tanaman","emoji":"🪴"},"tikar":{"name":"tikar","walkable":true,"rug":true},"kardus":{"name":"tumpukan kardus","emoji":"📦"},"kayu":{"name":"kayu bakar","emoji":"🪵"},"bangku":{"name":"bangku","emoji":"🪑","walkable":true,"seat":true},"tong":{"name":"tong air","emoji":"🛢️"}},"objects":[{"kind":"sofa","r":0,"c":0,"w":2},{"kind":"lampu","r":0,"c":3},{"kind":"tikar","r":1,"c":1,"w":2,"color":"#b5523b"},{"kind":"tungku","r":0,"c":4},{"kind":"wastafel","r":0,"c":6},{"kind":"meja","r":1,"c":4,"w":2},{"kind":"kursi","r":2,"c":3},{"kind":"lemari","r":2,"c":6},{"kind":"kasur","r":3,"c":5,"w":2},{"kind":"tanaman","r":4,"c":5},{"kind":"bangku","r":3,"c":0},{"kind":"tanaman","r":4,"c":0},{"kind":"kursi","r":5,"c":1},{"kind":"lampu","r":6,"c":0},{"kind":"kardus","r":3,"c":3},{"kind":"kayu","r":5,"c":4,"h":2},{"kind":"wastafel","r":5,"c":5},{"kind":"tong","r":6,"c":6}],"people":[{"id":"tuti","name":"Bu Tuti","role":"penjaga dapur","avatar":"👩‍🍳","color":"#f2c14e","clue":[{"t":"room","v":"D"},{"t":"beside","v":"tungku"}],"story":{"rahasia":"pernah dipecat lalu dipanggil kembali.","alibi":"menanak nasi di dapur.","pengecoh":null}},{"id":"rangga","name":"Rangga","role":"pemandu pendakian","avatar":"🧑","color":"#8fc97a","clue":[{"t":"beside","v":"tanaman"}],"story":{"rahasia":"menggelapkan uang sewa tenda.","alibi":"mengecek tali di teras.","pengecoh":null}},{"id":"dian","name":"Mbak Dian","role":"fotografer","avatar":"👩","color":"#f29ac4","clue":[{"t":"room","v":"L"}],"story":{"rahasia":"memotret dokumen yang tidak seharusnya.","alibi":"mengatur kamera dekat jendela.","pengecoh":"kameranya penuh foto kamar Pak Anwar."}},{"id":"suhadi","name":"Pak Suhadi","role":"petani kentang","avatar":"👨‍🌾","color":"#7fa7e6","clue":[{"t":"room","v":"D"}],"story":{"rahasia":"menjual tanah ke Pak Anwar dengan harga murah.","alibi":"menghangatkan diri di tungku.","pengecoh":null}},{"id":"lina","name":"Lina","role":"tamu dari kota","avatar":"👩‍🦳","color":"#f39b7f","clue":[{"t":"beside","v":"lampu"}],"story":{"rahasia":"mengaku wartawan padahal bukan.","alibi":"menulis catatan di sofa.","pengecoh":null}},{"id":"edi","name":"Pak Edi","role":"tukang kayu","avatar":"👨‍🦲","color":"#b79ce6","clue":[{"t":"row","v":6}],"story":{"rahasia":"dibayar setengah untuk perbaikan atap.","alibi":"menumpuk kayu di gudang.","pengecoh":null}},{"id":"anwar","name":"Pak Anwar","role":"korban","avatar":"🧓","color":"#bdb5ab","victim":true}]},
  {"id":"layangan-putus-balai-desa","title":"Layangan Putus di Balai Desa","location":"Balai Desa Sukamaju","intro":"Pak Wardoyo, juri lomba layangan, ditemukan tak bernyawa di balai desa. Enam orang lain ada di sekitar balai.","story":{"nada":"komedi","latar":"lomba layangan tahunan, benang gelasan dan sorak anak-anak.","motif":"hadiah juara yang dinilai tidak adil."},"rooms":["AAAAPPP","AAAAPPP","AAAAPPP","AAAAGGG","TTTTGGG","TTTTGGG","TTTTTTT"],"roomInfo":{"A":{"name":"Aula Balai","floor":"parquet"},"P":{"name":"Panggung Lomba","floor":"marble"},"G":{"name":"Gudang Layangan","floor":"concrete"},"T":{"name":"Teras Balai","floor":"deck"}},"kinds":{"meja":{"name":"meja makan","emoji":"🍽️"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"bangku":{"name":"bangku","emoji":"🪑","walkable":true,"seat":true},"lampu":{"name":"lampu hias","emoji":"💡"},"piala":{"name":"piala","emoji":"🏆"},"speaker":{"name":"pengeras suara","emoji":"🔊"},"mikrofon":{"name":"mikrofon","emoji":"🎤"},"tikar":{"name":"tikar","walkable":true,"rug":true},"layangan":{"name":"layangan","emoji":"🪁"},"kardus":{"name":"tumpukan kardus","emoji":"📦"},"tong":{"name":"tong air","emoji":"🛢️"},"tanaman":{"name":"tanaman","emoji":"🪴"},"pot":{"name":"pot bunga","emoji":"🪴"}},"objects":[{"kind":"meja","r":0,"c":0,"w":2},{"kind":"kursi","r":1,"c":0},{"kind":"bangku","r":1,"c":2},{"kind":"piala","r":0,"c":3},{"kind":"lampu","r":3,"c":3},{"kind":"speaker","r":0,"c":4},{"kind":"mikrofon","r":1,"c":6},{"kind":"tikar","r":2,"c":4,"w":3,"color":"#2f6f73"},{"kind":"layangan","r":3,"c":4},{"kind":"layangan","r":3,"c":6},{"kind":"kardus","r":4,"c":5},{"kind":"tong","r":4,"c":4},{"kind":"kardus","r":5,"c":6},{"kind":"bangku","r":4,"c":0},{"kind":"tanaman","r":5,"c":0},{"kind":"kursi","r":5,"c":2},{"kind":"pot","r":6,"c":3},{"kind":"lampu","r":6,"c":6}],"people":[{"id":"endang","name":"Bu Endang","role":"penjual es","avatar":"👩‍🍳","color":"#f2c14e","clue":[{"t":"col","v":1}],"story":{"rahasia":"menaikkan harga es saat lomba.","alibi":"melayani pembeli di teras.","pengecoh":null}},{"id":"joni","name":"Joni","role":"peserta lomba","avatar":"🧑","color":"#8fc97a","clue":[{"t":"beside","v":"piala"}],"story":{"rahasia":"layangannya dibuat dengan benang terlarang.","alibi":"merapikan layangan di gudang.","pengecoh":"tangannya tergores benang."}},{"id":"kasim","name":"Pak Kasim","role":"ketua RT","avatar":"👨‍💼","color":"#f29ac4","clue":[{"t":"beside","v":"tong"}],"story":{"rahasia":"menunda pembayaran hadiah.","alibi":"memberi sambutan di panggung.","pengecoh":null}},{"id":"rina","name":"Rina","role":"pembawa acara","avatar":"👩","color":"#7fa7e6","clue":[{"t":"room","v":"P"}],"story":{"rahasia":"salah menyebut nama juara tahun lalu.","alibi":"mengetes pengeras suara.","pengecoh":null}},{"id":"bayu","name":"Bayu","role":"peserta lomba","avatar":"🧑‍🎨","color":"#f39b7f","clue":[{"t":"beside","v":"lampu"}],"story":{"rahasia":"pernah dikalahkan Pak Wardoyo dengan nilai tipis.","alibi":"menunggu giliran di aula.","pengecoh":null}},{"id":"tarno","name":"Mbah Tarno","role":"pembuat layangan","avatar":"🧓","color":"#b79ce6","clue":[{"t":"room","v":"A"},{"t":"beside","v":"lampu"}],"story":{"rahasia":"tidak diundang jadi juri.","alibi":"duduk menonton lomba.","pengecoh":null}},{"id":"wardoyo","name":"Pak Wardoyo","role":"korban","avatar":"👨‍🦲","color":"#bdb5ab","victim":true}]},
  {"id":"bunga-layu-pameran-tanaman","title":"Bunga Layu di Pameran Tanaman","location":"Pameran Tanaman Hias Griya Asri","intro":"Bu Dewi, ketua klub tanaman hias, ditemukan tak bernyawa di pameran. Enam orang lain masih ada di sana.","story":{"nada":"campuran","latar":"pameran tanaman hias akhir pekan, aroma tanah basah di mana-mana.","motif":"anggrek langka yang diklaim dua orang."},"rooms":["KKKKPPP","KKKKPPP","KKKKPPP","GGGGGPP","GGGGGPP","TTTUUUU","TTTUUUU"],"roomInfo":{"K":{"name":"Rumah Kaca","floor":"grass"},"P":{"name":"Ruang Pamer","floor":"marble"},"G":{"name":"Taman","floor":"grass2"},"T":{"name":"Teras","floor":"deck"},"U":{"name":"Gudang Pupuk","floor":"concrete"}},"kinds":{"pot":{"name":"pot bunga","emoji":"🪴"},"tanaman":{"name":"tanaman","emoji":"🪴"},"meja":{"name":"meja makan","emoji":"🍽️"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"bangku":{"name":"bangku","emoji":"🪑","walkable":true,"seat":true},"lampu":{"name":"lampu hias","emoji":"💡"},"tong":{"name":"tong air","emoji":"🛢️"},"kardus":{"name":"tumpukan kardus","emoji":"📦"},"rak":{"name":"rak buku","emoji":"📚"},"piala":{"name":"piala","emoji":"🏆"},"karpet":{"name":"karpet","walkable":true,"rug":true},"keranjang":{"name":"keranjang buah","emoji":"🧺"},"kendi":{"name":"kendi","emoji":"🫖"}},"objects":[{"kind":"pot","r":0,"c":0},{"kind":"pot","r":0,"c":1},{"kind":"meja","r":1,"c":0,"w":2},{"kind":"tanaman","r":2,"c":3},{"kind":"lampu","r":0,"c":3},{"kind":"piala","r":0,"c":4},{"kind":"rak","r":0,"c":6,"h":2},{"kind":"karpet","r":2,"c":4,"w":2,"color":"#7a4f9a"},{"kind":"kursi","r":1,"c":5},{"kind":"pot","r":3,"c":0},{"kind":"bangku","r":4,"c":1},{"kind":"tanaman","r":4,"c":4},{"kind":"keranjang","r":3,"c":5},{"kind":"kendi","r":4,"c":6},{"kind":"bangku","r":5,"c":0},{"kind":"tanaman","r":6,"c":0},{"kind":"tong","r":5,"c":3},{"kind":"kardus","r":5,"c":4,"w":2},{"kind":"kardus","r":6,"c":6},{"kind":"kursi","r":6,"c":2}],"people":[{"id":"hadi","name":"Pak Hadi","role":"penjual pupuk","avatar":"👨‍🌾","color":"#f2c14e","clue":[{"t":"col","v":6}],"story":{"rahasia":"pupuknya diduga merusak anggrek.","alibi":"mengangkat karung di gudang.","pengecoh":null}},{"id":"mira","name":"Mira","role":"peserta lomba","avatar":"👩","color":"#8fc97a","clue":[{"t":"room","v":"K"},{"t":"col","v":0}],"story":{"rahasia":"mencuri stek anggrek tetangga.","alibi":"menata pot di taman.","pengecoh":null}},{"id":"tono","name":"Pak Tono","role":"juri","avatar":"👨‍💼","color":"#f29ac4","clue":[{"t":"beside","v":"kardus"}],"story":{"rahasia":"menerima titipan dari salah satu peserta.","alibi":"mencatat nilai di ruang pamer.","pengecoh":null}},{"id":"ayu","name":"Ayu","role":"pelajar magang","avatar":"🧑","color":"#7fa7e6","clue":[{"t":"beside","v":"piala"}],"story":{"rahasia":"tidak sengaja menyiram anggrek dengan pemutih.","alibi":"menyiram tanaman di rumah kaca.","pengecoh":"bajunya berbau kaporit."}},{"id":"reza","name":"Reza","role":"pemilik kios","avatar":"🧑‍🎨","color":"#f39b7f","clue":[{"t":"beside","v":"pot"}],"story":{"rahasia":"berutang pada Bu Dewi.","alibi":"menjaga kios di teras.","pengecoh":null}},{"id":"nining","name":"Bu Nining","role":"bendahara klub","avatar":"👩‍🦳","color":"#b79ce6","clue":[{"t":"beside","v":"meja"}],"story":{"rahasia":"uang kas klub tidak cocok.","alibi":"menghitung kas di ruang pamer.","pengecoh":null}},{"id":"dewi","name":"Bu Dewi","role":"korban","avatar":"👩‍🦳","color":"#bdb5ab","victim":true}]},
  {"id":"lonceng-pabrik-gula","title":"Lonceng Tengah Malam di Pabrik Gula","location":"Museum Pabrik Gula Lama","intro":"Pak Suryo, kepala museum, ditemukan tak bernyawa saat lonceng berdentang. Enam orang lain masih berada di dalam museum.","story":{"nada":"dark","latar":"pabrik gula tua yang jadi museum, mesin-mesin besar berkarat di kegelapan.","motif":"arsip lama yang bisa mengubah kepemilikan tanah museum."},"rooms":["AAAAAKK","AAAAAKK","AAAAAKK","RRRGGGG","RRRGGGG","RRRGGGG","SSSSTTT"],"roomInfo":{"A":{"name":"Aula Mesin","floor":"grate"},"K":{"name":"Kantor Lama","floor":"darkwood"},"R":{"name":"Ruang Arsip","floor":"lightwood"},"G":{"name":"Gudang Karung","floor":"concrete"},"S":{"name":"Serambi","floor":"deck"},"T":{"name":"Ruang Ketel","floor":"darktile"}},"kinds":{"mesin":{"name":"mesin giling","emoji":"⚙️"},"tong":{"name":"tong air","emoji":"🛢️"},"lampu":{"name":"lampu hias","emoji":"💡"},"mejatulis":{"name":"meja tulis","emoji":"✒️"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"buku":{"name":"tumpukan arsip","emoji":"🗂️"},"rak":{"name":"rak buku","emoji":"📚"},"karung":{"name":"karung rempah","emoji":"🌶️"},"kardus":{"name":"tumpukan kardus","emoji":"📦"},"timbangan":{"name":"timbangan","emoji":"⚖️"},"bangku":{"name":"bangku","emoji":"🪑","walkable":true,"seat":true},"tanaman":{"name":"tanaman","emoji":"🪴"},"karpet":{"name":"karpet","walkable":true,"rug":true}},"objects":[{"kind":"mesin","r":0,"c":0,"w":2,"h":2},{"kind":"mesin","r":0,"c":3,"h":2},{"kind":"tong","r":2,"c":2},{"kind":"lampu","r":2,"c":4},{"kind":"mejatulis","r":0,"c":5,"w":2},{"kind":"kursi","r":2,"c":6},{"kind":"buku","r":3,"c":0,"h":2},{"kind":"rak","r":5,"c":0},{"kind":"mejatulis","r":3,"c":2},{"kind":"kursi","r":4,"c":1},{"kind":"karung","r":3,"c":3,"w":2},{"kind":"karung","r":5,"c":6},{"kind":"kardus","r":4,"c":5},{"kind":"timbangan","r":3,"c":6},{"kind":"tong","r":5,"c":4},{"kind":"bangku","r":6,"c":0},{"kind":"tanaman","r":6,"c":3},{"kind":"tong","r":6,"c":4},{"kind":"lampu","r":6,"c":6}],"people":[{"id":"retno","name":"Bu Retno","role":"arsiparis","avatar":"👩‍🦳","color":"#f2c14e","clue":[{"t":"beside","v":"tong"}],"story":{"rahasia":"menyalin arsip tanah tanpa izin.","alibi":"merapikan berkas di ruang arsip.","pengecoh":null}},{"id":"darman","name":"Pak Darman","role":"penjaga malam","avatar":"👨‍🦲","color":"#8fc97a","clue":[{"t":"row","v":2}],"story":{"rahasia":"tertidur saat berjaga.","alibi":"berkeliling membawa senter.","pengecoh":"lampu senternya mati."}},{"id":"gita","name":"Gita","role":"peneliti sejarah","avatar":"👩","color":"#f29ac4","clue":[{"t":"room","v":"K"}],"story":{"rahasia":"menemukan surat yang disembunyikan.","alibi":"mencatat di antara mesin.","pengecoh":null}},{"id":"teguh","name":"Teguh","role":"teknisi","avatar":"🧑","color":"#7fa7e6","clue":[{"t":"room","v":"A"}],"story":{"rahasia":"memperbaiki mesin dengan suku cadang bekas.","alibi":"mengecek ketel di ruang ketel.","pengecoh":null}},{"id":"citra","name":"Mbak Citra","role":"pemandu wisata","avatar":"🧑‍🎤","color":"#f39b7f","clue":[{"t":"beside","v":"karung"}],"story":{"rahasia":"menjual tiket tur gelap tanpa izin.","alibi":"menunggu rombongan di serambi.","pengecoh":null}},{"id":"hardi","name":"Pak Hardi","role":"kolektor barang antik","avatar":"👨‍💼","color":"#b79ce6","clue":[{"t":"room","v":"R"},{"t":"col","v":2}],"story":{"rahasia":"ingin membeli lonceng pabrik.","alibi":"memeriksa karung di gudang.","pengecoh":null}},{"id":"suryo","name":"Pak Suryo","role":"korban","avatar":"🧓","color":"#bdb5ab","victim":true}]},
  {"id":"panggung-dangdut-hajatan","title":"Sumbang di Panggung Dangdut","location":"Hajatan Keluarga Pak Burhan","intro":"Bang Rojali, pembawa acara hajatan, ditemukan tak bernyawa sebelum lagu penutup. Tujuh orang lain masih ada di lokasi.","story":{"nada":"komedi","latar":"hajatan kampung dengan panggung dangdut, tenda besar, dan dapur yang riuh.","motif":"honor tampil yang tidak dibayarkan."},"rooms":["PPPPPPTT","PPPPPPTT","RRRTTTTT","RRRTTTTT","RRRTTTTT","DDDDTTTT","DDDDDDDD","DDDDDDDD"],"roomInfo":{"P":{"name":"Panggung","floor":"marble"},"T":{"name":"Tenda Tamu","floor":"lightwood"},"R":{"name":"Ruang Rias","floor":"lilac"},"D":{"name":"Dapur Hajatan","floor":"tiles"}},"kinds":{"speaker":{"name":"pengeras suara","emoji":"🔊"},"gendang":{"name":"gendang","emoji":"🥁"},"karpet":{"name":"karpet","walkable":true,"rug":true},"mikrofon":{"name":"mikrofon","emoji":"🎤"},"meja":{"name":"meja makan","emoji":"🍽️"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"lampu":{"name":"lampu hias","emoji":"💡"},"keranjang":{"name":"keranjang buah","emoji":"🧺"},"tanaman":{"name":"tanaman","emoji":"🪴"},"lemari":{"name":"lemari","emoji":"🗄️"},"cermin":{"name":"cermin rias","emoji":"🪞"},"koper":{"name":"koper","emoji":"🧳"},"kompor":{"name":"kompor","emoji":"🍳"},"wastafel":{"name":"wastafel","emoji":"🚰"},"tong":{"name":"tong air","emoji":"🛢️"},"kardus":{"name":"tumpukan kardus","emoji":"📦"},"tikar":{"name":"tikar","walkable":true,"rug":true}},"objects":[{"kind":"speaker","r":0,"c":0},{"kind":"speaker","r":0,"c":5},{"kind":"gendang","r":1,"c":1},{"kind":"karpet","r":0,"c":2,"w":2,"color":"#b5523b"},{"kind":"mikrofon","r":1,"c":4},{"kind":"meja","r":2,"c":4,"w":2},{"kind":"kursi","r":2,"c":3},{"kind":"kursi","r":3,"c":3},{"kind":"kursi","r":3,"c":6},{"kind":"lampu","r":2,"c":7},{"kind":"keranjang","r":4,"c":7},{"kind":"tanaman","r":1,"c":6},{"kind":"meja","r":4,"c":4,"w":2},{"kind":"lemari","r":2,"c":0},{"kind":"cermin","r":3,"c":0},{"kind":"koper","r":4,"c":2},{"kind":"kursi","r":3,"c":2},{"kind":"kompor","r":5,"c":0,"w":2},{"kind":"wastafel","r":5,"c":3},{"kind":"tong","r":6,"c":0},{"kind":"kardus","r":7,"c":0,"w":2},{"kind":"meja","r":6,"c":3,"w":2},{"kind":"kursi","r":6,"c":5},{"kind":"keranjang","r":7,"c":7},{"kind":"tikar","r":7,"c":4,"w":2,"color":"#2f6f73"},{"kind":"tanaman","r":5,"c":5}],"people":[{"id":"sari","name":"Mbak Sari","role":"penyanyi dangdut","avatar":"👩","color":"#f2c14e","clue":[{"t":"col","v":6}],"story":{"rahasia":"menaikkan honor dua kali lipat.","alibi":"berlatih di sisi panggung.","pengecoh":null}},{"id":"giman","name":"Pak Giman","role":"penabuh gendang","avatar":"👨‍🦲","color":"#8fc97a","clue":[{"t":"room","v":"T"},{"t":"beside","v":"tanaman"}],"story":{"rahasia":"dipecat dari grup lalu dipanggil lagi.","alibi":"menabuh gendang tes.","pengecoh":null}},{"id":"warsih","name":"Bu Warsih","role":"juru masak","avatar":"👩‍🍳","color":"#f29ac4","clue":[{"t":"beside","v":"lemari"}],"story":{"rahasia":"menyembunyikan lauk untuk keluarganya.","alibi":"mengaduk gulai di dapur.","pengecoh":null}},{"id":"dodi","name":"Dodi","role":"operator suara","avatar":"🧑","color":"#7fa7e6","clue":[{"t":"beside","v":"kardus"}],"story":{"rahasia":"pernah mematikan mikrofon Bang Rojali.","alibi":"mengatur kabel di tenda.","pengecoh":"tangannya berminyak pelumas."}},{"id":"yuni","name":"Bu Yuni","role":"tukang rias","avatar":"👩‍🦳","color":"#f39b7f","clue":[{"t":"room","v":"R"}],"story":{"rahasia":"berebut pelanggan dengan perias lain.","alibi":"merias penyanyi.","pengecoh":null}},{"id":"burhan","name":"Pak Burhan","role":"tuan rumah","avatar":"👨‍💼","color":"#b79ce6","clue":[{"t":"beside","v":"mikrofon"}],"story":{"rahasia":"menunda pembayaran semua vendor.","alibi":"menyambut tamu.","pengecoh":null}},{"id":"santi","name":"Santi","role":"pagar ayu","avatar":"🧑‍🎤","color":"#f2a96b","clue":[{"t":"room","v":"D"}],"story":{"rahasia":"memergoki sesuatu di belakang panggung.","alibi":"membawa nampan minuman.","pengecoh":null}},{"id":"rojali","name":"Bang Rojali","role":"korban","avatar":"🧔","color":"#bdb5ab","victim":true}]},
  {"id":"gudang-rempah-pelabuhan","title":"Aroma Terakhir di Gudang Rempah","location":"Gudang Rempah Pelabuhan Lama","intro":"Pak Salim, pedagang rempah, ditemukan tak bernyawa di antara karung cengkeh. Tujuh orang lain ada di gudang.","story":{"nada":"dark","latar":"gudang rempah di pelabuhan tua, bau cengkeh dan lada menyengat.","motif":"kontrak ekspor yang akan jatuh ke pihak lain."},"rooms":["KKKKDDDD","KKKKDDDD","KKKKDDDD","GGGWWDDD","GGGWWDDD","GGGWWLLL","GGGGGLLL","GGGGGLLL"],"roomInfo":{"K":{"name":"Kantor Dagang","floor":"darkwood"},"D":{"name":"Dermaga","floor":"deck"},"G":{"name":"Gudang Cengkeh","floor":"concrete"},"W":{"name":"Ruang Timbang","floor":"stone"},"L":{"name":"Gudang Lada","floor":"terracotta"}},"kinds":{"mejatulis":{"name":"meja tulis","emoji":"✒️"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"bangku":{"name":"bangku","emoji":"🪑","walkable":true,"seat":true},"lemari":{"name":"lemari","emoji":"🗄️"},"lampu":{"name":"lampu hias","emoji":"💡"},"buku":{"name":"tumpukan arsip","emoji":"🗂️"},"perahu":{"name":"perahu kecil","emoji":"🛶"},"tong":{"name":"tong air","emoji":"🛢️"},"kardus":{"name":"tumpukan kardus","emoji":"📦"},"koper":{"name":"koper","emoji":"🧳"},"tikar":{"name":"tikar","walkable":true,"rug":true},"karung":{"name":"karung rempah","emoji":"🌶️"},"timbangan":{"name":"timbangan","emoji":"⚖️"},"keranjang":{"name":"keranjang buah","emoji":"🧺"},"tanaman":{"name":"tanaman","emoji":"🪴"}},"objects":[{"kind":"mejatulis","r":0,"c":0,"w":2},{"kind":"kursi","r":1,"c":0},{"kind":"lemari","r":2,"c":3},{"kind":"lampu","r":0,"c":3},{"kind":"buku","r":2,"c":1},{"kind":"perahu","r":0,"c":6,"w":2},{"kind":"tong","r":1,"c":4},{"kind":"kardus","r":2,"c":6,"w":2},{"kind":"koper","r":0,"c":4},{"kind":"tikar","r":3,"c":6,"w":2,"color":"#7a4f9a"},{"kind":"karung","r":3,"c":0},{"kind":"karung","r":3,"c":1},{"kind":"karung","r":4,"c":2},{"kind":"karung","r":5,"c":0,"w":2},{"kind":"bangku","r":6,"c":2},{"kind":"kardus","r":7,"c":0,"w":2},{"kind":"lampu","r":7,"c":3},{"kind":"timbangan","r":3,"c":3},{"kind":"timbangan","r":5,"c":4},{"kind":"kursi","r":4,"c":3},{"kind":"karung","r":5,"c":5,"w":2},{"kind":"keranjang","r":7,"c":5},{"kind":"kardus","r":6,"c":7},{"kind":"tanaman","r":7,"c":7}],"people":[{"id":"aminah","name":"Bu Aminah","role":"juru timbang","avatar":"👩‍🦳","color":"#f2c14e","clue":[{"t":"beside","v":"buku"}],"story":{"rahasia":"mengurangi berat karung diam-diam.","alibi":"menimbang di ruang timbang.","pengecoh":null}},{"id":"jaka","name":"Jaka","role":"kuli panggul","avatar":"🧑","color":"#8fc97a","clue":[{"t":"beside","v":"kardus"}],"story":{"rahasia":"pernah dituduh mencuri cengkeh.","alibi":"mengangkat karung ke gudang.","pengecoh":"kausnya bernoda cengkeh."}},{"id":"lim","name":"Pak Lim","role":"pembeli dari seberang","avatar":"👨‍💼","color":"#f29ac4","clue":[{"t":"room","v":"D"}],"story":{"rahasia":"menawar harga jauh di bawah pasar.","alibi":"menunggu di kantor.","pengecoh":null}},{"id":"rustam","name":"Rustam","role":"nakhoda","avatar":"👨‍🌾","color":"#7fa7e6","clue":[{"t":"col","v":3}],"story":{"rahasia":"muatan kapalnya tertunda berminggu-minggu.","alibi":"mengikat perahu di dermaga.","pengecoh":null}},{"id":"wati","name":"Wati","role":"juru tulis","avatar":"👩","color":"#f39b7f","clue":[{"t":"room","v":"L"}],"story":{"rahasia":"mengubah angka di buku besar.","alibi":"menulis di kantor.","pengecoh":null}},{"id":"dharma","name":"Pak Dharma","role":"pengawas pelabuhan","avatar":"🧓","color":"#b79ce6","clue":[{"t":"beside","v":"keranjang"}],"story":{"rahasia":"menerima amplop dari salah satu pihak.","alibi":"memeriksa gudang lada.","pengecoh":null}},{"id":"anto","name":"Anto","role":"kurir","avatar":"🧑‍🎨","color":"#f2a96b","clue":[{"t":"on","v":"kursi"}],"story":{"rahasia":"mengantar surat yang tidak boleh sampai.","alibi":"menunggu di dermaga.","pengecoh":null}},{"id":"salim","name":"Pak Salim","role":"korban","avatar":"🧔","color":"#bdb5ab","victim":true}]},
  {"id":"dayung-terakhir-perahu-naga","title":"Dayung Terakhir di Lomba Perahu Naga","location":"Danau Biru, Lomba Perahu Naga","intro":"Pak Aryo, pelatih tim perahu naga, ditemukan tak bernyawa sebelum final. Tujuh orang lain masih berada di area lomba.","story":{"nada":"campuran","latar":"lomba perahu naga tahunan di danau, tabuhan genderang dan sorak penonton.","motif":"taruhan besar atas hasil final."},"rooms":["DDDDDDPP","DDDDDDPP","DDDDDDPP","GGGGNNNN","GGGGNNNN","GGGGNNNN","GGGGNNNN","GGGGNNNN"],"roomInfo":{"D":{"name":"Dermaga","floor":"deck"},"P":{"name":"Tenda Panitia","floor":"lightwood"},"G":{"name":"Ruang Ganti","floor":"lilac"},"N":{"name":"Kantin","floor":"tiles"}},"kinds":{"perahu":{"name":"perahu kecil","emoji":"🛶"},"tong":{"name":"tong air","emoji":"🛢️"},"lampu":{"name":"lampu hias","emoji":"💡"},"bangku":{"name":"bangku","emoji":"🪑","walkable":true,"seat":true},"piala":{"name":"piala","emoji":"🏆"},"meja":{"name":"meja makan","emoji":"🍽️"},"speaker":{"name":"pengeras suara","emoji":"🔊"},"kamera":{"name":"kamera","emoji":"📷"},"tikar":{"name":"tikar","walkable":true,"rug":true},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"lemari":{"name":"lemari","emoji":"🗄️"},"koper":{"name":"koper","emoji":"🧳"},"karpet":{"name":"karpet","walkable":true,"rug":true},"tanaman":{"name":"tanaman","emoji":"🪴"},"kompor":{"name":"kompor","emoji":"🍳"},"es":{"name":"peti es","emoji":"🧊"},"keranjang":{"name":"keranjang buah","emoji":"🧺"},"kardus":{"name":"tumpukan kardus","emoji":"📦"},"wastafel":{"name":"wastafel","emoji":"🚰"}},"objects":[{"kind":"perahu","r":0,"c":0,"w":2},{"kind":"perahu","r":2,"c":0,"w":2},{"kind":"tong","r":0,"c":3},{"kind":"lampu","r":1,"c":3},{"kind":"bangku","r":1,"c":4},{"kind":"piala","r":0,"c":6},{"kind":"meja","r":1,"c":6,"h":2},{"kind":"kamera","r":0,"c":7},{"kind":"speaker","r":1,"c":7},{"kind":"kursi","r":2,"c":7},{"kind":"tikar","r":2,"c":2,"w":2,"color":"#2f6f73"},{"kind":"lemari","r":3,"c":0,"h":2},{"kind":"koper","r":5,"c":0},{"kind":"kursi","r":3,"c":2},{"kind":"tanaman","r":6,"c":3},{"kind":"lampu","r":3,"c":3},{"kind":"bangku","r":5,"c":2},{"kind":"karpet","r":6,"c":0,"w":2,"color":"#b5523b"},{"kind":"meja","r":3,"c":4,"w":2},{"kind":"kursi","r":3,"c":6},{"kind":"kompor","r":4,"c":7},{"kind":"es","r":5,"c":4},{"kind":"keranjang","r":5,"c":6},{"kind":"kardus","r":6,"c":7},{"kind":"tanaman","r":7,"c":5},{"kind":"wastafel","r":3,"c":7},{"kind":"bangku","r":6,"c":4}],"people":[{"id":"ratih","name":"Bu Ratih","role":"ketua panitia","avatar":"👩‍🦳","color":"#f2c14e","clue":[{"t":"room","v":"D"}],"story":{"rahasia":"mengubah jadwal final demi sponsor.","alibi":"mengatur jalannya lomba.","pengecoh":null}},{"id":"ilham","name":"Ilham","role":"pendayung","avatar":"🧑","color":"#8fc97a","clue":[{"t":"beside","v":"perahu"}],"story":{"rahasia":"dicoret dari tim inti.","alibi":"berlatih di dermaga.","pengecoh":null}},{"id":"sinta","name":"Sinta","role":"pendayung","avatar":"👩","color":"#f29ac4","clue":[{"t":"on","v":"bangku"}],"story":{"rahasia":"pernah bertengkar dengan pelatih soal posisi.","alibi":"mengganti baju di ruang ganti.","pengecoh":null}},{"id":"gani","name":"Pak Gani","role":"juri","avatar":"👨‍💼","color":"#7fa7e6","clue":[{"t":"beside","v":"es"}],"story":{"rahasia":"menerima tawaran dari tim lawan.","alibi":"mengecek garis akhir.","pengecoh":"arlojinya hilang."}},{"id":"mega","name":"Bu Mega","role":"penjual minuman","avatar":"👩‍🍳","color":"#f39b7f","clue":[{"t":"on","v":"kursi"}],"story":{"rahasia":"menjual minuman dengan harga dua kali lipat.","alibi":"mengisi termos di kantin.","pengecoh":null}},{"id":"doni","name":"Doni","role":"juru foto","avatar":"🧑‍🎨","color":"#b79ce6","clue":[{"t":"beside","v":"lampu"}],"story":{"rahasia":"memotret sesuatu di ruang ganti.","alibi":"mengabadikan lomba.","pengecoh":null}},{"id":"heru","name":"Pak Heru","role":"sponsor","avatar":"👨‍🦲","color":"#f2a96b","clue":[{"t":"room","v":"G"},{"t":"col","v":0}],"story":{"rahasia":"ingin tim tertentu menang.","alibi":"menonton dari tenda panitia.","pengecoh":null}},{"id":"aryo","name":"Pak Aryo","role":"korban","avatar":"🧓","color":"#bdb5ab","victim":true}]},
  {"id":"subuh-pasar-terapung","title":"Subuh di Pasar Terapung","location":"Pasar Terapung Muara","intro":"Bu Norma, ketua pedagang, ditemukan tak bernyawa saat pasar baru buka. Tujuh orang lain masih berada di pasar.","story":{"nada":"campuran","latar":"pasar terapung di muara, perahu-perahu berdempetan dan kabut subuh.","motif":"sewa lapak yang dinaikkan sepihak."},"rooms":["WWWWDDDD","WWWWDDDD","WWWWDDDD","EEEZZZDD","EEEZZZDD","EEEZZZOO","EEEZZZOO","EEEZZZOO"],"roomInfo":{"W":{"name":"Warung Apung","floor":"lightwood"},"D":{"name":"Dermaga Utama","floor":"deck"},"E":{"name":"Gudang Es","floor":"pooltile"},"Z":{"name":"Lapak Sayur","floor":"grass2"},"O":{"name":"Pos Timbang","floor":"stone"}},"kinds":{"meja":{"name":"meja makan","emoji":"🍽️"},"kompor":{"name":"kompor","emoji":"🍳"},"kursi":{"name":"kursi","emoji":"🪑","walkable":true,"seat":true},"bangku":{"name":"bangku","emoji":"🪑","walkable":true,"seat":true},"lampu":{"name":"lampu hias","emoji":"💡"},"kendi":{"name":"kendi","emoji":"🫖"},"perahu":{"name":"perahu kecil","emoji":"🛶"},"tong":{"name":"tong air","emoji":"🛢️"},"tikar":{"name":"tikar","walkable":true,"rug":true},"es":{"name":"peti es","emoji":"🧊"},"keranjang":{"name":"keranjang buah","emoji":"🧺"},"tanaman":{"name":"tanaman","emoji":"🪴"},"timbangan":{"name":"timbangan","emoji":"⚖️"},"mejatulis":{"name":"meja tulis","emoji":"✒️"}},"objects":[{"kind":"meja","r":0,"c":0,"w":2},{"kind":"kompor","r":0,"c":3},{"kind":"kursi","r":1,"c":0},{"kind":"bangku","r":2,"c":1},{"kind":"lampu","r":1,"c":3},{"kind":"kendi","r":2,"c":3},{"kind":"perahu","r":0,"c":5,"w":2},{"kind":"perahu","r":2,"c":5,"w":2},{"kind":"tong","r":1,"c":7},{"kind":"tikar","r":3,"c":6,"w":2,"color":"#b5523b"},{"kind":"es","r":3,"c":0,"h":2},{"kind":"es","r":6,"c":0,"h":2},{"kind":"tong","r":5,"c":2},{"kind":"bangku","r":4,"c":2},{"kind":"keranjang","r":3,"c":3},{"kind":"keranjang","r":4,"c":5},{"kind":"tikar","r":5,"c":3,"w":2,"color":"#2f6f73"},{"kind":"keranjang","r":7,"c":4},{"kind":"tanaman","r":6,"c":5},{"kind":"tanaman","r":3,"c":5},{"kind":"timbangan","r":5,"c":6},{"kind":"mejatulis","r":6,"c":7},{"kind":"kursi","r":7,"c":6},{"kind":"lampu","r":5,"c":7}],"people":[{"id":"jamal","name":"Pak Jamal","role":"pengepul sayur","avatar":"👨‍🌾","color":"#f2c14e","clue":[{"t":"room","v":"D"}],"story":{"rahasia":"menekan harga petani.","alibi":"menghitung sayur di lapak.","pengecoh":null}},{"id":"siti","name":"Siti","role":"penjual sayur","avatar":"👩","color":"#8fc97a","clue":[{"t":"room","v":"D"},{"t":"row","v":1}],"story":{"rahasia":"menunggak sewa lapak.","alibi":"menata sayur.","pengecoh":null}},{"id":"syahrir","name":"Syahrir","role":"tukang perahu","avatar":"🧑","color":"#f29ac4","clue":[{"t":"on","v":"kursi"}],"story":{"rahasia":"perahunya menabrak lapak Bu Norma.","alibi":"menambatkan perahu di dermaga.","pengecoh":"dayungnya patah."}},{"id":"rahmi","name":"Rahmi","role":"penjual kue","avatar":"👩‍🍳","color":"#7fa7e6","clue":[{"t":"beside","v":"tong"}],"story":{"rahasia":"kuenya dikeluhkan pembeli.","alibi":"melayani di warung apung.","pengecoh":null}},{"id":"madi","name":"Pak Madi","role":"petugas pasar","avatar":"👨‍💼","color":"#f39b7f","clue":[{"t":"beside","v":"meja"}],"story":{"rahasia":"menerima uang keamanan tak resmi.","alibi":"mencatat di pos timbang.","pengecoh":null}},{"id":"yanti","name":"Yanti","role":"pembeli langganan","avatar":"🧑‍🎤","color":"#b79ce6","clue":[{"t":"beside","v":"keranjang"}],"story":{"rahasia":"tahu Bu Norma menimbun es.","alibi":"memilih ikan di gudang es.","pengecoh":null}},{"id":"hesti","name":"Bu Hesti","role":"pemilik warung","avatar":"👩‍🦳","color":"#f2a96b","clue":[{"t":"beside","v":"tanaman"}],"story":{"rahasia":"bersaing dengan Bu Norma untuk jadi ketua.","alibi":"menyiapkan teh di warung.","pengecoh":null}},{"id":"norma","name":"Bu Norma","role":"korban","avatar":"👩‍🦳","color":"#bdb5ab","victim":true}]},
  /* Kasus latihan pemain baru: practice:true = tidak masuk Pilih Kasus/Mode Khusus, selalu clue tetap, tidak dicatat di progres.
     coach = langkah pemandu berurutan; tiap langkah harus bisa disimpulkan dari langkah sebelumnya. */
  {
    id:'latihan',
    practice:true,
    title:'Kue yang Tersisa',
    location:'Rumah Bu Ratna',
    intro:'Kasus kecil untuk belajar. Ikuti petunjuk di atas denah, langkah demi langkah.',
    rooms:['DDLL','DDLL','TTTT','TTTT'],
    roomInfo:{D:{name:'Dapur',floor:'tiles'},L:{name:'Ruang Tamu',floor:'parquet'},T:{name:'Teras',floor:'deck'}},
    kinds:{
      karpet:{name:'karpet',walkable:true,rug:true}, kompor:{name:'kompor',emoji:'🍳'},
      sofa:{name:'sofa',emoji:'🛋️'}, tanaman:{name:'tanaman',emoji:'🪴'}
    },
    objects:[
      {kind:'karpet',r:0,c:1,color:'#b5523b'},{kind:'kompor',r:1,c:0},{kind:'sofa',r:0,c:3},{kind:'tanaman',r:3,c:0}
    ],
    people:[
      {id:'ratna',name:'Bu Ratna',role:'pemilik rumah',avatar:'👩‍🦳',color:'#f2c14e',clue:[{t:'on',v:'karpet'}]},
      {id:'sinta',name:'Sinta',role:'keponakan',avatar:'👩',color:'#f29ac4',clue:[{t:'beside',v:'sofa'}]},
      {id:'joko',name:'Pak Joko',role:'tetangga',avatar:'👨‍🦲',color:'#e5c55a',clue:[{t:'beside',v:'tanaman'}]},
      {id:'bayu',name:'Mas Bayu',role:'korban',avatar:'👨',color:'#bdb5ab',victim:true}
    ],
    coach:[
      {id:'ratna',text:'Bu Ratna ada di atas karpet. Hanya ada satu karpet, di Dapur. Ketuk karpet itu.'},
      {id:'sinta',text:'Sinta di samping sofa: kotak di kiri atau di bawahnya. Baris 1 sudah dipakai Bu Ratna, jadi ketuk kotak di bawah sofa.'},
      {id:'joko',text:'Pak Joko di samping tanaman: kotak di atas atau di kanannya. Kolom 2 sudah dipakai Bu Ratna, jadi ketuk kotak di atas tanaman.'},
      {id:'bayu',text:'Tinggal korban. Yang belum terpakai hanya baris 4 dan kolom 3. Ketuk kotak pertemuannya.'}
    ]
  }
];
