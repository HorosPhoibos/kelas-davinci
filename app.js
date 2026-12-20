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

/* ===== komponen UI bersama ===== */
const enc = encodeURIComponent;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const BASE = () => location.href.split('#')[0];
const waUrl = t => 'https://wa.me/?text=' + enc(t);
const tgUrl = (t, path) => 'https://t.me/share/url?url=' + enc(BASE() + '#' + (path || '')) + '&text=' + enc(t);
const mapsUrl = (name, area) => 'https://www.google.com/maps/search/?api=1&query=' + enc(name + ', ' + area);
const ui = (key, def) => { const v = Object.assign({}, def, store.get('dv-ui-' + key, {})); v.save = () => store.set('dv-ui-' + key, Object.fromEntries(Object.entries(v).filter(([k]) => k !== 'save'))); return v; };

/* bottom sheet / dialog */
const sheet = $('sheet'), sheetBody = $('sheetBody');
let sheetClose = null;
function openSheet(html, onClose) {
  sheetBody.innerHTML = html; sheetClose = onClose || null;
  if (!sheet.open) sheet.showModal();
  sheetBody.scrollTop = 0;
}
function closeSheet() { if (sheet.open) sheet.close(); }
sheet.addEventListener('close', () => { if (sheet.open) return; const f = sheetClose; sheetClose = null; if (f) f(); });
sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('[data-close]')) closeSheet(); });

const segHTML = (id, tabs, cur) => `<div class="seg" role="tablist" id="${id}">${tabs.map(([k, t]) => `<button role="tab" data-tab="${k}" aria-selected="${k === cur}">${t}</button>`).join('')}</div>`;
const chipsHTML = (name, opts, cur) => `<div class="qchips" data-group="${name}">${opts.map(([v, t]) => `<button class="qchip" data-v="${esc(v)}" aria-pressed="${String(v) === String(cur)}">${t}</button>`).join('')}</div>`;
const shareButtons = (text, path) => `<div class="share"><a class="sbtn wa" target="_blank" rel="noopener" href="${waUrl(text + '\n\n' + BASE() + '#' + path)}">WhatsApp</a><a class="sbtn tg" target="_blank" rel="noopener" href="${tgUrl(text, path)}">Telegram</a><button class="sbtn" data-copytext="${esc(text + '\n\n' + BASE() + '#' + path)}">Salin</button></div>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-copytext]'); if (b) copy(b.dataset.copytext, b); });

/* daftar yang bisa difilter (dipakai Ide rekaman & Ide date) */
function listEngine(cfg) {
  const st = ui(cfg.key, Object.assign({ q: '', quick: 'all' }, Object.fromEntries(cfg.filters.map(f => [f.key, 'all']))));
  const status = store.get(cfg.statusKey, {});
  const host = $(cfg.host);
  const nActive = () => cfg.filters.filter(f => st[f.key] !== 'all').length;
  host.innerHTML = `<div class="toolbar"><div class="srow"><label class="search"><span aria-hidden="true">🔍</span><input type="search" id="${cfg.key}Q" placeholder="${cfg.placeholder}" value="${esc(st.q)}" aria-label="Cari"></label><button class="fbtn" id="${cfg.key}F">Filter<span class="fcount"></span></button></div>${chipsHTML('quick', cfg.quick, st.quick)}</div>
<div class="count" id="${cfg.key}C"></div><ul class="rows" id="${cfg.key}L"></ul>
<button class="fab" id="${cfg.key}S"></button>`;
  const pass = it => (st.quick === 'all' || cfg.quickTest(it, st.quick, status))
    && cfg.filters.every(f => st[f.key] === 'all' || f.test(it, st[f.key]))
    && (!st.q.trim() || cfg.text(it).toLowerCase().includes(st.q.trim().toLowerCase()));
  const draw = () => {
    st.save(); store.set(cfg.statusKey, status);
    const list = cfg.items.filter(pass), n = nActive();
    host.querySelector('.fcount').textContent = n ? ` · ${n}` : '';
    $(cfg.key + 'C').innerHTML = `<span><b>${list.length}</b> dari ${cfg.items.length} ${cfg.noun}</span>${n || st.q || st.quick !== 'all' ? `<button class="linkbtn" id="${cfg.key}R">Hapus filter</button>` : ''}`;
    $(cfg.key + 'L').innerHTML = list.length ? list.map(it => {
      const id = it[0], s = status[id];
      return `<li class="${s === 'done' ? 'isdone' : ''}"><button class="row" data-open="${id}"><span class="ic" aria-hidden="true">${cfg.icon(it)}</span><span class="rmain"><b>${it[1]}</b><span class="rmeta">${cfg.meta(it)}</span><span class="rwhy">${cfg.why(it)}</span></span></button><button class="star${s === 'want' ? ' on' : ''}" data-star="${id}" aria-label="${s === 'want' ? 'Hapus dari' : 'Tambah ke'} daftar Mau" aria-pressed="${s === 'want'}">${s === 'done' ? '✓' : '★'}</button></li>`;
    }).join('') : `<li class="empty">Belum ada yang cocok. <button class="linkbtn" data-reset>Hapus semua filter</button></li>`;
    const want = cfg.items.filter(it => status[it[0]] === 'want');
    $(cfg.key + 'S').textContent = want.length ? `Kirim daftar Mau (${want.length})` : 'Kirim daftar';
  };
  const reset = () => { st.q = ''; st.quick = 'all'; cfg.filters.forEach(f => st[f.key] = 'all'); $(cfg.key + 'Q').value = ''; host.querySelectorAll('[data-group=quick] .qchip').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === 'all')); draw(); };
  const detail = id => {
    const it = cfg.items.find(x => x[0] === id); if (!it) return;
    const s = status[id];
    openSheet(`${cfg.detail(it)}
<h4>Kirim ke</h4>${shareButtons(cfg.shareText(it), cfg.route + '/' + id)}
<div class="dact sfoot"><button class="abtn${s === 'done' ? ' on' : ''}" data-set="done">✓ Sudah</button><button class="abtn${s === 'want' ? ' on' : ''}" data-set="want">★ Mau</button><a class="abtn" target="_blank" rel="noopener" href="${mapsUrl(it[1], it[2])}">📍 Maps</a></div>`, () => { if (location.hash.split('/')[1]) history.replaceState(null, '', '#' + cfg.route); });
    sheetBody.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => { const v = b.dataset.set; if (status[id] === v) delete status[id]; else status[id] = v; draw(); sheetBody.querySelectorAll('[data-set]').forEach(x => x.classList.toggle('on', status[id] === x.dataset.set)); }));
  };
  const filterSheet = () => {
    openSheet(`<h3>Filter</h3>${cfg.filters.map(f => `<h4>${f.label}</h4>${chipsHTML(f.key, [['all', 'Semua'], ...f.opts], st[f.key])}`).join('')}
<div class="dact sfoot"><button class="abtn" data-reset>Reset</button><button class="abtn primary" data-close>Lihat ${'<span id="fres"></span>'} hasil</button></div>`);
    const upd = () => { $('fres').textContent = cfg.items.filter(pass).length; };
    sheetBody.querySelectorAll('.qchips').forEach(g => g.addEventListener('click', e => { const b = e.target.closest('.qchip'); if (!b) return; st[g.dataset.group] = b.dataset.v; g.querySelectorAll('.qchip').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); upd(); }));
    sheetBody.querySelector('[data-reset]').addEventListener('click', () => { reset(); sheetBody.querySelectorAll('.qchips').forEach(g => g.querySelectorAll('.qchip').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === 'all'))); upd(); });
    upd();
  };
  const shareSheet = () => {
    const want = cfg.items.filter(it => status[it[0]] === 'want'), arr = want.length ? want : cfg.items.filter(pass).slice(0, 25);
    const text = cfg.listTitle + '\n\n' + arr.map((it, i) => `${i + 1}. ${it[1]} (${it[2]})`).join('\n');
    openSheet(`<h3>${want.length ? `Kirim daftar Mau (${want.length})` : 'Kirim daftar'}</h3><p class="mute">${want.length ? 'Berisi semua tempat yang kamu tandai ★ Mau.' : `Daftar Mau masih kosong, jadi yang dikirim ${arr.length} tempat yang sedang tampil. Tekan ★ di tempat mana pun untuk menambah.`}</p><pre class="preview">${esc(text)}</pre>${shareButtons(text, cfg.route)}`);
  };
  $(cfg.key + 'Q').addEventListener('input', e => { st.q = e.target.value; draw(); });
  $(cfg.key + 'F').addEventListener('click', filterSheet);
  $(cfg.key + 'S').addEventListener('click', shareSheet);
  host.querySelector('[data-group=quick]').addEventListener('click', e => { const b = e.target.closest('.qchip'); if (!b) return; st.quick = b.dataset.v; host.querySelectorAll('[data-group=quick] .qchip').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  host.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { history.replaceState(null, '', '#' + cfg.route + '/' + o.dataset.open); return detail(o.dataset.open); }
    const s = e.target.closest('[data-star]'); if (s) { const id = s.dataset.star; if (status[id] === 'want') delete status[id]; else if (status[id] !== 'done') status[id] = 'want'; else delete status[id]; return draw(); }
    if (e.target.closest('[data-reset]') || e.target.id === cfg.key + 'R') reset();
  });
  draw();
  return { detail };
}

/* halaman dengan tab */
function tabbedPage(key, tabs, onTab) {
  const st = ui(key + '-tab', { tab: tabs[0][0] });
  if (!tabs.find(t => t[0] === st.tab)) st.tab = tabs[0][0];
  const seg = $(key + 'Seg');
  const show = t => { st.tab = t; st.save(); seg.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t)); onTab(t); };
  seg.addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) { show(b.dataset.tab); seg.scrollIntoView({ block: 'nearest' }); } });
  return { show, cur: () => st.tab };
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
  labBind(); sopBind(); bindCompare();
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => copy($(b.dataset.copy).textContent, b)));
}
const copy = async (t, b) => { const o = b.textContent; try { await navigator.clipboard.writeText(t); b.textContent = 'Tersalin' } catch (e) { b.textContent = 'Gagal, salin manual' } setTimeout(() => b.textContent = o, 1500) };

/* ===== Ide rekaman ===== */
const PICON = { 'Ikon kota': '🏙️', 'Sejarah & budaya': '🏛️', 'Alam & taman': '🌳', 'Kuliner': '🍜', 'Malam': '🌃', 'Transportasi': '🚆', 'Kafe & estetik': '☕', 'Event musiman': '🎉' };
const modeName = m => (MODES.find(x => x[0] === m) || [m, m])[1];
function rekamView() {
  const st = store.get('dv-places', {});
  const nd = PLACES.filter(p => st[p[0]] === 'done').length, nw = PLACES.filter(p => st[p[0]] === 'want').length;
  return `<div class="page"><header class="phead"><h1>Ide rekaman</h1><p class="sub">${PLACES.length} tempat Jabodetabek · <b>${nd}</b> sudah · <b>${nw}</b> mau</p></header>
${segHTML('rekamSeg', [['tempat', 'Tempat'], ['konten', 'Ide konten'], ['mount', 'Pasang kamera']], '')}
<div id="rekamBody"></div></div>`;
}
function rekamBind(openId) {
  if (!$('rekamSeg')) return;
  let eng;
  const tp = tabbedPage('rekam', [['tempat'], ['konten'], ['mount']], t => {
    const b = $('rekamBody');
    if (t === 'tempat') {
      b.innerHTML = '<div id="rekamList"></div>';
      eng = listEngine({
        key: 'rk', host: 'rekamList', statusKey: 'dv-places', route: 'ide', items: PLACES, noun: 'tempat', placeholder: 'Cari: sunset, kuliner, Kota Tua…', listTitle: '🎥 Watchlist rekaman Jabodetabek',
        quick: [['all', 'Semua'], ['want', '★ Mau'], ['todo', 'Belum'], ['done', '✓ Sudah'], ...AREAS.slice(0, 5).map(a => ['a:' + a, a.replace('Jakarta ', 'Jak')])],
        quickTest: (p, q, s) => q === 'want' ? s[p[0]] === 'want' : q === 'done' ? s[p[0]] === 'done' : q === 'todo' ? s[p[0]] !== 'done' : q.startsWith('a:') ? p[2] === q.slice(2) : true,
        filters: [
          { key: 'a', label: 'Wilayah', opts: AREAS.map(a => [a, a]), test: (p, v) => p[2] === v },
          { key: 'c', label: 'Jenis tempat', opts: CATS.map(c => [c, PICON[c] + ' ' + c]), test: (p, v) => p[3] === v },
          { key: 'm', label: 'Cara pergi', opts: MODES, test: (p, v) => WHY[p[0]][1].split(' ').includes(v) }
        ],
        text: p => p.join(' ') + ' ' + WHY[p[0]].join(' '),
        icon: p => PICON[p[3]] || '📍',
        meta: p => `<span>${p[2]}</span><span>·</span><span>${p[4]}</span>`,
        why: p => WHY[p[0]][0],
        detail: p => `<div class="dtop"><span class="ic big" aria-hidden="true">${PICON[p[3]]}</span><div><p class="eyebrow">${p[2]} · ${p[3]}</p><h3>${p[1]}</h3></div></div>
<p class="why">⭐ ${WHY[p[0]][0]}</p>
<dl class="facts"><dt>Waktu terbaik</dt><dd>${p[4]}</dd><dt>Cara ke sana</dt><dd><span class="modes">${WHY[p[0]][1].split(' ').map(m => `<span>${modeName(m)}</span>`).join('')}</span>${WHY[p[0]][2]}</dd><dt>Ide shot</dt><dd>${p[5]}</dd><dt>Setting DJI</dt><dd>${p[6]}</dd><dt>Catatan</dt><dd>${p[7]}</dd></dl>`,
        shareText: p => `📍 ${p[1]} (${p[2]})\n⭐ ${WHY[p[0]][0]}\n⏰ ${p[4]}\n🎬 ${p[5]}\n⚙️ ${p[6]}\n🗺️ ${mapsUrl(p[1], p[2])}`
      });
    } else if (t === 'konten') {
      const done = store.get('dv-ideas', {});
      const draw = () => { b.innerHTML = `<p class="count"><span><b>${IDEAS.filter(i => done[i[0]]).length}</b> dari ${IDEAS.length} ide sudah dibuat</span></p><ul class="rows">${IDEAS.map(i => `<li class="${done[i[0]] ? 'isdone' : ''}"><label class="row check"><input type="checkbox" data-i="${i[0]}"${done[i[0]] ? ' checked' : ''}><span class="rmain"><b>${i[1]}</b><span class="rmeta">${i[2]}</span><span class="rwhy full">${i[3]}</span></span></label></li>`).join('')}</ul>`; };
      draw();
      b.onchange = e => { const id = e.target.dataset.i; if (!id) return; if (e.target.checked) done[id] = 1; else delete done[id]; store.set('dv-ideas', done); draw(); };
    } else {
      const m = ui('mount', { m: 'mobil' });
      const modes = [...new Set(MOUNTS.map(x => x[0]))];
      const draw = () => { b.innerHTML = `${chipsHTML('mm', modes.map(x => [x, modeName(x)]), m.m)}<div class="mcards">${MOUNTS.filter(x => x[0] === m.m).map(x => `<article class="mcard"><h3>${x[1]}</h3><dl class="facts"><dt>Pasang</dt><dd>${x[2]}</dd><dt>Setting</dt><dd>${x[3]}</dd><dt>Ide shot</dt><dd>${x[4]}</dd></dl><p class="safety">⚠️ ${x[5]}</p></article>`).join('')}</div>`; };
      draw();
      b.onclick = e => { const c = e.target.closest('.qchip'); if (c) { m.m = c.dataset.v; m.save(); draw(); } };
    }
  });
  tp.show(openId ? 'tempat' : tp.cur());
  if (openId && eng) eng.detail(openId);
}

/* ===== Ide date ===== */
const DICON = { 'Kopi & dessert': '☕', 'Makan': '🍽️', 'Main & aktivitas': '🎳', 'Alam & piknik': '🧺', 'Malam & view': '🌃', 'Seni & budaya': '🎨', 'Kelas bareng': '🏺', 'Trip seharian': '🚗', 'Event': '🎉' };
const DAYS = [['jum', 'Jumat malam'], ['sab', 'Sabtu'], ['min', 'Minggu']];
const PRICE = ['', '💸', '💸💸', '💸💸💸'];
const PRICEN = ['', 'Hemat', 'Sedang', 'Pricey'];
const LABEL = { gem: ['💎 Hidden gem', 'lg'], ramai: ['⚠️ Sering ramai', 'lr'], klasik: ['⭐ Wajib', 'lk'] };
const rp = n => 'Rp' + (Math.round(n / 1000) * 1000).toLocaleString('id-ID');
const RIDE = { motor: '🏍️ Motor', mobil: '🚗 Mobil', kereta: '🚆 KRL/MRT/TJ', sepeda: '🚲 Sepeda', kapal: '⛴️ Kapal' };
const tripCost = id => {
  const [mode, km, toll] = DTRAVEL[id], pp = km * 2;
  return { mode, km, toll, motor: pp / COST.kmlMotor * COST.fuel + COST.parkMotor * COST.hours, mobil: pp / COST.kmlMobil * COST.fuel + COST.parkMobil * COST.hours + toll };
};
const labelHTML = id => { const l = LABEL[DTRAVEL[id][3]]; return l ? `<span class="lbl2 ${l[1]}">${l[0]}</span>` : ''; };
function dateView() {
  const st = store.get('dv-dates', {});
  return `<div class="page"><header class="phead pink"><h1>Ide date 💕</h1><p class="sub">${DATES.length} tempat Jumat sore–Minggu malam · start dari rumah (Pramuka) · <b>${DATES.filter(d => st[d[0]] === 'done').length}</b> sudah · <b>${DATES.filter(d => st[d[0]] === 'want').length}</b> mau</p></header>
${segHTML('dateSeg', [['tempat', 'Tempat'], ['rute', 'Rute'], ['weekend', 'Weekend'], ['rekam', 'Cara rekam']], '')}
<div id="dateBody"></div></div>`;
}
const routeDetail = r => `<p class="eyebrow">${r[1] === 'solo' ? '🎒 Solo' : '💕 Berdua'} · ${r[6]}</p><h3>${r[2]}</h3><dl class="facts"><dt>Naik</dt><dd>${r[3]}</dd><dt>Biaya</dt><dd>${r[5]}</dd></dl><ol class="timeline">${r[4].map(x => `<li>${x}</li>`).join('')}</ol><p class="tipline">💡 ${r[7]}</p><h4>Kirim ke</h4>${shareButtons((r[1] === 'solo' ? '🎒 ' : '💕 ') + r[2] + '\nNaik: ' + r[3] + '\n\n' + r[4].map((x, i) => (i + 1) + '. ' + x).join('\n') + '\n\nBiaya: ' + r[5], 'date')}`;
const planDetail = p => `<p class="eyebrow">${p[2]} · ${p[3]}</p><h3>${p[1]}</h3><ol class="timeline days"><li><b>Jumat</b> ${p[4]}</li><li><b>Sabtu</b> ${p[5]}</li><li><b>Minggu</b> ${p[6]}</li></ol><h4>Kirim ke</h4>${shareButtons('💕 Rencana weekend: ' + p[1] + '\n' + p[2] + ' · ' + p[3] + '\n\nJumat: ' + p[4] + '\nSabtu: ' + p[5] + '\nMinggu: ' + p[6], 'date')}`;
function dateBind(openId) {
  if (!$('dateSeg')) return;
  let eng;
  const tp = tabbedPage('date', [['tempat'], ['rute'], ['weekend'], ['rekam']], t => {
    const b = $('dateBody'); b.onclick = null;
    if (t === 'tempat') {
      b.innerHTML = '<div id="dateList"></div>';
      eng = listEngine({
        key: 'dt', host: 'dateList', statusKey: 'dv-dates', route: 'date', items: DATES, noun: 'tempat', placeholder: 'Cari: kopi, sunset, Menteng…', listTitle: '💕 Daftar date kita',
        quick: [['all', 'Semua'], ['want', '★ Mau'], ['gem', '💎 Hidden gem'], ['jum', 'Jumat malam'], ['sab', 'Sabtu'], ['min', 'Minggu'], ['p1', '💸 Hemat'], ['done', '✓ Sudah']],
        quickTest: (d, q, s) => q === 'want' ? s[d[0]] === 'want' : q === 'done' ? s[d[0]] === 'done' : q === 'gem' ? DTRAVEL[d[0]][3] === 'gem' : q === 'p1' ? d[5] === 1 : d[4].split(' ').includes(q),
        filters: [
          { key: 'c', label: 'Jenis', opts: DCATS.map(c => [c, DICON[c] + ' ' + c]), test: (d, v) => d[3] === v },
          { key: 'p', label: 'Budget per orang', opts: [['1', '💸 Hemat < Rp75rb'], ['2', '💸💸 Sedang Rp75–200rb'], ['3', '💸💸💸 Pricey > Rp200rb']], test: (d, v) => d[5] === +v },
          { key: 'r', label: 'Naik apa', opts: Object.entries(RIDE), test: (d, v) => DTRAVEL[d[0]][0] === v },
          { key: 'l', label: 'Label', opts: Object.entries(LABEL).map(([k, v]) => [k, v[0]]), test: (d, v) => DTRAVEL[d[0]][3] === v },
          { key: 'a', label: 'Wilayah', opts: [...new Set(DATES.map(d => d[2]))].map(a => [a, a]), test: (d, v) => d[2] === v }
        ],
        text: d => d.join(' ') + ' ' + DTRAVEL[d[0]][4],
        icon: d => DICON[d[3]] || '💕',
        meta: d => `<span>${d[2].replace('Jakarta ', 'Jak')}</span><span>·</span><span class="nw">${PRICE[d[5]]} ${d[6]}</span>${labelHTML(d[0])}`,
        why: d => d[7],
        detail: d => {
          const t = tripCost(d[0]), note = DTRAVEL[d[0]][4];
          const ride = t.mode === 'kapal' ? 'Ongkos kapal sudah masuk perkiraan harga.' : t.mode === 'sepeda' ? 'Gratis naik sepeda lipat.' : '';
          return `<div class="dtop"><span class="ic big" aria-hidden="true">${DICON[d[3]]}</span><div><p class="eyebrow">${d[2]} · ${d[3]} ${labelHTML(d[0])}</p><h3>${d[1]}</h3></div></div>
<p class="why">💕 ${d[7]}</p>
<div class="kpis"><div><span>Per orang</span><b>${d[6]}</b><small>${PRICE[d[5]]} ${PRICEN[d[5]]}</small></div><div><span>Paling enak naik</span><b>${RIDE[t.mode]}</b><small>±${t.km} km dari rumah</small></div><div><span>Hari</span><b>${d[4].split(' ').map(x => DAYS.find(y => y[0] === x)[1].split(' ')[0]).join(', ')}</b></div></div>
${t.mode === 'kapal' || t.mode === 'sepeda' ? `<p class="mute">${ride}</p>` : `<table class="cost"><tr><th>Ongkos PP dari rumah</th><th>Perkiraan</th></tr>${t.mode === 'kereta' ? '<tr><td>🚆 KRL/MRT/TJ berdua</td><td>Rp10–30rb</td></tr>' : ''}<tr><td>🏍️ Motor (bensin + parkir)</td><td>${rp(t.motor)}</td></tr><tr><td>🚗 Mobil (bensin + parkir${t.toll ? ' + tol' : ''})</td><td>${rp(t.mobil)}</td></tr></table>`}
${note ? `<p class="honest">⚠️ ${note}</p>` : ''}
<dl class="facts"><dt>Rekam pakai DJI</dt><dd>${d[8]}</dd><dt>Tips</dt><dd>${d[9]}</dd></dl>`;
        },
        shareText: d => `💕 Date yuk: ${d[1]} (${d[2]})\n${d[7]}\n${PRICE[d[5]]} ${d[6]}/orang\n🗺️ ${mapsUrl(d[1], d[2])}`
      });
    } else if (t === 'rute') {
      const rs = ui('rute', { u: 'berdua' });
      const draw = () => { b.innerHTML = `${chipsHTML('ru', [['berdua', '💕 Berdua'], ['solo', '🎒 Solo trip']], rs.u)}<p class="count"><span>${rs.u === 'solo' ? 'Rute sehari untuk kamu sendiri, effortless dan unik.' : 'Beberapa tempat sekaligus dalam satu jalur, start dari rumah (Pramuka).'}</span></p><ul class="rows">${ROUTES.filter(r => r[1] === rs.u).map(r => `<li><button class="row" data-route="${r[0]}"><span class="ic" aria-hidden="true">${r[1] === 'solo' ? '🎒' : '🗺️'}</span><span class="rmain"><b>${r[2]}</b><span class="rmeta">${r[4].length} tempat · ${r[6]} · ${r[5].split('(')[0]}</span><span class="rwhy">${r[3]}</span></span><span class="chev" aria-hidden="true">›</span></button></li>`).join('')}</ul>`; };
      draw();
      b.onclick = e => { const c = e.target.closest('.qchip'); if (c) { rs.u = c.dataset.v; rs.save(); return draw(); } const r = e.target.closest('[data-route]'); if (r) openSheet(routeDetail(ROUTES.find(x => x[0] === r.dataset.route))); };
    } else if (t === 'weekend') {
      b.innerHTML = `<p class="count"><span>${PLANS.length} rencana Jumat–Minggu siap pakai</span></p><ul class="rows">${PLANS.map(p => `<li><button class="row" data-plan="${p[0]}"><span class="ic" aria-hidden="true">📅</span><span class="rmain"><b>${p[1]}</b><span class="rmeta">${p[2]} · ${p[3]}</span><span class="rwhy">Sabtu: ${p[5]}</span></span><span class="chev" aria-hidden="true">›</span></button></li>`).join('')}</ul>`;
      b.onclick = e => { const r = e.target.closest('[data-plan]'); if (r) openSheet(planDetail(PLANS.find(x => x[0] === r.dataset.plan))); };
    } else {
      b.innerHTML = `<ol class="tips">${DATESHOTS.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ol>
<details class="note"><summary>Cara hitung biaya & sumber</summary><p>Harga makan/kopi adalah perkiraan per orang dan bisa berubah. Ongkos jalan dihitung pulang-pergi dari rumah (Pramuka): Pertalite Rp10.000/l, motor ±40 km/l, mobil ±12 km/l, parkir resmi ±Rp2.000/jam motor dan ±Rp5.000/jam mobil selama 3 jam, plus tol. Jarak adalah perkiraan, bukan hasil Google Maps.</p><p>Riset: artikel hidden gem kafe Jaksel 2026 (Liputan6, KapanLagi), jakartatourism.org, Time Out, berita keluhan parkir Tebet Eco Park (Kompas), tarif parkir 2026 (detikOto) dan harga BBM Desember 2026. Riset ke-2: artikel tempat romantis 2026 (Liputan6, detikFood), thread Kaskus, unggahan Lemon8, panduan Traveloka dan Hypeabis, serta berita tempat baru 2026 (detikTravel, Kompas). Riset ke-3: balasan thread-thread Threads (Desember 2026) dan postingan Facebook. Hanya tempat yang direkomendasikan beberapa orang atau postingannya ramai yang dimasukkan. TikTok/Instagram tidak bisa dibaca langsung: cek ulasan terbaru di Google Maps.</p></details>`;
    }
  });
  tp.show(openId ? 'tempat' : tp.cur());
  if (openId && eng) eng.detail(openId);
}

/* ===== Beranda kelas ===== */
const TOOLS = [['grading', '🎛️', 'Simulator grading', 'Latihan + skor'], ['file', '💾', 'Memori & file', 'Kalkulator GB'], ['tur', '🧭', 'Tur DaVinci', 'Screenshot + klik'], ['sop', '✅', 'SOP edit', 'Checklist'], ['resep', '🎨', '26 resep look', 'Preview warna'], ['masalah', '🛠️', 'Masalah & shortcut', 'FAQ'], ['freelance', '💼', 'Freelance', 'Harga & klien'], ['software', '⚖️', 'DaVinci vs lain', 'Perbandingan']];
function home() {
  const total = LESSONS.length, d = LESSONS.filter(l => done[l.id]).length;
  const next = LESSONS.find(l => !done[l.id]) || LESSONS[0], ni = LESSONS.indexOf(next);
  const hs = ui('home', { lv: next.lv });
  return `<div class="page"><section class="khero" style="--c:${lvOf(next.lv).color}">
<p class="eyebrow">Kelas DaVinci · Osmo Action 5 Pro</p><h1>Dari nol sampai bisa dibayar untuk mengedit</h1>
<div class="prog"><div class="ring" style="--p:${d / total * 100}"><b>${d}</b><span>/${total}</span></div><div><b>${d ? 'Lanjutkan belajar' : 'Mulai dari sini'}</b><span class="mute">Level ${next.lv}: ${lvOf(next.lv).name}</span></div></div>
<a class="cta" href="#${next.id}"><span>Kelas ${ni + 1}</span><b>${next.title}</b><i aria-hidden="true">→</i></a></section>
<h2 class="sh">Alat cepat</h2>
<div class="tools">${TOOLS.map(t => `<a href="#${t[0]}"><span aria-hidden="true">${t[1]}</span><div><b>${t[2]}</b><small>${t[3]}</small></div></a>`).join('')}<button data-search><span aria-hidden="true">🔍</span><div><b>Cari apa saja</b><small>Kelas, tempat, resep</small></div></button></div>
<h2 class="sh">Kelas per level</h2>
${segHTML('lvSeg', LEVELS.map(l => [String(l.id), `${l.id}. ${l.name.split(' ')[0]}`]), String(hs.lv))}
<div id="lvBody"></div></div>`;
}
function homeBind() {
  if (!$('lvSeg')) return;
  const hs = ui('home', { lv: 1 });
  const show = id => {
    hs.lv = +id; hs.save();
    $('lvSeg').querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === String(id)));
    const lv = lvOf(+id), ls = LESSONS.map((l, i) => [l, i]).filter(([l]) => l.lv === +id);
    $('lvBody').innerHTML = `<div class="lvcard" style="--c:${lv.color}"><div class="lvtop"><h3>Level ${lv.id}: ${lv.name}</h3><span>${lv.when} · ${ls.filter(([l]) => done[l.id]).length}/${ls.length} selesai</span></div>
<details><summary>Bisa apa setelah level ini?</summary><dl class="facts"><dt>Kemampuan</dt><dd>${lv.can}</dd><dt>Karya</dt><dd>${lv.output}</dd><dt>Peluang freelance</dt><dd>${lv.job}</dd></dl></details></div>
<ul class="rows">${ls.map(([l, i]) => `<li class="${done[l.id] ? 'isdone' : ''}"><a class="row" href="#${l.id}"><span class="ic num">${done[l.id] ? '✓' : i + 1}</span><span class="rmain"><b>${l.title}</b><span class="rmeta">${l.dur}</span></span><span class="chev" aria-hidden="true">›</span></a></li>`).join('')}</ul>`;
  };
  $('lvSeg').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) show(b.dataset.tab); });
  show(hs.lv);
}

/* ===== Halaman kelas ===== */
function lesson(l) {
  const i = LESSONS.indexOf(l), lv = lvOf(l.lv), prev = LESSONS[i - 1], next = LESSONS[i + 1];
  return `<div class="lhead" style="--c:${lv.color}"><div class="read"><button class="crumb" data-lessons>Level ${lv.id}: ${lv.name} · Kelas ${i + 1}/${LESSONS.length} ▾</button><h1>${l.title}</h1><div class="meta"><span>⏱ ${l.dur}</span><span>${done[l.id] ? '✓ Selesai' : 'Belum selesai'}</span></div></div></div>
<nav class="toc" id="toc" aria-label="Isi kelas"></nav>
<article class="read" id="lessonBody">${l.html()}</article>
<div class="pager"><div class="pin">${prev ? `<a class="pbtn2" href="#${prev.id}" aria-label="Kelas sebelumnya: ${esc(prev.title)}">←<span> ${prev.title}</span></a>` : '<span class="pbtn2 off">←</span>'}
<button class="pdone${done[l.id] ? ' on' : ''}" id="markDone">${done[l.id] ? 'Selesai ✓' : 'Tandai selesai'}</button>
${next ? `<a class="pbtn2" href="#${next.id}" aria-label="Kelas berikutnya: ${esc(next.title)}"><span>${next.title} </span>→</a>` : '<a class="pbtn2" href="#beranda">⌂</a>'}</div></div>`;
}
let tocObs;
function lessonBind() {
  const art = $('lessonBody'); if (!art) return;
  let hs = [...art.querySelectorAll('h2')];
  if (hs.length < 2) hs = [...art.querySelectorAll('h2, h3, figure.shot')];
  const label = h => (h.tagName === 'FIGURE' ? (h.querySelector('figcaption b, figcaption strong') || h.querySelector('figcaption') || h).textContent : h.textContent).split(':')[0].trim().slice(0, 40);
  hs.forEach((h, i) => h.id = 'b' + i);
  $('toc').innerHTML = hs.length > 1 ? `<div class="tocin"><button data-top>↑ Awal</button>${hs.map((h, i) => `<button data-to="b${i}">${esc(label(h))}</button>`).join('')}</div>` : '';
  $('toc').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.top) scrollTo({ top: 0, behavior: 'smooth' }); else $(b.dataset.to).scrollIntoView({ behavior: 'smooth' }); };
  if (tocObs) tocObs.disconnect();
  tocObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { $('toc').querySelectorAll('[data-to]').forEach(b => b.classList.toggle('on', b.dataset.to === e.target.id)); const on = $('toc').querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' }); } }), { rootMargin: '-100px 0px -55% 0px' });
  hs.forEach(h => tocObs.observe(h));
}
function lessonsSheet() {
  openSheet(`<h3>Semua kelas</h3>${LEVELS.map(lv => `<h4>Level ${lv.id}: ${lv.name}</h4><ul class="rows tight">${LESSONS.map((l, i) => [l, i]).filter(([l]) => l.lv === lv.id).map(([l, i]) => `<li class="${done[l.id] ? 'isdone' : ''}"><a class="row" href="#${l.id}" data-close><span class="ic num">${done[l.id] ? '✓' : i + 1}</span><span class="rmain"><b>${l.title}</b></span></a></li>`).join('')}</ul>`).join('')}`);
}
document.addEventListener('click', e => { if (e.target.closest('[data-lessons]')) lessonsSheet(); if (e.target.closest('[data-search]')) openSearch(); });

/* ===== Cari semua ===== */
const strip = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
let IDX;
const buildIdx = () => IDX || (IDX = [
  ...LESSONS.map((l, i) => ({ g: 'Kelas', ic: '🎓', t: l.title, s: `Kelas ${i + 1} · Level ${l.lv}`, h: '#' + l.id, x: (l.title + ' ' + strip(l.html())).toLowerCase() })),
  ...PLACES.map(p => ({ g: 'Tempat rekam', ic: PICON[p[3]], t: p[1], s: p[2], h: '#ide/' + p[0], x: (p.join(' ') + WHY[p[0]].join(' ')).toLowerCase() })),
  ...DATES.map(d => ({ g: 'Ide date', ic: DICON[d[3]], t: d[1], s: `${d[2]} · ${PRICE[d[5]]} ${d[6]}`, h: '#date/' + d[0], x: (d.join(' ')).toLowerCase() })),
  ...ROUTES.map(r => ({ g: 'Rute', ic: r[1] === 'solo' ? '🎒' : '🗺️', t: r[2], s: r[6], h: '#date', r: r[0], x: (r.flat().join(' ')).toLowerCase() })),
  ...GradeSim.CH.map(c => ({ g: 'Simulator grading', ic: '🎛️', t: c.t, s: c.lv + ' · latihan + ide rekaman', h: '#grading', x: (c.t + ' ' + c.brief + ' ' + c.hint + ' simulator grading waveform vectorscope ' + c.shoot.what).toLowerCase() })),
  ...RECIPES.map(r => ({ g: 'Resep look', ic: '🎨', t: r[0], s: r[1], h: '#resep', x: (r[0] + ' ' + r[1] + ' ' + r[2] + ' ' + r[3]).toLowerCase() }))
]);
function openSearch() {
  openSheet(`<label class="search big"><span aria-hidden="true">🔍</span><input type="search" id="gq" placeholder="Cari kelas, shortcut, tempat, resep…" aria-label="Cari di seluruh website"></label><div id="gres" class="gres"><p class="mute">Contoh: <button class="linkbtn" data-q="ripple">ripple delete</button> · <button class="linkbtn" data-q="sunset">sunset</button> · <button class="linkbtn" data-q="kopi">kopi</button> · <button class="linkbtn" data-q="wedding">wedding</button> · <button class="linkbtn" data-q="proxy">proxy</button></p></div>`);
  const q = $('gq'), res = $('gres');
  const run = () => {
    const v = q.value.trim().toLowerCase(); if (v.length < 2) return;
    const words = v.split(/\s+/), hits = buildIdx().filter(it => words.every(w => it.x.includes(w)));
    const groups = [...new Set(hits.map(h => h.g))];
    res.innerHTML = hits.length ? groups.map(g => `<h4>${g} <span class="mute">${hits.filter(h => h.g === g).length}</span></h4><ul class="rows tight">${hits.filter(h => h.g === g).slice(0, 8).map(h => `<li><a class="row" href="${h.h}"${h.r ? ` data-goroute="${h.r}"` : ''} data-close><span class="ic">${h.ic}</span><span class="rmain"><b>${h.t}</b><span class="rmeta">${h.s}</span></span></a></li>`).join('')}</ul>`).join('') : `<p class="mute">Tidak ada hasil untuk "${esc(q.value)}".</p>`;
  };
  q.addEventListener('input', run);
  res.addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) { q.value = b.dataset.q; run(); } const r = e.target.closest('[data-goroute]'); if (r) { const st = ui('date-tab', {}); st.tab = 'rute'; st.save(); const rs = ui('rute', {}); rs.u = ROUTES.find(x => x[0] === r.dataset.goroute)[1]; rs.save(); } });
  setTimeout(() => q.focus(), 50);
}
addEventListener('keydown', e => { if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName))) { e.preventDefault(); openSearch(); } });

/* ===== router ===== */
function render() {
  const [h0, sub] = (location.hash.slice(1) || 'beranda').split('/');
  const h = h0 || 'beranda';
  const l = LESSONS.find(x => x.id === h);
  if (sheet.open) { sheetClose = null; sheet.close(); }
  app.innerHTML = l ? lesson(l) : h === 'software' ? `<div class="page">${software()}</div>` : h === 'ide' ? rekamView() : h === 'date' ? dateView() : h === 'grading' ? GradeSim.view() : home();
  const sec = l || h === 'software' || h === 'beranda' || !['ide', 'date'].includes(h) ? 'kelas' : h;
  document.querySelectorAll('[data-sec]').forEach(a => a.toggleAttribute('aria-current', a.dataset.sec === sec));
  document.body.dataset.sec = sec; document.body.classList.toggle('inlesson', !!l);
  $('prog').style.width = (LESSONS.filter(x => done[x.id]).length / LESSONS.length * 100) + '%';
  document.title = l ? `Kelas ${LESSONS.indexOf(l) + 1}: ${l.title}` : h === 'ide' ? 'Ide rekaman Jabodetabek' : h === 'date' ? 'Ide date Jabodetabek' : h === 'grading' ? 'Simulator color grading' : 'Kelas edit video DaVinci';
  scrollTo(0, 0);
  extras(); homeBind(); lessonBind(); rekamBind(h === 'ide' && sub); dateBind(h === 'date' && sub); GradeSim.bind();
  if (l && ['warna1', 'dlog', 'scopes', 'look', 'resep', 'malam'].includes(l.id)) $('lessonBody').insertAdjacentHTML('afterbegin', `<a class="gs-cta" href="#grading"><span aria-hidden="true">🎛️</span><div><b>Latihan langsung di simulator grading</b><small>Geser Lift/Gamma/Gain, lihat waveform & vectorscope, dapat skor</small></div><i aria-hidden="true">→</i></a>`);
  const md = $('markDone');
  if (md) md.addEventListener('click', () => { if (done[l.id]) delete done[l.id]; else done[l.id] = 1; store.set('dv-done', done); const y = scrollY; render(); scrollTo(0, y); });
}
addEventListener('hashchange', render);
render();
}
