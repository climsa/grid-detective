// Uji headless tombol Bagikan, pratinjau tautan, dan layar hasil di akhir daftar kasus. Jalankan: node tools/check-bagikan.js
// (butuh playwright-core + Chrome; CHROME_PATH=/jalur/chrome). Tidak ada di `npm test`. Exit 1 bila gagal.
'use strict';
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const root = path.join(__dirname, '..'), SUB = '/grid-detective/';
let bad = 0;
const T = (name, ok, info) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'GAGAL'} ${name}${!ok && info !== undefined ? ' ' + JSON.stringify(info) : ''}`); };
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', png: 'image/png' };

(async () => {
  const srv = http.createServer((q, r) => {
    const p = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(SUB, '/').replace(/\/$/, '/index.html'));
    if (!q.url.startsWith(SUB) || !p.startsWith(root + path.sep) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[p.split('.').pop()] || 'application/octet-stream' }); r.end(fs.readFileSync(p));
  });
  await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
  const url = `http://127.0.0.1:${srv.address().port}${SUB}`, errs = [];
  const browser = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }), args: ['--no-sandbox'] });
  const open = async (at, old = true, opt = {}) => {
    const pg = await (await browser.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', ...opt })).newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    await pg.addInitScript((old) => {
      if (location.protocol === 'about:') return; // tanpa localStorage
      if (old) localStorage.setItem('dgrid:welcomed', 'true');
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (t) => { window.copied = t; } } });
      Object.defineProperty(navigator, 'share', { configurable: true, value: async (d) => { window.shared = d; if (window.shareErr) throw new DOMException('x', window.shareErr); } });
    }, old);
    await pg.goto(at); return pg;
  };
  const sig = (pg) => pg.evaluate(() => JSON.stringify([S.lv.id, S.code, S.sol.pos, S.lv.people.map((p) => p.clue)]));
  const win = (pg) => pg.evaluate(() => { startPlay(); S.pos = JSON.parse(JSON.stringify(S.sol.pos)); verdict(S.sol.murderer); });
  const linkOf = (t) => (t.match(/https?:\S+$/) || [''])[0];

  // mode acak, desktop: disalin; teman (pemain baru) mendapat susunan yang sama
  let a = await open(url + 'index.html?utm=x');
  await a.click('#menuStart'); await a.click('#goBtn'); await a.click('#shareGame');
  let t = await a.evaluate(() => window.copied), link = linkOf(t);
  T('tautan memuat kasus dan kode', link === await a.evaluate((u) => `${u}#/kasus/${S.lv.id}/${S.code}`, url), t);
  let b = await open(link, false); await b.click('#skipBtn');
  T('teman mendapat susunan yang sama', await sig(b) === await sig(a));
  await win(a); await a.click('#shareBtn'); t = await a.evaluate(() => window.copied);
  T('hasil: skor dan waktu ikut, tautan sama', /skor 1\.000, waktu \d\d:\d\d \(tingkat Mudah\)/.test(t) && linkOf(t) === link, t);
  T('pelaku tidak dibocorkan', await a.evaluate((t) => !t.toLowerCase().includes(S.lv.people.find((p) => p.id === S.sol.murderer).name.toLowerCase()), t), t);
  await a.waitForTimeout(300); T('layar hasil muat di 360 px', await a.evaluate(() => $('sheet').scrollWidth <= $('sheet').clientWidth));

  // clue tetap: teman mendapat clue tetap walau mode acaknya aktif, juga setelah muat ulang dan lewat latihan
  a = await open(url); await a.evaluate(() => { setSetting('random', false); playCase(2, 'menu'); startPlay(); }); await a.click('#shareGame');
  link = linkOf(await a.evaluate(() => window.copied)); T('tautan clue tetap', /\/tetap$/.test(link), link);
  b = await open(link); T('teman mendapat clue tetap', await b.evaluate(() => SET.random && S.code === null) && await sig(b) === await sig(a));
  await b.reload(); T('muat ulang tidak mengacak', await sig(b) === await sig(a));
  b = await open(link, false); await b.click('#practiceBtn'); await win(b); await b.click('#nextBtn'); T('lewat latihan dulu: tetap sama', await sig(b) === await sig(a));
  // simpanan teman dengan kode lain tidak menimpa tautan
  b = await open(url); await b.evaluate(() => { playCase(2, 'menu'); startPlay(); S.dirty = true; saveGame(); }); await b.goto('about:blank'); await b.goto(link);
  T('simpanan lama tidak menggantikan isi tautan', await sig(b) === await sig(a) && await b.isVisible('#replaceNote'));

  // HP: menu berbagi bawaan; dibatalkan = diam; ditolak = salin; salin gagal = tampilkan tautan
  const m = await open(url, true, { hasTouch: true, isMobile: true }); await m.click('#menuStart'); await m.click('#goBtn'); await m.click('#shareGame');
  T('HP: menu berbagi', await m.evaluate(() => window.shared.url === shareUrl() && !window.copied));
  await m.evaluate(() => { window.shareErr = 'AbortError'; }); await m.click('#shareGame'); T('HP: dibatalkan', !(await m.evaluate(() => window.copied)));
  await m.evaluate(() => { window.shareErr = 'NotAllowedError'; }); await m.click('#shareGame'); T('HP: gagal berbagi, disalin', !!(await m.evaluate(() => window.copied)));
  let asked = ''; m.on('dialog', (d) => { asked = d.defaultValue(); d.dismiss(); });
  await m.evaluate(() => { navigator.clipboard.writeText = async () => { throw new Error('ditolak'); }; }); await m.click('#shareGame'); await m.waitForTimeout(100);
  T('salin ditolak: tautan ditampilkan', asked === await m.evaluate(() => shareUrl()), asked);
  await m.evaluate(() => { startLevel(PRACTICE_IDX); closeModal(); }); T('latihan: tanpa tombol Bagikan', !(await m.isVisible('#shareGame')));

  // pratinjau tautan dan judul
  const og = await a.evaluate(() => Object.fromEntries([...document.querySelectorAll('meta[property^="og:"]')].map((x) => [x.getAttribute('property').slice(3), x.content])));
  const img = path.join(root, og.image.replace(og.url, ''));
  T('pratinjau: alamat lengkap, gambar ada dan di bawah 300 KB', /^https:/.test(og.url) && og.image.startsWith(og.url) && fs.existsSync(img) && fs.statSync(img).size < 3e5, og);
  T('ukuran gambar sesuai', await a.evaluate(async ([u, w, h]) => { const i = new Image(); i.src = u; await i.decode(); return i.naturalWidth === +w && i.naturalHeight === +h; }, [og.image.replace(og.url, ''), og['image:width'], og['image:height']]));
  T('judul tanpa "Misteri Vila"', await a.title() === 'Detektif Grid' && !/Misteri Vila/.test(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8')));
  const f = await open(pathToFileURL(path.join(root, 'index.html')).href); await f.evaluate(() => startLevel(0));
  T('dari file://: tautan memakai alamat resmi', (await f.evaluate(() => shareUrl())).startsWith(og.url + '#/kasus/'));

  // akhir daftar
  const end = async (skip) => { const p = await open(url); await p.evaluate((skip) => { const P = loadProg(); MAIN_IDX.forEach((i, k) => { if (k !== skip) P.cases[LEVELS[i].id] = { solved: true, best: 0, score: 1 }; }); saveProg(P); playCase(MAIN_IDX[MAIN_IDX.length - 1], 'levels'); }, skip); await win(p); return p; };
  let p = await end(4); T('kasus terakhir, masih ada yang terlewat', await p.textContent('#nextBtn') === 'Main Kasus 5'); await p.click('#nextBtn'); T('membuka kasus terlewat', await p.evaluate(() => S.idx === MAIN_IDX[4]));
  p = await end(-1); T('semua selesai: ucapan, tanpa tombol mati', /Semua 40 kasus selesai/.test(await p.textContent('#allDone')) && !(await p.locator('#sheet button:disabled').count()));
  await p.click('#specialBtn'); T('Mode Khusus terbuka', await p.isVisible('#scrSpecial')); await p.goBack(); T('Back ke menu', await p.isVisible('#scrMenu'));
  T('tanpa error JS', !errs.length, errs);
  await browser.close(); srv.close(); srv.closeAllConnections(); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('GAGAL', e.message); process.exit(1); });
