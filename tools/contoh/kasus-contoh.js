/* Contoh kasus 5×5 untuk panduan "Menambah kasus" (README).
   Bukan bagian game: berkas ini TIDAK dimuat index.html. Dipakai untuk mencoba
     node tools/validate-cases.js --file tools/contoh/kasus-contoh.js
   Salin objek di bawah ke array LEVELS di src/data/levels.js bila ingin memakainya. */
{
  id: 'contoh-teh-sore',            // unik, huruf kecil + tanda hubung
  title: 'Teh Sore yang Pahit',
  location: 'Rumah Pak Haryo',
  intro: 'Pak Haryo ditemukan tak bernyawa selepas teh sore. Cocokkan keterangan semua orang, lalu ungkap pelakunya!',
  story: { nada: 'dark', latar: 'teh sore keluarga di rumah tua.', motif: 'warisan yang belum dibagi.' },   // opsional
  rooms: [                          // 1 huruf = 1 kotak; huruf yang sama = satu ruangan
    'TTTDD',
    'TTTDD',
    'TTTKK',
    'RRRKK',
    'RRRKK'
  ],
  roomInfo: {                       // tiap huruf di rooms wajib ada di sini
    T: { name: 'Ruang Tamu', floor: 'parquet' },    // floor: nama di FLOORS (src/data/floors.js)
    D: { name: 'Dapur', floor: 'tiles' },
    K: { name: 'Kamar Tidur', floor: 'lilac' },
    R: { name: 'Ruang Baca', floor: 'darkwood' }
  },
  kinds: {                          // jenis benda; walkable:true = bisa ditempati orang (karpet, kursi)
    sofa: { name: 'sofa', emoji: '🛋️' },
    kompor: { name: 'kompor', emoji: '🍳' },
    rak: { name: 'rak buku', emoji: '📚' }
  },
  objects: [                        // r = baris, c = kolom (mulai 0); w/h = lebar/tinggi (default 1)
    { kind: 'sofa', r: 0, c: 0, w: 2 },
    { kind: 'kompor', r: 0, c: 3 },
    { kind: 'rak', r: 3, c: 0, h: 2 }
  ],
  people: [                         // tersangka + tepat 1 korban; jumlah ≤ min(baris, kolom)
    { id: 'sari', name: 'Sari', role: 'keponakan', avatar: '👩', color: '#f29ac4', clue: [{ t: 'row', v: 4 }] },
    { id: 'budi', name: 'Pak Budi', role: 'tetangga', avatar: '👨‍💼', color: '#7fa7e6', clue: [{ t: 'beside', v: 'kompor' }] },
    { id: 'tini', name: 'Bu Tini', role: 'juru masak', avatar: '👩‍🍳', color: '#f39b7f', clue: [{ t: 'room', v: 'R' }] },
    { id: 'andi', name: 'Andi', role: 'sopir', avatar: '🧑', color: '#8fc97a', clue: [{ t: 'row', v: 1 }, { t: 'col', v: 1 }] },
    { id: 'haryo', name: 'Pak Haryo', role: 'korban', avatar: '🧓', color: '#bdb5ab', victim: true }
  ]
}
