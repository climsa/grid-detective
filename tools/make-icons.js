// Membuat ikon aplikasi (src/assets/img/app) dari logo menu. Jalankan bila logo berubah, lalu node tools/make-sw.js:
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
  await b.close();
})();
