{
const $ = id => document.getElementById(id);
const app = $('app');
const store = {
  get(key, d) { try { return JSON.parse(localStorage.getItem(key)) ?? d } catch (e) { return d } },
  set(key, v) { try { localStorage.setItem(key, JSON.stringify(v)) } catch (e) {} }
};
let done = store.get('dv-done', {});
const lvOf = id => LEVELS.find(l => l.id === id);

/* gambar perbandingan D-Log M vs grading */
const scene = (key, p) => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${key}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.s1}"/><stop offset="1" stop-color="${p.s2}"/></linearGradient><linearGradient id="${key}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.w1}"/><stop offset="1" stop-color="${p.w2}"/></linearGradient></defs><rect width="800" height="500" fill="url(#${key}s)"/><circle cx="560" cy="250" r="56" fill="${p.sun}"/><circle cx="560" cy="250" r="90" fill="${p.sun}" opacity=".25"/><path d="M0 300 C90 230 150 210 230 250 S380 180 470 240 S650 200 800 250 V340 H0Z" fill="${p.m0}"/><path d="M0 320 C120 270 200 280 300 300 S520 260 620 300 S760 290 800 300 V360 H0Z" fill="${p.m1}"/><rect y="330" width="800" height="70" fill="url(#${key}w)"/><path d="M0 390 C160 370 300 380 420 395 S700 380 800 388 V500 H0Z" fill="${p.g}"/><path d="M60 395 l18 -70 l18 70z M100 400 l14 -52 l14 52z" fill="${p.tree}"/><ellipse cx="250" cy="492" rx="120" ry="14" fill="#000" opacity=".25"/><path d="M150 500 C150 400 190 360 250 360 S350 400 350 500Z" fill="${p.shirt}"/><rect x="234" y="330" width="32" height="40" rx="10" fill="${p.skin2}"/><ellipse cx="250" cy="285" rx="52" ry="60" fill="${p.skin}"/><path d="M250 225 C210 225 196 255 198 282 C212 262 240 252 300 262 C300 240 285 225 250 225Z" fill="${p.hair}"/><circle cx="232" cy="290" r="5" fill="${p.hair}"/><circle cx="270" cy="290" r="5" fill="${p.hair}"/><path d="M234 318 Q251 330 268 318" stroke="${p.hair}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M330 420 C360 380 390 340 410 300" stroke="${p.shirt}" stroke-width="34" stroke-linecap="round"/><rect x="392" y="250" width="58" height="46" rx="8" fill="${p.cam}"/><circle cx="421" cy="273" r="13" fill="#111" stroke="${p.lens}" stroke-width="4"/></svg>`;
const GRADED = { s1: '#2f63d6', s2: '#ffae6b', sun: '#ffe38a', m0: '#7b5cc9', m1: '#3f8f86', w1: '#ffb978', w2: '#2f63d6', g: '#2c6b45', tree: '#1d4a30', shirt: '#ff4f7b', skin: '#e7a77b', skin2: '#c98761', hair: '#2a1810', cam: '#2a2a33', lens: '#ff8a1e' };
const LOG = { s1: '#8f96a6', s2: '#b9ada2', sun: '#d9d3c3', m0: '#8d889b', m1: '#76847f', w1: '#b5aca2', w2: '#8f97a6', g: '#6e786f', tree: '#5f6862', shirt: '#a98d93', skin: '#bba493', skin2: '#a8927f', hair: '#5e5752', cam: '#5a5a60', lens: '#a3958a' };
const compare = () => `<div class="stage"><div class="layer">${scene('l', LOG)}</div><div class="layer gr">${scene('g', GRADED)}</div><span class="lbl l1">D-Log M asli</span><span class="lbl l2">Setelah grading</span><div class="line"></div><input type="range" class="split" min="0" max="100" value="50" aria-label="Geser pembanding sebelum dan sesudah"></div><p class="small">Geser garis putih: kiri rekaman D-Log M yang memang pucat, kanan setelah koreksi + look.</p>`;
const bindCompare = () => document.querySelectorAll('.stage').forEach(st => {
  const r = st.querySelector('.split'), g = st.querySelector('.gr'), ln = st.querySelector('.line');
  const set = () => { g.style.clipPath = `inset(0 0 0 ${r.value}%)`; ln.style.left = r.value + '%' };
  r.addEventListener('input', set); set();
});

/* beranda */
function home() {
  const total = LESSONS.length, d = LESSONS.filter(l => done[l.id]).length;
  const next = LESSONS.find(l => !done[l.id]) || LESSONS[0];
  return `<section class="hero">
<div><h1>Dari nol sampai bisa dibayar untuk mengedit video</h1>
<p class="lead">${total} kelas berurutan untuk Osmo Action 5 Pro dan DaVinci Resolve di MacBook. Setiap kelas pendek: tujuan, langkah klik demi klik dengan screenshot dari DaVinci-mu sendiri, latihan, dan hasil yang kamu dapat. Buka di HP saat senggang, atau di samping DaVinci saat praktik.</p>
<div class="stat"><div><b>${d}/${total}</b>kelas selesai</div><div><b>5 level</b>pemula sampai freelance</div><div><b>±6 bulan</b>kalau latihan 3–4 jam/minggu</div></div>
<p><a class="btn" href="#${next.id}">${d ? 'Lanjutkan: ' : 'Mulai: '}${next.title}</a></p></div>
<div>${compare()}</div></section>
<h2>Jawaban cepat untuk pertanyaanmu</h2>
<div class="cards">
<a class="card" style="text-decoration:none;color:inherit" href="#file"><h3>Edit dari hard disk eksternal atau Mac?</h3><p>Langsung dari drive eksternal. Mac hanya menyimpan project yang kecil. Detail + kalkulator memori di kelas File.</p></a>
<a class="card" style="text-decoration:none;color:inherit" href="#file"><h3>1 jam video makan berapa?</h3><p>Sekitar 27–54 GB di 4K, tergantung bitrate. Hitung sendiri di kalkulator.</p></a>
<a class="card" style="text-decoration:none;color:inherit" href="#freelance"><h3>Bisa freelance?</h3><p>Bisa. Realistisnya mulai setelah Level 3 (bulan 2–3), dan makin kuat setelah Level 4.</p></a>
<a class="card" style="text-decoration:none;color:inherit" href="#date"><h3>Ide date weekend 💕</h3><p>${DATES.length} tempat Jumat–Minggu dengan harga, kendaraan, dan label hidden gem.</p></a>
<a class="card" style="text-decoration:none;color:inherit" href="#ide"><h3>Mau rekam di mana?</h3><p>${PLACES.length} tempat di Jabodetabek + ide konten, bisa dicentang dan dikirim ke WA/Telegram.</p></a>
<a class="card" style="text-decoration:none;color:inherit" href="#software"><h3>Nyesel pakai DaVinci di Mac?</h3><p>Tidak. Mac Apple Silicon justru sistem paling nyaman untuk file 10-bit DJI di DaVinci.</p></a>
</div>
<h2>Peta belajar</h2>
<div class="levels">${LEVELS.map(lv => `<div class="lv" style="background:${lv.color}">
<div class="lv-head"><h2>Level ${lv.id}: ${lv.name}</h2><span class="when">${lv.when}</span></div>
<div class="grid2"><div class="box"><b>Setelah level ini kamu bisa</b>${lv.can}</div><div class="box"><b>Karya yang dihasilkan</b>${lv.output}</div><div class="box"><b>Peluang freelance</b>${lv.job}</div></div>
<div class="lessons">${LESSONS.map((l, i) => [l, i]).filter(([l]) => l.lv === lv.id).map(([l, i]) => `<a href="#${l.id}" class="${done[l.id] ? 'ok' : ''}"><span class="n">${done[l.id] ? '✓' : i + 1}</span><span class="t">${l.title}</span><span class="d">${l.dur}</span></a>`).join('')}</div></div>`).join('')}</div>`;
}

/* halaman kelas */
function lesson(l) {
  const i = LESSONS.indexOf(l), lv = lvOf(l.lv), prev = LESSONS[i - 1], next = LESSONS[i + 1];
  return `<div class="lhead" style="background:${lv.color}"><div class="read"><div class="crumb"><a href="#beranda" style="color:inherit">Peta belajar</a> · Level ${lv.id}: ${lv.name}</div><h1>Kelas ${i + 1}: ${l.title}</h1><div class="meta"><span>${l.dur}</span><span>${done[l.id] ? 'Sudah selesai' : 'Belum selesai'}</span></div></div></div>
<article class="read">${l.html()}
<div class="pager">${prev ? `<a class="btn ghost" href="#${prev.id}">← ${prev.title}</a>` : '<span></span>'}
<button class="btn ${done[l.id] ? 'done' : ''}" id="markDone">${done[l.id] ? 'Selesai ✓' : 'Tandai selesai'}</button>
${next ? `<a class="btn ghost" href="#${next.id}">${next.title} →</a>` : '<a class="btn ghost" href="#beranda">Kembali ke peta</a>'}</div></article>`;
}

/* software */
function software() {
  return `<div class="read" style="max-width:1100px"><h1 style="margin-top:30px">DaVinci vs software lain</h1>
<p class="lead mute">Untuk footage 10-bit dari Osmo di MacBook, DaVinci (yang kamu punya versi Studio-nya) adalah kombinasi paling kuat. Software lain tetap punya kegunaan; ini posisinya.</p>
<div class="cards">${SOFTWARE.map(w => `<div class="card" style="${w[5] ? 'outline:3px solid var(--yellow)' : ''}"><h3>${w[0]}</h3><p class="small">${w[1]}</p><b>Kelebihan</b><ul>${w[2].map(x => `<li>${x}</li>`).join('')}</ul><b>Kekurangan</b><ul>${w[3].map(x => `<li>${x}</li>`).join('')}</ul><p><b style="color:var(--yellow)">Pakai kalau:</b> ${w[4]}</p></div>`).join('')}</div>
<p class="small">Harga dalam dolar AS dari situs resmi dan liputan berita 2026; harga Indonesia bisa berbeda.</p>
<h2>Kenapa Mac tempat terbaik untuk DaVinci</h2>
<p class="small">Panjang bar = kenyamanan mengedit footage DJI dengan DaVinci versi gratis (penilaian berdasarkan dukungan codec, bukan benchmark).</p>
${OS.map(o => `<div class="rbar card" style="margin:10px 0"><div class="l"><b>${o[0]}</b></div><p style="margin:4px 0">${o[2]}</p><div class="t"><i style="width:${o[1]}%;background:var(--teal)"></i></div></div>`).join('')}
<h2>Cara memaksimalkan DaVinci di MacBook</h2>
${steps(['RAM 16 GB cukup untuk 4K; 8 GB bisa dengan proxy. Tutup aplikasi lain saat render.', 'Media di SSD eksternal, bukan HDD piringan.', 'Settings → Project Save and Load: Live Save + Project Backups.', 'Jangan update DaVinci atau macOS di tengah project.', 'Arsip: File → Media Management, lalu export .drp.', 'DaVinci Resolve untuk iPad (chip M) untuk edit ringan saat bepergian.'])}
<h2>Kombinasi yang dipakai kreator</h2>
${cards([['DaVinci + CapCut', '<p>Edit & grading di DaVinci, CapCut di HP hanya untuk suara/teks tren sebelum upload.</p>'], ['DaVinci + DJI Mimo', '<p>Mimo untuk melihat dan membagikan klip mentah ke HP; edit serius di DaVinci.</p>'], ['Pindah ke Premiere nanti?', '<p>Konsepnya sama persis (timeline, J/L cut, scopes, LUT, loudness). Yang berbeda hanya letak tombol.</p>']])}</div>`;
}

/* kalkulator memori */
const PRESETS = [['4K 60–120 fps, bitrate High (±120 Mb/s, maksimum kamera)', 120], ['4K 30 fps High (±100 Mb/s, perkiraan)', 100], ['4K 30 fps (±60 Mb/s, terukur reviewer)', 60], ['2.7K / 1080p (±40 Mb/s, perkiraan)', 40], ['Isi bitrate sendiri', 0]];
function calcHTML() {
  const v = store.get('dv-calc', { h: 1, p: 1, m: 100, prox: 1, em: 10, eb: 45, free: 200 });
  return `<div class="card"><div class="calc"><div>
<label for="cH">Durasi rekaman (jam)</label><input id="cH" type="number" min="0" step="0.25" value="${v.h}">
<label for="cP">Setting kamera</label><select id="cP">${PRESETS.map((p, i) => `<option value="${i}" ${i == v.p ? 'selected' : ''}>${p[0]}</option>`).join('')}</select>
<label for="cM">Bitrate sendiri (Mb/s)</label><input id="cM" type="number" min="1" value="${v.m}">
<label for="cX">Proxy</label><select id="cX"><option value="0" ${v.prox == 0 ? 'selected' : ''}>Tidak pakai proxy</option><option value="1" ${v.prox == 1 ? 'selected' : ''}>ProRes Proxy 1080p (±45 Mb/s)</option><option value="2" ${v.prox == 2 ? 'selected' : ''}>H.265 1080p (±10 Mb/s, perkiraan)</option></select>
<label for="cE">Durasi video jadi (menit) & bitrate export (Mb/s)</label><div style="display:flex;gap:8px"><input id="cE" type="number" min="0" value="${v.em}"><input id="cB" type="number" min="1" value="${v.eb}" aria-label="Bitrate export"></div>
<label for="cF">Sisa ruang Mac (GB)</label><input id="cF" type="number" min="1" value="${v.free}">
</div><div id="cOut"></div></div></div>`;
}
function calcRun() {
  if (!$('cH')) return;
  const num = id => Math.max(0, parseFloat($(id).value) || 0);
  const h = num('cH'), p = +$('cP').value, mb = p === PRESETS.length - 1 ? num('cM') : PRESETS[p][1];
  $('cM').disabled = p !== PRESETS.length - 1;
  const gb = (mbps, hours) => mbps * hours * 3600 / 8 / 1000;
  const foot = gb(mb, h), prox = gb([0, 45, 10][+$('cX').value], h), cache = foot * 0.15, exp = gb(num('cB'), num('cE') / 60);
  const total = foot + prox + cache + exp, free = num('cF') || 1;
  store.set('dv-calc', { h, p, m: num('cM'), prox: +$('cX').value, em: num('cE'), eb: num('cB'), free });
  const f = x => x < 10 ? x.toFixed(1) : Math.round(x);
  const row = (name, val, col) => `<div class="rbar"><div class="l"><span>${name}</span><b>${f(val)} GB</b></div><div class="t"><i style="width:${Math.min(100, val / Math.max(total, 1) * 100)}%;background:${col}"></i></div></div>`;
  const pct = total / free * 100;
  $('cOut').innerHTML = `<div class="big">${f(total)} GB</div><p class="small" style="margin-top:4px">total satu project (${f(foot / Math.max(h, .01))} GB per jam footage)</p>
${row('Footage asli', foot, 'var(--pink)')}${row('Proxy', prox, 'var(--orange)')}${row('Cadangan cache (±15%)', cache, 'var(--violet)')}${row('Video jadi', exp, 'var(--teal)')}
<div class="rbar" style="margin-top:16px"><div class="l"><span>Kalau semua disimpan di Mac</span><b>${Math.round(pct)}% dari ${free} GB</b></div><div class="t"><i style="width:${Math.min(100, pct)}%;background:${pct > 60 ? 'var(--red)' : 'var(--yellow)'}"></i></div></div>
<p>${pct > 60 ? '<b style="color:#ff9c94">Terlalu besar untuk Mac.</b> Simpan footage, cache, dan proxy di drive eksternal.' : pct > 25 ? '<b style="color:var(--yellow)">Muat, tapi memakan banyak ruang.</b> Tetap simpan footage di drive eksternal; Mac boleh menyimpan proxy saja kalau drive-mu HDD.' : '<b style="color:var(--teal)">Kecil.</b> Tetap biasakan footage di drive eksternal supaya Mac lega.'}</p>
<p class="small">Rumus: GB = Mb/s × detik ÷ 8 ÷ 1000. Angka "perkiraan" adalah tebakan wajar; cek bitrate file aslimu dengan ukuran ÷ durasi.</p>`;
}


/* lab resep look */
const NEUTRAL = { s1: '#4f86d9', s2: '#cfe0f0', sun: '#fff2c6', m0: '#7d86a8', m1: '#4f8a6a', w1: '#a9c7e0', w2: '#4f86d9', g: '#4e7a3e', tree: '#2f5a2c', shirt: '#d9534f', skin: '#e0a682', skin2: '#c58a68', hair: '#2a1d16', cam: '#2a2a33', lens: '#8a8a95' };
const grade = (hex, p) => {
  let v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const l = p.l || [0, 0, 0], g = p.g || [1, 1, 1], t = p.t || 0, e = p.e || 0, con = p.c ?? 1, sat = p.s ?? 1;
  v = v.map((x, i) => x + e);
  v = [v[0] * (1 + t * 3), v[1], v[2] * (1 - t * 3)];
  v = v.map((x, i) => x * g[i] + l[i] * (1 - x));
  v = v.map(x => (x - .435) * con + .435);
  const y = .2126 * v[0] + .7152 * v[1] + .0722 * v[2];
  v = v.map(x => y + (x - y) * sat);
  return '#' + v.map(x => Math.round(Math.min(1, Math.max(0, x)) * 255).toString(16).padStart(2, '0')).join('');
};
const graded = p => Object.fromEntries(Object.entries(NEUTRAL).map(([key, val]) => [key, grade(val, p)]));
const recipeCard = r => `<h3 style="margin-top:0">${r[0]} <span class="tag" style="background:#ffffff1f;color:var(--ink)">${r[1]}</span></h3><p style="margin:0 0 4px"><b>Rasa:</b> ${r[2]}</p><p style="margin:0 0 8px"><b>Pakai untuk:</b> ${r[3]}</p><ol class="steps" style="margin:0">${r[4].map(x => `<li>${x}</li>`).join('')}</ol>`;
function labBind() {
  if (!$('lab')) return;
  let cur = store.get('dv-recipe', 0); if (!RECIPES[cur]) cur = 0;
  $('lab').innerHTML = `<div class="labgrid"><div><div class="stage" id="labStage"><div class="layer" id="labA"></div><div class="layer gr" id="labB"></div><span class="lbl l1">Normal</span><span class="lbl l2" id="labName"></span><div class="line"></div><input type="range" class="split" min="0" max="100" value="50" aria-label="Geser pembanding sebelum dan sesudah"></div>
<div class="chips" role="list">${RECIPES.map((r, i) => `<button class="chip" data-i="${i}" role="listitem"><span style="background:linear-gradient(90deg,${grade('#2b3440', r[5])},${grade('#e0a682', r[5])},${grade('#4f86d9', r[5])})"></span>${r[0]}</button>`).join('')}</div></div>
<div class="card" id="labCard"></div></div>`;
  $('labA').innerHTML = scene('n', NEUTRAL);
  const show = i => {
    cur = i; store.set('dv-recipe', i);
    $('labB').innerHTML = scene('r' + i, graded(RECIPES[i][5]));
    $('labName').textContent = RECIPES[i][0];
    $('labCard').innerHTML = recipeCard(RECIPES[i]);
    document.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
  };
  $('lab').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) show(+b.dataset.i); });
  show(cur);
  if ($('recipeList')) $('recipeList').innerHTML = RECIPES.map(r => `<details><summary>${r[0]} · <span class="mute" style="font-weight:400">${r[1]}</span></summary>${recipeCard(r)}</details>`).join('');
}

/* SOP */
function sopBind() {
  if (!$('sopGrid')) return;
  let st = store.get('davinci-vlog-sop-v1', {});
  const total = SOP.reduce((n, s) => n + s[1].length, 0);
  $('sopGrid').innerHTML = SOP.map((s, si) => `<div class="card"><h3>${s[0]}</h3>${s[1].map((t, ti) => `<label><input type="checkbox" id="sop-${si}-${ti}" ${st[si + '-' + ti] ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`).join('');
  const upd = () => { const d = Object.keys(st).length; $('ptxt').textContent = `${d} dari ${total} langkah selesai`; };
  $('sopGrid').addEventListener('change', e => { const m = e.target.id.match(/^sop-(\d+)-(\d+)$/); if (!m) return; const key = m[1] + '-' + m[2]; if (e.target.checked) st[key] = 1; else delete st[key]; store.set('davinci-vlog-sop-v1', st); upd(); });
  $('reset').addEventListener('click', () => { st = {}; store.set('davinci-vlog-sop-v1', st); document.querySelectorAll('#sopGrid input').forEach(i => i.checked = false); upd(); });
  $('copySop').addEventListener('click', e => copy(SOP.map(s => s[0] + '\n' + s[1].map(t => '[ ] ' + t).join('\n')).join('\n\n'), e.currentTarget));
  upd();
}

/* isi tambahan di dalam kelas */
function extras() {
  const bars = (arr) => `<div style="display:flex;height:44px;border-radius:10px;overflow:hidden">${arr.map(a => `<span style="flex:${a[1]};background:${a[2]};color:#15111f;font-size:12.5px;font-weight:700;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.1;overflow:hidden">${a[1] >= 8 ? a[0] : ''}</span>`).join('')}</div><ol style="font-size:15.5px;margin:12px 0 0;padding-left:1.3em">${arr.map(a => `<li><b>${a[0]}</b> <span class="mute">(${a[3]})</span>: ${a[4]}</li>`).join('')}</ol>`;
  if ($('s1')) $('s1').innerHTML = bars(STRUCT1);
  if ($('s2')) $('s2').innerHTML = bars(STRUCT2);
  if ($('murch')) $('murch').innerHTML = MURCH.map(m => `<div class="murch"><span>${m[0]}</span><span><i style="width:${m[1] / 51 * 100}%"></i></span><b>${m[1]}%</b></div>`).join('') + '<p style="margin:10px 0 0">Kalau dua take bersaing, pilih yang ekspresinya lebih kuat walaupun detailnya tidak nyambung.</p>';
  if ($('papers')) $('papers').innerHTML = PAPERS.map(p => `<li style="margin:8px 0"><b>${p[0]}</b>: ${p[1]} <span class="small">(${p[2]})</span></li>`).join('');
  if ($('looksGrid')) $('looksGrid').innerHTML = LOOKS.map(l => `<div class="card" style="padding:0;overflow:hidden"><div style="display:flex;height:70px">${l[1].map(x => `<span style="flex:1;background:${x}"></span>`).join('')}</div><div style="padding:12px 18px 16px"><h3 style="margin:0 0 4px">${l[0]}</h3><p style="margin:0;font-size:15px">${l[2]}</p></div></div>`).join('');
  if ($('books')) $('books').innerHTML = BOOKS.map(b => `<div class="card"><h3>${b[0]}</h3><p class="small" style="margin:0 0 6px">${b[1]}</p><p style="margin:0">${b[2]}</p></div>`).join('');
  if ($('faq')) $('faq').innerHTML = FAQ.map(f => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
  if ($('compare')) $('compare').innerHTML = compare();
  if ($('calcSlot')) { $('calcSlot').innerHTML = calcHTML(); $('calcSlot').addEventListener('input', calcRun); calcRun(); }
  labBind(); ideBind(); dateBind(); sopBind(); bindCompare();
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => copy($(b.dataset.copy).textContent, b)));
}
const copy = async (t, b) => { const o = b.textContent; try { await navigator.clipboard.writeText(t); b.textContent = 'Tersalin' } catch (e) { b.textContent = 'Gagal, salin manual' } setTimeout(() => b.textContent = o, 1500) };


/* watchlist tempat Jabodetabek */
let wl = store.get('dv-places', {});            // id -> 'done' | 'want'
let wf = Object.assign({ a: 'Semua', c: 'Semua', st: 'semua', q: '', m: 'semua' }, store.get('dv-places-f', {}));
const modeName = m => (MODES.find(x => x[0] === m) || [m, m])[1];
const enc = encodeURIComponent;
const mapUrl = pl => 'https://www.google.com/maps/search/?api=1&query=' + enc(pl[1] + ', ' + pl[2]);
const placeText = pl => `📍 ${pl[1]} (${pl[2]})\n⭐ ${WHY[pl[0]][0]}\n🧭 ${WHY[pl[0]][1].split(' ').map(modeName).join(', ')}: ${WHY[pl[0]][2]}\n⏰ ${pl[4]}\n🎬 ${pl[5]}\n⚙️ ${pl[6]}\n💡 ${pl[7]}\n🗺️ ${mapUrl(pl)}`;
const waUrl = t => 'https://wa.me/?text=' + enc(t);
const tgUrl = t => 'https://t.me/share/url?url=' + enc(location.href.split('#')[0] + '#ide') + '&text=' + enc(t);
const listText = arr => '🎥 Watchlist rekaman Jabodetabek\n\n' + arr.map((pl, i) => `${i + 1}. ${pl[1]} (${pl[2]}) · ${pl[4]}`).join('\n');
function ide() {
  const opt = (arr, v) => ['Semua', ...arr].map(x => `<option${x === v ? ' selected' : ''}>${x}</option>`).join('');
  return `<div class="read" style="max-width:1100px"><h1 style="margin-top:30px">Ide rekaman Jabodetabek</h1>
<p>${PLACES.length} tempat dan ${IDEAS.length} ide konten, Jakarta dulu lalu Bogor, Depok, Tangerang, Bekasi, dan Kepulauan Seribu. Tandai <b>Sudah</b> kalau pernah ke sana, <b>Mau</b> untuk watchlist. Kirim ke WhatsApp atau Telegram supaya tidak lupa.</p>
<div class="cards" id="wlStats"></div>
<div class="filters">
<label>Wilayah<select id="fA">${opt(AREAS, wf.a)}</select></label>
<label>Jenis<select id="fC">${opt(CATS, wf.c)}</select></label>
<label>Status<select id="fS">${[['semua', 'Semua'], ['want', 'Watchlist (Mau)'], ['todo', 'Belum pernah'], ['done', 'Sudah pernah']].map(([v, t]) => `<option value="${v}"${v === wf.st ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
<label>Cara pergi<select id="fM">${[['semua', 'Semua'], ...MODES].map(([v, t]) => `<option value="${v}"${v === wf.m ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
<label>Cari<input id="fQ" type="search" placeholder="mis. sunset, kuliner" value="${wf.q.replace(/"/g, '&quot;')}"></label>
</div>
<div class="sendbar"><button class="btn" id="rand">🎲 Acak 1 tempat</button><a class="btn wa" id="sendWA" target="_blank" rel="noopener">Kirim watchlist ke WhatsApp</a><a class="btn tg" id="sendTG" target="_blank" rel="noopener">Kirim ke Telegram</a><button class="btn" id="copyWL">Salin daftar</button></div>
<p class="small mute" id="sendNote"></p>
<div class="places" id="places"></div>
<h2>Pasang Osmo di mana? Ide per kendaraan</h2>
<p>Cara pasang kamera dan setting yang cocok saat jalan kaki, naik sepeda lipat, motor, mobil, kereta, atau kapal.</p>
<div class="places">${MOUNTS.map(m => `<article class="place"><div class="ptop"><span class="tag">${modeName(m[0])}</span></div><h3>${m[1]}</h3><p><b>Pasang:</b> ${m[2]}</p><p><b>Setting:</b> ${m[3]}</p><p><b>Ide shot:</b> ${m[4]}</p><p class="mute">⚠️ ${m[5]}</p></article>`).join('')}</div>
<h2>${IDEAS.length} ide format konten</h2>
<p>Gabungkan dengan tempat di atas. Centang ide yang sudah kamu buat.</p>
<div class="places" id="ideas"></div>
${tip('Sebelum merekam:', 'cek jam buka dan aturan tempat terbaru (bisa berubah), minta izin sebelum merekam orang dari dekat, hormati tempat ibadah, dan jangan memakai drone tanpa izin. Osmo Action aman dipakai handheld hampir di mana saja, tapi beberapa museum, mal, dan stasiun melarang tripod.', 'warn')}
<p class="small mute">Centang tersimpan di browser HP/laptop yang kamu pakai, tidak tersinkron otomatis antar perangkat.</p></div>`;
}
function ideBind() {
  if (!$('places')) return;
  const draw = () => {
    store.set('dv-places-f', wf); store.set('dv-places', wl);
    const q = wf.q.trim().toLowerCase();
    const list = PLACES.filter(pl => (wf.a === 'Semua' || pl[2] === wf.a) && (wf.c === 'Semua' || pl[3] === wf.c)
      && (wf.st === 'semua' || (wf.st === 'todo' ? wl[pl[0]] !== 'done' : wl[pl[0]] === wf.st))
      && (wf.m === 'semua' || WHY[pl[0]][1].split(' ').includes(wf.m))
      && (!q || (pl.slice(1).join(' ') + WHY[pl[0]].join(' ')).toLowerCase().includes(q)));
    const nDone = PLACES.filter(pl => wl[pl[0]] === 'done').length, nWant = PLACES.filter(pl => wl[pl[0]] === 'want').length;
    $('wlStats').innerHTML = `<div class="card"><div class="big">${nDone}/${PLACES.length}</div>sudah dikunjungi</div><div class="card"><div class="big">${nWant}</div>di watchlist</div><div class="card"><div class="big">${list.length}</div>tampil sesuai filter</div>`;
    $('places').innerHTML = list.length ? list.map(pl => `<article class="place${wl[pl[0]] === 'done' ? ' isdone' : ''}" data-id="${pl[0]}"><div class="ptop"><span class="tag">${pl[2]}</span><span class="tag t2">${pl[3]}</span></div><h3>${pl[1]}</h3>
<p class="why">⭐ ${WHY[pl[0]][0]}</p><div class="modes">${WHY[pl[0]][1].split(' ').map(m => `<span>${modeName(m)}</span>`).join('')}</div><p><b>Cara ke sana:</b> ${WHY[pl[0]][2]}</p>
<p><b>Waktu terbaik:</b> ${pl[4]}</p><p><b>Ide shot:</b> ${pl[5]}</p><p><b>Setting DJI:</b> ${pl[6]}</p><p class="mute">💡 ${pl[7]}</p>
<div class="pact"><button class="pbtn${wl[pl[0]] === 'done' ? ' on' : ''}" data-act="done">✓ Sudah</button><button class="pbtn${wl[pl[0]] === 'want' ? ' on' : ''}" data-act="want">★ Mau</button><a class="pbtn" href="${mapUrl(pl)}" target="_blank" rel="noopener">Maps</a><a class="pbtn" href="${waUrl(placeText(pl))}" target="_blank" rel="noopener">WA</a><a class="pbtn" href="${tgUrl(placeText(pl))}" target="_blank" rel="noopener">Telegram</a></div></article>`).join('')
      : '<p class="mute">Tidak ada tempat yang cocok dengan filter ini.</p>';
    const want = PLACES.filter(pl => wl[pl[0]] === 'want'), send = want.length ? want : list;
    $('sendNote').textContent = want.length ? `Tombol kirim berisi ${want.length} tempat di watchlist-mu.` : `Watchlist masih kosong, jadi tombol kirim berisi ${Math.min(send.length, 30)} tempat yang sedang tampil.`;
    const t = listText(send.slice(0, 30));
    $('sendWA').href = waUrl(t); $('sendTG').href = tgUrl(t); $('copyWL').dataset.t = t;
  };
  const ideaDone = store.get('dv-ideas', {});
  const drawIdeas = () => { $('ideas').innerHTML = IDEAS.map(i => `<label class="place idea${ideaDone[i[0]] ? ' isdone' : ''}"><input type="checkbox" data-i="${i[0]}"${ideaDone[i[0]] ? ' checked' : ''}><div><span class="tag">${i[2]}</span><h3>${i[1]}</h3><p>${i[3]}</p></div></label>`).join(''); };
  $('ideas').addEventListener('change', e => { const id = e.target.dataset.i; if (!id) return; if (e.target.checked) ideaDone[id] = 1; else delete ideaDone[id]; store.set('dv-ideas', ideaDone); drawIdeas(); });
  [['fA', 'a'], ['fC', 'c'], ['fS', 'st'], ['fM', 'm'], ['fQ', 'q']].forEach(([id, key]) => $(id).addEventListener('input', e => { wf[key] = e.target.value; draw(); }));
  $('places').addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const id = b.closest('.place').dataset.id, a = b.dataset.act;
    if (wl[id] === a) delete wl[id]; else wl[id] = a; draw();
  });
  $('rand').addEventListener('click', () => {
    const pool = PLACES.filter(pl => wl[pl[0]] !== 'done');
    const pl = pool[Math.floor(Math.random() * pool.length)] || PLACES[0];
    wf = { a: 'Semua', c: 'Semua', st: 'semua', m: 'semua', q: pl[1] }; $('fM').value = 'semua'; $('fA').value = 'Semua'; $('fC').value = 'Semua'; $('fS').value = 'semua'; $('fQ').value = pl[1]; draw();
    $('places').scrollIntoView({ behavior: 'smooth' });
  });
  $('copyWL').addEventListener('click', e => copy(e.currentTarget.dataset.t, e.currentTarget));
  draw(); drawIdeas();
}


/* ide date */
let dl = store.get('dv-dates', {});
let df = Object.assign({ d: 'semua', c: 'Semua', p: 'semua', l: 'semua', q: '' }, store.get('dv-dates-f', {}));
const DAYS = [['jum', 'Jumat sore/malam'], ['sab', 'Sabtu'], ['min', 'Minggu']];
const PRICE = ['', '💸 Hemat', '💸💸 Sedang', '💸💸💸 Pricey'];
const LABEL = { gem: ['💎 Hidden gem', 'lg'], ramai: ['⚠️ Bagus tapi sering ramai', 'lr'], klasik: ['⭐ Wajib sekali', 'lk'] };
const rp = n => 'Rp' + (Math.round(n / 1000) * 1000).toLocaleString('id-ID');
const tripCost = id => {
  const [mode, km, toll] = DTRAVEL[id], pp = km * 2;
  const motor = pp / COST.kmlMotor * COST.fuel + COST.parkMotor * COST.hours;
  const mobil = pp / COST.kmlMobil * COST.fuel + COST.parkMobil * COST.hours + toll;
  const best = { motor: '🏍️ Motor', mobil: '🚗 Mobil', kereta: '🚆 KRL/MRT/TJ', sepeda: '🚲 Sepeda', kapal: '⛴️ Kapal' }[mode];
  return { best, km, motor, mobil, mode };
};
const routeCard = r => `<article class="place plan"><div class="ptop"><span class="tag">${r[1] === 'solo' ? '🎒 Solo' : '💕 Berdua'}</span><span class="tag t2">${r[6]}</span></div><h3>${r[2]}</h3><p><b>Naik:</b> ${r[3]}</p><ol class="rsteps">${r[4].map(x => `<li>${x}</li>`).join('')}</ol><p><b>Biaya:</b> ${r[5]}</p><p class="mute">💡 ${r[7]}</p><div class="pact"><a class="pbtn" target="_blank" rel="noopener" href="${waUrl((r[1] === 'solo' ? '🎒 ' : '💕 ') + r[2] + '\nNaik: ' + r[3] + '\n\n' + r[4].map((x, i) => (i + 1) + '. ' + x).join('\n') + '\n\nBiaya: ' + r[5])}">Kirim ke WA</a></div></article>`;
function dateView() {
  const sel = (id, arr, v) => `<select id="${id}">${arr.map(([a, b]) => `<option value="${a}"${a === v ? ' selected' : ''}>${b}</option>`).join('')}</select>`;
  return `<div class="read" style="max-width:1100px"><h1 style="margin-top:30px">Ide date Jabodetabek 💕</h1>
<p>${DATES.length} tempat untuk Jumat sore sampai Minggu malam: kopi, makan, main, alam, view malam, kelas bareng, dan trip. Tiap tempat ada perkiraan biaya, kendaraan terbaik, label jujur, dan ide rekaman pakai DJI. Kirim link halaman ini ke dia: <b>${location.href.split('#')[0]}#date</b></p>
<div class="cards" id="dStats"></div>
<h2>Rencana weekend siap pakai</h2>
<div class="places">${PLANS.map(p => `<article class="place plan"><div class="ptop"><span class="tag">${p[2]}</span><span class="tag t2">${p[3]}</span></div><h3>${p[1]}</h3><p><b>Jumat:</b> ${p[4]}</p><p><b>Sabtu:</b> ${p[5]}</p><p><b>Minggu:</b> ${p[6]}</p><div class="pact"><a class="pbtn" target="_blank" rel="noopener" href="${waUrl('💕 Rencana weekend: ' + p[1] + '\n' + p[2] + ' · ' + p[3] + '\n\nJumat: ' + p[4] + '\nSabtu: ' + p[5] + '\nMinggu: ' + p[6] + '\n\n' + location.href.split('#')[0] + '#date')}">Kirim ke WA</a></div></article>`).join('')}</div>
<h2>Rute gabungan berdua (beberapa tempat sekaligus)</h2>
<p>Start dari rumah (Pramuka). Tempat berdekatan atau satu jalur MRT/KRL/TJ, jadi bisa didatangi sekaligus tanpa bolak-balik.</p>
<div class="places">${ROUTES.filter(r => r[1] === 'berdua').map(routeCard).join('')}</div>
<h2>Solo trip sehari (untuk kamu)</h2>
<p>Rute effortless dengan tempat unik, cocok untuk latihan rekam dan bahan konten.</p>
<div class="places">${ROUTES.filter(r => r[1] === 'solo').map(routeCard).join('')}</div>
<h2>Semua tempat</h2>
<div class="filters">
<label>Hari${sel('dD', [['semua', 'Semua'], ...DAYS], df.d)}</label>
<label>Jenis${sel('dC', [['Semua', 'Semua'], ...DCATS.map(c => [c, c])], df.c)}</label>
<label>Budget${sel('dP', [['semua', 'Semua'], ['1', PRICE[1] + ' < Rp75rb'], ['2', PRICE[2] + ' Rp75–200rb'], ['3', PRICE[3] + ' > Rp200rb']], df.p)}</label>
<label>Label${sel('dL', [['semua', 'Semua'], ['gem', LABEL.gem[0]], ['ramai', LABEL.ramai[0]], ['klasik', LABEL.klasik[0]], ['mau', '★ Mau dicoba'], ['done', '✓ Sudah pernah']], df.l)}</label>
<label>Cari<input id="dQ" type="search" placeholder="mis. sunset, kopi, Menteng" value="${df.q.replace(/"/g, '&quot;')}"></label>
</div>
<div class="sendbar"><button class="btn" id="dRand">🎲 Mau ke mana minggu ini?</button><a class="btn wa" id="dWA" target="_blank" rel="noopener">Kirim daftar "Mau" ke WA</a><a class="btn tg" id="dTG" target="_blank" rel="noopener">Telegram</a></div>
<div class="places" id="dList"></div>
<h2>Cara merekam date pakai Osmo Action 5 Pro</h2>
<div class="places">${DATESHOTS.map((x, i) => `<article class="place"><h3>${i + 1}. ${x[0]}</h3><p>${x[1]}</p></article>`).join('')}</div>
${tip('Cara membaca biaya:', `harga makan/kopi adalah perkiraan per orang dari menu dan ulasan, bisa berubah. Ongkos jalan dihitung pulang-pergi dari rumah (Pramuka, Jakarta Pusat): bensin Pertalite Rp10.000/l (motor ±40 km/l, mobil ±12 km/l), parkir resmi ±Rp2.000/jam motor dan ±Rp5.000/jam mobil selama 3 jam, ditambah perkiraan tol. Parkir mal dan parkir liar bisa lebih mahal. Hitung ulang dari rumahmu sendiri.`, 'warn')}
<p class="small mute">Sumber riset: artikel hidden gem kafe Jaksel 2026 (Liputan6, KapanLagi), panduan hidden gem jakartatourism.org dan Time Out, berita keluhan parkir Tebet Eco Park (Kompas), tarif parkir Jakarta 2026 (detikOto, Metro TV) dan harga BBM Desember 2026. Konten TikTok/Instagram tidak bisa dibaca langsung, jadi cek ulasan terbaru di Google Maps sebelum berangkat.</p></div>`;
}
function dateBind() {
  if (!$('dList')) return;
  const draw = () => {
    store.set('dv-dates', dl); store.set('dv-dates-f', df);
    const q = df.q.trim().toLowerCase();
    const list = DATES.filter(d => (df.d === 'semua' || d[4].split(' ').includes(df.d)) && (df.c === 'Semua' || d[3] === df.c) && (df.p === 'semua' || d[5] === +df.p)
      && (df.l === 'semua' || (df.l === 'mau' ? dl[d[0]] === 'want' : df.l === 'done' ? dl[d[0]] === 'done' : DTRAVEL[d[0]][3] === df.l))
      && (!q || d.join(' ').toLowerCase().includes(q)));
    const n = k => DATES.filter(d => dl[d[0]] === k).length;
    $('dStats').innerHTML = `<div class="card"><div class="big">${n('done')}/${DATES.length}</div>sudah dicoba berdua</div><div class="card"><div class="big">${n('want')}</div>mau dicoba</div><div class="card"><div class="big">${DATES.filter(d => DTRAVEL[d[0]][3] === 'gem').length}</div>hidden gem</div>`;
    $('dList').innerHTML = list.length ? list.map(d => {
      const t = tripCost(d[0]), lab = LABEL[DTRAVEL[d[0]][3]], note = DTRAVEL[d[0]][4];
      const ride = t.mode === 'kapal' ? 'Ongkos kapal sudah di perkiraan harga.' : t.mode === 'kereta' ? `KRL/MRT/TJ ±Rp10–30rb berdua PP. Kalau bawa kendaraan: motor ±${rp(t.motor)}, mobil ±${rp(t.mobil)}.` : t.mode === 'sepeda' ? 'Gratis kalau naik sepeda lipatmu.' : `Motor ±${rp(t.motor)}, mobil ±${rp(t.mobil)} (PP ±${t.km * 2} km, bensin + parkir${DTRAVEL[d[0]][2] ? ' + tol' : ''}).`;
      return `<article class="place${dl[d[0]] === 'done' ? ' isdone' : ''}" data-id="${d[0]}"><div class="ptop"><span class="tag">${d[2]}</span><span class="tag t2">${d[3]}</span>${lab ? `<span class="lbl2 ${lab[1]}">${lab[0]}</span>` : ''}</div>
<h3>${d[1]}</h3><p class="why">💕 ${d[7]}</p>
<div class="modes">${d[4].split(' ').map(x => `<span>${DAYS.find(y => y[0] === x)[1]}</span>`).join('')}<span class="pr">${PRICE[d[5]]} · ${d[6]}/orang</span></div>
<p><b>Naik apa:</b> ${t.best} paling enak. ${ride}</p>
${note ? `<p class="honest">⚠️ ${note}</p>` : ''}
<p><b>Rekam pakai DJI:</b> ${d[8]}</p><p class="mute">💡 ${d[9]}</p>
<div class="pact"><button class="pbtn${dl[d[0]] === 'done' ? ' on' : ''}" data-act="done">✓ Sudah</button><button class="pbtn${dl[d[0]] === 'want' ? ' on' : ''}" data-act="want">★ Mau</button><a class="pbtn" href="https://www.google.com/maps/search/?api=1&query=${enc(d[1] + ', ' + d[2])}" target="_blank" rel="noopener">Maps</a><a class="pbtn" target="_blank" rel="noopener" href="${waUrl('💕 Date yuk: ' + d[1] + ' (' + d[2] + ')\n' + d[7] + '\n' + PRICE[d[5]] + ' ' + d[6] + '/orang\n🗺️ https://www.google.com/maps/search/?api=1&query=' + enc(d[1] + ', ' + d[2]))}">Ajak via WA</a></div></article>`;
    }).join('') : '<p class="mute">Tidak ada tempat yang cocok dengan filter ini.</p>';
    const want = DATES.filter(d => dl[d[0]] === 'want');
    const txt = '💕 Daftar date kita\n\n' + (want.length ? want : list.slice(0, 20)).map((d, i) => `${i + 1}. ${d[1]} (${d[2]}) · ${PRICE[d[5]]} ${d[6]}`).join('\n') + '\n\n' + location.href.split('#')[0] + '#date';
    $('dWA').href = waUrl(txt); $('dTG').href = tgUrl(txt);
  };
  [['dD', 'd'], ['dC', 'c'], ['dP', 'p'], ['dL', 'l'], ['dQ', 'q']].forEach(([id, key]) => $(id).addEventListener('input', e => { df[key] = e.target.value; draw(); }));
  $('dList').addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; const id = b.closest('.place').dataset.id; if (dl[id] === b.dataset.act) delete dl[id]; else dl[id] = b.dataset.act; draw(); });
  $('dRand').addEventListener('click', () => {
    const pool = DATES.filter(d => dl[d[0]] !== 'done'), d = pool[Math.floor(Math.random() * pool.length)] || DATES[0];
    df = { d: 'semua', c: 'Semua', p: 'semua', l: 'semua', q: d[1] }; ['dD', 'dP', 'dL'].forEach(i => $(i).value = 'semua'); $('dC').value = 'Semua'; $('dQ').value = d[1]; draw();
    $('dList').scrollIntoView({ behavior: 'smooth' });
  });
  draw();
}

/* router */
function render() {
  const h = location.hash.slice(1) || 'beranda';
  const l = LESSONS.find(x => x.id === h);
  app.innerHTML = l ? lesson(l) : h === 'software' ? software() : h === 'ide' ? ide() : h === 'date' ? dateView() : home();
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h));
  $('prog').style.width = (LESSONS.filter(x => done[x.id]).length / LESSONS.length * 100) + '%';
  document.title = l ? `Kelas ${LESSONS.indexOf(l) + 1}: ${l.title}` : h === 'ide' ? 'Ide rekaman Jabodetabek' : h === 'date' ? 'Ide date Jabodetabek' : 'Kelas edit video DaVinci';
  extras();
  const md = $('markDone');
  if (md) md.addEventListener('click', () => { if (done[l.id]) delete done[l.id]; else done[l.id] = 1; store.set('dv-done', done); const y = scrollY; render(); scrollTo(0, y); });
  scrollTo(0, 0);
}
addEventListener('hashchange', render);
render();
}
