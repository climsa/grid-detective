# Audit Detektif Grid (task #21)

Laporan temuan saja. Tidak ada kode, workflow, `package.json`, atau `tools/` yang diubah di PR ini.

- **Yang diaudit:** `origin/main` pada commit `5e16d43` (13 Des 2026). PR terbuka (#43, #44, #45, #46) **tidak** ikut diaudit sebagai kondisi `main`. Temuan yang sudah ditangani PR terbuka atau task lain ditandai di bagian "Sudah ditangani".
- **Cara:** membaca kode di `src/` dan `README.md`; menjalankan `src/` di Chromium headless (Playwright, lokal, viewport 320–390 px) lewat skrip sementara yang tidak di-commit; menghitung metrik kasus dengan solver game lewat `node:vm`. Setiap temuan mencantumkan langkah atau file yang bisa diulang.
- **Tingkat:** tinggi = merusak alur utama atau menyesatkan pemain; sedang = mengganggu atau berisiko, ada jalan keluar; rendah = polesan atau kebersihan.

## Yang tidak bisa dicek

- **Perangkat sentuh nyata** (ukuran jempol, gestur, keyboard layar, tombol Back Android, notch). Semua uji di Chromium desktop dengan viewport yang diperkecil.
- **Pembaca layar** (TalkBack, VoiceOver, NVDA). Hanya atribut ARIA dan urutan fokus yang bisa dibaca dari kode.
- **Pemain sungguhan.** Tingkat kesulitan dan kejelasan onboarding di bawah adalah penilaian dari data dan kode, bukan hasil uji main.
- **Performa di ponsel kelas bawah dan jaringan seluler.** Angka waktu dan ukuran diukur di mesin dev dan dari disk.
- **Browser lain** (Safari/iOS, Firefox) dan mode offline sungguhan.
- **GitHub Actions.** Workflow belum pernah dilihat berjalan di GitHub oleh sesi ini.
- **Audio.** Tidak ada aset suara sama sekali.
- **Konten cerita.** Tidak ada penilaian kelayakan budaya atau sensitivitas dari pembaca manusia di luar pembacaan sesi ini.

## Ringkasan

Nomor kasus di laporan mengikuti tabel README (1–30 berurutan), kecuali dicatat lain (lihat A-12).

| ID | Tingkat | Temuan |
|---|---|---|
| A-01 | tinggi | Teks keterangan karakter terpilih berada di bawah lipatan layar ponsel yang lebih pendek |
| A-02 | tinggi | "Kasus berikutnya" dari kasus 11 melompat ke Mode Khusus 9×9 |
| A-03 | sedang | Pengaturan musik dan efek suara tidak berefek apa pun |
| A-04 | sedang | Tidak ada onboarding; kasus pertama bukan yang termudah |
| A-05 | sedang | Kesulitan tidak progresif antar kasus, dan acak antar kode di mode acak |
| A-06 | sedang | Data cerita per orang (alibi, rahasia) tidak pernah ditampilkan |
| A-07 | sedang | Skor, penalti, dan waktu tidak punya konsekuensi nyata |
| A-08 | sedang | Navigasi layar tidak memakai riwayat browser |
| A-09 | sedang | Muat awal 4,1 MB, total aset 14 MB, plus font dari server luar |
| A-10 | sedang | Generator acak: gagal diam-diam pada satu kasus dan satu susunan bisa 0,7 detik |
| A-11 | sedang | Tes belum mencakup alur UI, teks, dan aksesibilitas |
| A-12 | rendah | Nomor kasus di Pilih Kasus melompat dari 11 ke 13 |
| A-13 | rendah | Nama dan korban berulang antar kasus; 37 id orang untuk 230 peran |
| A-14 | rendah | Teks Aturan: "Bantuan … mengurangi skor jika salah" tidak akurat |
| A-15 | rendah | Nama karakter terpotong di kartu pada 360 px |
| A-16 | rendah | Kasus terakhir berujung tombol mati "Kasus baru segera hadir" |
| A-17 | rendah | "Waktu terbaik" membandingkan susunan acak yang berbeda |
| A-18 | rendah | Undo setelah Bantuan tidak mengembalikan jumlah bantuan dan skor |
| A-19 | rendah | Dokumentasi: klaim "makin besar" tidak cocok data, tidak ada LICENSE/CONTRIBUTING |

---

## Temuan

### A-01 (tinggi) Keterangan karakter terpilih ada di bawah lipatan layar

- **Bukti.** Buka kasus mana pun di 360×740, ketuk satu kartu karakter, lalu ukur `#clueBox`:
  - 360×740, kasus 1 (7×7): kotak berada di y=723–825, tinggi layar 740. Hanya 17 px bagian atas yang terlihat.
  - 360×740, kasus 4 (8×8): y=751–853, seluruhnya di bawah lipatan.
  - 360×640, kasus 1: y=706–808, tinggi layar 640 (halaman hanya bergeser 17 px).
  - 390×844, kasus 4 (8×8): y=745–847, tinggi layar 844, hampir semuanya terlihat. Jadi masalah terutama pada layar lebih pendek dari ±800 px.
  - Halaman tidak menggulir sendiri ke kotak keterangan setelah kartu diketuk.
  - Tangkapan layar 360×740 menunjukkan kotak "Keterangan!" baru mulai di tepi bawah layar (`renderClue()` di `src/js/ui.js`, markup di `index.html`).
- **Dampak.** Di layar pendek keterangan adalah informasi inti teka-teki. Pemain harus menggulir bolak-balik antara papan dan keterangan setiap kali memilih karakter.
- **Usul.** Gulirkan otomatis kotak keterangan ke dalam layar saat kartu diketuk, atau pindahkan keterangan ke atas deretan kartu (atau jadikan sticky), atau ringkas header dan toolbar di layar pendek.
- **Belum dicek.** Perilaku di ponsel nyata dengan bilah alamat yang berubah tinggi.

### A-02 (tinggi) "Kasus berikutnya" dari kasus 11 masuk ke Mode Khusus 9×9

- **Bukti.** `verdict()` di `src/js/ui.js` memakai `hasNext = S.idx+1 < LEVELS.length` dan `startLevel(S.idx+1)`. `LEVELS[11]` adalah `joglo-lurah` (9×9, Mode Khusus). Diulang di Chromium: mulai `kereta-malam-surabaya` (indeks 10), selesaikan dengan solusi, tekan "Kasus berikutnya" → `S.lv.id === 'joglo-lurah'`, 9×9. Sebaliknya, setelah menyelesaikan Mode Khusus, "Kasus berikutnya" membuka kasus ke-13 di daftar.
- **Dampak.** Pemain yang menyelesaikan kasus 11 dipaksa ke papan 9×9 terbesar, melompati urutan daftar utama. Mode Khusus seharusnya terpisah.
- **Usul.** Hitung "berikutnya" dari `MAIN_IDX` (urutan daftar utama), dan untuk Mode Khusus tampilkan "Daftar kasus" saja.

### A-03 (sedang) Pengaturan musik dan efek suara tidak berefek

- **Bukti.** `src/js/audio.js` (komentar kepala): "Aset audio belum ada … belum ada suara yang terdengar". `src/assets/audio/` kosong (hanya `.gitkeep`). Layar Pengaturan (`index.html`, `#icoMusic`, `#icoSfx`) tetap menampilkan saklar dan slider volume Musik dan Efek suara yang menyimpan nilai ke `dgrid:settings`.
- **Dampak.** Pemain mengira ada suara yang rusak atau mati.
- **Usul.** Sembunyikan kontrol audio sampai aset ada, atau beri keterangan "segera hadir". Atau tambahkan aset audio sederhana (klik, benar, salah).

### A-04 (sedang) Tidak ada onboarding; kasus pertama bukan yang termudah

- **Bukti.** Di penyimpanan kosong: Mulai → modal intro kasus 1 (`showIntro()`) → Mulai → banner "TEMPATKAN TERSANGKA". Aturan hanya muncul bila pemain menekan "Aturan". Tidak ada tutorial berpandu. Metrik di A-05: kasus 1 (`vila-kenanga`, 7×7) rata-rata 4,3 kotak kandidat per tersangka berdasarkan clue masing-masing, sedangkan `penginapan-kaki-gunung` (6×6, kasus 6) 2,4 dan `warung-kelontong-rebutan` (8×8, kasus 27) 2,4.
- **Dampak.** Pemain baru mulai dari papan 7×7 dengan 6 tersangka tanpa penjelasan konsep "sendirian bersama korban" sebelum melihat papan.
- **Usul.** Tampilkan Aturan otomatis sekali di kunjungan pertama; sediakan kasus latihan kecil (mis. 4×4 dengan langkah berpandu) atau urutkan kasus termudah lebih dulu.
- **Belum dicek.** Tidak ada pemain baru yang diuji.

### A-05 (sedang) Kesulitan tidak progresif; di mode acak sangat bervariasi

- **Bukti.** README menyebut "30 kasus dengan denah makin besar (6×6 sampai 8×8)". Ukuran menurut urutan daftar: 7,6,7,8,6,6,6,7,7,7,7,(9),8,8,8,8,7,7,7,7,7,8,… (lihat daftar di README bagian Kasus), tidak monoton.
  - Metrik kasar: rata-rata jumlah kotak yang memenuhi clue milik satu tersangka sendiri (makin besar, makin banyak deduksi). Diukur dengan `solve`/`clueOk` engine. Rentang kasus lama: 2,4 sampai 8,0. Kasus 9 `kostum-pentas-tujuhbelasan` (7×7) = 8,0 dan kasus 8 `hujan-kebun-teh` (7×7) = 6,7, lebih tinggi dari semua kasus 8×8 (rentang 2,4–5,9).
  - Mode acak (default aktif): 40 seed per kasus, metrik yang sama. `kedai-senja` 2,0 sampai 4,8; `siaran-terakhir-gunawan` 1,8 sampai 5,8; `piala-hilang-hari-lomba` 2,8 sampai 6,0; `kontes-kucing-se-kecamatan` 2,1 sampai 6,6. Kasus yang sama bisa jauh lebih mudah atau sulit menurut kode.
- **Catatan.** Metrik ini hanya perkiraan kasar (tidak memodelkan langkah deduksi manusia). Ini bukti ketidakkonsistenan, bukan peringkat kesulitan yang valid.
- **Usul.** Tentukan metrik kesulitan yang disepakati (mis. jumlah simpul pencarian solver, jumlah clue yang langsung menentukan satu kotak), beri label tingkat di kartu kasus, dan di mode acak tolak atau tolong-pilih seed dalam rentang tingkat target.

### A-06 (sedang) Data cerita per orang tidak pernah ditampilkan

- **Bukti.** Hampir semua orang di `src/data/levels.js` punya `story: {rahasia, alibi, pengecoh}`. `grep -n "alibi\|rahasia\|pengecoh" src/js/*.js` hanya menemukan satu pemakaian: kalimat tetap "… punya alibi." di `verdict()` ketika tuduhan salah. README bagian Menambah kasus juga menyebut "belum ditampilkan di UI". Layar hasil juga tidak menampilkan motif atau alibi pelaku.
- **Dampak.** Cerita yang sudah ditulis (230 peran) tidak terpakai; tuduhan salah dan akhir kasus terasa hambar.
- **Usul.** Tampilkan `alibi` tersangka yang dituduh salah, dan `rahasia`/`motif` pelaku di layar "Kasus terpecahkan".

### A-07 (sedang) Skor, penalti, dan waktu tidak punya konsekuensi nyata

- **Bukti.** Di `src/js/ui.js`: `BASE_SCORE=1500` sama untuk semua ukuran papan; `penalize()` memakai `Math.max(0, …)` sehingga skor berhenti di 0; Selidiki dan Tuduh bisa diulang tanpa batas; waktu (`elapsed()`) tidak masuk skor. Timer (`setInterval` di akhir `ui.js`) memakai `Date.now()` dan tidak berhenti saat halaman tersembunyi atau saat membuka Pengaturan (`grep visibilitychange` kosong).
- **Dampak.** Menebak (Selidiki berulang, menuduh semua tersangka satu per satu) tidak merugikan setelah skor mencapai 0; kasus 6×6 dan 9×9 bernilai sama; waktu yang tampil tidak mencerminkan waktu bermain.
- **Usul.** Skala skor dengan ukuran/tingkat, hitung waktu dalam skor atau hilangkan klaim "waktu terbaik", jeda timer saat tab tidak aktif atau Pengaturan terbuka, dan batasi Selidiki atau tuduhan.

### A-08 (sedang) Navigasi layar tidak memakai riwayat browser

- **Bukti.** `go()` di `src/js/ui.js` hanya menukar kelas `show`. `src/js/router.js` hanya komentar. `grep pushState\|popstate\|hashchange\|history src/js index.html` kosong. Diulang di Chromium: `history.length` 2 sebelum dan sesudah empat pindah layar (`levels`, `settings`, `help`, `menu`), `location.hash` kosong.
- **Dampak.** Di peramban ponsel, tombol/gestur Back keluar dari game alih-alih kembali ke layar sebelumnya; tidak ada tautan langsung ke kasus.
- **Usul.** Dorong state ke `history` (hash seperti `#/kasus/3`) dan tangani `popstate`; tetap jalan dari `file://`.
- **Belum dicek.** Perilaku Back di perangkat Android/iOS nyata.

### A-09 (sedang) Ukuran muat awal dan ketergantungan font eksternal

- **Bukti.** Ukuran berkas (`find src/assets`): total 14 MB; `img/menu` 5,3 MB (`menu_bg_landscape.png` 2,19 MB, `menu_bg_portrait.png` 2,15 MB), `img/obj` 3,6 MB (52 PNG), `img/char` 2,5 MB (37 PNG), `img/floor` 1,3 MB, `img/ui` 0,75 MB. Diukur lewat Playwright (`response.sizes()`): menu utama memuat 32 berkas = 4,09 MB (waktu `load` 197 ms dari disk); setelah membuka kasus 1 jadi 61 berkas = 6,12 MB. Semua PNG. `index.html` memuat font dari `fonts.googleapis.com` (`<link rel="stylesheet">` memblokir render).
- **Dampak.** Di jaringan seluler, layar menu bisa menunggu beberapa detik; font dari pihak ketiga gagal saat offline dan memberi pihak luar alamat IP pemain. README menekankan bahwa game tetap jalan dari `file://` tanpa build.
- **Usul.** Konversi latar menu dan sprite ke WebP/AVIF atau ubah ukuran (latar 2 MB → ratusan KB), muat latar sesuai orientasi saja, dan hosting-sendiri font (atau pakai font sistem sebagai cadangan yang jelas).
- **Belum dicek.** Waktu muat di jaringan dan perangkat nyata. Console tidak mencatat kegagalan muat apa pun pada `main` (lihat A-20 untuk PR #46).

### A-10 (sedang) Generator acak: jatuh ke clue tetap secara diam-diam dan latensi tinggi

- **Bukti.**
  - `generateCase()` (`src/js/generator.js`) bisa mengembalikan `null`; `startLevel()` lalu memakai clue tetap dan `code=null` tanpa pesan. Diulang via `vm` dengan 60 seed (`100000 + s*13337`): hanya `piala-hilang-hari-lomba` yang gagal, 5 dari 60 (≈8%). Dengan 30 seed lain (`100000 + s*7919`) di Chromium: kasus itu gagal 4 dari 30, indeks 19 gagal 1 dari 30.
  - Latensi: pada 30 seed per kasus di Chromium headless, waktu terburuk satu panggilan `generateCase()` adalah 710 ms (`rahasia-bioskop-tua`, 8×8). Pemanggilan di thread utama saat `startLevel()`.
  - `validLevels` memecahkan semua kasus saat memuat (≈5 ms untuk 31 kasus), jadi masih murah.
- **Dampak.** Pada kasus yang gagal, pemain tidak mendapat kode kasus dan tombol "Main lagi" hilang tanpa penjelasan; di perangkat lambat, jeda 0,7 detik (mungkin beberapa kali lipat) terasa membeku.
- **Usul.** Coba lagi dengan seed berikutnya sebelum menyerah, tampilkan indikator singkat saat membuat susunan, dan pertimbangkan batas waktu atau pra-hitung seed yang valid. Tes uniknya susunan acak masuk ke #19 (lihat "Sudah ditangani").

### A-11 (sedang) Tes belum mencakup alur UI, teks, dan aksesibilitas

- **Bukti.** Di `main`: hanya `npm test` (`tools/validate-cases.js`: data lengkap, solusi unik). Tidak ada tes untuk: alur Selidiki → Tuduh → hasil, Undo/Redo, Bantuan, "Kasus berikutnya" (yang akibatnya A-02 lolos), penyimpanan progres dari UI, keyboard/ARIA (PR #40), tata letak pada lebar sempit (A-01), konsistensi teks clue (`clueHTML`), dan tidak ada linter. Smoke test dan tes progres masih di PR #42 dan #16.
- **Dampak.** Regresi UI (seperti A-01 dan A-02) baru ketahuan saat dimainkan manual.
- **Usul.** Setelah #42 di-merge, perluas smoke test dengan satu alur "pecahkan kasus lewat UI" (memakai solusi dari solver), dan tambahkan pemeriksaan tata letak sederhana (elemen inti terlihat di 360×740).

### A-12 (rendah) Nomor kasus melompat dari 11 ke 13

- **Bukti.** `caseCard()` menomori `i+1` dengan `i` indeks di `LEVELS`, sedangkan `joglo-lurah` (indeks 11) tidak masuk daftar utama. Di Chromium, `#levelList .lv .n` pada `main` = `1,2,…,11,13,14,…,31`; Mode Khusus menampilkan "12". README bagian Kasus menomori 1–30 berurutan. Judul bar permainan juga "Kasus 13" untuk kasus utama ke-12.
- **Usul.** Nomori kasus utama berurutan (indeks di `MAIN_IDX`) dan beri Mode Khusus label sendiri.

### A-13 (rendah) Nama dan korban berulang antar kasus

- **Bukti.** Dihitung dari `levels.js`: nama korban berulang: Bu Melati ×4; Pak Gunawan, Pak Wiranto, Pak Kusno ×3; Mas Bayu, Om Herman ×2. Semua 37 `id` orang dipakai di lebih dari satu kasus (230 peran, 37 potret `char_<id>.png`), dan 36 `id` dipakai dengan peran berbeda (mis. `ratna` = pemilik vila, bibi pengantin, tetangga, pedagang baju, calon lurah, ketua panitia kontes).
- **Dampak.** Karakter yang sama muncul dengan peran berbeda; pemain bisa mengaitkan kasus yang sebenarnya tidak berhubungan. Ini bisa disengaja (pemeran tetap), tetapi tidak dinyatakan di mana pun.
- **Usul.** Nyatakan sebagai pilihan desain (pemeran tetap) atau tambah variasi nama dan potret untuk kasus baru.

### A-14 (rendah) Teks Aturan tidak akurat soal Bantuan

- **Bukti.** `helpHTML()`: "Bantuan (maks. 3) dan Selidiki mengurangi skor jika salah." `hint()` selalu memanggil `penalize(PEN.hint)` (diulang: skor 1500 → 1350 setelah satu Bantuan, tanpa ada yang salah). Hanya Selidiki yang mengurangi skor jika salah.
- **Usul.** Tulis "Bantuan mengurangi 150 skor; Selidiki mengurangi 50 jika belum tepat". (PR #44 menulis ulang teks bantuan; periksa ulang setelah di-merge.)

### A-15 (rendah) Nama karakter terpotong di kartu

- **Bukti.** Tangkapan layar 360×740 kasus 1: kartu menampilkan "Pak Da…" dan "Pak He…" untuk Pak Darto dan Pak Hendra.
- **Usul.** Izinkan dua baris, kecilkan huruf, atau tampilkan nama lengkap di kotak keterangan (sudah ada, tapi terkena A-01).

### A-16 (rendah) Ujung daftar berujung tombol mati

- **Bukti.** `verdict()`: bila `S.idx+1 >= LEVELS.length`, tombol "Kasus baru segera hadir" `disabled`. Pada `main` ini terjadi di kasus utama terakhir (indeks 30).
- **Usul.** Ganti dengan pesan selesai dan tombol "Daftar kasus"/"Mode Khusus".

### A-17 (rendah) "Waktu terbaik" membandingkan susunan yang berbeda

- **Bukti.** `verdict()`: `best: prev.best ? Math.min(prev.best, secs) : secs`, disimpan per `id` kasus. Di mode acak setiap kode menghasilkan clue berbeda dengan tingkat berbeda (A-05), jadi waktu 1:10 pada susunan mudah menimpa 4:30 pada susunan sulit.
- **Usul.** Simpan waktu terbaik per kode, atau hanya hitung pada mode clue tetap.

### A-18 (rendah) Undo setelah Bantuan tidak mengembalikan hitungan dan skor

- **Bukti.** Diulang: Bantuan pada kasus 1 (`hints`=1, skor 1350, 1 orang terpasang), lalu klik `#undoBtn` → orang terlepas (0 terpasang), `hints` tetap 1, skor tetap 1350. `snap()` hanya menyimpan `pos`, `marks`, `notes`.
- **Catatan.** Bisa disengaja (bantuan sudah "terpakai"). Tidak ada teks yang menjelaskan.
- **Usul.** Jelaskan di Aturan atau ubah perilaku.

### A-19 (rendah) Dokumentasi

- **Bukti.** README memuat klaim "denah makin besar" (lihat A-05) dan tabel kasus bernomor 1–30 yang tidak cocok dengan nomor di aplikasi (A-12). Tidak ada `LICENSE` atau `CONTRIBUTING.md` di akar repo (`ls -a`). Panduan menambah kasus dan penjelasan `tools/engine.js` yang usang sudah ditangani PR #45 dan #43.
- **Usul.** Tambah LICENSE dan ringkas CONTRIBUTING; sinkronkan tabel README dengan aplikasi setelah A-12.

### A-20 (rendah, terkait PR terbuka) Aset opsional yang gagal dimuat

- **Bukti.** Pada `main`, tidak ada permintaan yang gagal: 52 jenis benda punya `obj_<kind>.png` dan 37 `id` orang punya `char_<id>.png`; dengan Playwright `requestfailed` kosong. Di PR #46 (10 kasus baru), dihitung dari `levels.js` di branch itu: 16 jenis benda baru (mis. `radio`, `globe`, `speaker`, `kendi`, `perahu`) dan 63 id orang baru tidak punya sprite/potret. Kasus contoh di PR #45 juga memicu empat "Failed to load resource" ketika ditambahkan sementara ke game (id orangnya belum punya potret). Game jatuh ke emoji (`onerror`) sehingga tidak rusak, tetapi console menampilkan "Failed to load resource" dan gaya visualnya tidak seragam dengan kasus lama.
- **Usul.** Tambahkan sprite/potret, atau muat aset opsional hanya bila daftarnya diketahui (mis. daftar aset di data) agar tidak ada permintaan 404.

---

## Sudah ditangani task atau PR lain

Tidak diulang sebagai temuan baru.

| Topik | Ditangani oleh | Catatan |
|---|---|---|
| Sel 8×8 (40 px) dan 9×9 (35 px) di bawah 44 px pada 360 px | Task #18 | Diketahui sejak PR #40 |
| Kontras tombol gradien, teks di atas gambar, mode teks besar | Task #19 | Belum diukur di PR #40 |
| Apakah `generator.js` selalu menghasilkan solusi unik | Task #19 (sebagian di PR #44: 123 susunan acak) | A-10 hanya menambah bukti soal `null` dan latensi |
| Bantuan langsung menunjuk kotak pasti (spoiler) | PR #44 / task #6 | `hint()` di `main` menaruh karakter di kotak benar |
| Tes setiap tingkat petunjuk terhadap solusi unik | PR #44 / task #7 | |
| Tes penyimpanan progres | PR #16 (commit lokal, belum di-push) | |
| Smoke test headless | PR #42 / task #10 | |
| `tools/engine.js` usang dan dependabot | PR #43 / task #17 | |
| Panduan menambah kasus + validasi satu kasus | PR #45 / task #15 | |
| 10 kasus baru | PR #46 / task #20 | A-20 mencatat aset yang belum ada |
