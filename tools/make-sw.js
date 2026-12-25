// Memperbarui daftar berkas offline (FILES) di sw.js. Jalankan setelah mengubah atau menambah berkas game apa pun:
//   node tools/make-sw.js
// `npm test` memakai check() di bawah dan gagal bila daftar itu belum diperbarui.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT = path.join(__dirname, '..');
const SW = path.join(ROOT, 'sw.js');
const MARK = /\/\* FILES:mulai \*\/\n[\s\S]*?\/\* FILES:selesai \*\//;
const TYPES = /\.(html|webmanifest|css|js|webp|png|woff2|mp3|ogg|m4a)$/;
const SKIP = new Set(['src/assets/img/menu/menu_bg_landscape.png']); // tidak dipakai game (2 MB)
const IGNORE = /(^|\/)(\.[^/]*|OFL-[^/]*\.txt)$|^src\/assets\/img\/app\//; // .gitkeep, .DS_Store, teks lisensi font, ikon aplikasi (disimpan sistem saat dipasang)

function listFiles() {
  const out = ['index.html', 'manifest.webmanifest'];
  const odd = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
      const p = `${dir}/${e.name}`;
      if (e.isDirectory()) walk(p);
      else if (SKIP.has(p) || IGNORE.test(p)) continue;
      else if (TYPES.test(p)) out.push(p);
      else odd.push(p);
    }
  };
  walk('src');
  return { files: out.sort(), odd };
}
// Akhir baris disamakan ke LF (seperti di repo, lihat .gitattributes) supaya hasilnya sama di Windows.
function hash(p) {
  let b = fs.readFileSync(path.join(ROOT, p));
  if (/\.(html|webmanifest|css|js)$/.test(p)) b = Buffer.from(b.toString('utf8').replace(/\r\n/g, '\n'));
  return crypto.createHash('sha256').update(b).digest('base64');
}
function build() {
  const { files, odd } = listFiles();
  const list = {};
  for (const p of files) list[p] = hash(p);
  return { list, odd, text: `/* FILES:mulai */\nconst FILES={\n${files.map((p) => `${JSON.stringify(p)}:${JSON.stringify(list[p])}`).join(',\n')}\n};\n/* FILES:selesai */` };
}
function check(fail) {
  const { list, odd, text } = build();
  const now = (fs.readFileSync(SW, 'utf8').replace(/\r\n/g, '\n').match(MARK) || [''])[0];
  if (odd.length) fail(null, `jenis berkas belum dikenal tools/make-sw.js: ${odd.join(', ')} (tambahkan ke TYPES atau SKIP)`);
  if (now !== text) {
    const line = (s) => new Set(s.split('\n').map((l) => l.replace(/,$/, '')).filter((l) => l.startsWith('"')));
    const a = line(now), b = line(text), diff = new Set([...a].filter((l) => !b.has(l)).concat([...b].filter((l) => !a.has(l))).map((l) => l.split('"')[1]));
    fail(null, `daftar offline di sw.js belum diperbarui (${[...diff].slice(0, 5).join(', ')}${diff.size > 5 ? `, dan ${diff.size - 5} lagi` : ''}): jalankan node tools/make-sw.js`);
  }
  return { files: Object.keys(list).length };
}
module.exports = { build, check };

if (require.main === module) {
  const { list, odd, text } = build();
  if (odd.length) { console.error(`Jenis berkas belum dikenal: ${odd.join(', ')}. Tambahkan ke TYPES atau SKIP.`); process.exit(1); }
  const src = fs.readFileSync(SW, 'utf8').replace(/\r\n/g, '\n');
  if (!MARK.test(src)) { console.error('Penanda FILES tidak ditemukan di sw.js.'); process.exit(1); }
  fs.writeFileSync(SW, src.replace(MARK, () => text));
  const bytes = Object.keys(list).reduce((n, p) => n + fs.statSync(path.join(ROOT, p)).size, 0);
  console.log(`sw.js: ${Object.keys(list).length} berkas, ${(bytes / 1e6).toFixed(1)} MB.`);
}
