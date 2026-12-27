// Uji headless riwayat browser (tombol Back) dan tautan langsung (hash, lihat src/js/router.js).
// Jalankan: node tools/check-navigasi.js [folder-game]   (butuh playwright-core + Chrome; CHROME_PATH=/jalur/chrome)
// Dijalankan dua kali: dari file:// dan dari server statis Node sementara. Tidak ada di `npm test` (butuh browser). Exit 1 bila gagal.
'use strict';
const path = require('node:path');
const fs = require('node:fs');
const http = require('node:http');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const R = require('../src/js/router.js');

const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
let bad = 0, scope = '';
const T = (name, ok, info = '') => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'GAGAL'} [${scope}] ${name}${info ? ' ' + info : ''}`); };

// ---- unit: parser alamat ----
scope = 'router';
const P = R.parseHash;
T('alamat kosong/#/ = menu', P('').screen === 'menu' && P('#/').screen === 'menu');
T('#/kasus = Pilih Kasus, #/khusus = Mode Khusus', P('#/kasus').screen === 'levels' && P('#/khusus').screen === 'special');
T('#/kasus/<id> dan #/kasus/<id>/<kode>', JSON.stringify(P('#/kasus/vila-kenanga')) === '{"screen":"game","id":"vila-kenanga"}' && P('#/kasus/vila-kenanga/123456').code === 123456);
T('alamat tak dikenal/kode salah = menu', ['#/xyz', '#/kasus/Aneh!', '#/kasus/a/12', '#/kasus/a/099999', '#/kasus/a/b/c/d', '#/harian/besok', '#/harian/2026-12-27/x', '#/kasus/%E0%A4%A'].every((h) => P(h).screen === 'menu'));
T('hashFor kebalikan parseHash', ['#/', '#/kasus', '#/khusus', '#/aturan', '#/tentang', '#/pengaturan', '#/kasus/a', '#/kasus/a/123456', '#/kasus/a/tetap', '#/harian', '#/harian/2026-12-27'].every((h) => R.hashFor(P(h)) === h));

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
function serve() {
  return new Promise((res) => {
    const srv = http.createServer((q, s) => {
      const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/, '/index.html'));
      if (!f.startsWith(root) || !fs.existsSync(f)) { s.statusCode = 404; return s.end(); }
      s.setHeader('Content-Type', MIME[path.extname(f)] || 'application/octet-stream'); s.end(fs.readFileSync(f));
    }).listen(0, '127.0.0.1', () => res(srv));
  });
}

(async () => {
  const opts = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' };
  const browser = await chromium.launch({ ...opts, args: ['--no-sandbox'] });
  const srv = await serve();
  const bases = { 'file://': pathToFileURL(path.join(root, 'index.html')).href, 'http://': `http://127.0.0.1:${srv.address().port}/index.html` };

  for (const [scheme, base] of Object.entries(bases)) {
    scope = scheme;
    const errs = [];
    const fresh = async (hash = '') => {
      const pg = await (await browser.newContext({ viewport: { width: 390, height: 800 } })).newPage();
      await pg.addInitScript(() => { try { localStorage.setItem('dgrid:welcomed', 'true'); } catch (e) {} }); // pemain lama: tanpa sambutan
      pg.on('pageerror', (e) => errs.push(e.message));
      await pg.goto('about:blank');
      await pg.goto(base + hash); await pg.waitForTimeout(250);
      return pg;
    };
    const shown = (pg) => pg.evaluate(() => [...document.querySelectorAll('.scr.show')].map((e) => e.id).join());
    const hash = (pg) => pg.evaluate(() => location.hash);
    const back = async (pg) => { await pg.goBack().catch(() => {}); await pg.waitForTimeout(250); };

    // 1. menu > Pilih Kasus > kasus, lalu Back tiga kali
    let pg = await fresh();
    await pg.evaluate(() => { SET.random = false; });
    await pg.click('[data-go="levels"]'); await pg.waitForTimeout(150);
    T('menu -> Pilih Kasus: alamat #/kasus', (await hash(pg)) === '#/kasus' && (await shown(pg)) === 'scrLevels');
    await pg.locator('#levelList .lv').nth(2).click(); await pg.waitForTimeout(250);
    const id3 = await pg.evaluate(() => S.lv.id);
    T('kasus dibuka: alamat #/kasus/<id>', (await hash(pg)) === '#/kasus/' + id3 && (await shown(pg)) === 'scrGame', await hash(pg));
    await back(pg);
    T('Back dari kasus -> daftar kasus', (await shown(pg)) === 'scrLevels' && (await hash(pg)) === '#/kasus', await shown(pg));
    await back(pg);
    T('Back dari daftar -> menu', (await shown(pg)) === 'scrMenu' && (await hash(pg)) === '#/', await shown(pg));
    await back(pg);
    T('Back dari menu keluar dari game (kembali ke halaman sebelumnya)', pg.url() === 'about:blank', pg.url());
    await pg.context().close();

    // 2. Mulai dari menu; tombol kembali di layar memakai riwayat (tidak menumpuk)
    pg = await fresh();
    await pg.evaluate(() => { SET.random = false; });
    await pg.click('#menuStart'); await pg.waitForTimeout(250);
    const len0 = await pg.evaluate(() => history.length);
    T('Mulai membuka permainan', (await shown(pg)) === 'scrGame');
    await pg.evaluate(() => closeModal()); // modal intro kasus menutupi tombol
    await pg.click('#backBtn'); await pg.waitForTimeout(250);
    T('tombol kembali di permainan (dibuka dari Mulai) -> menu', (await shown(pg)) === 'scrMenu' && (await hash(pg)) === '#/');
    T('tombol kembali tidak menambah entri riwayat', (await pg.evaluate(() => history.length)) === len0, `${len0} -> ${await pg.evaluate(() => history.length)}`);
    await pg.click('[data-go="help"]'); await pg.waitForTimeout(150);
    await pg.click('#scrHelp .back'); await pg.waitForTimeout(250);
    T('Cara Main: tombol kembali -> menu, alamat #/', (await shown(pg)) === 'scrMenu' && (await hash(pg)) === '#/');
    await pg.context().close();

    // 3. daftar > kasus: tombol kembali di permainan -> daftar; "Daftar kasus" setelah menang -> daftar
    pg = await fresh();
    await pg.evaluate(() => { SET.random = false; });
    await pg.click('[data-go="levels"]'); await pg.locator('#levelList .lv').first().click(); await pg.waitForTimeout(250);
    await pg.evaluate(() => closeModal());
    await pg.click('#backBtn'); await pg.waitForTimeout(250);
    T('tombol kembali di permainan (dari daftar) -> daftar kasus', (await shown(pg)) === 'scrLevels');
    await pg.locator('#levelList .lv').first().click(); await pg.waitForTimeout(250);
    await pg.evaluate(() => { closeModal(); S.pos = JSON.parse(JSON.stringify(S.sol.pos)); verdict(S.sol.murderer); });
    await pg.click('#nextBtn'); await pg.waitForTimeout(250);
    await pg.evaluate(() => closeModal());
    const idNext = await pg.evaluate(() => S.lv.id), hNext = await hash(pg);
    T('Kasus berikutnya: alamat ikut berganti', hNext === '#/kasus/' + idNext, hNext);
    await back(pg);
    T('Back setelah "Kasus berikutnya" -> daftar kasus (bukan kasus sebelumnya)', (await shown(pg)) === 'scrLevels', await shown(pg));
    await pg.context().close();

    // 4. pengaturan dari permainan: Back kembali ke kasus yang sama, progres/skor/petunjuk tidak berubah
    pg = await fresh();
    await pg.evaluate(() => { SET.random = false; });
    await pg.click('#menuStart'); await pg.waitForTimeout(250);
    await pg.click('#goBtn'); // mulai seperti pemain; intro yang belum dimulai tampil lagi saat kembali ke kasus
    await pg.click('#hintBtn'); await pg.waitForTimeout(150);
    const before = await pg.evaluate(() => ({ id: S.lv.id, hints: S.hints, score: S.score, placed: Object.keys(S.pos).length, undo: S.undo.length, prog: localStorage.getItem('dgrid:progress') }));
    await pg.click('#setBtn'); await pg.waitForTimeout(250);
    T('Pengaturan dari permainan: alamat #/pengaturan', (await shown(pg)) === 'scrSettings' && (await hash(pg)) === '#/pengaturan');
    await back(pg);
    const after = await pg.evaluate(() => ({ id: S.lv.id, hints: S.hints, score: S.score, placed: Object.keys(S.pos).length, undo: S.undo.length, prog: localStorage.getItem('dgrid:progress') }));
    T('Back dari Pengaturan -> kasus yang sama, tidak mulai ulang', (await shown(pg)) === 'scrGame' && JSON.stringify(before) === JSON.stringify(after), JSON.stringify(after));
    await pg.evaluate(() => closeModal());
    await pg.click('#backBtn'); await pg.waitForTimeout(250);
    T('Back ke daftar lalu Forward -> kasus yang sama dilanjutkan (tidak mulai ulang)', (await shown(pg)) !== 'scrGame' && (await pg.goForward(), await pg.waitForTimeout(250), (await shown(pg)) === 'scrGame') && JSON.stringify(await pg.evaluate(() => ({ id: S.lv.id, hints: S.hints, score: S.score }))) === JSON.stringify({ id: before.id, hints: before.hints, score: before.score }));
    await pg.click('#setBtn'); await pg.waitForTimeout(250); await pg.click('#setBack'); await pg.waitForTimeout(250);
    T('tombol kembali Pengaturan -> kasus yang sama', (await shown(pg)) === 'scrGame' && (await pg.evaluate(() => S.hints)) === before.hints);
    await pg.context().close();

    // 5. tautan langsung
    const info = await (async () => { const p = await fresh(); const o = await p.evaluate(() => ({ main: MAIN_IDX.map((i) => LEVELS[i].id), special: SPECIAL_IDX.map((i) => LEVELS[i].id) })); await p.context().close(); return o; })();
    const mainId = info.main[5], spId = info.special[0];
    pg = await fresh('#/kasus/' + mainId);
    T('tautan #/kasus/<id> membuka kasus itu', (await shown(pg)) === 'scrGame' && (await pg.evaluate(() => S.lv.id)) === mainId);
    await back(pg); T('tautan langsung: Back -> daftar kasus', (await shown(pg)) === 'scrLevels'); await back(pg); T('lalu Back -> menu', (await shown(pg)) === 'scrMenu');
    await pg.context().close();

    pg = await fresh('#/kasus/' + spId);
    T('tautan Mode Khusus 9×9 membuka kasus itu', (await shown(pg)) === 'scrGame' && (await pg.evaluate(() => S.lv.id + ':' + S.b.C)) === spId + ':9');
    await back(pg); T('Back dari kasus 9×9 -> Mode Khusus', (await shown(pg)) === 'scrSpecial'); await back(pg); T('lalu Back -> menu', (await shown(pg)) === 'scrMenu');
    await pg.context().close();

    pg = await fresh('#/kasus/' + mainId + '/424242');
    const rc = await pg.evaluate(() => ({ code: S.code, sub: document.getElementById('caseSub').textContent, hash: location.hash, sig: JSON.stringify(S.lv.people.map((p) => p.clue)) }));
    const rc2 = await (async () => { const p = await fresh('#/kasus/' + mainId + '/424242'); const o = await p.evaluate(() => JSON.stringify(S.lv.people.map((q) => q.clue))); await p.context().close(); return o; })();
    T('tautan dengan kode acak: kode 424242 dipakai, tampil di judul, alamat tetap', rc.code === 424242 && /Kode 424242/.test(rc.sub) && rc.hash === '#/kasus/' + mainId + '/424242', rc.sub);
    T('kode yang sama dari tautan = susunan yang sama', rc.sig === rc2);
    await pg.context().close();

    pg = await fresh('#/kasus/' + mainId);   // acak aktif (bawaan) -> alamat menambahkan kode yang dipakai
    const hc = await hash(pg), cd = await pg.evaluate(() => S.code);
    T('acak bawaan: alamat diperbarui memuat kode kasus yang dipakai', cd && hc === '#/kasus/' + mainId + '/' + cd, hc);
    await pg.context().close();

    for (const bad_ of ['#/tidak-ada', '#/kasus/tidak-ada', '#/kasus/' + mainId + '/12', '#/%E0%A4%A', '#/kasus/a/b/c/d']) {
      pg = await fresh(bad_);
      T(`alamat tak dikenal ${bad_} -> menu tanpa error`, (await shown(pg)) === 'scrMenu' && (await hash(pg)) === '#/' && errs.length === 0, errs.join('|'));
      await pg.context().close();
    }
    pg = await fresh('#/pengaturan'); T('tautan #/pengaturan membuka Pengaturan; Back -> menu', (await shown(pg)) === 'scrSettings' && (await back(pg), (await shown(pg)) === 'scrMenu')); await pg.context().close();
    T('tanpa error JS', errs.length === 0, errs.join(' | '));
  }
  srv.close(); await browser.close();
  process.exit(bad ? 1 : 0);
})();
