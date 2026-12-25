// Uji headless pasang & main tanpa internet (sw.js, src/js/pwa.js, manifest). Jalankan: node tools/check-offline.js
// (butuh playwright-core + Chrome; CHROME_PATH=/jalur/chrome). Server lokal kecil di subpath /grid-detective/ meniru GitHub Pages.
// Tidak ada di `npm test`. Exit 1 bila gagal.
'use strict';
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const crypto = require('node:crypto');
const { chromium } = require('playwright-core');
const root = path.join(__dirname, '..'), SUB = '/grid-detective/';
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', webmanifest: 'application/manifest+json' };
let bad = 0;
const T = (name, ok, info) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'GAGAL'} ${name}${!ok && info !== undefined ? ' ' + JSON.stringify(info) : ''}`); };

const change = {}; // path -> isi pengganti (meniru versi baru di server)
let hits = [], drop = null, port = 0, server;
const start = () => new Promise((ok) => {
  server = http.createServer((q, r) => {
    const u = new URL(q.url, 'http://x'); let p = decodeURIComponent(u.pathname);
    if (!p.startsWith(SUB)) { r.writeHead(404); return r.end(); }
    p = p.slice(SUB.length); hits.push(p); p = p || 'index.html';
    const f = path.join(root, p);
    if (drop && drop(p)) return q.socket.destroy();
    if (!(p in change) && (!f.startsWith(root + path.sep) || !fs.existsSync(f))) { r.writeHead(404); return r.end(); }
    const body = p in change ? Buffer.from(change[p]) : fs.readFileSync(f), tag = `"${crypto.createHash('md5').update(body).digest('hex')}"`;
    if (q.headers['if-none-match'] === tag) { r.writeHead(304, { etag: tag }); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[p.split('.').pop()] || 'application/octet-stream', etag: tag, 'cache-control': 'max-age=600' }); r.end(body);
  }).listen(port, '127.0.0.1', () => { port = server.address().port; ok(); });
});
// cache HTTP biasa ikut dikosongkan, supaya yang diuji benar-benar simpanan service worker
const stop = async (pg) => { if (pg) await (await pg.context().newCDPSession(pg)).send('Network.clearBrowserCache'); await new Promise((ok) => { server.close(ok); server.closeAllConnections(); }); };

(async () => {
  const browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--no-sandbox'] });
  await start(); const url = `http://127.0.0.1:${port}${SUB}`, errs = [];
  const open = async (opt) => { const pg = await (await browser.newContext({ viewport: { width: 390, height: 800 }, ...opt })).newPage(); pg.on('pageerror', (e) => errs.push(e.message)); return pg; };
  const ready = (pg) => pg.waitForFunction(() => /^Siap/.test(document.getElementById('offlineNote').textContent), null, { timeout: 30000 });
  const swText = fs.readFileSync(path.join(root, 'sw.js'), 'utf8'), total = (swText.match(/^"/gm) || []).length;
  const count = (pg) => pg.evaluate(async () => (await (await caches.open('detektif-grid')).keys()).length);
  const newSw = (p, body) => swText.replace(new RegExp(`^("${p.replace(/[.]/g, '\\.')}":)"[^"]+"`, 'm'), (_, k) => `${k}"${crypto.createHash('sha256').update(body).digest('base64')}"`);
  const update = (pg) => pg.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); await r.update().catch(() => {}); const w = r.installing || r.waiting; if (w) await new Promise((ok) => { const f = () => { if (/activated|redundant/.test(w.state)) ok(); }; w.addEventListener('statechange', f); f(); }); return w ? w.state : 'tidak ada'; });

  // pemasangan pertama, dengan koneksi putus di tengah
  const pg = await open(); let n = 0; drop = (p) => /img\/obj\//.test(p) && ++n > 20;
  await pg.goto(url);
  await pg.waitForFunction(() => /^Belum bisa/.test(document.getElementById('offlineNote').textContent), null, { timeout: 30000 });
  const part = await count(pg); T('unduhan terputus: status jujur, sebagian tersimpan', part > 0 && part < total, part);
  drop = null; hits = []; await pg.reload(); await ready(pg);
  T('percobaan berikutnya melengkapi', await count(pg) === total, [await count(pg), total]);

  // server mati: semua dari simpanan
  await stop(pg); await pg.goto('about:blank');
  await pg.goto(url + '?utm=x#/pengaturan'); T('offline: Pengaturan terbuka dari tautan', await pg.isVisible('#appCard'));
  await pg.goto(url + 'index.html'); T('offline: index.html terbuka', await pg.isVisible('#menuStart'));
  await pg.evaluate(() => setWelcomed()); await pg.click('#menuStart');
  const res = await pg.evaluate(async () => {
    const lost = []; let cells = 0;
    for (let i = 0; i < LEVELS.length; i++) {
      startLevel(i, undefined, true); closeModal(); cells += document.querySelectorAll('#board .cell').length;
      await Promise.all([...document.images].filter((x) => x.loading !== 'lazy').map((x) => x.decode().catch(() => { if (!/\/(obj|char)_/.test(x.src)) lost.push(x.src); })));
    }
    return { lost, cells, por: document.querySelectorAll('.has-por').length, fonts: (await document.fonts.load('16px Fredoka')).length };
  });
  T('offline: semua kasus terender dengan gambar dan font', res.cells > 1000 && !res.lost.length && res.fonts > 0, res);
  await pg.goto(url); T('offline: progres tetap ada setelah dibuka lagi', await pg.evaluate(() => loadProg().last !== null));
  await start();

  // versi baru: hanya berkas yang berubah diunduh, dipakai pada pembukaan berikutnya
  const css = fs.readFileSync(path.join(root, 'src/css/style.css'), 'utf8') + '\n:root{--uji:baru}';
  change['src/css/style.css'] = css; change['sw.js'] = newSw('src/css/style.css', css); hits = [];
  const uji = () => pg.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--uji').trim());
  T('versi baru aktif', await update(pg) === 'activated');
  T('hanya berkas berubah yang diunduh', hits.filter((p) => p !== 'sw.js').join() === 'src/css/style.css', hits);
  T('halaman yang terbuka tidak berubah', await uji() === '');
  await pg.reload(); T('dipakai saat dibuka lagi', await uji() === 'baru' && await count(pg) === total, await uji());

  // server masih mengirim berkas lama (sidik tidak cocok): versi tersimpan bertahan
  change['sw.js'] = newSw('src/js/ui.js', 'belum sampai di server');
  T('sidik tidak cocok: ditolak', await update(pg) === 'redundant');
  await stop(pg); await pg.reload(); T('versi tersimpan tetap jalan offline', await uji() === 'baru' && await pg.evaluate(() => typeof startLevel === 'function')); await start();

  // manifest dan ajakan pasang
  const cdp = await pg.context().newCDPSession(pg); await pg.reload();
  const man = await cdp.send('Page.getAppManifest'), m = JSON.parse(man.data);
  T('manifest terbaca tanpa kesalahan', !man.errors.length && man.url === url + 'manifest.webmanifest', man.errors);
  for (const i of m.icons) { const s = await pg.evaluate(async (u) => { const x = new Image(); x.src = u; await x.decode(); return `${x.naturalWidth}x${x.naturalHeight}`; }, i.src); T(`ikon ${i.src}`, s === i.sizes, s); }
  await pg.evaluate(() => openSettings('menu')); T('tombol pasang tersembunyi tanpa ajakan', !(await pg.isVisible('#installBtn')));
  await pg.evaluate(() => { const e = new Event('beforeinstallprompt'); e.prompt = async () => { window.asked = (window.asked || 0) + 1; }; dispatchEvent(e); });
  await pg.click('#installBtn'); T('tombol pasang memanggil ajakan sekali', await pg.evaluate(() => window.asked === 1) && !(await pg.isVisible('#installBtn')));
  const ip = await open({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1' });
  await ip.goto(url + '#/pengaturan'); T('iPhone: petunjuk Bagikan', /Bagikan/.test(await ip.textContent('#installNote')));
  T('tanpa error JS', !errs.length, errs);
  await browser.close(); await stop(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('GAGAL', e.message); process.exit(1); });
