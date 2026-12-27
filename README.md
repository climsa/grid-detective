# Detektif Grid

Game puzzle deduksi misteri pembunuhan berbasis grid (mirip sudoku, dengan cerita dan karakter).

**Main:** buka `index.html` langsung di browser (dobel-klik atau `file://`). Tidak perlu server dan tidak perlu build. Bisa juga di-host apa adanya di GitHub Pages (root repo, branch yang dipilih).

Semua script dimuat sebagai script biasa (bukan ES module), jadi tetap jalan dari `file://`. Tidak ada dependensi ke server luar: font dihosting di repo (`src/assets/fonts`, lisensi di bagian "Lisensi font"), jadi game jalan penuh tanpa internet.

## Tentang & tujuan

Detektif Grid adalah game puzzle deduksi berbahasa Indonesia: pemain menempatkan semua tersangka di denah rumah/tempat kejadian berdasarkan klue, lalu menunjuk pembunuhnya. Tiap kasus punya cerita, latar, dan karakter sendiri, dan jawabannya selalu tunggal.

Tujuan proyek (draf dari isi repo, untuk ditinjau owner):

- **Adil dan bisa dipecahkan:** setiap kasus, termasuk susunan acak, harus punya tepat 1 solusi yang dicek solver, tanpa perlu menebak.
- **Mudah diakses:** jalan langsung dari `index.html` (juga `file://`), tanpa server, build, atau akun. Tampilan portrait yang nyaman di HP maupun desktop.
- **Bercerita:** puzzle ala sudoku dibungkus misteri dengan latar dan karakter lokal Indonesia.
- **Progresif:** 40 kasus (6×6 sampai 8×8) dengan tingkat Mudah, Sedang, dan Sulit yang cenderung naik, ditambah Mode Khusus 9×9.
- **Mudah ditambah:** kasus baru cukup berupa data di `src/data/levels.js`.

Bukan tujuan saat ini: backend, akun pemain, atau proses build. Perubahan yang tidak menunjang tujuan di atas perlu dibahas dulu dengan owner.

## Aturan

- Tiap baris dan tiap kolom hanya boleh berisi 1 orang.
- Kotak berisi perabot tidak bisa ditempati; karpet, tikar, kursi, dan bangku bisa.
- "Di samping" = bersebelahan langsung (atas/bawah/kiri/kanan) **di ruangan yang sama**.
- Baris dihitung dari atas, kolom dari kiri.
- Korban hanya berdua dengan pembunuh di satu ruangan. Tempatkan semua orang, lalu tunjuk pelakunya.

## Kontrol

| Kontrol | Fungsi |
|---|---|
| Tap karakter → tap kotak | Tempatkan (karakter tetap terpilih, seperti sudoku) |
| ✏️ Pensil | Catatan kandidat posisi (simulasi, tidak dihitung) |
| ✖ | Tandai kotak kosong |
| Penghapus | Hapus orang / tanda X / catatan |
| ✔ | Selidiki |
| 🔍 | Bantuan bertahap (maks. 6, mengurangi skor): per karakter, mulai dari arah umum (mis. ruangan), lalu makin sempit, lalu kotak pasti. Tidak pernah membuka semua jawaban sekaligus |
| Tap benda | Tooltip nama benda |

**Papan di layar kecil:** bila sel yang muat layar lebih kecil dari 44 px (8×8 dan 9×9 di 360 px; di 320 px juga 7×7), muncul tombol **Perbesar papan** di atas papan. Saat aktif, sel 44 px dan papan digeser di dalam bingkainya (halaman tidak bergeser ke samping); **Perkecil papan** mengembalikan tampilan muat-layar. Pilihannya disimpan di `dgrid:settings` (`zoom`, default mati). Papan 6×6 dan 7×7 di 360 px tidak berubah. Ukuran dihitung di `fitCell`/`cellSize`/`applyBoardSize` (`src/js/ui.js`).

**Keyboard:** Tab ke papan lalu pakai panah untuk berpindah kotak (Home/End ke tepi baris, Shift+Home/End ke sudut), Enter atau Spasi mengetuk kotak. Pilih karakter dengan Tab ke kartu lalu Enter. Dialog menjebak fokus dan bisa ditutup dengan Esc (kecuali dialog yang dikunci). Tiap kotak punya label untuk pembaca layar (baris, kolom, ruangan, benda, penghuni).

## Menu & navigasi

Buka game → **Menu Utama**: Mulai, Kasus Harian, Pilih Kasus, Mode Khusus, Pengaturan, Cara Main, Tentang.

- **Mulai** melanjutkan kasus terakhir yang dimainkan bila belum selesai, jika tidak membuka kasus 1–40 pertama yang belum selesai; jika semua selesai, membuka Pilih Kasus. Mode Khusus tidak ikut dihitung.
- **Pilih Kasus** menampilkan kasus 1–40 dengan status Terkunci / Terbuka / Selesai (`CASE_COUNT` di `src/js/ui.js`).
- **Mode Khusus** adalah entri terpisah dan hanya memuat kasus 9×9 dari data (saat ini joglo-lurah); kasus 9×9 tidak ada di Pilih Kasus. Statusnya selalu Tersedia (belum ada syarat pembukaan).
- Semua layar memakai tampilan portrait, di desktop maupun HP. Latar menu memakai `src/assets/img/menu/menu_bg_portrait.webp` (cover) untuk semua lebar layar; konten menu dibatasi 480px dan di tengah.
- `src/assets/img/menu/menu_bg_landscape.png` **tidak dipakai** oleh CSS maupun HTML. File tetap disimpan, tidak dihapus.
- Tombol kembali di kiri atas selalu kembali ke layar asal. Di permainan, kembali ke Pilih Kasus atau Mode Khusus, atau ke menu jika dibuka dari Mulai.

Layar dikendalikan di `src/js/ui.js` (`go()`); tiap layar adalah `<section class="scr">` di `index.html`.

## Kasus

| # | Kasus | Denah | Orang |
|---|---|---|---|
| 1 | Malam di Vila Kenanga | 7×7 | 7 |
| 2 | Kopi Terakhir di Kedai Senja | 6×6 | 6 |
| 3 | Lukisan yang Hilang | 7×7 | 7 |
| 4 | Badai di Kapal Nusantara | 8×8 | 8 |
| 5 | Kue Terakhir di Arisan Ibu-Ibu | 6×6 | 6 |
| 6 | Malam Terakhir di Penginapan Kaki Gunung | 6×6 | 6 |
| 7 | Siaran Terakhir Pak Gunawan | 6×6 | 6 |
| 8 | Hujan di Kebun Teh | 7×7 | 7 |
| 9 | Kostum yang Hilang di Pentas Tujuhbelasan | 7×7 | 7 |
| 10 | Kain Batik yang Tertukar | 7×7 | 7 |
| 11 | Kereta Malam ke Surabaya | 7×7 | 7 |
| 12 | Pesta Pernikahan yang Berakhir Sunyi | 8×8 | 8 |
| 13 | Rahasia di Balik Layar Bioskop Tua | 8×8 | 8 |
| 14 | Lomba Masak yang Kacau | 8×8 | 8 |
| 15 | Malam Terakhir Festival Wayang Kota | 8×8 | 8 |
| 16 | Lampu Padam di Perpustakaan Desa | 7×7 | 7 |
| 17 | Opor Hilang di Hajatan Sunatan | 7×7 | 7 |
| 18 | Pelatih Terakhir di Turnamen Futsal | 7×7 | 7 |
| 19 | Kapal Terakhir Sebelum Badai | 7×7 | 7 |
| 20 | Piala Hilang di Hari Lomba Sekolah | 7×7 | 7 |
| 21 | Kondangan Salah Alamat | 8×8 | 8 |
| 22 | Rumah Sakit Tua Sebelum Dirobohkan | 8×8 | 8 |
| 23 | Pasar Malam Keliling | 8×8 | 8 |
| 24 | Reuni Sekolah dan Foto Memalukan | 8×8 | 8 |
| 25 | Surat Wasiat di Villa Puncak | 8×8 | 8 |
| 26 | Warung Kelontong Rebutan | 8×8 | 8 |
| 27 | Foto Pernikahan yang Tak Boleh Terbit | 8×8 | 8 |
| 28 | Tambang Pasir Tanpa Izin | 8×8 | 8 |
| 29 | Surat Suara di Kantor Desa | 8×8 | 8 |
| 30 | Kontes Kucing Se-Kecamatan | 8×8 | 8 |
| 31 | Gelas Pecah di Warung Kopi | 6×6 | 6 |
| 32 | Buku Terakhir di Rumah Baca | 6×6 | 6 |
| 33 | Sunyi di Homestay Dieng | 7×7 | 7 |
| 34 | Layangan Putus di Balai Desa | 7×7 | 7 |
| 35 | Bunga Layu di Pameran Tanaman | 7×7 | 7 |
| 36 | Lonceng Tengah Malam di Pabrik Gula | 7×7 | 7 |
| 37 | Sumbang di Panggung Dangdut | 8×8 | 8 |
| 38 | Aroma Terakhir di Gudang Rempah | 8×8 | 8 |
| 39 | Dayung Terakhir di Lomba Perahu Naga | 8×8 | 8 |
| 40 | Subuh di Pasar Terapung | 8×8 | 8 |
| Khusus | Malam Pusaka di Rumah Joglo | 9×9 | 9 |
| Latihan | Kue yang Tersisa | 4×4 | 4 |

**Pemain baru.** Saat pertama kali membuka kasus, pemain melihat aturan inti dengan pilihan **Main latihan** atau **Langsung main** (sekali saja; penanda `dgrid:welcomed`; pemain yang sudah punya progres tidak melihatnya). Kasus latihan (`practice:true`, paling akhir di `LEVELS`) dipandu langkah demi langkah lewat field `coach`, selalu memakai clue tetap, tidak dicatat di progres, dan tidak muncul di Pilih Kasus. Bisa dibuka lagi dari **Cara Main**. `npm test` memastikan tiap langkah pemandu hanya punya satu kotak yang mungkin.

**Mode acak** (default aktif): posisi orang dan clue disusun ulang setiap main, jawaban tetap tunggal (dicek solver). Tiap susunan punya **kode 6 angka** yang bisa dibagikan agar teman memainkan susunan yang sama. Mode ini bisa dimatikan di Pengaturan untuk memakai clue tetap.

**Pengaturan** (tombol Pengaturan di Menu Utama, atau ikon roda gigi di dalam kasus) adalah halaman sendiri, bukan modal; tombol kembali membawa ke layar asalnya. Isinya: musik on/off + volume dan efek on/off + volume (baris musik disembunyikan sampai ada musik di `AUDIO.bgm`, `src/js/audio.js`), posisi acak, sorot baris/kolom ganda, coret keterangan terpenuhi, nomor baris & kolom, ukuran teks, dan reset progres (dengan konfirmasi). Semua disimpan di localStorage `dgrid:settings` dan langsung berlaku. Progres kasus ada di `dgrid:progress` dengan format berversi: `{v:1, cases:{<id kasus>:{solved,best,score,times}}, last:<id kasus terakhir dimainkan>}`. Setelah reload, kasus selesai, skor, waktu terbaik, dan kasus terakhir kembali; **Mulai** melanjutkan kasus terakhir bila belum selesai. Format lama (tanpa `v`) dimigrasi otomatis. Jika localStorage tidak tersedia, datanya rusak, atau versinya tidak dikenal, game mulai dari awal tanpa error. Jika format berubah, naikkan `PROG_V` di `src/js/ui.js` dan tambahkan migrasi di `loadProg()`.

**Tingkat kesulitan.** Pilih Kasus menampilkan Mudah / Sedang / Sulit per kasus. Tingkat diukur `src/js/difficulty.js` dengan meniru langkah berpikir pemain (rinciannya di kepala berkas itu); ukuran denah tidak ikut dihitung. Di mode acak, kode baru dipilih sampai tingkatnya sama dengan target kasus di `src/data/tiers.js`; bila pencarian melewati 250 ms, dipakai kode cadangan yang sudah pasti cocok. Kode dari teman atau tautan dipakai apa adanya, dan intro kasus menampilkan tingkat susunan yang sebenarnya. Generator tidak berubah, jadi kode lama tetap menghasilkan susunan yang sama. Tingkat ini perkiraan, belum dicocokkan dengan waktu main pemain sungguhan.

**Skor dan waktu.** Skor awal mengikuti tingkat susunan yang dimainkan: Mudah 1.000, Sedang 1.500, Sulit 2.000 (`BASE_SCORE` di `src/js/ui.js`), lalu dikurangi Bantuan dan jawaban salah. Skor tertinggi per kasus disimpan; skor dari versi lama (skor awal selalu 1.500) tidak diubah. Waktu terbaik dicatat per tingkat di `times` (`{1|2|3: detik}`) dan tampil di kartu kasus dan layar hasil. `best` adalah waktu terbaik versi lama tanpa tingkat; disimpan, tetapi tidak dipakai lagi.

**Melanjutkan permainan.** Permainan yang belum selesai disimpan otomatis setelah tiap langkah, satu per kasus, di localStorage `dgrid:games` (terpisah dari `dgrid:progress`): kode kasus, posisi, tanda X, catatan pensil, bantuan, skor, dan waktu. Saat kasus dibuka lagi, pemain memilih **Lanjutkan** atau **Mulai baru**; simpanan lama baru tertimpa setelah langkah pertama di permainan baru. Riwayat undo tidak ikut disimpan. Simpanan dihapus saat kasus selesai atau progres direset, dan diabaikan bila rusak atau bila denah/clue kasusnya sudah berubah. Waktu hanya berjalan selama layar permainan terlihat: berhenti di Pengaturan, di menu, dan saat tab atau aplikasi di latar belakang.

**Pasang dan main tanpa internet.** Bila dibuka lewat http/https, `src/js/pwa.js` mendaftarkan service worker `sw.js`, yang menyimpan seluruh berkas game (±7 MB, sekali) di perangkat. Kartu **Aplikasi** di Pengaturan menampilkan statusnya dan tombol atau petunjuk memasang ke layar utama (`manifest.webmanifest`, ikon di `src/assets/img/app/`). Versi baru diunduh di latar belakang (hanya berkas yang berubah) dan dipakai saat game dibuka berikutnya. Dari `file://` semua ini tidak aktif dan game tetap jalan seperti biasa.

> **Setiap kali berkas game berubah atau bertambah** (termasuk gambar), jalankan `node tools/make-sw.js` sebelum commit. Tanpa itu `npm test` gagal, karena pemain yang sudah menyimpan game tidak akan menerima perubahannya. Hosting harus menyajikan berkas apa adanya: bila host mengubah isi HTML/JS/CSS (minify, menyisipkan skrip), main tanpa internet tidak aktif, tetapi game online tetap jalan.

**Kasus Harian.** Satu susunan per hari, sama untuk semua pemain, dihitung dari tanggal tanpa server (`src/js/daily.js`). Hari berganti pukul 00.00 WIB di semua zona waktu, mengikuti jam perangkat. Kasus bergilir di 40 kasus utama; kode dicoba berurutan sampai tingkatnya sesuai, dengan batas **jumlah** percobaan (bukan waktu), jadi hasilnya tidak bergantung pada kecepatan HP. Hasil pertama tiap hari disimpan di `dgrid:daily`, bersama permainan harian yang belum selesai; progres dan permainan kasus biasa tidak tersentuh. Tautannya `#/harian/<tanggal>`; tanggal yang sudah lewat dibuka sebagai kasus biasa dengan susunan hari itu.

> **Jadwal harian tidak boleh berubah setelah terbit.** Menambah kasus di akhir `LEVELS` aman. Mengubah urutan 40 kasus pertama, denahnya, `tiers.js`, generator, atau pengukur tingkat dapat mengubah jadwal; `npm test` menandainya lewat `GOLDEN` di `tools/check-daily.js`.

**Suara.** Efek ketuk, benar, salah, dan kasus selesai dibuat langsung oleh browser (Web Audio), tanpa berkas. Nadanya ada di tabel `SFX` di `src/js/audio.js`. Musik belum ada.

**Bagikan.** Tombol di bawah keterangan (**Bagikan kasus ini**) dan di layar hasil (**Bagikan ke teman**) membagikan tautan `#/kasus/<id>/<kode>`, atau `#/kasus/<id>/tetap` untuk clue tetap, jadi teman mendapat susunan yang sama. Di HP memakai menu berbagi bawaan, di desktop menyalin tautan. Pelakunya tidak pernah disebut.

**Pratinjau tautan (WhatsApp dll.)** diatur lewat `og:` di `index.html` dengan gambar `src/assets/img/app/pratinjau.jpg` (dibuat `tools/make-icons.js`). Pratinjau wajib memakai alamat lengkap: **bila pindah hosting, ganti alamat di `og:url` dan `og:image`**. Pratinjaunya sama untuk semua kasus, karena bagian alamat setelah `#` tidak dikirim ke server.

**Cadangan progres.** Pengaturan > Cadangan progres: **Simpan** (berkas `.json` atau teks) dan **Pulihkan**. Memulihkan selalu menggabung dan tidak mengurangi: skor tertinggi, waktu tercepat, dan permainan yang sudah ada di perangkat dipertahankan. Aturannya di `src/js/backup.js`. Progres terikat pada alamat web: bila game pindah domain, pemain perlu memindahkannya lewat cadangan ini, dan memasang ulang aplikasinya.

## Struktur

```
index.html              shell: markup + link CSS + urutan script (file yang dibuka)
sw.js                   service worker: simpan berkas untuk main tanpa internet (daftar dibuat tools/make-sw.js)
manifest.webmanifest    nama, warna, dan ikon aplikasi saat dipasang
src/css/style.css       seluruh gaya (variabel warna di :root)
src/data/floors.js      FLOORS: jenis lantai (pola CSS) per ruangan
src/data/levels.js      LEVELS: data kasus (denah, benda, orang, clue tetap)
src/data/tiers.js       TIERS: tingkat target + kode cadangan per kasus (dibuat tools/make-tiers.js)
src/js/engine.js        aturan clue, papan, dan solver
src/js/generator.js     generator kasus acak (deterministik per seed)
src/js/difficulty.js    mengukur tingkat kesulitan satu susunan (Mudah/Sedang/Sulit)
src/js/daily.js         Kasus Harian: jadwal dari tanggal, bentuk data, aturan gabung (fungsi murni)
src/js/audio.js         efek suara yang dibuat lewat kode (ketuk, benar, salah, selesai) dan volumenya
src/js/router.js        alamat hash layar/kasus (parseHash, hashFor, chainFor); dipakai ui.js untuk riwayat browser
src/js/savegame.js      bentuk data & pemeriksaan permainan tersimpan (fungsi murni)
src/js/backup.js        bentuk data & aturan gabung cadangan progres (fungsi murni)
src/js/ui.js            ikon, state, render, modal, dan wiring kontrol
src/js/a11y.js          keyboard papan, label pembaca layar, fokus modal (menambah atribut ke DOM buatan ui.js)
src/assets/             folder aset (img/floor, img/obj, img/char, img/ui, audio/bgm, audio/sfx)
                        img/obj berisi sprite benda (obj_<kind>.webp); kind tanpa sprite memakai emoji
src/js/pwa.js           daftar service worker, ajakan pasang, dan kartu Aplikasi di Pengaturan
tools/make-sw.js        memperbarui daftar berkas di sw.js
tools/make-icons.js     membuat ikon aplikasi dan gambar pratinjau tautan
tools/engine.js         salinan LAMA engine (API beda dari src/js/engine.js); hanya dipakai tools/gen2.js
tools/contoh/kasus-contoh.js  contoh kasus 5×5 untuk panduan "Menambah kasus" (tidak dimuat game)
tools/gen2.js           generator clue offline untuk layout di tools/new_levels.js
tools/new_levels.js     layout kasus 2–5 (sumber awal)
```

Urutan `<script>` di `index.html` penting: `floors.js` → `levels.js` → `tiers.js` → `engine.js` → `generator.js` → `difficulty.js` → `daily.js` → `audio.js` → `router.js` → `savegame.js` → `backup.js` → `ui.js` → `a11y.js` → `pwa.js`. Semua berbagi scope global (tanpa modul), jadi nama fungsi/variabel harus unik lintas file.

## Menambah kasus

Kasus adalah data biasa di `src/data/levels.js`; tidak ada build. Contoh lengkap yang sudah valid ada di `tools/contoh/kasus-contoh.js` (5×5, dengan komentar per field). Salin dan ubah.

### Langkah demi langkah

1. **Tulis kasus di berkas terpisah** dulu, misalnya `tools/contoh/kasus-saya.js` (satu objek `{ id: ..., ... }`, atau array berisi beberapa objek). Berkas ini tidak dimuat game.
2. **Validasi**: `node tools/validate-cases.js --file tools/contoh/kasus-saya.js`. Ulangi sampai tertulis `Kasus valid.` Perintah ini memakai solver game yang sama dengan `npm test`, jadi hasilnya sama dengan yang nanti dicek CI.
3. **Pindahkan objek kasus** ke akhir array `LEVELS` di `src/data/levels.js` (beri koma di antara objek).
4. **Daftar utama dibatasi 40 kasus** (`CASE_COUNT` di `src/js/ui.js`). Kasus utama ke-41 dan seterusnya tidak tampil di Pilih Kasus sampai angka itu dinaikkan. Naikkan juga `MAIN_COUNT` di `tools/validate-cases.js`, lalu perbarui tabel di bagian "Kasus" dan komentar di `index.html`. Kasus 9×9 tidak masuk daftar utama; kasus itu tampil di Mode Khusus.
5. **Jalankan `node tools/make-tiers.js`** agar kasus baru mendapat tingkat kesulitan. Untuk memilih tingkat sendiri, ubah angka `level` di `src/data/tiers.js` lalu jalankan lagi.
6. **Jalankan `node tools/make-sw.js`**, lalu **`npm test`** (semua kasus), lalu buka `index.html` dan mainkan kasusnya. Nomor di kartu kasus mengikuti urutan di array `LEVELS` (termasuk kasus 9×9), bukan hanya kasus utama.

Untuk memeriksa satu kasus yang sudah ada di `levels.js`: `node tools/validate-cases.js --id <id-kasus>`.

### Isi data kasus

| Field | Isi |
|---|---|
| `id`, `title`, `location`, `intro` | teks; `id` unik (huruf kecil dan tanda hubung) |
| `rooms` | peta per baris, 1 huruf = 1 kotak, huruf sama = satu ruangan; ukuran bebas (persegi panjang) |
| `roomInfo` | tiap huruf di `rooms`: `{name, floor}`; `floor` harus ada di `FLOORS` (`src/data/floors.js`) |
| `kinds` | jenis benda: `{name, emoji}`. `walkable: true` untuk yang boleh ditempati (karpet, kursi); `rug`/`seat` hanya gaya tampilan |
| `objects` | `{kind, r, c, w, h}` (0-based; `w`,`h` default 1). Tidak boleh keluar denah atau saling menumpuk |
| `people` | tersangka + tepat 1 korban (`victim: true`). Jumlah orang ≤ min(baris, kolom). Tiap tersangka butuh `id`, `name`, dan `clue` |
| `story` (opsional) | `{nada, latar, motif, pengecoh?}`; latar dan motif tampil di bawah intro. Per orang boleh `story: {rahasia, alibi, pengecoh}`: `alibi` tampil saat orang itu salah dituduh (berlabel "sebelum kejadian", karena posisi di papan bisa berbeda dari ruangan yang disebut), `rahasia` tampil di akhir kasus bila dia pelakunya, `pengecoh` belum ditampilkan. Di mode acak pelakunya bisa siapa saja, jadi tulis `rahasia` untuk semua tersangka dan jangan menyebut siapa pelakunya |

Jenis `clue` (satu orang boleh punya beberapa; semuanya harus berlaku sekaligus):

| `t` | `v` | Arti |
|---|---|---|
| `row` / `col` | nomor baris / kolom, mulai 0 | di baris / kolom itu |
| `room` / `notRoom` | huruf ruangan | di / tidak di ruangan itu |
| `on` | nama `kind` | berdiri di atas benda yang `walkable` itu (karpet, kursi) |
| `beside` | nama `kind` | bersebelahan (atas/bawah/kiri/kanan) dengan benda itu, dalam ruangan yang sama |

Aturan teka-teki: satu orang per baris dan per kolom; korban berada di satu ruangan dengan tepat satu tersangka, dan dialah pelakunya. Kasus harus punya **tepat satu** susunan yang memenuhi semua clue. Bila validator bilang `TIDAK ADA solusi`, clue bertentangan; bila `LEBIH DARI SATU solusi`, tambah atau ketatkan clue.

Contoh pesan validator: `[contoh-teh-sore] ruangan "K" tidak ada di roomInfo`, `clue "sari" row 9 di luar denah (0-4)`, `id sudah dipakai kasus lain di levels.js`. Exit code 1 bila ada masalah, 2 bila perintahnya salah ketik.

Mode acak membuat clue sendiri dari `rooms`, `objects`, dan `people`; clue tetap di data dipakai bila mode acak dimatikan.

## Menambah aset (opsional)

Letakkan file di folder yang sesuai di `src/assets/` lalu rujuk dari CSS/JS dengan path relatif (`src/assets/img/...`). Path relatif wajib agar tetap jalan dari `file://`.

**Portrait karakter:** `src/assets/img/char/char_<id>.webp` (256×256, latar transparan), dengan `<id>` sama persis dengan `id` orang di `levels.js`. Dipakai di carousel, token papan, popup tuduhan (daftar tersangka), dan ikon catatan pensil di sel (ukuran kecil); lingkaran warna `color` tetap di belakang portrait. Korban tetap abu-abu dengan 💀. Orang tanpa file PNG otomatis kembali ke emoji `avatar`.

**Sprite benda:** satu folder untuk semua kasus, `src/assets/img/obj/obj_<kind>.webp`, dengan `<kind>` persis sama dengan kunci di `kinds` pada `levels.js`. Sprite mengisi seluruh area `w×h` benda (`object-fit: contain`). Karpet dan tikar (`rug`) memakai sprite bila file-nya ada; jika tidak, digambar CSS dengan warna `o.color`. Kind tanpa file PNG otomatis kembali ke emoji `kinds[].emoji`. Kunci kind harus unik lintas kasus, karena satu file dipakai semua kasus.

## Ikon UI

Semua ikon UI memakai set WebP seragam di `src/assets/img/ui/` (256×256, outline gelap dengan isi pastel). Dipasang lewat `IC` dan `ico()` di `src/js/ui.js`, dan lewat `<img class="ico">` di `index.html`. Ukuran per konteks diatur di `src/css/style.css` (`.ico`, `.hex .ico`, `.sq .ico`, `.rnd .ico`). Warna mengikuti PNG, jadi satu fungsi selalu punya warna yang sama.

| File | Ikon | Fungsi | Tempat |
|---|---|---|---|
| `undo.webp` | panah balik | Batalkan langkah | Bar papan (Batalkan) |
| `redo.webp` | panah maju | Ulangi langkah | Bar papan (Ulangi) |
| `penghapus.webp` | penghapus | Mode penghapus: ketuk orang/tanda X untuk menghapus | Bar papan |
| `reset.webp` | dua panah putar | Mulai ulang kasus | Bar papan |
| `selidiki.webp` | centang hijau | Selidiki: periksa susunan | Tombol aksi; tanda sudah terpenuhi di kartu; "bisa ditempati" di tooltip; daftar aturan |
| `tanda-x.webp` | X merah | Mode tanda X; penanda kotak kosong di papan; "tidak bisa ditempati" di tooltip | Tombol aksi, papan, tooltip, aturan |
| `bantuan.webp` | kaca pembesar | Bantuan (petunjuk posisi, dibatasi `MAX_HINTS`) | Tombol aksi; aturan |
| `aturan.webp` | tanda tanya | Aturan main | Tombol aksi (kanan) |
| `pensil.webp` | pensil | Mode pensil (simulasi, tidak dihitung) | Tombol aksi; aturan |
| `kembali.webp` | panah kiri | Kembali ke layar sebelumnya | Header semua layar |
| `pengaturan.webp` | roda gigi | Buka Pengaturan | Menu utama; header kasus |
| `main.webp` | segitiga putar | Mulai permainan | Menu utama (Mulai) |
| `pilih-kasus.webp` | folder dengan kaca pembesar | Buka Pilih Kasus | Menu utama |
| `cara-main.webp` | buku terbuka | Buka Cara Main | Menu utama |
| `tentang.webp` | info | Buka Tentang | Menu utama |
| `suara-on.webp` / `suara-off.webp` | speaker berbunyi / dicoret | Status musik dan efek suara | Pengaturan (baris Musik dan Efek suara) |
| `korban.webp` | tengkorak | Penanda korban | Token dan kartu tersangka |
| `intro-kasus.webp` | detektif | Gambar di intro kasus | Modal intro kasus |

Catatan: 🎲 (acak ulang kode kasus, "Main lagi") belum punya ikon di set ini dan tetap memakai emoji.

## Tes

`npm test` (atau `node tools/validate-cases.js`) memvalidasi semua kasus: data lengkap, solusi ada, dan solusinya tunggal. Skrip memakai solver game (`src/js/engine.js`) langsung, tanpa browser dan tanpa dependensi (butuh Node 18+). Kasus yang gagal ditampilkan dengan id dan alasannya, lalu exit code 1. Tes juga berjalan otomatis di GitHub Actions (`.github/workflows/validate-cases.yml`) pada setiap pull request dan push ke `main`. Game sendiri tetap tanpa langkah build.

`npm test` juga mengecek **petunjuk bertahap** (`hintList`/`hintFor` di `src/js/engine.js`, dicek oleh `tools/check-hints.js`) untuk setiap kasus (termasuk 9×9) dan 3 susunan acak per kasus: setiap kondisi petunjuk harus benar untuk solusi unik, tingkat awal menyisakan minimal 2 kotak kandidat dan makin menyempit, tingkat terakhir adalah kotak jawaban, dan memakai petunjuk sampai habis menghasilkan tepat solusi unik.

`npm test` juga menguji **penyimpanan progres** (`tools/check-progress.js`, memakai kode progres di `src/js/ui.js` apa adanya lewat `node:vm` dengan localStorage palsu): simpan lalu muat, format tersimpan persis (`GOLDEN`), migrasi tiap versi format lama (fixture), JSON rusak, tipe salah, versi tak dikenal, localStorage hilang atau melempar error, dan reset. Bila format progres berubah, tes gagal dengan pesan jelas sampai `PROG_V` dinaikkan, migrasi di `loadProg()` ditambahkan, dan fixture versi baru ditambahkan (fixture lama jangan dihapus).

Satu kasus saja: `node tools/validate-cases.js --id <id>` atau `--file <berkas.js>` (lihat "Menambah kasus"); mode satu kasus tidak menjalankan tes petunjuk, progres, dan generator.

Susunan acak dari `generator.js` dicek oleh `tools/check-generator.js` (dipanggil `npm test`, juga bisa sendiri: `node tools/check-generator.js [jumlah seed]`): untuk tiap kasus 8 seed tetap, setiap susunan yang dihasilkan harus punya tepat 1 solusi menurut solver dan sama dengan solusi yang diklaim generator, seed yang sama memberi hasil yang sama, bentuk datanya benar, dan `generateCase()` **tidak boleh mengembalikan null** (batas percobaan `MAX_ATTEMPTS` = 200; dulu 60 sehingga ±0,3% seed null). Dua pemeriksaan tambahan memakai `tools/golden-generator.json`: hash susunan 5 seed per kasus dari generator sebelum perbaikan harus sama persis (kode kasus acak yang sudah dibagikan tetap menghasilkan susunan yang sama; ubah file ini hanya bila sengaja mengubah hasil generator), dan 14 seed yang dulu null kini harus menghasilkan susunan valid. Bila generator tetap gagal di game, kasus memakai clue tetap dan pemain diberi pemberitahuan.

**Smoke test browser:** `npm ci && npm run test:smoke` membuka `index.html` (via `file://`) di Chrome headless lebar 360 px, lalu gagal bila ada error JS, aset wajib (CSS, script, ikon UI) gagal dimuat, layar menu/Pilih Kasus/Cara Main/Tentang/Pengaturan tidak terbuka, atau papan dan kartu karakter tidak terender di salah satu dari 41 kasus (termasuk scroll horizontal). Sprite benda dan portrait karakter bersifat opsional (ada fallback emoji), jadi tidak dihitung. Satu-satunya dependensi dev adalah `playwright-core` (tanpa unduhan browser); browser dipakai dari mesin: Google Chrome (default) atau `CHROME_PATH=/jalur/chrome`. Game sendiri tetap tanpa langkah build.

**Uji UI temuan audit:** `node tools/check-ui-audit.js` (butuh `npm ci` dan Chrome; `CHROME_PATH=/jalur/chrome` untuk Chromium lokal) mengulang langkah A-01 dan A-02 dari `docs/AUDIT.md` di browser headless: "Kasus berikutnya" mengikuti urutan Pilih Kasus (Mode Khusus 9×9 tidak ikut), dan di 360×740 serta 360×640 keterangan karakter terpilih terlihat penuh. Tidak termasuk `npm test`.

## Aset, ukuran muat, dan lisensi font

**Format gambar.** Semua gambar yang dipakai game adalah **WebP** (`src/assets/img/*/*.webp`): ikon UI, sprite benda, portrait, tekstur lantai, logo, dan gambar Cara Main/Tentang memakai WebP **lossless** (piksel identik dengan PNG aslinya; diverifikasi untuk 126 berkas), dan hanya lukisan latar menu (`menu_bg_portrait.webp`) memakai WebP lossy kualitas 85 (2,1 MB menjadi 0,14 MB; selisih piksel di bawah 8 dari 255 di layar desktop). Tidak ada langkah build: berkas dibuat sekali dengan Pillow dan di-commit. Menambah gambar baru: simpan sebagai WebP (mis. `python -c "from PIL import Image; Image.open('a.png').save('a.webp', lossless=True, method=6)"`). `menu_bg_landscape.png` tidak dipakai dan dibiarkan.

**Ukuran muat** (diukur di Chromium headless dari `file://`, tanpa cache; KB):

| Tahap | Sebelum | Sesudah |
|---|---|---|
| Menu utama (muat awal) | 4.076 | **1.008** |
| Setelah membuka kasus 7×7 | 6.030 | 2.371 |
| Setelah juga membuka kasus 8×8 | 7.749 | 3.609 |

Gambar Cara Main dan Tentang memakai `loading="lazy"` sehingga baru dimuat saat layarnya dibuka. Sprite benda, portrait, dan tekstur lantai hanya dimuat untuk kasus yang dibuka.

**Font.** Font dihosting sendiri di `src/assets/fonts/` (`@font-face` di `src/css/style.css`); tidak ada permintaan ke `fonts.googleapis.com` atau `fonts.gstatic.com`. Berkas: `lilita-one-latin.woff2` (10,7 KB) dan `fredoka-latin.woff2` (29,7 KB, font variabel, dipakai untuk bobot 500, 600, 700). Keduanya subset **latin** (cukup untuk bahasa Indonesia) yang sama dengan yang disajikan Google Fonts; karakter di luar subset memakai font cadangan.

**Lisensi font.** Kedua font berlisensi **SIL Open Font License 1.1** (mengizinkan penggunaan, penyalinan, dan hosting sendiri, termasuk komersial, selama lisensi dan nama hak cipta disertakan dan font tidak dijual terpisah):
- **Lilita One**, Copyright (c) 2011 Juan Montoreano. Teks lisensi: `src/assets/fonts/OFL-LilitaOne.txt`.
- **Fredoka**, Copyright 2016 The Fredoka Project Authors. Teks lisensi: `src/assets/fonts/OFL-Fredoka.txt`.

## Tombol Back dan tautan langsung

Navigasi layar memakai riwayat browser lewat **hash** (jalan dari `file://` maupun server statis, tanpa konfigurasi). Alamat (`src/js/router.js`):

| Alamat | Layar |
|---|---|
| `#/` atau kosong | Menu |
| `#/kasus`, `#/khusus` | Pilih Kasus, Mode Khusus (9×9) |
| `#/aturan`, `#/tentang`, `#/pengaturan` | Cara Main, Tentang, Pengaturan |
| `#/kasus/<id>` | Permainan kasus `<id>` (id seperti di `levels.js`, termasuk 9×9) |
| `#/kasus/<id>/<kode>` | Permainan dengan susunan acak dari kode kasus 6 angka (100000-999999) |
| `#/kasus/<id>/tetap` | Permainan dengan clue tetap, walau mode acak aktif |
| `#/harian`, `#/harian/<YYYY-MM-DD>` | Kasus Harian hari ini / tanggal itu |

Perilaku: Back dari kasus kembali ke daftar kasus (atau Mode Khusus, atau menu bila dibuka dari **Mulai**), dari daftar ke menu, dari menu keluar seperti biasa. Alamat kasus memuat kode kasus yang sedang dipakai (mode acak), jadi salinan alamat = susunan yang sama. "Kasus berikutnya" dan "Main lagi" mengganti entri riwayat (Back tetap ke daftar). Tombol kembali di layar memakai `history.back()` bila entri sebelumnya memang layar yang dituju, sehingga riwayat tidak menumpuk. Pengaturan dibuka dari kasus lalu Back: kembali ke kasus yang sama tanpa mulai ulang (skor, petunjuk, dan posisi tetap). Alamat tidak dikenal, kode salah, atau kasus terkunci jatuh ke menu tanpa error. Dibuka langsung dari tautan, riwayat dibangun menu > daftar > kasus supaya Back berguna. Bila `pushState` ditolak browser, game tetap jalan tanpa tombol Back. Diuji oleh `node tools/check-navigasi.js` (file:// dan server statis sementara) dan satu langkah di smoke test.

**Uji simpan & lanjut:** `tools/check-savegame.js` (bagian dari `npm test`) menguji data simpanan, termasuk yang rusak. `node tools/check-lanjut.js` (butuh Chrome) menguji alurnya di browser headless: muat ulang, Mulai baru, tautan kode lain, jeda waktu, selesai, dan reset.

**Uji pemain baru:** `node tools/check-pemain-baru.js` (butuh Chrome) menguji sambutan, kasus latihan sampai selesai, dan bahwa pemain lama tidak melihat sambutan.

**Uji alibi dan rahasia:** `node tools/check-cerita.js` (butuh Chrome) menuduh semua tersangka di semua kasus dan memeriksa teks yang tampil.

**Uji tingkat kesulitan:** `tools/check-difficulty.js` (bagian dari `npm test`) memastikan pengukur sampai ke jawaban yang sama dengan solver dan semua kode cadangan cocok. `node tools/check-tingkat.js` (butuh Chrome) menguji label dan pemilihan kode di browser.

**Uji skor dan waktu:** `node tools/check-skor.js` (butuh Chrome) menguji skor awal, rekor per tingkat, dan progres serta permainan tersimpan dari versi lama.

**Uji cadangan progres:** `tools/check-backup.js` (bagian dari `npm test`) menguji aturan gabung dan berkas rusak. `node tools/check-cadangan.js` (butuh Chrome) menguji alurnya di browser.

**Uji main tanpa internet:** `node tools/check-offline.js` (butuh Chrome) menjalankan server lokal, memutus unduhan, mematikan server, membuka semua kasus, dan mencoba pembaruan versi.

**Uji Kasus Harian:** `tools/check-daily.js` (bagian dari `npm test`) menguji jadwal dan datanya. `node tools/check-harian.js` (butuh Chrome) menguji zona waktu, HP lambat, tengah malam, tautan, dan cadangan.

**Uji suara dan bagikan:** `node tools/check-suara.js` dan `node tools/check-bagikan.js` (butuh Chrome).

## Catatan

- Kode kasus hanya konsisten selama denah dan generator tidak berubah.
- `tools/engine.js` adalah salinan lama engine dan **tidak** selalu sama dengan `src/js/engine.js` (API-nya berbeda). Hanya `tools/gen2.js` yang memakainya; jangan dipakai untuk memvalidasi kasus (pakai `npm test`). Dipertahankan atas keputusan owner.
- `.github/dependabot.yml` memperbarui action di workflow (dipin ke SHA) setiap minggu lewat pull request otomatis.
