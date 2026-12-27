/* SERVICE WORKER: menyimpan seluruh berkas game di perangkat supaya bisa dimainkan tanpa internet. Didaftarkan src/js/pwa.js.
   FILES dibuat `node tools/make-sw.js` (jangan diubah tangan); `npm test` gagal bila tidak cocok dengan isi repo.

   - Tiap berkas disimpan dengan kunci <path>?v=<sidik isi>. Versi baru hanya mengunduh berkas yang berubah, dan
     pengunduhan yang terputus dilanjutkan pada percobaan berikutnya.
   - Sidik (integrity) diperiksa saat mengunduh. Bila server masih mengirim berkas lama, pemasangan batal dan versi yang
     sudah tersimpan tetap dipakai, jadi tidak pernah ada campuran dua versi.
   - Versi baru menunggu sampai halaman selesai dimuat (pesan 'pakai-versi-baru'), lalu dipakai saat game dibuka lagi.
   - Berkas di luar daftar (mis. gambar yang belum ada) tidak disentuh: langsung ke jaringan. */
'use strict';
const CACHE='detektif-grid';
/* FILES:mulai */
const FILES={
"index.html":"xxNalhaLNaN+//J43Hjjnj3JN96osTiturfDv3dxs8Q=",
"manifest.webmanifest":"Vv0seit6PV+5R+Bg3AKXkiR6KpsePni7smblrWrBGrc=",
"src/assets/fonts/fredoka-latin.woff2":"mdbHjgQ3ENT4PtkHFneXmLewTraQ9z4K0OjzLR8OmMI=",
"src/assets/fonts/lilita-one-latin.woff2":"0lddT6NjJYCq/LzfaXiztX4US5DPW9nCyYGU8ouGlwQ=",
"src/assets/img/char/char_anton.webp":"nOCOqzwtPjtC5Q8UqCKXFOXj5epNN0q3u86Jh299bb4=",
"src/assets/img/char/char_arif.webp":"DH7aDZchCKDKSrnk1Wg2YgargQtiF7zfNIDKKgvw9x4=",
"src/assets/img/char/char_ayu.webp":"q9DkPErKh+OhidJ2YSSFZhXO7CU+Y4/A906q7MGDiJo=",
"src/assets/img/char/char_bayu.webp":"4iFR5ZJ0UnGrTuvOBUKrzomgQvYuvTN0LO8d8znQXJQ=",
"src/assets/img/char/char_bima.webp":"s7dues3mMbeZ8LpBr3l+ZbnxVnLrPPOPJesY2DedLAU=",
"src/assets/img/char/char_chef.webp":"4nfgLZY5HuxHDVBaiun4c8+m6FH7pY4y60nwCZwCfmM=",
"src/assets/img/char/char_darmo.webp":"xrD5uAb0T6bokKJ2u9lqfMbLz1u9pkHPLUtVA9Vdof4=",
"src/assets/img/char/char_darto.webp":"8eswlSOh15Ms3h2Sldweh/dyLVAmH1u1Woo/B03NdfA=",
"src/assets/img/char/char_dewi.webp":"15dt04yjigFV58TY5ceS3Bq1VrI71RmzF0nObwmKsnA=",
"src/assets/img/char/char_dimas.webp":"yUBCBYdsAu8djPANJ5QTPXNNVLJJTrxk1k0CLiZNdjI=",
"src/assets/img/char/char_galih.webp":"F1/LkdaoTmH/C/LMGQqDTzbfa7gbV1tVZaL9Kc4OYPA=",
"src/assets/img/char/char_gunawan.webp":"njErcPyE41JpupHlKHxCeo2TBDDKc9h6tN4QsuKWS1o=",
"src/assets/img/char/char_hendra.webp":"7SSryyQTC/ZEoTQ1AnPW8ds1NAkXn06vc4amD/Tf55s=",
"src/assets/img/char/char_herman.webp":"5XOO0e3CFzfiafEvqV8SXZvuQZ3vCkXbEBwZaDGNhI0=",
"src/assets/img/char/char_joko.webp":"BF7lFQNtv4rXjyCtdQ1f0ufK5dOy2O6h4dPFqyeBD/Y=",
"src/assets/img/char/char_joni.webp":"BZXD4IYPn7aC0zXk2Ae8LGAnKtr4U7iW3VhDnykabpY=",
"src/assets/img/char/char_kapten.webp":"AVLz42/Ow+FyE479OyJt84I/b5CRxfHAUjhWmHL9+Is=",
"src/assets/img/char/char_kevin.webp":"4vrifS8foqWTlvcFU2FViNsYgx6IlhqWAB9eRHoMmKg=",
"src/assets/img/char/char_kusno.webp":"c3ZrWEWteDhn6261qsOrEjxihpGQKJlXyiLI1IaQLw4=",
"src/assets/img/char/char_laras.webp":"xiBkwz5A46YqqtiXkhKM5Xgg/NW+3E5X13JxBF1KlGs=",
"src/assets/img/char/char_melati.webp":"KgQIU/+pKk3YE3fgLOdtrLGF/QSgIPqKc+PlcbbxRGc=",
"src/assets/img/char/char_nadia.webp":"+aKY3nYJzGBhOUJ3I7DfnUizdDkEeDg5U4UyZpP6tf8=",
"src/assets/img/char/char_pakdin.webp":"k3YdMUj7cibX8IAYf+h1AK3CnhmUdI9R7phlmYnVjis=",
"src/assets/img/char/char_parjo.webp":"VZvDeue9dDRVoth83SeWM3wZgKdjkOs+QFcNEErIftA=",
"src/assets/img/char/char_ratih.webp":"UaUlvntH+BugBwZPFrlNjIErhTv8Roep/2xJS574GbU=",
"src/assets/img/char/char_ratna.webp":"8YQxseCqFOzigqCuGE4v29unlpmA7xkPm480Og/1Zrk=",
"src/assets/img/char/char_rina.webp":"lrZ5erc6xQUYk6r48jmwaFZq6r1qfxHWYPX0O3Tyh4s=",
"src/assets/img/char/char_rio.webp":"83bgaxOW94IAYev2ICzbo2PSDkii0UvhKfRtEr0UJ1A=",
"src/assets/img/char/char_santoso.webp":"P61CFkDBNhBlYVK2/eJ/8tnLYMJPqfJfyszDnRex4mk=",
"src/assets/img/char/char_sekar.webp":"cq0/WydFEosJRFbujQIRQ5MPyYYUniSrObnysDhNN88=",
"src/assets/img/char/char_sinta.webp":"EUpg3utmJpKapMw4ofMUKJg0L50AsGfyyMzRy3Umcgk=",
"src/assets/img/char/char_sri.webp":"nqaXAZ/octA87xPRwyr/UlNpVqZi/Euh4eBesakKCFQ=",
"src/assets/img/char/char_sumi.webp":"ad0AvP9omcoYKUe5CpzZwz1ZCot9bIWgEUeRmCdTzG0=",
"src/assets/img/char/char_tini.webp":"aCkf0VStdXLPG62OiLrPge0SU/La9tcKp7nzFSrcokY=",
"src/assets/img/char/char_tuantan.webp":"KjtYR6b1xp7L5RU2txd2a4KagweQOv+uc6Iu3YmdEyE=",
"src/assets/img/char/char_ujang.webp":"KH4Z0e6aJvlzrBvf2QO0dekzbY6iSzTJrdQuzCgSNWo=",
"src/assets/img/char/char_wiranto.webp":"SvItze4FlIe8fBwBrUD6zj+rOz2wYbxNsXt82BlEh7Y=",
"src/assets/img/floor/floor_concrete.webp":"NoRJ1Z5PZ1U1LBuGHlg73tnTOeKIhxSvMmIkvJ3VjmU=",
"src/assets/img/floor/floor_darktile.webp":"oeCTorZ6AnOyWvSG8gOeBSP33KfwBnDay3HjU3fGt3s=",
"src/assets/img/floor/floor_darkwood.webp":"ptRZkGSQS2sXjF30601xaXJaaKj0AKqysU1OtqOByZ0=",
"src/assets/img/floor/floor_deck.webp":"YRU6K2ftF6XgMHFTmWDZI4idfcKWmZo59mJwFw7JFjI=",
"src/assets/img/floor/floor_grass.webp":"9a01O36GgslzUgNAOxPySgaOrtfEB/INdIfSGue6RIk=",
"src/assets/img/floor/floor_grass2.webp":"3XrG7BkOWF4+FA13PUqg2+3OreiZ3fxYIaU5G6uOeoQ=",
"src/assets/img/floor/floor_grate.webp":"lfZbETmcvuiRMsoDxfb7efTr7GA3sHNtgCa/iS0vQ3Y=",
"src/assets/img/floor/floor_lightwood.webp":"9QSFXNUfXI5Sgdg5X+u94lM9SRt9dP1KfdB9okRAiZ8=",
"src/assets/img/floor/floor_lilac.webp":"91vee42rrFIuxnt+tOZlHlPX1VYJVVTQ90G9tNphQDk=",
"src/assets/img/floor/floor_marble.webp":"FlSOXC/yCn8Sp4ml56Pf6geIhcMuAGCSeRuPDxNv7vw=",
"src/assets/img/floor/floor_parquet.webp":"0yVmkvDTMezXVbPLK3RJcyVEVt7CUQ0l05xYQ4QG4AM=",
"src/assets/img/floor/floor_pooltile.webp":"Ks8bekHMHnhEnVVW5zX032rsb0KQZgZFzCJkb5aMBzY=",
"src/assets/img/floor/floor_stone.webp":"ToVqorN/JrBKcwjEEXVpV0DDGHQbnTxZlxvOcCGC4AA=",
"src/assets/img/floor/floor_terracotta.webp":"gvIPK5ZLPwoarBj6cuiKT/oDM6RA9X9ej/ajo981OwE=",
"src/assets/img/floor/floor_tiles.webp":"18T4duvyVjirvYT83MlMlSvH3pRwBywd6eC/6R7RoA4=",
"src/assets/img/menu/cara_main.webp":"eXQS3ruPTKEP0NJ/yIq+Hs9sKcILUC7LbqChtd+ll4c=",
"src/assets/img/menu/menu_bg_portrait.webp":"rAe9LTlvTkHR7TVuafkk+s/vJKKBqtxNJfqzcEOOjXE=",
"src/assets/img/menu/menu_logo.webp":"SOGBbsfJ49rNAGgOvO1Xrz1IgWpZGWautrgX1CicirM=",
"src/assets/img/menu/tentang.webp":"DGJRATViJu4xkEkCbDzmsvkEC3ri0FdCPnBK0JWxFig=",
"src/assets/img/obj/obj_airmancur.webp":"ZvUsSwiL4CoialKHWe5Ii/lK9ja5ex8O14aHvADEKx8=",
"src/assets/img/obj/obj_arsip.webp":"KWWCGoEY14YZk+8p7Yo4+5UVg8vyOZWbll8ucAYz/Hg=",
"src/assets/img/obj/obj_bangku.webp":"covrpCJqVp646wiCmC3uZaUSfK60fRMi0lKJ02ROF+k=",
"src/assets/img/obj/obj_etalase.webp":"ub2/T8E1fuPKhUqbfWgErpEIfUPzeBVNPf/6PJDEqBs=",
"src/assets/img/obj/obj_gamelan.webp":"cMlrWT3FR9NrX6d2CZ8JNENH7O5k7q5I+tK3AeAd5E0=",
"src/assets/img/obj/obj_gentong.webp":"Zf3vO3UBsUOkniQhW2YmW3twgMuVCgK2Oq3HJWf3x2A=",
"src/assets/img/obj/obj_jam.webp":"qQverM/9vvqACAniMbEb5VoEWqQMF7AlYjODCEWJUQ4=",
"src/assets/img/obj/obj_jangkar.webp":"DtpVp65/dCgIEbwORe9lfbUM9+ehMCXlGQcyhLYy2Zc=",
"src/assets/img/obj/obj_kandang.webp":"j97zQLLm13B76U59yHRoGyVMCwqiTVO9HoJhmos/Ycg=",
"src/assets/img/obj/obj_kardus.webp":"QLdDm/nVRy4i7ABrbmYPoZVvcFGgZ6713p3j7SvZZW4=",
"src/assets/img/obj/obj_karpet.webp":"pBdQ3rvLRyxvSPxEzwRfUhgpixCkePLXo2h4HA4mHn4=",
"src/assets/img/obj/obj_kasir.webp":"ngrKbShQA9HR1X2FIaK4DYb6JYai2RW45IVFrNtDAUw=",
"src/assets/img/obj/obj_kasur.webp":"FHJxBmViEOZ0r8rQDuNToQXvLaJ2tyZeVxerR6HNlMs=",
"src/assets/img/obj/obj_kayu.webp":"ltjD//CShIEBkFr4YgUOiyD7l/UcanE3p7uLJBaOfJw=",
"src/assets/img/obj/obj_kemudi.webp":"mPYVM6lrnYXvuyq+P4Quch3XA8eF9k/NXdS+wORKnFk=",
"src/assets/img/obj/obj_kolam.webp":"PmxuTMuiw5A35CKGFvCKhFqP9x/jzGSNmCoUVfDM0/I=",
"src/assets/img/obj/obj_kompor.webp":"VK1BYtAvcuYi5o/DH310RCiHMqvP1RxqvaOeGUSCHGo=",
"src/assets/img/obj/obj_koper.webp":"hmRjCdoP6nyAorAeEw1jNWjZ0Yk4uzGy2VwHueNy9Vg=",
"src/assets/img/obj/obj_kue.webp":"/Bw3EhvMQeKecJW65UeYokmkkHZNA2In6PmET1Z9jug=",
"src/assets/img/obj/obj_kursi.webp":"xto3y4ONS9V8DEUptUIEPfCs5I73LmCIcZr1ugyUg3k=",
"src/assets/img/obj/obj_lampu.webp":"VTb86iLGh4Np7F/NbV18sDqvR53c1Y9rvUuaTKI28Y0=",
"src/assets/img/obj/obj_lemari.webp":"JVg3/p8d2aFuxe72m2Mzmi9b8vU003K1lEgsb2jau7g=",
"src/assets/img/obj/obj_lukisan.webp":"BDxXG+PTpydX4JkFV17QQcgZRaKn7sK/mqa2eeHWOSk=",
"src/assets/img/obj/obj_meja.webp":"9esGwH3mzCzgdXEpxk4ETLLtQCFyFcbI+FMC3X/6his=",
"src/assets/img/obj/obj_mejakerja.webp":"O9vsf+W0S2PWvXB4Heb2SPGpaPAtE+qljtx4j2qGvuQ=",
"src/assets/img/obj/obj_mejamakan.webp":"9esGwH3mzCzgdXEpxk4ETLLtQCFyFcbI+FMC3X/6his=",
"src/assets/img/obj/obj_mejatulis.webp":"0IyR6i0yf4YS0eYSdDdSg7vkSbfceUqGvtbW1BVnDoc=",
"src/assets/img/obj/obj_mesin.webp":"vJ683slmw6H8o0IssttSe5Noek3nCEzGJeYnOTnYamY=",
"src/assets/img/obj/obj_mesinkopi.webp":"s0zKX0h9k4rhbmVClyb7uyVnl1zxQJ2ESu4MRrIUfFo=",
"src/assets/img/obj/obj_patung.webp":"cPdoJoOjZ5SnlQcdl2mRXA4gVcURp44E9Ag9/R7Ye6s=",
"src/assets/img/obj/obj_payung.webp":"t14sV/uB02YvfgqyHC9lStRBQQuyjdQ9nvJJ/JiQffA=",
"src/assets/img/obj/obj_payungpantai.webp":"q6b9r1ARsNz4lo/7Rdqmnn8pOhj7MjZcRsKk3rTVkiI=",
"src/assets/img/obj/obj_pelampung.webp":"0w40Jp7aalIS8wU3b84ShIjXerzcVrysHpf8v6MeGJ4=",
"src/assets/img/obj/obj_perkakas.webp":"UeouDekM/jUkS3muGucaSxNldh+I0g375XAX31l17mk=",
"src/assets/img/obj/obj_peti.webp":"Wx2XVB0KTdjAA57nPoyxIkf02SJLsSq3YIK5HAjsaLA=",
"src/assets/img/obj/obj_piano.webp":"1hsK3vLL3RSwYidacqv7f9/2MOVDFuHW/nYG8OQcoNw=",
"src/assets/img/obj/obj_pohon.webp":"sgxmCuu3StRRNwNlhnm9wJaaSmPtxH+7dkKQQPjDC/8=",
"src/assets/img/obj/obj_pot.webp":"WpXfWSKY62l51775/WF77X+fMjOQEKQyquNB9Fx1h1Q=",
"src/assets/img/obj/obj_radar.webp":"4JI7QBiT321P82PImpeOnbUsf/SRC17d6nL8mNLPItk=",
"src/assets/img/obj/obj_rak.webp":"lyZV9M1nb8ZmoBpPlgPhxPYn0pepqWcjvXVEtn3y/SE=",
"src/assets/img/obj/obj_resepsionis.webp":"DkUNl1vMtYIhyahMZJh8ab/MGUFi0XOK+MGFDqA8yYs=",
"src/assets/img/obj/obj_sepeda.webp":"BIwEu71+wfG0qDB7ruiHFrf6Eowo7Ze7N7zvFvGnTCA=",
"src/assets/img/obj/obj_sofa.webp":"0GkY0FA1+jzhuowyfTbn84f3jUveOqpubUQqop82h38=",
"src/assets/img/obj/obj_sumur.webp":"HFv4tD6awijuK5B0GveBYnDKz4aJUTWrpM6t2ywVANI=",
"src/assets/img/obj/obj_tanaman.webp":"I6f67HWnIqgWBi70FuCmUd6kJnQMcEessaAVZ7QgLTw=",
"src/assets/img/obj/obj_tangga.webp":"+zCqO+z2nqwg6rQlrmq9cPBh+zYXnlIZHvN2GkN7kbA=",
"src/assets/img/obj/obj_teropong.webp":"xfEddurdPUr+nKH0WMWmZa6lMy9bvF3o0NGgCLMhxaM=",
"src/assets/img/obj/obj_tikar.webp":"q/V40gZGMkkGwiJFqoISVRIVpBvq+hUCJW8bZsXngiY=",
"src/assets/img/obj/obj_tong.webp":"o20QqMvmTVPDwgJSi3yehipPOY1WJmWZcgfugweKvwI=",
"src/assets/img/obj/obj_tungku.webp":"sgBN/GX0p1qJBnIdFh0qSTkTmG6YNHT/rC2P6WXgILY=",
"src/assets/img/obj/obj_vas.webp":"MY1fsoqhu0BKwZl3Rlghu01uwWdrdf3xjlNteOcdbXA=",
"src/assets/img/obj/obj_wastafel.webp":"jkHeG84qvLr1rpyogpTkKF6SUherKgQnEJrr/F6zJ4o=",
"src/assets/img/ui/aturan.webp":"VdnXgZ6a98t36FFXnr7Evyyglxkes5FjtKhhVvflDxc=",
"src/assets/img/ui/bantuan.webp":"UcFuRn+9jMDjkKyYOhD1KsHdGGBVDLWo8uCaJmPkrI0=",
"src/assets/img/ui/cara-main.webp":"6ZlIVh5RYHiq/Y/FHtRtjM2HbpVwAVcIrAuLKAwCzzc=",
"src/assets/img/ui/intro-kasus.webp":"oR8C0duAfLFGsQDMG8mYC2cKkazEL8YlbERreonhxPU=",
"src/assets/img/ui/kembali.webp":"WX0xHl44SSOvxSzjRyhhiXNQoEL5gw1mraFHCED0t9I=",
"src/assets/img/ui/korban.webp":"U40nx5uv7jW2vn5ISGUe9W4riW0EELJEo9RiXZfF5P8=",
"src/assets/img/ui/main.webp":"dj2TIYSk1wRfXbaEjfGvWzO/oiKIoFqpx8DR/PgKUxI=",
"src/assets/img/ui/pengaturan.webp":"lZUWv4vzbKmjeWqaCZxbV9JgRSTqU5imddMcgw6y2lo=",
"src/assets/img/ui/penghapus.webp":"1+X0diXDJipHkxmRbqx+yImXSsNLf/HgYTWWETlQPNY=",
"src/assets/img/ui/pensil.webp":"NzMLdWvCkL0lC6VX7n0WBZSokpksuYFQ9zBBAfFqqAc=",
"src/assets/img/ui/pilih-kasus.webp":"CWJ+ZXuKOBVT0zeiDVY/MldtVU8XjYrR4vjfP5kxElU=",
"src/assets/img/ui/redo.webp":"+f91+7KTgJHha68ofTz41M4o9Zi+ylutgIOrMzWdH6U=",
"src/assets/img/ui/reset.webp":"13rdFTHo/UyjWukUxxnSCfSe9r1OzQZ15fTHbi88MwA=",
"src/assets/img/ui/selidiki.webp":"8Mozpwqdou0EePwTErMMZO4Ve1u9ivVAyuNLzlWU5kw=",
"src/assets/img/ui/suara-off.webp":"CoR7ZnvbyRBn5TsU8Myge4GWIbKKy6TBRS6KoF16IpM=",
"src/assets/img/ui/suara-on.webp":"EAdBN0LpcN79ZuuVq2/csr5/s7phvVr/6Q4SVA4RkII=",
"src/assets/img/ui/tanda-x.webp":"i0Nmdo/Bb5gdZ6jLGisIsD777JrSZvXARvpT7GLp1oQ=",
"src/assets/img/ui/tentang.webp":"NgdpAgKEjOCLANZYR3JlWPQfmJIrNmn8L9HwDnsBszA=",
"src/assets/img/ui/undo.webp":"0sgTUV0TCy56Rv5b2UM9cgLL+sf7UkcXjyo/CVEkb0I=",
"src/css/style.css":"I8RkB2YPT8N0zs8mrSMX/VF6UvzDiXJloBWHMguEbiY=",
"src/data/floors.js":"g72td2mfioM+l9ofncKj1rkEjBJ9W2nWSsI2rV/hr3s=",
"src/data/levels.js":"AS4stgCEa9sTz1cdIKVhCvRYi6yBzqCIRFcTxURVpAk=",
"src/data/tiers.js":"QMIVAIrsYop+5ZSV5myN1ifKmwd5q0+kd0us2RxsZmE=",
"src/js/a11y.js":"+cN12ICSQQwmZAeuTnniGq6TY5WHCSrl/lFAZfrbGko=",
"src/js/audio.js":"PRjXOdydSNhguJj5uoPoAaL2RhaLOfz0JuVhciFwdZM=",
"src/js/backup.js":"ccKcuowzMUA5bXiuZk3t++COjcf0AZI1EGmj1fEVLPQ=",
"src/js/daily.js":"wcpoiKOT0FzHJ9+9gFZa9CifP2JmQQmmYL8/JSWeoZg=",
"src/js/difficulty.js":"0luiL5CvKkD2DviXmlrEqZLIj1Dx9UwCulBqulrd8u8=",
"src/js/engine.js":"N6GTU9WOf+W7bsGMEDvi9zuvS+50QdQMTxcTLjHPZWM=",
"src/js/generator.js":"ULdFWwnUWG3S3Jd2bg2wmS0Pvyrucr62XMpBuyJJPQk=",
"src/js/pwa.js":"9A6o6ZoPG9aIQwvxY2mKSeIcNscvtJbnysjouwJO4h0=",
"src/js/router.js":"IG2EjFcDhWiGVNWmigCKDjnhWM0W2yQyJXohar+uUHY=",
"src/js/savegame.js":"hrjCDmQCsX+ORhy+Mx0NiaoNTlTHE7zvo5t1NSJev/4=",
"src/js/ui.js":"JKkqFw3dykVIqaOptzn7WZnydhbx/rs2gd9tOpBP6DA="
};
/* FILES:selesai */
const BASE=new URL('./',self.location).href;
const keyOf=p=>BASE+p+'?v='+encodeURIComponent(FILES[p]);
const has=p=>Object.prototype.hasOwnProperty.call(FILES,p);

async function download(cache,p){
  // index.html diminta sebagai './': sebagian host mengalihkan /index.html, dan jawaban hasil pengalihan ditolak untuk navigasi
  const res=await fetch(new Request(BASE+(p==='index.html'?'':p),{cache:'no-cache',integrity:'sha256-'+FILES[p]}));
  if(!res.ok)throw new Error(p+': '+res.status);
  await cache.put(keyOf(p),res);
}
async function install(){
  const cache=await caches.open(CACHE),have=new Set((await cache.keys()).map(r=>r.url));
  const todo=Object.keys(FILES).filter(p=>!have.has(keyOf(p)));
  const worker=async()=>{while(todo.length)await download(cache,todo.shift());};
  await Promise.all(Array.from({length:6},worker));
}
async function activate(){
  const cache=await caches.open(CACHE),want=new Set(Object.keys(FILES).map(keyOf));
  await Promise.all((await cache.keys()).filter(r=>!want.has(r.url)).map(r=>cache.delete(r)));
  await self.clients.claim();
}
self.addEventListener('install',e=>e.waitUntil(install()));
self.addEventListener('activate',e=>e.waitUntil(activate()));
self.addEventListener('message',e=>{if(e.data==='pakai-versi-baru')self.skipWaiting();});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),url=u.origin+u.pathname;
  if(e.request.method!=='GET'||!url.startsWith(BASE))return;
  let p=url.slice(BASE.length);
  try{p=decodeURIComponent(p);}catch(err){return;}
  if(p==='')p='index.html';
  if(!has(p))return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(keyOf(p))).then(r=>r||fetch(e.request))); // tidak ada di simpanan (mis. dibersihkan browser): jaringan
});
