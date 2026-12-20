/* Simulator color grading: meniru Color page DaVinci (CST, Lift/Gamma/Gain, Contrast/Pivot, Temp/Tint, Saturation)
   Semua proses jalan di browser. Foto yang kamu unggah tidak dikirim ke mana pun. */
(function () {
const $ = id => document.getElementById(id);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const P0 = () => ({ cst: 0, off: 0, con: 1, piv: 0.435, temp: 0, tint: 0, sat: 1, lift: [0, 0, 0], gam: [0, 0, 0], gain: [0, 0, 0] });
const merge = (p) => Object.assign(P0(), JSON.parse(JSON.stringify(p || {})));

/* ---------- D-Log M tiruan: encode & decode ---------- */
const enc = v => 0.12 + 0.70 * Math.log2(1 + 15 * v) / 4;
const dec = e => (Math.pow(2, (e - 0.12) * 4 / 0.70) - 1) / 15;
const LOGSAT = 0.55;
const ENC8 = new Float32Array(256).map((_, i) => enc(i / 255));
const DECL = new Float32Array(4096).map((_, i) => clamp(dec(i / 4095), 0, 1.2));

/* ---------- color wheel: posisi dot (Cb, Cr) -> perubahan RGB ---------- */
const wheel = (x, y, s) => { const cb = x * s, cr = y * s; return [1.5748 * cr, -0.1873 * cb - 0.4681 * cr, 1.8556 * cb]; };
const WS = { lift: 0.1, gam: 0.1, gain: 0.2 };

function lut(p) {
  const L = new Float32Array(3 * 4096);
  const dl = wheel(p.lift[0], p.lift[1], WS.lift), dg = wheel(p.gam[0], p.gam[1], WS.gam), dk = wheel(p.gain[0], p.gain[1], WS.gain);
  for (let c = 0; c < 3; c++) {
    const lf = p.lift[2] + dl[c], ge = Math.pow(2, -(p.gam[2] + dg[c]) * 2.2), k = 1 + p.gain[2] + dk[c];
    const tm = (c === 0 ? 1 + 0.22 * p.temp : c === 2 ? 1 - 0.22 * p.temp : 1) * (c === 1 ? 1 - 0.18 * p.tint : 1 + 0.05 * p.tint);
    for (let i = 0; i < 4096; i++) {
      let v = i / 4095 + p.off;
      v *= k; v = v + lf * (1 - v); if (v < 0) v = 0;
      v = Math.pow(v, ge);
      v = (v - p.piv) * p.con + p.piv;
      L[c * 4096 + i] = v * tm;
    }
  }
  return L;
}
function grade(src, p, dst) {
  const s = src.data, d = dst.data, L = lut(p), sat = p.sat, cst = p.cst;
  for (let i = 0; i < s.length; i += 4) {
    let r = s[i] / 255, g = s[i + 1] / 255, b = s[i + 2] / 255;
    if (cst) {
      const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      r = DECL[clamp(Math.round((y + (r - y) / LOGSAT) * 4095), 0, 4095)];
      g = DECL[clamp(Math.round((y + (g - y) / LOGSAT) * 4095), 0, 4095)];
      b = DECL[clamp(Math.round((y + (b - y) / LOGSAT) * 4095), 0, 4095)];
    }
    r = L[clamp(Math.round(r * 4095), 0, 4095)];
    g = L[4096 + clamp(Math.round(g * 4095), 0, 4095)];
    b = L[8192 + clamp(Math.round(b * 4095), 0, 4095)];
    if (sat !== 1) { const y = 0.2126 * r + 0.7152 * g + 0.0722 * b; r = y + (r - y) * sat; g = y + (g - y) * sat; b = y + (b - y) * sat; }
    d[i] = r * 255; d[i + 1] = g * 255; d[i + 2] = b * 255; d[i + 3] = 255;
  }
  return dst;
}
function toLog(src, dst) {
  const s = src.data, d = dst.data;
  for (let i = 0; i < s.length; i += 4) {
    const r = ENC8[s[i]], g = ENC8[s[i + 1]], b = ENC8[s[i + 2]], y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    d[i] = (y + (r - y) * LOGSAT) * 255; d[i + 1] = (y + (g - y) * LOGSAT) * 255; d[i + 2] = (y + (b - y) * LOGSAT) * 255; d[i + 3] = 255;
  }
  return dst;
}

/* ---------- gambar bawaan (digambar dengan kode) ---------- */
const W = 640, H = 400;
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function noise(ctx, w, h, amt, seed) {
  const im = ctx.getImageData(0, 0, w, h), d = im.data, r = rng(seed);
  for (let i = 0; i < d.length; i += 4) { const n = (r() + r() - 1) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  ctx.putImageData(im, 0, 0);
}
const radial = (ctx, x, y, r0, r1, stops) => { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(s => g.addColorStop(s[0], s[1])); return g; };
const linear = (ctx, y0, y1, stops) => { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach(s => g.addColorStop(s[0], s[1])); return g; };
function person(ctx, x, top, shirt, skin, skinD, hair, rimL, rimR) {
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x, 396, 90, 10, 0, 0, 7); ctx.fill();
  ctx.fillStyle = shirt; ctx.beginPath(); ctx.moveTo(x - 82, 400); ctx.bezierCurveTo(x - 82, top + 150, x - 50, top + 118, x, top + 118); ctx.bezierCurveTo(x + 50, top + 118, x + 82, top + 150, x + 82, 400); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.moveTo(x + 20, 400); ctx.bezierCurveTo(x + 30, top + 170, x + 60, top + 130, x + 82, top + 170); ctx.lineTo(x + 82, 400); ctx.fill();
  ctx.fillStyle = skinD; ctx.fillRect(x - 15, top + 88, 30, 36);
  ctx.fillStyle = radial(ctx, x - 12, top + 52, 6, 62, [[0, skin], [1, skinD]]); ctx.beginPath(); ctx.ellipse(x, top + 60, 40, 50, 0, 0, 7); ctx.fill();
  if (rimL) { ctx.strokeStyle = rimL; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(x, top + 60, 39, 49, 0, 2.2, 4.0); ctx.stroke(); }
  if (rimR) { ctx.strokeStyle = rimR; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(x, top + 60, 39, 49, 0, -0.9, 0.9); ctx.stroke(); }
  ctx.fillStyle = hair; ctx.beginPath(); ctx.moveTo(x - 42, top + 66); ctx.bezierCurveTo(x - 50, top + 6, x + 50, top - 4, x + 43, top + 62); ctx.bezierCurveTo(x + 30, top + 28, x - 10, top + 24, x - 42, top + 66); ctx.fill();
  ctx.fillStyle = hair; [[-14], [14]].forEach(([dx]) => { ctx.beginPath(); ctx.ellipse(x + dx, top + 62, 4, 4.5, 0, 0, 7); ctx.fill(); });
  ctx.strokeStyle = hair; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 12, top + 84); ctx.quadraticCurveTo(x, top + 93, x + 12, top + 84); ctx.stroke();
}
function drawPantai(ctx) {
  ctx.fillStyle = linear(ctx, 0, 232, [[0, '#2b59a6'], [0.55, '#89a6d8'], [1, '#f7b47a']]); ctx.fillRect(0, 0, W, 232);
  ctx.fillStyle = radial(ctx, 470, 206, 3, 150, [[0, 'rgba(255,252,232,1)'], [0.1, 'rgba(255,230,170,.95)'], [0.38, 'rgba(255,184,112,.35)'], [1, 'rgba(255,160,100,0)']]); ctx.fillRect(0, 0, W, 262);
  ctx.fillStyle = 'rgba(255,214,214,.55)'; [[120, 70, 70, 12], [170, 82, 50, 9], [330, 120, 90, 10], [560, 60, 60, 9]].forEach(c => { ctx.beginPath(); ctx.ellipse(c[0], c[1], c[2], c[3], 0, 0, 7); ctx.fill(); });
  ctx.fillStyle = '#58617f'; ctx.beginPath(); ctx.moveTo(0, 232); ctx.bezierCurveTo(80, 196, 150, 204, 220, 222); ctx.bezierCurveTo(260, 212, 300, 214, 330, 232); ctx.fill();
  ctx.fillStyle = linear(ctx, 230, 302, [[0, '#5d81a8'], [1, '#22476a']]); ctx.fillRect(0, 230, W, 72);
  for (let i = 0; i < 15; i++) { ctx.fillStyle = `rgba(255,205,145,${0.75 - i * 0.045})`; ctx.beginPath(); ctx.ellipse(470 + (i % 3 - 1) * 6, 234 + i * 4.6, 64 - i * 3.2, 1.6, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(0, 300, W, 3);
  ctx.fillStyle = linear(ctx, 302, 400, [[0, '#dcb68c'], [1, '#a67b54']]); ctx.fillRect(0, 302, W, 98);
  [['#d63a3a', 0], ['#f3c331', 1], ['#2f6fd2', 2], ['#f2f0ea', 3], ['#d63a3a', 4]].forEach(([c, i]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(30 + i * 34, 392); ctx.lineTo(70 + i * 34, 336); ctx.lineTo(104 + i * 34, 336); ctx.lineTo(64 + i * 34, 392); ctx.fill(); });
  ctx.strokeStyle = '#6b4a2f'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(590, 400); ctx.quadraticCurveTo(570, 270, 600, 150); ctx.stroke();
  [['#2f6a2e', 600, 150, 70, 18, -0.4], ['#3f8a3a', 600, 150, 66, 16, 0.5], ['#2a5e2a', 600, 150, 60, 14, 1.4], ['#47933f', 600, 150, 62, 15, 2.6], ['#356f31', 600, 150, 58, 14, -1.8]].forEach(l => { ctx.fillStyle = l[0]; ctx.save(); ctx.translate(l[1], l[2]); ctx.rotate(l[5]); ctx.beginPath(); ctx.ellipse(l[3] / 2, 0, l[3] / 2, l[4], 0, 0, 7); ctx.fill(); ctx.restore(); });
  ctx.fillStyle = '#4b8a3c'; [[20, 300, 46], [62, 296, 34]].forEach(b => { ctx.beginPath(); ctx.arc(b[0], b[1], b[2], Math.PI, 0); ctx.fill(); });
  person(ctx, 300, 150, '#ecebe6', '#e5a983', '#b97a56', '#2a1c14', null, 'rgba(255,214,160,.85)');
  ctx.strokeStyle = '#c23138'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(258, 278); ctx.lineTo(330, 380); ctx.stroke();
}
function drawKota(ctx) {
  const r = rng(7);
  ctx.fillStyle = linear(ctx, 0, 300, [[0, '#090e22'], [1, '#202447']]); ctx.fillRect(0, 0, W, 300);
  for (let x = -10; x < W;) {
    const w = 40 + r() * 60, h = 120 + r() * 190; ctx.fillStyle = r() > .5 ? '#121626' : '#181d31'; ctx.fillRect(x, 300 - h, w, h);
    for (let wy = 300 - h + 10; wy < 290; wy += 14) for (let wx = x + 6; wx < x + w - 8; wx += 11) if (r() < 0.32) { ctx.fillStyle = r() < 0.65 ? 'rgba(255,206,130,.92)' : 'rgba(190,226,255,.9)'; ctx.fillRect(wx, wy, 5, 7); }
    x += w + 4;
  }
  ctx.fillStyle = linear(ctx, 300, 400, [[0, '#17161f'], [1, '#0a0a0f']]); ctx.fillRect(0, 300, W, 100);
  ctx.save(); ctx.filter = 'blur(7px)';
  [[110, '#ffb35a'], [540, '#ffb35a'], [180, '#ff3aa0'], [470, '#33e6ff']].forEach(([x, c]) => { ctx.fillStyle = c; ctx.globalAlpha = .45; ctx.fillRect(x - 10, 306, 20, 90); });
  ctx.restore(); ctx.globalAlpha = 1;
  [[110], [540]].forEach(([x]) => { ctx.fillStyle = '#20232e'; ctx.fillRect(x - 3, 150, 6, 152); ctx.fillStyle = radial(ctx, x, 150, 2, 70, [[0, 'rgba(255,240,200,1)'], [0.15, 'rgba(255,180,90,.9)'], [1, 'rgba(255,150,60,0)']]); ctx.fillRect(x - 70, 80, 140, 140); });
  ctx.save(); ctx.font = '800 38px system-ui,sans-serif'; ctx.textAlign = 'center';
  ctx.shadowBlur = 22; ctx.shadowColor = '#ff3aa0'; ctx.fillStyle = '#ffd1ea'; ctx.fillText('KOPI', 185, 205); ctx.strokeStyle = '#ff3aa0'; ctx.lineWidth = 4; ctx.strokeRect(128, 166, 114, 52);
  ctx.shadowColor = '#33e6ff'; ctx.fillStyle = '#d4fbff'; ctx.font = '800 30px system-ui,sans-serif'; ctx.fillText('24 JAM', 470, 196); ctx.strokeStyle = '#33e6ff'; ctx.strokeRect(410, 164, 120, 44);
  ctx.restore();
  [[60, 338], [96, 338], [600, 342], [566, 342]].forEach(([x, y]) => { ctx.fillStyle = radial(ctx, x, y, 1, 18, [[0, 'rgba(255,90,80,1)'], [0.3, 'rgba(255,30,30,.8)'], [1, 'rgba(255,0,0,0)']]); ctx.fillRect(x - 18, y - 18, 36, 36); });
  person(ctx, 330, 160, '#262a38', '#c98f6e', '#7d5340', '#120c0a', 'rgba(255,80,170,.85)', 'rgba(70,225,255,.8)');
}
function sceneData(kind) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const ctx = c.getContext('2d', { willReadFrequently: true });
  if (kind === 'kota') drawKota(ctx); else drawPantai(ctx);
  noise(ctx, W, H, kind === 'kota' ? 9 : 4, kind === 'kota' ? 3 : 5);
  return ctx.getImageData(0, 0, W, H);
}

/* ---------- tantangan + ide rekaman ---------- */
const CH = [
  { id: 'normal', t: 'Dari pucat ke normal', lv: 'Pemula', scene: 'pantai', start: 'log', T: { con: 1.08, sat: 1.1 },
    brief: 'Rekaman D-Log M memang pucat dan abu-abu. Kembalikan ke warna normal seperti yang dilihat mata.',
    hint: 'Nyalakan konversi D-Log M → Rec.709 dulu (langkah 1), lalu tambah sedikit Contrast dan Saturation.',
    steps: ['Unduh LUT resmi "D-Log M to Rec.709" untuk Osmo Action 5 Pro dari dji.com/downloads', 'Project Settings → Color Management → Lookup Tables → Open LUT Folder, salin LUT ke sana, klik Update Lists', 'Color page: klik kanan node 01 → LUT → pilih LUT DJI tadi', 'Jangan pakai Color Space Transform: di DaVinci 21 daftarnya hanya punya DJI D-Log dan D-Log2, tidak ada D-Log M', 'Tambah node baru (Option+S): Contrast 1.080, Saturation 55'],
    shoot: { what: 'Klip 10 detik pemandangan terang yang lengkap: langit, kulit, dan barang berwarna (payung, baju, tikar)', where: [['ide', 'pik2-pantai'], ['ide', 'ancol'], ['ide', 'monas']], set: 'D-Log M 10-bit · 4K 30fps · ISO 100 · shutter 1/60 (pakai filter ND saat siang) · WB manual 5600K' } },
  { id: 'expo', t: 'Selamatkan yang kegelapan', lv: 'Pemula', scene: 'pantai', start: { off: -0.12, con: 0.95 }, ans: { off: 0.114, con: 1.053 },
    brief: 'Kamera salah eksposur karena orangnya membelakangi matahari: semuanya terlalu gelap.',
    hint: 'Lihat waveform: bagian paling terang jauh di bawah garis atas. Naikkan Offset, lalu sedikit Contrast.',
    steps: ['Buka scope: Workspace → Video Scopes → Waveform', 'Putar Offset wheel ke kanan sampai bagian terang mendekati 900-an', 'Naikkan Contrast sedikit supaya tidak pucat', 'Kalau wajah masih gelap: Power Window lingkaran di wajah, naikkan Gamma'],
    shoot: { what: 'Orang membelakangi matahari sore. Rekam sekali dengan EV 0 dan sekali dengan EV -1.0 untuk perbandingan', where: [['ide', 'monas'], ['ide', 'bundaran-hi'], ['ide', 'lap-banteng']], set: 'Warna Normal · 4K 30fps · EV 0 lalu EV -1.0 · kunci eksposur (AE lock) supaya tidak berubah-ubah' } },
  { id: 'skin', t: 'Kulit jangan hijau', lv: 'Menengah', scene: 'pantai', start: { tint: -0.35, temp: -0.2 }, ans: { temp: 0.215, tint: 0.33 },
    brief: 'Wajah kena pantulan daun dan white balance kamera salah: kulit jadi hijau kebiruan.',
    hint: 'Lihat vectorscope: titik-titik kulit harus menempel di garis skin tone. Geser Tint ke magenta dan Temp ke hangat.',
    steps: ['Primaries: Temp dan Tint ada di baris atas', 'Vectorscope: klik ••• lalu nyalakan "Show Skin Tone Indicator"', 'Geser Tint ke kanan (magenta) sampai kulit kembali ke garis', 'Kalau perlu: Qualifier HSL pilih kulit saja, perbaiki di node terpisah'],
    shoot: { what: 'Close-up wajah pacar atau teman di bawah pohon rindang, lalu di tempat terbuka. Bandingkan warnanya', where: [['ide', 'tebet-eco'], ['ide', 'gbk'], ['ide', 'krb']], set: 'Warna Normal · WB Auto (sengaja, supaya ada salah warna) · 4K 30fps · lalu ulangi dengan WB 5600K' } },
  { id: 'golden', t: 'Golden hour romantis', lv: 'Menengah', scene: 'pantai', start: 'log', T: { temp: 0.3, con: 1.1, sat: 1.15, gain: [-0.15, 0.25, 0.02] },
    brief: 'Bikin sunset lebih hangat dan romantis, cocok untuk video date.',
    hint: 'Konversi D-Log M dulu. Lalu Temp ke hangat, dot Gain ke arah oranye, Saturation naik sedikit.',
    steps: ['Node 01: LUT DJI D-Log M → Rec.709', 'Node 02: Temp sekitar +600, Contrast 1.100', 'Gain wheel: geser dot sedikit ke oranye', 'Saturation 57', 'Cek di vectorscope: kulit tetap dekat garis skin tone'],
    shoot: { what: 'Jalan berdua menghadap sunset: siluet, lalu wajah yang kena cahaya samping', where: [['ide', 'pik2-pantai'], ['ide', 'sunda-kelapa'], ['date', 'cove-pik']], set: 'D-Log M · 4K 30fps, atau 60fps untuk slow-mo · ISO 100–200 · WB 5600K · mulai 20 menit sebelum matahari terbenam' } },
  { id: 'teal', t: 'Teal & orange blockbuster', lv: 'Lanjut', scene: 'pantai', start: 'log', T: { con: 1.15, piv: 0.4, sat: 1.15, lift: [0.35, -0.25, -0.02], gain: [-0.3, 0.25, 0.03] },
    brief: 'Look film superhero: bayangan teal, bagian terang oranye.',
    hint: 'Dot Lift ke arah biru-cyan, dot Gain ke arah oranye. Contrast lebih tinggi, Pivot sedikit diturunkan.',
    steps: ['Node 01: LUT DJI D-Log M → Rec.709', 'Node 02: Contrast 1.150, Pivot 0.400', 'Lift wheel: geser dot ke teal', 'Gain wheel: geser dot ke oranye', 'Saturation 58, kulit tetap di garis skin tone'],
    shoot: { what: 'Kota siang yang megah: gedung kaca, langit biru, orang berjalan memakai baju warna hangat', where: [['ide', 'dukuh-atas'], ['ide', 'senopati'], ['ide', 'jpo-phinisi']], set: 'D-Log M · 4K 25fps (kesan film) · shutter 1/50 · filter ND · gerakan pelan dengan Horizon Steady' } },
  { id: 'malam', t: 'Malam yang kuning kotor', lv: 'Menengah', scene: 'kota', start: { off: 0.06, sat: 0.8, temp: 0.25 }, ans: { off: -0.06, sat: 1.25, temp: -0.25 },
    brief: 'Lampu jalan oranye membuat semua kekuningan dan hitamnya jadi abu-abu.',
    hint: 'Turunkan Offset supaya hitam pekat lagi, Temp ke dingin, Saturation naik.',
    steps: ['Waveform: bagian paling gelap harus menyentuh dekat 0', 'Offset wheel ke kiri sampai hitam pekat', 'Temp ke kiri (dingin) sampai lampu putih kembali putih', 'Naikkan Saturation sedikit', 'Noise? Studio: Spatial NR di node pertama'],
    shoot: { what: 'Jalan di bawah lampu jalan oranye lalu di depan lampu toko putih. Bandingkan warnanya', where: [['ide', 'pecenongan'], ['ide', 'petak-9'], ['ide', 'kota-tua']], set: 'Warna Normal · WB Auto (sengaja) · 4K 30fps · ISO auto maksimal 3200' } },
  { id: 'neon', t: 'Malam neon', lv: 'Lanjut', scene: 'kota', start: 'log', T: { con: 1.12, sat: 1.25, lift: [0.3, 0.15, -0.02], temp: -0.15, tint: 0.15 },
    brief: 'Malam kota bergaya cyberpunk: bayangan biru-ungu, neon pekat.',
    hint: 'Konversi D-Log M, lalu dot Lift ke biru-ungu, Temp sedikit dingin, Tint ke magenta, Saturation tinggi.',
    steps: ['Node 01: LUT DJI D-Log M → Rec.709', 'Node 02: Contrast 1.120, master Lift sedikit turun', 'Lift wheel: dot ke biru-ungu', 'Temp sedikit dingin, Tint sedikit magenta', 'Saturation 62; jaga neon tidak pecah (lihat Parade)'],
    shoot: { what: 'Jalan malam di depan neon atau lampu toko, wajah kena cahaya neon dari samping', where: [['ide', 'melawai'], ['ide', 'blok-m'], ['ide', 'pecenongan']], set: 'D-Log M dengan ISO maksimal 1600 · 4K 30fps · shutter 1/60 · WB 4300K · kalau terlalu gelap pakai SuperNight (warna Normal)' } },
  { id: 'vintage', t: 'Kenangan vintage', lv: 'Menengah', scene: 'pantai', start: 'log', T: { con: 0.92, sat: 0.75, lift: [-0.1, 0.15, 0.06], gain: [-0.12, 0.08, -0.02], temp: 0.15 },
    brief: 'Seperti foto film lama: hitam agak pudar, warna lembut dan hangat.',
    hint: 'Naikkan master Lift (hitam pudar), dot Lift ke kuning, Saturation dan Contrast turun sedikit.',
    steps: ['Node 01: LUT DJI D-Log M → Rec.709', 'Node 02: master Lift +0.06, dot Lift ke kuning-oranye', 'Contrast 0.920, Saturation 38', 'Temp sedikit hangat', 'Effects → Film Grain halus'],
    shoot: { what: 'Bangunan tua, sepeda ontel, pasar lama: banyak shot diam', where: [['ide', 'kota-tua'], ['ide', 'pasar-baru'], ['ide', 'suryakencana']], set: 'D-Log M · 4K 25fps · shutter 1/50 · tripod mini untuk shot diam' } },
  { id: 'bw', t: 'Hitam-putih dramatis', lv: 'Pemula', scene: 'kota', start: 'log', T: { sat: 0, con: 1.3, piv: 0.4 },
    brief: 'Ubah malam kota jadi hitam-putih yang tegas.',
    hint: 'Konversi D-Log M, Saturation 0, lalu Contrast tinggi.',
    steps: ['Node 01: LUT DJI D-Log M → Rec.709', 'Node 02: Saturation 0', 'Contrast 1.300, Pivot 0.400', 'Cek waveform: ada hitam pekat dan putih terang'],
    shoot: { what: 'Siluet orang, bayangan tajam, atau hujan di kota', where: [['ide', 'hujan'], ['ide', 'istiqlal-katedral'], ['ide', 'lap-banteng']], set: 'D-Log M · 4K 30fps · cari cahaya keras dan bayangan panjang' } },
  { id: 'bebas', t: 'Bebas (pakai fotomu)', lv: 'Bebas', scene: 'pantai', start: 'log', T: null,
    brief: 'Tanpa skor. Unggah frame dari footage-mu sendiri lalu grading sesukamu.',
    hint: 'Di DaVinci: klik kanan viewer → Grab Still, lalu klik kanan still di Gallery → Export. Atau screenshot layar saja.',
    steps: ['Unggah frame dengan tombol di bawah', 'Kalau frame-nya D-Log M: nyalakan konversi D-Log M', 'Cek waveform dan vectorscope sambil menggeser', 'Salin angka-angkanya ke DaVinci'],
    shoot: { what: 'Ambil satu frame dari setiap video latihanmu di atas, lalu bandingkan hasilnya di sini', where: [['ide', 'skyline-malam'], ['ide', 'tim']], set: 'Apa saja: yang penting ada kulit, langit, dan benda berwarna' } }
];

/* ---------- tampilan ---------- */
const SL = [['off', 'Offset', 'Terang-gelap semuanya', -0.3, 0.3, 0.005, v => (25 + v * 100).toFixed(2)],
  ['con', 'Contrast', 'Jarak terang ke gelap', 0.5, 2, 0.005, v => v.toFixed(3)],
  ['piv', 'Pivot', 'Titik tengah kontras', 0.2, 0.7, 0.005, v => v.toFixed(3)],
  ['temp', 'Temp', 'Dingin ↔ hangat', -1, 1, 0.01, v => (v > 0 ? '+' : '') + Math.round(v * 2000)],
  ['tint', 'Tint', 'Hijau ↔ magenta', -1, 1, 0.01, v => (v > 0 ? '+' : '') + Math.round(v * 50)],
  ['sat', 'Saturation', 'Kepekatan warna', 0, 2, 0.01, v => Math.round(v * 50)]];
const WH = [['lift', 'Lift', 'bayangan', 0.25], ['gam', 'Gamma', 'midtone', 0.25], ['gain', 'Gain', 'terang', 0.5]];
const wheelVals = (k, p) => { const d = wheel(p[k][0], p[k][1], WS[k]), b = k === 'gain' ? 1 : 0; return ['R', 'G', 'B'].map((n, c) => `${n} ${(b + p[k][2] + d[c]).toFixed(2)}`).join('\n'); };
const link = ([s, id]) => { const list = s === 'ide' ? (typeof PLACES !== 'undefined' ? PLACES : []) : (typeof DATES !== 'undefined' ? DATES : []), it = list && list.find(x => x[0] === id); return it ? `<a href="#${s}/${id}">${it[1]}</a>` : ''; };

function view() {
  const best = JSON.parse(localStorage.getItem('dv-grade-best') || '{}');
  return `<div class="page gs"><header class="phead"><h1>Simulator grading 🎛️</h1><p class="sub">Latihan Color page DaVinci dengan waveform & vectorscope. Cocokkan dengan target, dapat skor.</p></header>
<div class="gs-chal" id="gsChal" role="tablist" aria-label="Tantangan">${CH.map(c => `<button role="tab" data-ch="${c.id}"><small>${c.lv}</small><b>${c.t}</b>${best[c.id] >= 90 ? '<i>✓</i>' : best[c.id] ? `<i class="p">${best[c.id]}</i>` : ''}</button>`).join('')}</div>
<div class="gs-wrap"><div class="gs-view" id="gsView">
<div class="gs-stage"><canvas id="gsOut" aria-label="Hasil grading"></canvas><button class="gs-tgt" id="gsTgt" aria-label="Tahan untuk melihat target"><canvas id="gsTgtC"></canvas><span>Target</span></button><span class="gs-show" id="gsShow" hidden></span></div>
<div class="gs-bar"><div class="gs-score" id="gsScoreBox"><b id="gsScore">–</b><span>/100</span></div><p id="gsFb" aria-live="polite"></p><button class="gs-hold" id="gsBefore">Tahan: sebelum</button><button class="gs-scopebtn" id="gsScopeBtn" aria-pressed="true">Scope</button></div>
<div class="gs-scopes" id="gsScopes"><figure><canvas id="gsWave"></canvas><figcaption><button id="gsWmode">Waveform ⇄</button></figcaption></figure><figure><canvas id="gsVec"></canvas><figcaption>Vectorscope</figcaption></figure></div>
</div>
<div class="gs-panel">
<div class="card gs-brief" id="gsBrief"></div>
<section class="gs-group"><h3><span>1</span> Konversi D-Log M (LUT DJI)</h3><label class="gs-switch"><input type="checkbox" id="gsCst"><span></span><div><b>D-Log M → Rec.709</b><small>Di DaVinci: LUT resmi DJI di node pertama. Nyalakan hanya untuk footage D-Log M</small></div></label></section>
<section class="gs-group"><h3><span>2</span> Primaries · Color Wheels</h3><p class="mute small">Geser titik di lingkaran untuk memberi warna. Ketuk dua kali untuk reset.</p><div class="gs-wheels">${WH.map(w => `<div class="gs-wh"><b>${w[0] === 'gam' ? 'Gamma' : w[1]} <small>${w[2]}</small></b><div class="gs-pad" data-w="${w[0]}" tabindex="0" role="slider" aria-label="${w[1]} wheel, panah untuk menggeser"><canvas width="120" height="120"></canvas><i></i></div><input type="range" data-m="${w[0]}" min="${-w[3]}" max="${w[3]}" step="0.005" aria-label="${w[1]} master"><output id="gsV-${w[0]}"></output></div>`).join('')}</div></section>
<section class="gs-group"><h3><span>3</span> Koreksi dasar</h3>${SL.map(s => `<label class="gs-sl"><span><b>${s[1]}</b> <small>${s[2]}</small></span><output id="gsO-${s[0]}"></output><input type="range" data-k="${s[0]}" min="${s[3]}" max="${s[4]}" step="${s[5]}" aria-label="${s[1]}"></label>`).join('')}</section>
<div class="gs-act"><button class="abtn" id="gsReset">↺ Reset</button><button class="abtn" id="gsHint">💡 Petunjuk</button><button class="abtn" id="gsAns">👀 Lihat jawaban</button></div>
<details class="card gs-how" id="gsHow"><summary>Cara melakukannya di DaVinci</summary><ol class="tips" id="gsSteps"></ol></details>
<div class="card gs-shoot" id="gsShoot"></div>
<div class="card gs-up"><b>Pakai foto atau frame-mu sendiri</b><p class="mute small">Foto diproses di HP/laptop-mu saja, tidak diunggah ke mana pun. Di tantangan D-Log M, fotomu dibuat pucat dulu seperti rekaman Log.</p><div class="gs-act"><label class="abtn">📷 Pilih foto<input type="file" id="gsFile" accept="image/*" hidden></label><button class="abtn" id="gsScene" hidden>Kembali ke gambar bawaan</button></div></div>
</div></div></div>`;
}

function bind() {
  if (!$('gsOut')) return;
  const ui = JSON.parse(localStorage.getItem('dv-ui-grading') || '{}');
  const saveUi = () => localStorage.setItem('dv-ui-grading', JSON.stringify(ui));
  const best = JSON.parse(localStorage.getItem('dv-grade-best') || '{}');
  let ch = CH.find(c => c.id === ui.ch) || CH[0], p = P0(), clean, start, target, out, upload = null, wmode = ui.wmode || 'luma';
  const cache = {};
  const outC = $('gsOut'), octx = outC.getContext('2d'), tC = $('gsTgtC'), tctx = tC.getContext('2d');
  const wave = $('gsWave'), vec = $('gsVec'); wave.width = 360; wave.height = 170; vec.width = 200; vec.height = 200;

  const blank = (w, h) => new ImageData(w, h);
  function prepare() {
    clean = upload || cache[ch.scene] || (cache[ch.scene] = sceneData(ch.scene));
    const w = clean.width, h = clean.height;
    if (ch.id === 'bebas' && upload) start = clean;
    else if (ch.start === 'log') start = toLog(clean, blank(w, h));
    else start = grade(clean, merge(ch.start), blank(w, h));
    target = ch.T ? grade(clean, merge(ch.T), blank(w, h)) : null;
    out = blank(w, h);
    outC.width = w; outC.height = h; tC.width = Math.round(w / 4); tC.height = Math.round(h / 4);
    if (target) { const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h; tmp.getContext('2d').putImageData(target, 0, 0); tctx.drawImage(tmp, 0, 0, tC.width, tC.height); }
    $('gsTgt').hidden = !target; $('gsScoreBox').hidden = !target;
  }
  function brief() {
    $('gsBrief').innerHTML = `<p class="eyebrow">${ch.lv}</p><h2>${ch.t}</h2><p>${ch.brief}</p>${ch.start === 'log' ? '<p class="small mute">Footage: <b>D-Log M</b> (pucat).</p>' : ch.id !== 'bebas' ? '<p class="small mute">Footage: <b>Normal</b>. Jangan nyalakan konversi D-Log M.</p>' : ''}<p class="gs-hinttxt" id="gsHintTxt" hidden>💡 ${ch.hint}</p>`;
    $('gsSteps').innerHTML = ch.steps.map(s => `<li>${s}</li>`).join('');
    $('gsShoot').innerHTML = `<b>🎥 Ide rekaman untuk latihan ini</b><p>${ch.shoot.what}.</p><p class="small"><b>Di mana:</b> ${ch.shoot.where.map(link).filter(Boolean).join(' · ')}</p><p class="small"><b>Setelan DJI:</b> ${ch.shoot.set}</p><p class="small mute">Setelah merekam, ambil satu frame lalu unggah di bawah untuk latihan dengan footage-mu sendiri.</p>`;
    $('gsAns').hidden = !target;
    document.querySelectorAll('#gsChal [data-ch]').forEach(b => b.setAttribute('aria-selected', b.dataset.ch === ch.id));
  }
  function syncInputs() {
    $('gsCst').checked = !!p.cst;
    SL.forEach(s => { const el = document.querySelector(`[data-k="${s[0]}"]`); el.value = p[s[0]]; $('gsO-' + s[0]).textContent = s[6](p[s[0]]); });
    WH.forEach(w => { const k = w[0]; document.querySelector(`[data-m="${k}"]`).value = p[k][2]; $('gsV-' + k).textContent = wheelVals(k, p); const dot = document.querySelector(`.gs-pad[data-w="${k}"] i`); dot.style.left = (50 + p[k][0] * 42) + '%'; dot.style.top = (50 - p[k][1] * 42) + '%'; });
  }

  /* scopes */
  function scopes(img) {
    const d = img.data, w = img.width, h = img.height;
    const WW = wave.width, WHh = wave.height, wb = new Float32Array(WW * WHh * 3);
    const VS = vec.width, vb = new Float32Array(VS * VS * 3), sc = VS * 0.9, cx = VS / 2;
    const step = w * h > 300000 ? 3 : 2;
    for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
      const i = (y * w + x) * 4, r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255;
      if (wmode === 'luma') { const col = (x / w * WW) | 0, l = 0.2126 * r + 0.7152 * g + 0.0722 * b, row = (WHh - 1 - l * (WHh - 1)) | 0, j = (row * WW + col) * 3; wb[j] += .5; wb[j + 1] += 1; wb[j + 2] += .6; }
      else { const t = WW / 3, base = (x / w * t) | 0;[r, g, b].forEach((v, c) => { const row = (WHh - 1 - v * (WHh - 1)) | 0, j = (row * WW + ((base + c * t) | 0)) * 3; wb[j + c] += 1.2; wb[j + (c + 1) % 3] += .15; wb[j + (c + 2) % 3] += .15; }); }
      const cb = -0.1146 * r - 0.3854 * g + 0.5 * b, cr = 0.5 * r - 0.4542 * g - 0.0458 * b, vx = (cx + cb * sc) | 0, vy = (cx - cr * sc) | 0;
      if (vx >= 0 && vy >= 0 && vx < VS && vy < VS) { const j = (vy * VS + vx) * 3; vb[j] += .35 + r; vb[j + 1] += .35 + g; vb[j + 2] += .35 + b; }
    }
    const paint = (cv, buf, k) => { const c = cv.getContext('2d'), im = c.createImageData(cv.width, cv.height), o = im.data, n = buf.length / 3, lk = Math.log(1 + k);
      for (let i = 0; i < n; i++) { o[i * 4] = Math.min(255, Math.log(1 + buf[i * 3]) / lk * 255); o[i * 4 + 1] = Math.min(255, Math.log(1 + buf[i * 3 + 1]) / lk * 255); o[i * 4 + 2] = Math.min(255, Math.log(1 + buf[i * 3 + 2]) / lk * 255); o[i * 4 + 3] = 255; }
      for (let i = 0; i < n; i++) if (!o[i * 4] && !o[i * 4 + 1] && !o[i * 4 + 2]) { o[i * 4] = 12; o[i * 4 + 1] = 11; o[i * 4 + 2] = 20; }
      c.putImageData(im, 0, 0); return c; };
    const k = 60 * (w * h / step / step) / (640 * 400 / 4);
    let c = paint(wave, wb, k);
    c.strokeStyle = 'rgba(255,255,255,.16)'; c.fillStyle = 'rgba(255,255,255,.55)'; c.font = '10px system-ui'; c.lineWidth = 1;
    [0, 256, 512, 768, 1023].forEach(v => { const y = Math.round(WHh - 1 - v / 1023 * (WHh - 1)) + .5; c.beginPath(); c.moveTo(0, y); c.lineTo(WW, y); c.stroke(); c.fillText(v, 3, Math.max(10, y - 2)); });
    if (wmode !== 'luma') { c.strokeStyle = 'rgba(255,255,255,.25)'; [1, 2].forEach(i => { c.beginPath(); c.moveTo(i * WW / 3 + .5, 0); c.lineTo(i * WW / 3 + .5, WHh); c.stroke(); }); }
    c = paint(vec, vb, k * 0.35);
    c.strokeStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.arc(cx, cx, sc * 0.5, 0, 7); c.stroke(); c.beginPath(); c.moveTo(cx, 4); c.lineTo(cx, VS - 4); c.moveTo(4, cx); c.lineTo(VS - 4, cx); c.stroke();
    c.font = '700 10px system-ui'; c.fillStyle = 'rgba(255,255,255,.7)';
    [['R', [.75, 0, 0]], ['Yl', [.75, .75, 0]], ['G', [0, .75, 0]], ['Cy', [0, .75, .75]], ['B', [0, 0, .75]], ['Mg', [.75, 0, .75]]].forEach(([n, [r, g, b]]) => { const x = cx + (-0.1146 * r - 0.3854 * g + 0.5 * b) * sc, y = cx - (0.5 * r - 0.4542 * g - 0.0458 * b) * sc; c.strokeRect(x - 5, y - 5, 10, 10); c.fillText(n, x + 7, y + 4); });
    const sa = Math.atan2(0.1205, -0.0864); c.strokeStyle = 'rgba(255,210,63,.8)'; c.beginPath(); c.moveTo(cx, cx); c.lineTo(cx + Math.cos(sa) * cx, cx - Math.sin(sa) * cx); c.stroke(); c.fillStyle = 'rgba(255,210,63,.9)'; c.fillText('kulit', cx + Math.cos(sa) * 70 - 26, cx - Math.sin(sa) * 70 - 4);
  }

  /* skor */
  function stats(img) {
    const d = img.data; let n = 0, sl = 0, sl2 = 0, sch = 0, scb = 0, sgm = 0;
    for (let i = 0; i < d.length; i += 16) { const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, l = 0.2126 * r + 0.7152 * g + 0.0722 * b, cb = -0.1146 * r - 0.3854 * g + 0.5 * b, cr = 0.5 * r - 0.4542 * g - 0.0458 * b; n++; sl += l; sl2 += l * l; sch += Math.hypot(cb, cr); scb += cb; sgm += g - (r + b) / 2; }
    const m = sl / n; return { l: m, sd: Math.sqrt(Math.max(0, sl2 / n - m * m)), ch: sch / n, cb: scb / n, gm: sgm / n };
  }
  let tStats = null;
  function score() {
    if (!target) return;
    const a = out.data, b = target.data; let s = 0, n = 0;
    for (let i = 0; i < a.length; i += 16) { s += Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]); n += 3; }
    const diff = s / n / 255, sc = Math.round(clamp(100 * (1 - diff / 0.16), 0, 100));
    tStats = tStats || stats(target); const o = stats(out), fb = [];
    if (ch.start === 'log' && !p.cst) fb.push('Nyalakan konversi D-Log M dulu (langkah 1)');
    if (ch.start !== 'log' && p.cst) fb.push('Footage ini Normal: matikan konversi D-Log M');
    if (o.l - tStats.l > 0.035) fb.push('Terlalu terang: turunkan Offset atau Gain');
    if (o.l - tStats.l < -0.035) fb.push('Terlalu gelap: naikkan Offset atau Gain');
    if (o.sd / tStats.sd < 0.88) fb.push('Kurang kontras: naikkan Contrast');
    if (o.sd / tStats.sd > 1.12) fb.push('Terlalu kontras: turunkan Contrast');
    if (o.cb - tStats.cb > 0.012) fb.push('Terlalu biru/dingin: Temp ke kanan atau dot Gain ke oranye');
    if (o.cb - tStats.cb < -0.012) fb.push('Terlalu kuning/hangat: Temp ke kiri');
    if (o.gm - tStats.gm > 0.012) fb.push('Terlalu hijau: Tint ke kanan (magenta)');
    if (o.gm - tStats.gm < -0.012) fb.push('Terlalu magenta: Tint ke kiri');
    if (tStats.ch > 0.01 && o.ch / tStats.ch < 0.85) fb.push('Warna kurang pekat: naikkan Saturation');
    if (tStats.ch > 0.01 && o.ch / tStats.ch > 1.15) fb.push('Warna terlalu pekat: turunkan Saturation');
    if (!fb.length && sc < 90) fb.push('Hampir! Cek warna bayangan (Lift) dan bagian terang (Gain)');
    $('gsScore').textContent = sc;
    $('gsScoreBox').className = 'gs-score' + (sc >= 90 ? ' ok' : sc >= 70 ? ' mid' : '');
    $('gsFb').textContent = sc >= 90 ? 'Mantap, lulus! ✓ Coba tantangan berikutnya.' : fb.slice(0, 2).join(' · ');
    if (!upload && sc > (best[ch.id] || 0) && !usedAns) { best[ch.id] = sc; localStorage.setItem('dv-grade-best', JSON.stringify(best)); const b = document.querySelector(`#gsChal [data-ch="${ch.id}"]`); let i = b.querySelector('i'); if (!i) { i = document.createElement('i'); b.appendChild(i); } i.className = sc >= 90 ? '' : 'p'; i.textContent = sc >= 90 ? '✓' : sc; }
  }

  let raf = 0, usedAns = false;
  const update = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { grade(start, p, out); octx.putImageData(out, 0, 0); scopes(out); score(); syncInputs(); ui.p = p; ui.ch = ch.id; saveUi(); }); };
  function load(id, keep) {
    ch = CH.find(c => c.id === id) || CH[0]; tStats = null; usedAns = false;
    p = keep && ui.p && ui.ch === ch.id ? merge(ui.p) : P0();
    prepare(); brief(); update();
  }

  /* kontrol */
  $('gsChal').addEventListener('click', e => { const b = e.target.closest('[data-ch]'); if (b) { load(b.dataset.ch); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); } });
  document.querySelector('.gs-panel').addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.k) p[t.dataset.k] = +t.value;
    else if (t.dataset.m) p[t.dataset.m][2] = +t.value;
    else if (t.id === 'gsCst') p.cst = t.checked ? 1 : 0;
    else return;
    update();
  });
  document.querySelectorAll('.gs-sl').forEach(l => l.addEventListener('dblclick', () => { const k = l.querySelector('input').dataset.k; p[k] = P0()[k]; update(); }));
  document.querySelectorAll('.gs-pad').forEach(pad => {
    const k = pad.dataset.w, cv = pad.querySelector('canvas'), c = cv.getContext('2d'), im = c.createImageData(120, 120);
    for (let y = 0; y < 120; y++) for (let x = 0; x < 120; x++) { const nx = (x - 60) / 50, ny = (60 - y) / 50, r = Math.hypot(nx, ny), j = (y * 120 + x) * 4, dl = wheel(nx, ny, 0.32); if (r > 1.04) continue; [0, 1, 2].forEach(i => im.data[j + i] = clamp(0.42 + dl[i], 0, 1) * 255); im.data[j + 3] = r > 1 ? 120 : 255; }
    c.putImageData(im, 0, 0);
    const set = e => { const b = pad.getBoundingClientRect(); let x = (e.clientX - b.left - b.width / 2) / (b.width * 0.42), y = -(e.clientY - b.top - b.height / 2) / (b.height * 0.42); const r = Math.hypot(x, y); if (r > 1) { x /= r; y /= r; } p[k][0] = +x.toFixed(3); p[k][1] = +y.toFixed(3); update(); };
    pad.addEventListener('pointerdown', e => { pad.setPointerCapture(e.pointerId); set(e); });
    pad.addEventListener('pointermove', e => { if (pad.hasPointerCapture(e.pointerId)) set(e); });
    pad.addEventListener('dblclick', () => { p[k] = [0, 0, p[k][2]]; update(); });
    pad.addEventListener('keydown', e => { const m = { ArrowUp: [0, .05], ArrowDown: [0, -.05], ArrowLeft: [-.05, 0], ArrowRight: [.05, 0] }[e.key]; if (!m) return; e.preventDefault(); p[k][0] = clamp(p[k][0] + m[0], -1, 1); p[k][1] = clamp(p[k][1] + m[1], -1, 1); update(); });
  });
  const hold = (btn, img, label) => {
    const on = e => { e.preventDefault(); octx.putImageData(img(), 0, 0); $('gsShow').textContent = label; $('gsShow').hidden = false; };
    const off = () => { octx.putImageData(out, 0, 0); $('gsShow').hidden = true; };
    btn.addEventListener('pointerdown', on); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => btn.addEventListener(ev, off));
    btn.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') on(e); }); btn.addEventListener('keyup', off);
    btn.addEventListener('contextmenu', e => e.preventDefault());
  };
  hold($('gsTgt'), () => target, 'Target'); hold($('gsBefore'), () => start, 'Sebelum');
  $('gsWmode').addEventListener('click', () => { wmode = wmode === 'luma' ? 'parade' : 'luma'; ui.wmode = wmode; $('gsWmode').textContent = (wmode === 'luma' ? 'Waveform' : 'RGB Parade') + ' ⇄'; update(); });
  $('gsWmode').textContent = (wmode === 'luma' ? 'Waveform' : 'RGB Parade') + ' ⇄';
  const gsRoot = document.querySelector('.gs'), scopeBtn = $('gsScopeBtn');
  const setScope = v => { gsRoot.classList.toggle('noscope', !v); scopeBtn.setAttribute('aria-pressed', v); ui.scope = v; saveUi(); };
  scopeBtn.addEventListener('click', () => setScope(scopeBtn.getAttribute('aria-pressed') !== 'true')); setScope(ui.scope !== false);
  $('gsReset').addEventListener('click', () => { p = P0(); update(); });
  $('gsHint').addEventListener('click', () => { const h = $('gsHintTxt'); h.hidden = !h.hidden; });
  $('gsAns').addEventListener('click', () => { usedAns = true; p = ch.ans ? merge(ch.ans) : merge(Object.assign({}, ch.T, { cst: ch.start === 'log' ? 1 : 0 })); $('gsHow').open = true; update(); });
  $('gsFile').addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    const img = new Image(); img.onload = () => {
      let w = img.naturalWidth, h = img.naturalHeight; const s = Math.min(800 / w, 600 / h, 1); w = Math.round(w * s); h = Math.round(h * s);
      const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(img, 0, 0, w, h);
      upload = x.getImageData(0, 0, w, h); URL.revokeObjectURL(img.src); $('gsScene').hidden = false; load(ch.id);
    };
    img.src = URL.createObjectURL(f); e.target.value = '';
  });
  $('gsScene').addEventListener('click', () => { upload = null; $('gsScene').hidden = true; load(ch.id); });
  load(ch.id, true);
}

function frame(kind, log, sc) {
  sc = sc || 3; const c = document.createElement('canvas'); c.width = W * sc; c.height = H * sc; const ctx = c.getContext('2d');
  ctx.scale(sc, sc); if (kind === 'kota') drawKota(ctx); else drawPantai(ctx); ctx.setTransform(1, 0, 0, 1, 0, 0);
  noise(ctx, c.width, c.height, kind === 'kota' ? 9 : 4, 11);
  if (log) { const im = ctx.getImageData(0, 0, c.width, c.height); ctx.putImageData(toLog(im, im), 0, 0); }
  return c;
}
window.GradeSim = { view, bind, CH, frame };
})();
