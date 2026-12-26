// Membuat ikon aplikasi dan gambar pratinjau tautan (src/assets/img/app) dari logo dan latar menu. Jalankan bila sumbernya berubah:
//   CHROME_PATH=/jalur/chrome node tools/make-icons.js
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright-core');
const root = path.join(__dirname, '..');
const logo = 'data:image/webp;base64,' + fs.readFileSync(path.join(root, 'src/assets/img/menu/menu_logo.webp')).toString('base64');
// bg null = transparan. Maskable: isi di dalam lingkaran aman 80%. iOS: tanpa transparansi, sudut dipotong sistem.
const ICONS = [['icon-192', 192, 1, null], ['icon-512', 512, 1, null], ['icon-maskable-512', 512, 0.78, '#211d5c'], ['icon-apple-180', 180, 0.9, '#211d5c']];
(async () => {
  const b = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--no-sandbox'] });
  const p = await b.newPage();
  for (const [name, size, scale, bg] of ICONS) {
    const url = await p.evaluate(async ([src, size, scale, bg]) => {
      const i = new Image(); i.src = src; await i.decode();
      const c = Object.assign(document.createElement('canvas'), { width: size, height: size }), x = c.getContext('2d');
      x.imageSmoothingQuality = 'high';
      if (bg) { x.fillStyle = bg; x.fillRect(0, 0, size, size); }
      const w = size * scale, o = (size - w) / 2; x.drawImage(i, o, o, w, w);
      return c.toDataURL('image/png');
    }, [logo, size, scale, bg]);
    fs.writeFileSync(path.join(root, 'src/assets/img/app', name + '.png'), Buffer.from(url.split(',')[1], 'base64'));
  }
  // pratinjau.jpg (og:image): 1200x630, di bawah 300 KB supaya WhatsApp menampilkannya
  const data = (f, type) => `url(data:${type};base64,${fs.readFileSync(path.join(root, f)).toString('base64')})`;
  const face = (n, f) => `@font-face{font-family:${n};src:${data('src/assets/fonts/' + f, 'font/woff2')}}`;
  await p.setViewportSize({ width: 1200, height: 630 });
  await p.setContent(`<style>${face('L', 'lilita-one-latin.woff2')}${face('F', 'fredoka-latin.woff2')}
    body{margin:0;width:1200px;height:630px;color:#fff;background:${data('src/assets/img/menu/menu_bg_landscape.png', 'image/png')} right center/cover}
    div{position:absolute;left:56px;top:0;height:630px;width:500px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
    img{width:300px}h1{font:400 84px/1 L;margin:18px 0 12px;white-space:nowrap}p{font:600 33px/1.3 F;margin:0;color:#ffd95a}</style>
    <div><img src="${logo}"><h1>Detektif Grid</h1><p>Siapa pelakunya?</p></div>`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(root, 'src/assets/img/app/pratinjau.jpg'), type: 'jpeg', quality: 86 });
  await b.close();
})();
