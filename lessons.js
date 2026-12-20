/* Konten kursus. Tambah/ubah kelas di sini. Koordinat hotspot = titik di layar Mac saat screenshot diambil (lebar 1372). */
const W = 1372, H = 798;
const S = (img, alt, pts) => `<figure class="shot"><div class="wrap"><img src="img/${img}.jpg" alt="${alt}" loading="lazy" width="1372" height="798">${pts.map((p, i) => `<span class="hs" style="left:${(p[0] / W * 100).toFixed(2)}%;top:${((p[1] - 30) / H * 100).toFixed(2)}%">${i + 1}</span>`).join('')}</div><figcaption><b>${alt}</b><ol>${pts.map(p => `<li>${p[2]}</li>`).join('')}</ol><a class="zoom" href="img/${img}.jpg" target="_blank" rel="noopener">Buka gambar ukuran penuh</a></figcaption></figure>`;
const steps = a => `<ol class="steps">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
const c = t => `<span class="click">${t}</span>`;
const k = s => s.split(' ').map(w => /^[+·/]$/.test(w) ? ` ${w} ` : `<kbd>${w}</kbd>`).join('');
const tip = (t, b, cls = '') => `<div class="tip ${cls}"><b>${t}</b> ${b}</div>`;
const task = (a) => `<div class="task"><h3>Latihan</h3>${steps(a)}</div>`;
const out = t => `<div class="out"><b>Hasil kelas ini:</b> ${t}</div>`;
const table = (head, rows, stack = true) => `<div class="tw"><table class="${stack ? 'stack' : ''}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((x, i) => `<td data-l="${head[i]}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const cards = a => `<div class="cards">${a.map(x => `<div class="card"><h3>${x[0]}</h3>${x[1]}</div>`).join('')}</div>`;

const LEVELS = [
  { id: 1, name: 'Pemula', color: 'var(--pink)', when: 'Minggu 1–2', can: 'Memindahkan file dengan aman, tahu fungsi tiap halaman DaVinci, memotong klip, menambah musik, dan export video yang bisa diupload.', output: 'Video 1 menit yang rapi: klip tersusun, bagian jelek terbuang, ada musik.', job: 'Belum untuk dijual. Fokus latihan dan kumpulkan footage sendiri.' },
  { id: 2, name: 'Dasar', color: 'var(--orange)', when: 'Minggu 3–5', can: 'Memotong cepat dengan shortcut, membuat judul & subtitle, suara jernih, warna footage Normal bagus, bikin short vertikal.', output: 'Vlog 3–5 menit + 2 short vertikal bersubtitle.', job: 'Mulai bisa membantu teman atau UMKM kecil: short produk sederhana, potong video acara.' },
  { id: 3, name: 'Menengah', color: 'var(--yellow)', when: 'Bulan 2–3', can: 'Grading D-Log M dengan node & scopes, menyamakan warna antar klip, bercerita dengan struktur, B-roll, J/L cut, speed ramp.', output: 'Travel film sinematik 1–2 menit dan vlog yang enak ditonton sampai habis.', job: 'Siap job berbayar pertama: editing vlog YouTuber kecil, reels bisnis, video event.' },
  { id: 4, name: 'Mahir', color: 'var(--teal)', when: 'Bulan 4–6', can: 'Look sinematik sendiri, gambar tajam & bersih, video malam, mixing audio, judul animasi di Fusion.', output: 'Showreel 60 detik berisi karya terbaikmu.', job: 'Klien rutin, paket bulanan, tarif lebih tinggi karena grading & audio kamu jadi pembeda.' },
  { id: 5, name: 'Profesional & freelance', color: 'var(--violet)', when: 'Bulan 6+', can: 'Workflow cepat dengan SOP, mengatasi masalah teknis sendiri, mengelola klien, harga, revisi, dan kontrak.', output: 'Portofolio + daftar harga + alur kerja klien yang siap dipakai.', job: 'Freelance serius atau kerja di agensi/production house.' }
];

const LESSONS = [
/* ============ LEVEL 1 ============ */
{ id: 'peta', lv: 1, title: 'Peta jalan: dari kamera ke upload', dur: '10 menit', html: () => `
<div class="goal"><b>Tujuan:</b> paham gambaran besar sebelum menyentuh tombol apa pun.</div>
<p>Setiap video, apa pun jenisnya (vlog, travel, short, acara keluarga, video malam), selalu melewati tujuh tahap yang sama. Editor yang cepat bukan yang paling banyak tahu efek, tapi yang urutannya konsisten.</p>
${steps(['<b>Shooting</b>: setting kamera benar, suara bersih.', '<b>Pindah file</b>: dari kartu SD ke hard disk eksternal, folder rapi, backup.', '<b>Setup DaVinci</b>: project, resolusi, frame rate, tempat cache.', '<b>Edit</b>: susun cerita, buang yang membosankan.', '<b>Color</b>: koreksi warna, lalu beri rasa (look).', '<b>Audio</b>: suara jelas, musik tidak menutupi, volume standar.', '<b>Export</b>: setting yang benar untuk YouTube, Reels, atau TikTok.'])}
${tip('Aturan emas:', 'jangan grading sebelum potongan cerita selesai, dan jangan bikin subtitle sebelum potongan final. Kalau urutan dibalik, kamu akan mengulang pekerjaan.')}
<h2>Alat yang kamu punya</h2>
${cards([['DJI Osmo Action 5 Pro', '<p>Sensor 1/1.3", 4K sampai 120 fps, warna 10-bit (Normal, HLG, D-Log M), foto RAW. Sudah stabil (RockSteady), jadi tidak perlu gimbal.</p>'], ['MacBook + DaVinci Resolve Studio 21', '<p>Dari screenshot, kamu memakai <b>versi Studio</b>. Artinya semua fitur bertanda <span class="tag">Studio</span> di kursus ini (noise reduction, Voice Isolation, subtitle otomatis, Magic Mask) bisa kamu pakai.</p>'], ['Hard disk eksternal', '<p>Rumah semua footage. Kelas berikutnya menjelaskan apakah kamu bisa langsung mengedit dari sana (jawabannya: bisa).</p>']])}
<h2>Kenapa DaVinci, dan apakah kamu akan menyesal?</h2>
<p>Tidak. Untuk footage 10-bit dari Osmo di MacBook, DaVinci adalah pilihan terkuat: grading warnanya standar film Hollywood, versi Studio dibeli sekali (bukan langganan), dan di Mac chip Apple dipakai untuk memutar file H.265 dengan lancar. Bandingkan dengan software lain di halaman <a href="#software">DaVinci vs lainnya</a>.</p>
${out('kamu tahu tujuh tahap dan urutannya. Semua kelas berikutnya mengikuti urutan ini.')}` },

{ id: 'kamera', lv: 1, title: 'Setting Osmo Action 5 Pro yang benar', dur: '20 menit', html: () => `
<div class="goal"><b>Tujuan:</b> merekam footage yang mudah diedit dan terlihat tajam.</div>
<p>Lima menit di setting kamera menghemat satu jam di DaVinci. Ini titik awal yang aman, dirangkum dari spesifikasi resmi DJI dan pengalaman kreator di forum.</p>
${table(['Setting', 'Pilihan', 'Kenapa'], [
['Resolusi', '4K 16:9, atau 4K 4:3 (3840×2880) kalau mau dipakai horizontal dan vertikal', '4:3 memberi ruang atas-bawah untuk di-crop jadi 9:16'],
['Frame rate', '24/25 sinematik · 30 vlog · 60–120 untuk slow-motion', 'Timeline DaVinci harus sama dengan ini'],
['Mode warna', '<b>Normal 10-bit</b> kalau tidak mau grading · <b>D-Log M 10-bit</b> kalau mau grading', 'D-Log M pucat dan harus diolah, Normal siap pakai'],
['Bitrate', 'High (maks 120 Mb/s, HEVC/H.265)', 'Detail lebih banyak'],
['Noise reduction', '-2 (gelap: -1)', 'Detail natural; noise dibersihkan di DaVinci'],
['Sharpness', '-1', 'Penajaman kamera membuat tepi kasar'],
['Exposure', 'PRO mode → Exposure M untuk kunci shutter & ISO', 'Wajah tidak berubah terang-gelap'],
['White balance', 'Manual: ±5600K siang, ±3200–4300K lampu', 'Warna kulit konsisten'],
['ISO', '100–400 siang, maks ±1600 malam', 'ISO tinggi = noise'],
['Stabilisasi', 'RockSteady 3.0/3.0+; HorizonBalancing (sampai 4K 60)', 'HorizonSteady hanya 1080p/2.7K 16:9; slow-mo & timelapse tanpa stabilisasi'],
['Lensa (FOV)', 'Wide untuk vlog; Standard (dewarp) untuk tampilan tanpa distorsi', 'Ketuk ikon RS|Wide di layar']])}
<h2>Pilih mode warna dalam 5 detik</h2>
${cards([['Pakai Normal kalau…', '<ul><li>Video harus tayang hari ini</li><li>Indoor dengan lampu biasa</li><li>Malam hari / gelap</li><li>Acara keluarga, tutorial</li></ul>'], ['Pakai D-Log M kalau…', '<ul><li>Outdoor terang dengan langit + wajah</li><li>Sunset, pantai, pemandangan</li><li>Kamu mau look sinematik dan sempat grading</li></ul>'], ['Exposure D-Log M', '<ul><li>Sedikit lebih terang: EV +0.3 s/d +0.7</li><li>Langit jangan sampai putih total</li><li>Kunci white balance</li></ul>']])}
${tip('Audio:', 'suara jelek membuat kamu terlihat kurang kredibel, walaupun isinya sama (Newman & Schwarz 2018, <i>Science Communication</i>). Pakai mic eksternal seperti DJI Mic yang tersambung ke Osmo, dan tepuk tangan sekali di awal rekaman sebagai penanda sinkron.')}
${task(['Set kamera dengan tabel di atas.', 'Rekam 30 detik ngomong ke kamera di luar ruangan dengan Normal, lalu 30 detik dengan D-Log M di tempat yang sama.', 'Rekam 10 klip B-roll (detail tangan, jalan, langit, makanan), masing-masing 5–10 detik.'])}
${out('footage latihan yang akan dipakai sepanjang kursus.')}` },

{ id: 'file', lv: 1, title: 'File, hard disk eksternal, dan memori Mac', dur: '25 menit', html: () => `
<div class="goal"><b>Tujuan:</b> menjawab pertanyaanmu: edit dari hard disk eksternal atau pindahkan ke Mac dulu? Dan berapa memori yang dimakan?</div>
<h2>Jawaban singkat: edit langsung dari drive eksternal</h2>
<p>Itu cara normal yang dipakai editor profesional. <b>Jangan pindahkan semua footage ke Mac</b>: dengan sisa ±200 GB, satu-dua project 4K bisa memenuhinya, dan macOS butuh ruang kosong (idealnya 20–30 GB) supaya tidak lambat.</p>
${table(['Yang disimpan', 'Di mana', 'Ukuran'], [
['Footage asli (MP4 dari Osmo)', '<b>Drive eksternal</b>', 'Besar (lihat kalkulator)'],
['Project & database DaVinci', 'Mac (otomatis)', 'Sangat kecil, beberapa MB'],
['Cache & render cache', 'Drive eksternal (folder <code>07_Cache_Proxy</code>)', 'Bisa puluhan GB'],
['Proxy (versi ringan)', 'Drive eksternal, atau Mac kalau drive-mu HDD lambat', '±10–25% dari footage'],
['Hasil export', 'Drive eksternal (<code>06_Export</code>)', 'Kecil–sedang']], false)}
${cards([['Drive kamu SSD', '<p>Langsung edit. Lancar untuk 4K 10-bit. Tidak perlu proxy kecuali timeline sangat berat.</p>'], ['Drive kamu HDD (piringan)', '<p>Bisa, tapi 4K 10-bit sering patah-patah. Solusi: buat <b>proxy</b> dan simpan proxy di Mac (kecil), footage asli tetap di HDD. Atau beli SSD eksternal untuk project yang sedang aktif.</p>'], ['Selama mengedit', '<p>Drive <b>harus tetap tercolok</b>. Kalau dicabut, DaVinci menampilkan <b>Media Offline</b> (layar merah). Jangan ganti nama drive di tengah project.</p>']])}
${S('edit', 'Ini yang terjadi kalau drive dicabut: Media Offline', [[1130, 270, 'Viewer merah "Media Offline": DaVinci tidak menemukan file aslinya'], [1000, 702, 'Klip di timeline berwarna merah = file tidak ditemukan'], [185, 143, 'Klip di Media Pool juga ditandai merah']])}
${tip('Cara memperbaiki Media Offline:', 'colok lagi drive-nya. Kalau masih merah: klik kanan klip di Media Pool → ' + c('Relink Selected Clips') + ' → pilih folder footage.', 'good')}
<h2>Hitung memorinya</h2>
<p>Rumus cepat: <b>GB per jam = bitrate (Mb/s) × 0,45</b>. Osmo Action 5 Pro bisa sampai 120 Mb/s (±54 GB/jam), tapi pengukuran reviewer menemukan 4K 30 fps sering berjalan sekitar 60 Mb/s (±27 GB/jam). Cek file kamu sendiri: klik file di Finder → ${k('Cmd I')}, bagi ukuran dengan durasi.</p>
<div id="calcSlot"></div>
<h2>Alur memindahkan file (urutan wajib)</h2>
${steps(['Colok kartu SD (card reader) atau sambungkan Osmo dengan USB-C.', 'Colok drive eksternal.', 'Buat folder project: <code>YYYY-MM-DD_Judul-Singkat</code>, misalnya <code>2026-12-20_Jalan-Sudirman</code>, dengan sub-folder seperti di bawah.', 'Buka kartu → <code>DCIM</code> → folder <code>DJI_xxx</code>. <b>Copy</b> (jangan move) semua .MP4 ke <code>01_Footage</code>.', 'File <code>.LRF</code> adalah preview 720p untuk aplikasi Mimo. Tidak dipakai di DaVinci; boleh dihapus setelah backup.', 'Cek jumlah & ukuran sama: pilih semua → ' + k('Cmd I') + '.', 'Backup ke drive kedua (minimal satu salinan lagi).', 'Eject kartu & drive dengan benar. Format kartu <b>di kamera</b>, hanya setelah backup.'])}
<pre id="tree">/Volumes/NAMA-DRIVE/VIDEO/
└── 2026-12-20_Jalan-Sudirman/
    ├── 01_Footage/   (A-Roll_Ngomong, B-Roll)
    ├── 02_Audio/     (WAV dari mic)
    ├── 03_Musik_SFX/
    ├── 04_Grafis_Logo/
    ├── 05_Project_Resolve/   (export .drp)
    ├── 06_Export/
    └── 07_Cache_Proxy/</pre>
<p><button class="btn ghost" data-copy="tree">Copy struktur folder</button></p>
${cards([['Format drive', '<p><b>exFAT</b> kalau juga dipakai di Windows. <b>APFS</b> kalau hanya Mac dan drive-nya SSD. HDD khusus Mac: <b>Mac OS Extended (Journaled)</b>. Format menghapus isi drive.</p>'], ['Backup 3-2-1', '<p>3 salinan, 2 media berbeda, 1 di tempat lain. Minimal: footage di drive utama + satu salinan sebelum kartu diformat.</p>'], ['Arsip project lama', '<p>Setelah video tayang: hapus cache & proxy (bisa dibuat ulang), simpan footage + .drp + export final.</p>']])}
${task(['Buat struktur folder untuk footage latihanmu.', 'Copy footage, cek ukurannya, backup.', 'Isi kalkulator dengan durasi rekamanmu dan lihat apakah Mac-mu cukup.'])}
${out('footage aman di drive eksternal dengan struktur folder yang sama untuk setiap project.')}` },

{ id: 'tur', lv: 1, title: 'Tur DaVinci Resolve: 8 halaman, kapan memakai yang mana', dur: '25 menit', html: () => `
<div class="goal"><b>Tujuan:</b> tidak bingung lagi saat membuka DaVinci. Semua screenshot ini diambil dari DaVinci di Mac kamu.</div>
<p>Di bagian paling bawah layar ada deretan ikon halaman. Kamu akan berpindah dari kiri ke kanan sesuai tujuh tahap.</p>
${S('media', 'Halaman Media: tempat mengimpor footage', [[362, 812, 'Tombol halaman <b>Media</b> (paling kiri bawah)'], [80, 115, 'Daftar drive: cari drive eksternalmu di sini'], [580, 600, '<b>Media Pool</b>: tempat semua klip yang sudah diimpor'], [743, 230, 'Viewer untuk melihat klip (wajah disamarkan)'], [70, 467, '<b>Bins</b>: folder di dalam project, misalnya A-Roll, B-Roll, Musik'], [1340, 812, 'Ikon gerigi = <b>Project Settings</b>']])}
${table(['Halaman', 'Dipakai untuk', 'Kapan'], [
['Media', 'Impor footage, buat bin', 'Awal project'],
['Photo (baru di Resolve 21)', 'Edit foto RAW dengan node yang sama seperti video', 'Kalau mengolah foto'],
['Cut', 'Potong cepat, cocok untuk short', 'Kalau buru-buru'],
['Edit', 'Editing detail, teks, transisi, multi-track', 'Hampir sepanjang waktu'],
['Fusion', 'Judul animasi & motion graphic', 'Level mahir'],
['Color', 'Grading, LUT, node, scopes', 'Setelah potongan selesai'],
['Fairlight', 'Mixing audio, EQ, loudness', 'Setelah color'],
['Deliver', 'Export', 'Terakhir']])}
${S('cut', 'Halaman Cut: editing cepat', [[548, 812, 'Tombol halaman <b>Cut</b>'], [260, 110, 'Panel efek, transisi, dan judul'], [790, 480, 'Timeline atas: seluruh video sekaligus'], [700, 720, 'Timeline bawah: zoom ke titik yang sedang diedit'], [928, 250, 'Viewer']])}
${S('edit', 'Halaman Edit: tempat utama kamu bekerja', [[640, 812, 'Tombol halaman <b>Edit</b>'], [185, 143, 'Media Pool (klip yang siap dipakai)'], [640, 240, 'Viewer kiri (source): klip yang dipilih dari Media Pool'], [1130, 240, 'Viewer kanan (timeline): hasil editanmu'], [610, 454, 'Selection tool (' + k('A') + ')'], [646, 454, 'Blade tool (' + k('B') + ') untuk memotong'], [885, 454, 'Snapping (' + k('N') + ')'], [463, 689, 'Track video V1'], [463, 735, 'Track audio A1']])}
${S('color', 'Halaman Color: grading warna', [[824, 812, 'Tombol halaman <b>Color</b>'], [1075, 200, '<b>Node editor</b>: setiap kotak = satu langkah koreksi'], [100, 652, 'Color wheels: Lift (bayangan)'], [262, 652, 'Gamma (tengah)'], [422, 652, 'Gain (terang)'], [1030, 660, '<b>Scopes</b>: grafik untuk membaca warna, bukan menebak'], [52, 437, 'Thumbnail klip: pilih klip yang mau digrading']])}
${S('fairlight', 'Halaman Fairlight: audio', [[916, 812, 'Tombol halaman <b>Fairlight</b>'], [960, 150, 'Meter <b>Loudness</b>: target -14 LUFS'], [1278, 409, 'Voice Isolation (membersihkan suara)'], [1278, 475, 'Tambah efek ke track (EQ, compressor)'], [1265, 670, 'Fader volume track'], [350, 390, 'Track audio di timeline']])}
${S('deliver', 'Halaman Deliver: export', [[1008, 812, 'Tombol halaman <b>Deliver</b>'], [205, 115, 'Preset (pilih YouTube, dll.)'], [205, 165, 'Nama file'], [360, 192, 'Browse: pilih folder <code>06_Export</code>'], [228, 379, 'Codec (H.264 / H.265)'], [145, 660, 'Quality: Restrict to (bitrate)'], [311, 776, '<b>Add to Render Queue</b>'], [1303, 407, '<b>Render All</b> untuk mulai export']])}
${tip('Kalau tampilan DaVinci berantakan:', 'menu ' + c('Workspace') + ' → ' + c('Reset UI Layout') + ' mengembalikan semua panel ke posisi awal.')}
${task(['Buka setiap halaman satu per satu dan cocokkan dengan screenshot di atas.', 'Cari tombol gerigi Project Settings dan buka (jangan ubah apa pun dulu), lalu Cancel.'])}
${out('kamu tahu halaman mana untuk tahap mana.')}` },

{ id: 'project', lv: 1, title: 'Membuat project dan setting yang benar', dur: '20 menit', html: () => `
<div class="goal"><b>Tujuan:</b> setting project sekali dengan benar, sebelum mengimpor footage.</div>
${tip('Paling penting:', 'frame rate timeline tidak bisa diubah setelah timeline dibuat, dan frame rate project terkunci setelah ada timeline. Atur sebelum impor.', 'warn')}
${steps(['Buka DaVinci → di Project Manager klik ' + c('New Project') + ', beri nama sama dengan folder project.', 'Klik ikon gerigi kanan bawah (' + k('Shift 9') + ') untuk Project Settings.', 'Master Settings → <b>Timeline resolution</b>: 3840×2160 untuk 4K, atau 1920×1080 (lebih ringan, dan footage 4K bisa di-zoom tanpa pecah).', '<b>Timeline frame rate</b>: samakan dengan kamera (30 → 30; rekaman 60 untuk slow-mo tapi diputar normal → 30).', 'Untuk project short saja: centang <b>Use vertical resolution</b>.', 'Klik ' + c('Save') + '.'])}
${S('settings', 'Project Settings → Master Settings (dari Mac kamu)', [[718, 210, 'Timeline resolution'], [635, 259, 'Use vertical resolution (untuk short)'], [660, 402, 'Timeline frame rate (terkunci kalau timeline sudah ada, seperti di project ini)'], [333, 210, 'Master Settings'], [323, 295, 'Color Management'], [1088, 765, 'Save']])}
${tip('Catatan dari project-mu:', 'project "New Project 1" sekarang 1920×1080 dengan 29,97 fps dan sudah terkunci. Tidak apa-apa untuk latihan. Untuk project baru, pilih 30 fps (atau sesuai kamera) sejak awal.')}
<h2>Pindahkan cache ke drive eksternal</h2>
${steps(['Project Settings → ' + c('Master Settings') + ' → scroll ke <b>Working Folders</b>.', '<i>Cache files location</i> dan <i>Proxy generation location</i> → Browse → pilih <code>07_Cache_Proxy</code> di drive eksternal.', 'Menu ' + c('DaVinci Resolve') + ' → ' + c('Settings') + ' → <b>Project Save and Load</b>: nyalakan <b>Live Save</b> dan <b>Project Backups</b>.'])}
<h2>Color Management</h2>
${S('colormgmt', 'Project Settings → Color Management', [[764, 210, 'Color science: biarkan <b>DaVinci YRGB</b> untuk pemula'], [764, 259, 'Timeline color space: Rec.709 (Scene) / Gamma 2.4'], [764, 284, 'Output color space'], [440, 737, 'Scroll ke <b>Lookup Tables</b> → Open LUT Folder (untuk memasang LUT DJI)']])}
<h2>Timeline kedua untuk short</h2>
${steps(['Menu ' + c('File') + ' → ' + c('New Timeline') + '.', 'Hilangkan centang <b>Use Project Settings</b>.', 'Tab Format → resolusi <b>1080 × 1920</b>, frame rate sama.', 'Sekarang satu project berisi timeline YouTube dan timeline short.'])}
${task(['Buat project baru dengan nama folder latihanmu.', 'Atur resolusi, frame rate, Working Folders, dan Live Save.', 'Buat satu timeline horizontal dan satu timeline vertikal.'])}
${out('project yang setting-nya benar dan tidak memenuhi memori Mac.')}` },

{ id: 'edit1', lv: 1, title: 'Edit pertama: impor, potong, susun, musik', dur: '45 menit', html: () => `
<div class="goal"><b>Tujuan:</b> menghasilkan video pertama 1 menit, dari nol.</div>
<h2>Impor</h2>
${steps(['Buka halaman ' + c('Media') + '.', 'Di daftar drive kiri atas, cari drive eksternal → folder <code>01_Footage</code>.', 'Seret folder ke Media Pool. Kalau muncul pertanyaan "Change project frame rate?", pilih sesuai rencanamu (biasanya <b>Don\'t Change</b> kalau sudah diatur).', 'Klik kanan di area Bins → ' + c('Add Bin') + ': buat "A-Roll", "B-Roll", "Musik". Seret klip ke bin masing-masing.'])}
<h2>Buat timeline dan susun</h2>
${steps(['Pindah ke halaman ' + c('Edit') + '.', 'Pilih semua klip A-roll (' + k('Cmd') + '-klik) → klik kanan → ' + c('Create New Timeline Using Selected Clips') + '.', 'Tekan ' + k('Space') + ' untuk play. ' + k('J') + ' mundur, ' + k('K') + ' stop, ' + k('L') + ' maju (tekan dua kali = lebih cepat).', 'Di bagian yang mau dibuang: taruh playhead di awal, tekan ' + k('Cmd B') + ' untuk memotong. Taruh di akhir, ' + k('Cmd B') + ' lagi.', 'Klik potongan yang mau dibuang, tekan ' + k('Delete') + ' (ripple delete: celah otomatis tertutup).', 'Ulangi sampai semua bagian "eee", salah ucap, dan diam panjang hilang.'])}
${S('edit', 'Alat potong di halaman Edit', [[610, 454, 'Selection (' + k('A') + '): pilih & geser klip'], [646, 454, 'Blade (' + k('B') + '): klik di klip untuk memotong'], [885, 454, 'Snapping (' + k('N') + '): klip menempel rapi'], [921, 454, 'Linked selection: video & audio bergerak bersama'], [636, 489, 'Playhead (garis merah): posisi saat ini'], [1000, 702, 'Klip video di track V1']])}
<h2>Tambah musik</h2>
${steps(['Impor file musik (MP3/WAV bebas royalti, misalnya dari YouTube Audio Library) ke bin "Musik".', 'Seret ke track A2 di bawah audio suaramu.', 'Klik klip musik → panel ' + c('Inspector') + ' (kanan atas) → Volume: turunkan ke sekitar -20 dB supaya suaramu tetap jelas.', 'Tarik titik putih kecil di ujung klip musik ke dalam untuk fade-in dan fade-out 1–2 detik.'])}
${tip('Kalau playback patah-patah:', 'menu ' + c('Playback') + ' → ' + c('Timeline Proxy Resolution') + ' → <b>Half</b>. Kalau masih berat: klik kanan klip di Media Pool → ' + c('Generate Proxy Media') + '.')}
${task(['Susun video 1 menit dari footage latihan: buka dengan klip paling menarik.', 'Buang semua jeda lebih dari setengah detik.', 'Tambah musik dengan volume di bawah suara.', 'Simpan: ' + k('Cmd S') + '.'])}
${out('timeline video 1 menit yang rapi.')}` },

{ id: 'export1', lv: 1, title: 'Export pertama', dur: '15 menit', html: () => `
<div class="goal"><b>Tujuan:</b> menghasilkan file MP4 yang siap diupload.</div>
${S('deliver', 'Halaman Deliver langkah demi langkah', [[205, 115, 'Preset: pilih <b>YouTube</b> (atau Custom Export)'], [205, 165, 'File Name, misalnya <code>2026-12-20_Latihan_v1</code>'], [360, 192, 'Browse → folder <code>06_Export</code>'], [228, 354, 'Format: <b>MP4</b>'], [228, 379, 'Codec: <b>H.264</b> (paling kompatibel) atau H.265 (lebih kecil)'], [228, 471, 'Resolution: Timeline Resolution'], [145, 660, 'Quality → Restrict to (lihat tabel)'], [95, 776, 'Perkiraan ukuran file'], [311, 776, 'Add to Render Queue'], [1303, 407, 'Render All']])}
${table(['Setting', 'YouTube horizontal', 'Short / Reels / TikTok'], [
['Format / codec', 'MP4 · H.265 atau H.264', 'MP4 · H.264'],
['Resolusi', '3840×2160 (atau 1920×1080)', '1080×1920'],
['Restrict to', '4K 30 fps: 45 Mb/s · 4K 60 fps: 68 Mb/s · 1080p: 16–20 Mb/s', '16–20 Mb/s (Instagram 8–15 cukup)'],
['Audio', 'AAC 320 kb/s, 48 kHz', 'AAC 320 kb/s, 48 kHz'],
['Trik HD', 'Upload 4K walau footage 1080: YouTube memberi codec VP9 yang lebih tajam', 'Instagram: Settings → Data usage → Upload at highest quality']])}
<p class="small">Angka 4K mengikuti rekomendasi resmi YouTube (35–45 Mb/s untuk 24–30 fps, 53–68 Mb/s untuk 48–60 fps).</p>
${tip('Warna berbeda setelah upload dari Mac?', 'Nyalakan ' + c('Settings') + ' → General → <i>Use Mac display color profiles for viewers</i>. Untuk export: biarkan tag Rec.709 standar (disarankan colorist di forum Blackmagic), atau pakai tag <b>Rec.709-A</b> kalau penontonmu kebanyakan di iPhone/Mac. Selalu cek hasilnya di HP.')}
${task(['Export video latihanmu dengan preset YouTube.', 'Buka hasilnya di QuickTime dan di HP. Bandingkan warnanya.'])}
${out('file MP4 pertamamu. Selamat, Level 1 selesai: kamu sudah bisa membuat video dari awal sampai akhir.')}` },

/* ============ LEVEL 2 ============ */
{ id: 'cepat', lv: 2, title: 'Memotong cepat dan rapi seperti editor', dur: '40 menit', html: () => `
<div class="goal"><b>Tujuan:</b> dua kali lebih cepat mengedit, dan video terasa padat.</div>
<h2>Sepuluh shortcut wajib</h2>
${table(['Tombol', 'Fungsi'], [[k('Space'), 'Play / pause'], [k('J') + ' ' + k('K') + ' ' + k('L'), 'Mundur · stop · maju'], [k('I') + ' / ' + k('O'), 'Tandai in / out'], [k('Cmd B'), 'Potong di playhead'], [k('Delete'), 'Ripple delete (hapus + tutup celah)'], [k('Cmd Shift [') + ' / ' + k('Cmd Shift ]'), 'Ripple trim awal / akhir ke playhead (potong super cepat)'], [k('N'), 'Snapping on/off'], [k('M'), 'Tambah marker'], [k('Shift Z'), 'Zoom timeline agar muat layar'], [k('Option Cmd L'), 'Link / unlink audio-video']], false)}
${tip('Trik paling cepat:', 'putar video, saat sampai di kata pertama kalimat yang bagus tekan ' + k('Cmd Shift [') + ' (buang semua sebelum playhead). Di akhir kalimat tekan ' + k('Cmd Shift ]') + '. Tanpa blade, tanpa klik.', 'good')}
<h2>Teknik yang membuat video terasa profesional</h2>
${cards([['Jump cut', '<p>Potong langsung antar kalimat tanpa transisi. Standar vlog; menghilangkan jeda.</p>'], ['Punch-in', '<p>Di jump cut, zoom klip ke 115–130% (Inspector → Transform → Zoom) supaya potongan terasa disengaja. Footage 4K di timeline 1080 bisa di-zoom sampai 200% tanpa pecah.</p>'], ['Pattern interrupt', '<p>Setiap 5–10 detik ubah sesuatu: zoom, B-roll, teks, sound effect.</p>'], ['Cut on action', '<p>Pindah shot saat ada gerakan (menoleh, berdiri). Penelitian Smith & Henderson (2008) menemukan potongan yang jatuh saat gerakan mulai lebih sering tidak disadari penonton.</p>'], ['Pilih take terbaik', '<p>Kalau kamu mengulang kalimat, biasanya take terakhir paling lancar. Walter Murch: emosi lebih penting dari kesinambungan detail.</p>'], ['Tonton di 1,5x', '<p>Tekan ' + k('L') + ' dua kali. Bagian yang terasa lambat di 1,5x, potong.</p>']])}
${task(['Edit 3 menit footage ngomong-mu memakai hanya shortcut (tanpa blade tool).', 'Tambahkan punch-in di setiap jump cut kedua.', 'Hitung: berapa persen durasi yang terbuang? (Biasanya 30–50%.)'])}
${out('vlog yang padat tanpa jeda.')}` },

{ id: 'judul', lv: 2, title: 'Judul, teks, dan lower third yang bagus', dur: '45 menit', html: () => `
<div class="goal"><b>Tujuan:</b> membuat teks di layar yang terlihat rapi, plus judul video yang membuat orang mengklik.</div>
<h2>Menambah teks (klik demi klik)</h2>
${S('titles', 'Edit page → Effects → Titles', [[197, 47, 'Tombol <b>Effects</b> di kiri atas (buka panel efek)'], [50, 540, 'Toolbox → <b>Titles</b>'], [263, 705, '<b>Text+</b>: teks paling fleksibel (rekomendasi)'], [263, 672, 'Text: teks sederhana'], [263, 503, 'Lower Third: nama/keterangan di bawah'], [263, 788, 'Fusion Titles: judul siap pakai dengan animasi']])}
${steps(['Di halaman Edit, klik ' + c('Effects') + ' (kiri atas) → ' + c('Titles') + '.', 'Seret ' + c('Text+') + ' ke track <b>V2</b> (di atas video).', 'Klik klip teks → buka ' + c('Inspector') + ' (kanan atas).', 'Ketik teks di kotak <i>Text</i>. Atur Font, Size, Color, dan Tracking (jarak huruf).', 'Tab <i>Shading</i>: aktifkan Element 2 (outline) atau Element 3 (shadow) supaya teks terbaca di atas gambar terang.', 'Posisi: ubah <i>Center X/Y</i>, atau seret langsung di viewer.', 'Animasi sederhana: di Inspector tab <i>Settings</i> → Opacity, beri keyframe 0 → 100 dalam 8 frame. Atau tarik titik fade di ujung klip.', 'Simpan desain favorit: klik kanan klip teks → ' + c('Save as Preset') + ' (atau seret ke Power Bins) supaya bisa dipakai ulang.'])}
<h2>Contoh desain teks yang bisa kamu tiru</h2>
${cards([['Judul pembuka', '<p>Satu kata besar + sub kecil.<br><b style="font-size:26px">SUDIRMAN</b><br><span class="mute">Minggu pagi tanpa mobil</span></p><p class="small">Font tebal (Montserrat ExtraBold / Bebas Neue), tracking lebar untuk sub.</p>'], ['Lower third', '<p><b>Joshua</b> · <span class="mute">Pejalan kaki akhir pekan</span></p><p class="small">Kiri bawah, safe area, muncul 3–4 detik.</p>'], ['Judul bab', '<p><b>Bagian 2: Mencari kopi</b></p><p class="small">Dip to Color hitam 6 frame sebelum dan sesudah.</p>'], ['Caption short', '<p><b style="background:#ffd23f;color:#15111f;padding:0 6px">15 RIBU</b> <b>tapi rasanya…</b></p><p class="small">2–4 kata, satu kata disorot, posisi sepertiga tengah layar.</p>']])}
${table(['Font gratis (Google Fonts)', 'Karakter', 'Pakai untuk'], [['Montserrat / Poppins', 'Modern, bersih', 'Judul & subtitle'], ['Bebas Neue / Anton', 'Tinggi, tebal', 'Judul besar & short'], ['Inter', 'Netral, sangat terbaca', 'Teks penjelas, tutorial'], ['Playfair Display / DM Serif', 'Elegan', 'Travel, wedding, estetik']])}
<p class="small">Install font: unduh dari fonts.google.com → klik dua kali file .ttf → Install. Restart DaVinci.</p>
${tip('Aturan teks:', 'maksimal 2 jenis font per video, kontras tinggi (putih dengan bayangan di atas gambar), jangan di tepi layar (aktifkan safe area: menu View → Safe Area).')}
<h2>Judul video YouTube yang diklik</h2>
${table(['Rumus', 'Contoh'], [
['Angka + hasil spesifik', '5 Kopi di Bawah 20 Ribu yang Rasanya Mahal'],
['Pertanyaan penasaran', 'Kenapa Semua Orang Jalan Kaki ke Sudirman Tiap Minggu?'],
['Tantangan / batas waktu', '24 Jam Keliling Jakarta Cuma Naik Transportasi Umum'],
['Sebelum → sesudah', 'Footage HP Biasa vs Setelah Aku Grading 10 Menit'],
['Pengalaman pribadi', 'Pertama Kali Aku Nyoba Lari Pagi di Kota']])}
<p class="small">Contoh judul ini buatan, sesuaikan dengan isi videomu. Thumbnail: wajah dengan ekspresi jelas + 3–4 kata besar; ambil frame dari Color page → klik kanan viewer → Grab Still → Export.</p>
${task(['Buat judul pembuka, satu lower third, dan dua judul bab di video latihanmu.', 'Simpan desainmu sebagai preset.', 'Tulis 5 alternatif judul YouTube dengan rumus di atas, pilih yang paling kamu sendiri ingin klik.'])}
${out('template teks pribadi yang bisa dipakai ulang di semua video.')}` },

{ id: 'audio1', lv: 2, title: 'Suara jernih dan musik yang pas', dur: '35 menit', html: () => `
<div class="goal"><b>Tujuan:</b> suara terdengar jelas di HP, musik tidak menutupi suara.</div>
${S('fairlight', 'Fairlight: alat audio yang kamu butuhkan', [[1278, 409, '<b>Voice Isolation</b> <span class="tag">Studio</span>: buang suara bising di belakang'], [1278, 426, '<b>Dialogue Leveler</b>: meratakan suara pelan-keras'], [1278, 475, '<b>Effects +</b>: tambah EQ, compressor, de-esser'], [960, 150, 'Loudness meter: cek angka <i>Integrated</i>'], [1265, 670, 'Fader: naik-turunkan volume track']])}
${steps(['Buka halaman ' + c('Fairlight') + '. Klik track suaramu (A1).', 'Di mixer kanan, klik <b>Voice Iso</b> → nyalakan, mulai dari 50%. Terlalu tinggi = suara seperti robot.', 'Effects → ' + c('+') + ' → Fairlight FX → <b>EQ</b>: high-pass 80–100 Hz (buang dengung). Naikkan sedikit 3–5 kHz untuk kejelasan.', 'Tambah <b>Compressor</b>: ratio 3:1, threshold sampai pengurangan 3–6 dB.', 'Tambah <b>De-Esser</b> kalau bunyi "sss" tajam.', 'Track musik: volume -20 sampai -28 dB saat ada suara, naik ke ±-12 saat tidak ada omongan (keyframe volume di timeline).', 'Main bus: tambah <b>Limiter</b> dengan ceiling -1 dB.', 'Putar seluruh video, lihat <b>Integrated</b> di meter Loudness: target sekitar <b>-14 LUFS</b>.'])}
${tip('Kenapa -14 LUFS?', 'Ini praktik industri untuk YouTube dan media sosial: video yang terlalu keras akan diturunkan platform. Atur juga Project Settings → Fairlight → Target Loudness -14.')}
${cards([['Musik', '<p>Pakai musik bebas royalti supaya tidak kena klaim hak cipta. Potong gambar di ketukan musik.</p>'], ['Sound effect', '<p>Whoosh saat transisi, pop saat teks muncul, klik saat menunjuk sesuatu. Kecil tapi membuat video terasa "mahal".</p>'], ['Room tone', '<p>10 detik suara ruangan tanpa bicara: tempel di celah supaya hening tidak terasa "mati".</p>']])}
${task(['Pasang rantai efek di atas pada suaramu.', 'Bandingkan dengan suara asli (tombol bypass efek).', 'Ukur loudness sampai mendekati -14 LUFS.'])}
${out('suara jernih dan seimbang di semua video.')}` },

{ id: 'warna1', lv: 2, title: 'Warna dasar untuk footage Normal', dur: '40 menit', html: () => `
<div class="goal"><b>Tujuan:</b> membuat footage mode Normal terlihat bersih, natural, dan seragam.</div>
<p>Footage Normal sudah berwarna standar (Rec.709), jadi <b>tidak perlu LUT</b>. Tugasmu: koreksi, lalu sedikit gaya. Urutan ini datang dari buku pegangan colorist (Van Hurkman, <i>Color Correction Handbook</i>): seimbangkan dulu, baru koreksi sekunder, terakhir look.</p>
${S('color', 'Color page: alat dasar', [[100, 652, 'Lift: gelapkan / terangkan bayangan'], [262, 652, 'Gamma: tengah (kulit, sebagian besar gambar)'], [422, 652, 'Gain: bagian terang'], [165, 557, 'Temp & Tint: white balance'], [404, 557, 'Contrast'], [420, 781, 'Saturation'], [1290, 505, 'Tombol Scopes'], [1030, 660, 'Scopes (Parade): baca terang-gelap tiap warna']])}
${steps(['Buka halaman ' + c('Color') + '. Pilih klip pertama di deretan thumbnail.', 'Buka scopes: ' + c('Workspace') + ' → Video Scopes, atau klik ikon scopes. Pilih <b>Waveform</b>.', '<b>Exposure</b>: geser roda bawah Gain sampai bagian terang mendekati 900–950 (jangan menabrak 1023). Kulit wajah sekitar 450–700.', '<b>White balance</b>: geser Temp sampai putih terlihat putih. Di Parade, tiga warna di area putih harus sejajar.', '<b>Kontras</b>: Contrast 1.05–1.15.', '<b>Saturasi</b>: 50 adalah normal; 55–60 untuk lebih hidup.', 'Cek kulit: Vectorscope → klik kanan → <i>Show Skin Tone Indicator</i>. Warna kulit harus dekat garis itu.', 'Bandingkan sebelum/sesudah: ' + k('Shift D') + '.'])}
${tip('Salin ke klip lain:', 'klik kanan viewer → ' + c('Grab Still') + '. Di klip lain, klik tengah (scroll-click) still itu untuk menyalin grade. Atau pilih klip tujuan lalu ' + k('Cmd V') + ' setelah ' + k('Cmd C') + ' dari klip sumber.')}
${task(['Grade 5 klip Normal sampai warnanya seragam.', 'Screenshot sebelum dan sesudah (Shift+D) untuk catatan progresmu.'])}
${out('footage Normal yang bersih dan seragam.')}` },

{ id: 'short', lv: 2, title: 'Short vertikal dan subtitle', dur: '45 menit', html: () => `
<div class="goal"><b>Tujuan:</b> mengubah satu rekaman menjadi short 15–60 detik untuk TikTok, Reels, dan Shorts.</div>
${S('inspector', 'Inspector di Edit page', [[1302, 46, 'Tombol <b>Inspector</b> (kanan atas)'], [1060, 147, 'Transform: Zoom dan Position. Tanda ◆ di kanan = keyframe'], [1067, 342, '<b>AI Smart Reframe</b>: otomatis menjaga subjek saat timeline vertikal'], [1073, 400, 'Dynamic Zoom: efek zoom pelan tanpa keyframe'], [840, 633, 'Pilih klip di timeline dulu']])}
${steps(['Buat timeline vertikal 1080×1920 (Kelas "Membuat project").', 'Copy klip terbaik dari timeline horizontal, paste ke timeline vertikal.', 'Klik klip → Inspector → <b>Smart Reframe</b> <span class="tag">Studio</span> → Reframe. DaVinci otomatis menaruh wajah di tengah. Tanpa Studio: geser Position X manual.', 'Kalau merekam 4:3, crop vertikal punya kualitas lebih baik.', 'Subtitle otomatis <span class="tag">Studio</span>: menu ' + c('Timeline') + ' → ' + c('Create Subtitles from Audio') + ' → bahasa Indonesia → 2 baris maks, 3–4 kata per baris.', 'Periksa dan perbaiki kata yang salah (klik subtitle di timeline → edit di Inspector).', 'Atur gaya subtitle: Inspector → Track → font tebal, ukuran besar, outline atau background.', 'Export 1080×1920, H.264, 16–20 Mb/s. Subtitle: <b>Burn into video</b>.'])}
${tip('Kenapa subtitle wajib:', 'tinjauan 100+ penelitian menemukan caption meningkatkan pemahaman, perhatian, dan ingatan (Gernsbacher 2015). Banyak orang menonton short tanpa suara.')}
<h2>Struktur short 45 detik</h2>
<div id="s2" class="card"></div>
${tip('Hook 3 detik:', 'mulai dengan visual dan kalimat paling kuat, bukan "Halo guys". Ini praktik industri yang didukung data platform, belum diuji langsung oleh penelitian jurnal.')}
${task(['Buat 2 short dari footage latihan.', 'Satu dengan subtitle otomatis, satu dengan subtitle manual (Text+) per kata kunci.', 'Upload ke akun pribadi (private dulu) dan cek tampilan di HP.'])}
${out('short vertikal siap upload. Level 2 selesai: kamu sudah bisa mulai membantu orang lain dengan video sederhana.')}` },

/* ============ LEVEL 3 ============ */
{ id: 'dlog', lv: 3, title: 'Grading D-Log M dari pucat jadi sinematik', dur: '50 menit', html: () => `
<div class="goal"><b>Tujuan:</b> menguasai footage D-Log M 10-bit.</div>
<div id="compare"></div>
<p>D-Log M sengaja pucat. Kamera menyimpan rentang terang-gelap yang lebar dan warna 10-bit (sekitar 1 miliar warna, bukan 16 juta), supaya kamu bebas mengatur. Langkahnya: ubah ke Rec.709, lalu beri rasa.</p>
<h2>Pasang LUT resmi DJI (sekali saja)</h2>
${steps(['Unduh <b>DJI OSMO Action 5 Pro D-Log M to Rec.709 vivid LUT</b> dari dji.com/downloads (halaman Osmo Action 5 Pro).', 'Project Settings → ' + c('Color Management') + ' → scroll ke Lookup Tables → ' + c('Open LUT Folder') + '.', 'Taruh file <code>.cube</code> di folder itu, kembali ke DaVinci, klik ' + c('Update Lists') + '.'])}
${tip('Jebakan:', 'sampai Resolve 21.1, daftar Color Space Transform berisi "DJI D-Log", "D-Gamut", dan "D-Log2", tapi <b>tidak ada D-Log M</b>. Memilih "DJI D-Log" untuk D-Log M membuat kontras salah dan warna terlalu jenuh. Pakai LUT DJI.', 'warn')}
${S('cst_gamma', 'Daftar gamma Color Space Transform di Resolve 21', [[1100, 145, 'Efek <b>Color Space Transform</b> di node'], [1205, 200, 'Input Color Space: ada DJI D-Gamut'], [1150, 386, 'Daftar gamma hanya punya DJI D-Log dan D-Log2. <b>Tidak ada D-Log M</b>, jadi pakai LUT DJI']])}
${S('node_menu', 'Memasang LUT DJI lewat klik kanan node', [[776, 190, 'Klik kanan node 01'], [865, 393, '<b>LUT</b> → pilih LUT DJI "D-Log M to Rec.709" yang sudah kamu salin'], [1115, 180, 'Color Space Transform tidak perlu untuk D-Log M']])}
<h2>Struktur 7 node (pakai di semua klip)</h2>
${table(['Node', 'Isi', 'Catatan'], [['1. Noise reduction', 'Temporal 2 frame <span class="tag">Studio</span>', 'Matikan (' + k('Cmd D') + ') selama editing supaya ringan'], ['2. Exposure & WB', 'Offset, Temp, Tint', '<b>Sebelum</b> LUT'], ['3. LUT', 'LUT DJI D-Log M → Rec.709', 'Kalau terlalu kontras: Key → Output Gain 0.7–0.85'], ['4. Kontras & saturasi', 'Curves, Sat 50–60', ''], ['5. Skin', 'Qualifier kulit', 'Jaga di skin tone line'], ['6. Look', 'Resep di kelas Look', ''], ['7. Vignette & grain', 'Power window, Film Grain halus', '']], false)}
${steps(['Di Color page, klik node 01. Tekan ' + k('Option S') + ' enam kali untuk membuat node 02–07.', 'Klik kanan tiap node → <b>Node Label</b>: beri nama sesuai tabel.', 'Klik node 3 → klik kanan → ' + c('LUT') + ' → pilih LUT DJI.', 'Klik node 2 → atur exposure dengan Offset/Gain sambil melihat waveform; atur Temp/Tint.', 'Setelah bagus: klik kanan viewer → ' + c('Grab Still') + ' → simpan sebagai template untuk klip D-Log M berikutnya.'])}
${S('color', 'Node editor: tempat struktur 7 node', [[1075, 200, 'Node 01: klik lalu ' + k('Option S') + ' untuk node baru'], [1350, 242, 'Output: hasil akhir'], [1305, 47, 'Panel LUTs (ikon di kanan atas)'], [1030, 660, 'Scopes untuk cek exposure']])}
${tip('Campur D-Log M dan Normal:', 'klik kanan klip → Clip Color untuk menandai. Lalu di Color page buat Group: satu grup D-Log M (dengan LUT), satu grup Normal (tanpa LUT).')}
${task(['Grade klip D-Log M latihanmu dengan struktur 7 node.', 'Bandingkan dengan versi Normal yang direkam di tempat sama: mana yang lebih kamu suka?'])}
${out('template grade D-Log M pribadi.')}` },

{ id: 'scopes', lv: 3, title: 'Scopes, kulit, dan menyamakan klip', dur: '40 menit', html: () => `
<div class="goal"><b>Tujuan:</b> berhenti menebak warna. Klip dari berbagai sudut terlihat seperti satu adegan.</div>
${S('scopes_parade', 'Parade: waveform merah, hijau, biru', [[1235, 533, 'Pilih jenis scope di sini: Parade, Waveform, Vectorscope'], [715, 552, 'Skala 0–1023: hitam di bawah, putih di atas'], [835, 640, 'Kanal merah'], [1045, 640, 'Kanal hijau'], [1255, 640, 'Kanal biru. Kalau satu kanal lebih tinggi, gambar condong ke warna itu']])}
${cards([['Waveform', '<p>Kiri-kanan = posisi di gambar, atas-bawah = terang. Hitam sekitar 0–64, kulit 450–700, putih tidak menabrak 1023.</p>'], ['Parade', '<p>Waveform terpisah merah-hijau-biru. Di area putih/abu-abu ketiganya harus sejajar; kalau biru lebih tinggi, gambar terlalu dingin.</p>'], ['Vectorscope', '<p>Arah = warna, jarak dari tengah = saturasi. Aktifkan Skin Tone Indicator: kulit semua orang jatuh di garis yang sama.</p>']])}
${S('scopes_vector', 'Vectorscope: arah dan kepekatan warna', [[1235, 533, 'Ganti ke <b>Vectorscope</b>'], [1028, 672, 'Titik tengah = tanpa warna. Footage D-Log M menggumpal kecil di sini karena pucat'], [1012, 598, 'Kotak R, M, B, C, G, Y = batas warna yang sudah terlalu pekat']])}
<h2>Koreksi kulit</h2>
${steps(['Klik node Skin.', 'Klik ikon <b>Qualifier</b> (pipet) di deretan alat tengah, lalu klik kulit di viewer.', 'Aktifkan Highlight (' + k('Shift H') + ') untuk melihat area terpilih. Perluas dengan pipet +.', 'Geser Hue sedikit sampai kulit jatuh di skin line, turunkan Sat kalau terlalu merah.'])}
<h2>Shot matching</h2>
${steps(['Pilih satu klip terbaik sebagai "hero" dan grade sempurna.', 'Grab Still dari hero.', 'Di klip lain, aktifkan split screen (klik kanan still → Wipe) untuk membandingkan berdampingan.', 'Samakan exposure dan WB sambil melihat Parade kedua klip.'])}
${tip('Dari buku:', 'Steve Hullfish (<i>The Art and Technique of Digital Color Correction</i>) menyarankan menyamakan semua klip dalam satu adegan ke hero shot dulu, baru memberi gaya.')}
${task(['Grade dan samakan 6 klip dari satu lokasi.', 'Cek dengan menonton semuanya berurutan: tidak boleh ada klip yang "melompat" warnanya.'])}
${out('adegan yang warnanya konsisten.')}` },

{ id: 'cerita', lv: 3, title: 'Bercerita: struktur yang membuat orang menonton sampai habis', dur: '40 menit', html: () => `
<div class="goal"><b>Tujuan:</b> setiap video punya alur yang jelas dan tempo yang hidup.</div>
<h2>Aturan Enam Walter Murch</h2>
<p class="small">Dari <i>In the Blink of an Eye</i>: bobot pertimbangan saat memilih titik potong.</p>
<div class="card" id="murch"></div>
<h2>Struktur vlog 8 menit</h2>
<div id="s1" class="card"></div>
<h2>Prinsip dari penelitian</h2>
<div class="card"><ul id="papers"></ul></div>
${cards([['Kontras & afinitas (Bruce Block)', '<p>Awal tenang dan seragam, lalu kontras warna, gerakan, dan laju potongan naik di klimaks.</p>'], ['Satu video, satu ide', '<p>Kalau tidak bisa dijelaskan dalam satu kalimat, videonya terlalu banyak topik. Pecah jadi beberapa short.</p>'], ['Dissolve vs cut (Bowen)', '<p>Dissolve untuk waktu berlalu atau pindah tempat; cut untuk aksi yang bersambung.</p>']])}
${task(['Tulis struktur videomu berikutnya di kertas sebelum merekam: hook, 3 bagian, puncak, penutup.', 'Edit ulang vlog latihanmu mengikuti struktur itu.'])}
${out('video yang punya awal, tengah, dan akhir yang jelas.')}` },

{ id: 'broll', lv: 3, title: 'B-roll, J/L cut, speed ramp, dan transisi', dur: '45 menit', html: () => `
<div class="goal"><b>Tujuan:</b> perpindahan antar shot terasa halus dan sinematik.</div>
${cards([['B-roll', '<p>Taruh di track V2 di atas A-roll. Tunjukkan yang kamu bicarakan ("tempatnya ramai" → tampilkan keramaian). Rasio vlog sekitar 60:40 A-roll : B-roll.</p>'], ['J-cut', '<p>Suara klip berikutnya terdengar dulu sebelum gambarnya muncul. Membuat penonton penasaran.</p>'], ['L-cut', '<p>Gambar sudah berganti, suara sebelumnya masih berlanjut. Paling natural untuk B-roll di atas omongan.</p>']])}
<h2>Cara membuat J-cut / L-cut</h2>
${steps(['Matikan Linked Selection (ikon rantai di toolbar) atau ' + k('Cmd Shift L') + '.', 'Tahan ' + k('Option') + ' lalu seret ujung audio klip ke kiri (J-cut) atau ujung video ke kanan (L-cut).', 'Nyalakan lagi Linked Selection.'])}
<h2>Speed ramp</h2>
${steps(['Rekam dengan 60–120 fps.', 'Klik kanan klip → ' + c('Retime Controls') + ' (' + k('Cmd R') + ').', 'Klik panah kecil di atas klip → ' + c('Add Speed Point') + ' di dua titik.', 'Atur kecepatan segmen: 100% → 300% → 100%.', 'Klik kanan → Retime Curve untuk melembutkan perubahan.', 'Inspector → Retime Process: <b>Optical Flow</b> untuk slow-mo halus (Speed Warp <span class="tag">Studio</span> paling halus).'])}
<h2>Transisi yang punya alasan</h2>
${table(['Transisi', 'Pakai untuk', 'Durasi'], [['Cut', 'Hampir semua perpindahan', '0'], ['Cross Dissolve', 'Waktu berlalu, pindah tempat', '12–24 frame'], ['Dip to Color', 'Ganti bab', '6–12 frame'], ['Whip / zoom', 'Short energik', '6–10 frame']])}
${task(['Tambahkan 5 L-cut dan 2 J-cut di vlogmu.', 'Buat satu speed ramp perjalanan.', 'Hapus semua transisi yang tidak punya alasan.'])}
${out('travel film 1–2 menit yang mengalir. Level 3 selesai: portofolio pertamamu siap untuk klien.')}` },

/* ============ LEVEL 4 ============ */
{ id: 'look', lv: 4, title: 'Look sinematik dan trik gambar tajam (HD)', dur: '50 menit', html: () => `
<div class="goal"><b>Tujuan:</b> punya "rasa" warna sendiri dan gambar yang terlihat sangat jernih.</div>
${S('window', 'Power Window lingkaran untuk menerangkan wajah', [[571, 505, 'Buka palet <b>Window</b>'], [40, 648, 'Klik lingkaran untuk membuat window'], [327, 222, 'Geser dan ubah ukuran lingkaran di viewer'], [487, 681, 'Soft 1: tepi lembut supaya tidak kelihatan'], [800, 262, 'Node 04 berisi window: koreksi hanya di dalam lingkaran']])}
<h2>Resep look</h2>
<div class="cards" id="looksGrid"></div>
<p class="small">Taruh di node Look. Angka adalah titik awal; selalu cek kulit di vectorscope. Penelitian Valdez & Mehrabian (1994) menunjukkan terang dan saturasi lebih memengaruhi emosi daripada pilihan warna.</p>
<h2>Delapan langkah gambar lebih tajam</h2>
${steps(['<b>Rekam benar</b>: bitrate High, NR -2, sharpness -1, exposure cukup, lensa dilap. Ini 70% hasil.', '<b>Bersihkan noise dulu</b> di node pertama <span class="tag">Studio</span>. Menajamkan sebelum membersihkan noise ikut menajamkan bintik.', '<b>Tajamkan halus</b>: tab Blur → Sharpen, radius 0,50 → 0,45–0,48. Di bawah ±0,40 muncul halo. Naikkan Coring Softness.', '<b>Midtone Detail</b> sedikit untuk tekstur pemandangan; hindari kulit (mask wajah).', '<b>Kontras lokal</b> dengan Curves/Contrast + Pivot: terlihat jernih tanpa ketajaman palsu.', '<b>Upscale</b>: Super Scale atau UltraSharpen baru di Resolve 21 <span class="tag">Studio</span> untuk footage 1080 → 4K.', '<b>Cegah banding</b>: grading di 10-bit + grain sangat halus agar langit tidak bergaris.', '<b>Upload 4K</b> ke YouTube walau penonton di HP: codec VP9 untuk video 4K lebih bersih.'])}
${tip('Filter favorit di Color → Effects:', 'Film Grain, Glow/Mist (highlight lembut untuk sunset), Film Look Creator <span class="tag">Studio</span>, dan Magic Mask <span class="tag">Studio</span> untuk memisahkan orang dari background (misalnya mencerahkan wajah saja).')}
${task(['Buat 3 versi look dari satu klip, simpan sebagai still.', 'Bandingkan detail sebelum/sesudah 8 langkah di zoom 200%.'])}
${out('look pribadi yang konsisten, ciri khas karyamu.')}` },

{ id: 'resep', lv: 4, title: '26 resep look: film, wedding, Valentine, dan lainnya', dur: '60–90 menit', html: () => `
<div class="goal"><b>Tujuan:</b> punya koleksi look siap pakai dengan angka setting yang jelas, dan tahu kapan memakai masing-masing.</div>
<p>Pilih resep di bawah. Gambar menunjukkan perkiraan arah warnanya. Geser garis putih untuk membandingkan footage normal dengan hasil look.</p>
<div id="lab"></div>
${tip('Cara memakai semua resep:', 'footage harus sudah dikoreksi dulu (exposure, white balance, dan LUT DJI untuk D-Log M). Taruh resep di node <b>Look</b> tersendiri. Kalau terlalu kuat, turunkan kekuatannya: klik node → tab <b>Key</b> → <i>Key Output Gain</i> 0.5–0.8.')}
<h2>Cara membaca angka</h2>
${table(['Kontrol di Color page', 'Nilai normal', 'Artinya'], [['Lift R / G / B', '0.00', 'Warna bayangan. +B = bayangan kebiruan'], ['Gamma R / G / B', '0.00', 'Warna area tengah'], ['Gain R / G / B', '1.00', 'Warna bagian terang. R 1.05 = highlight lebih oranye/hangat'], ['Offset', '25.00', 'Terang seluruh gambar (dan warna keseluruhan)'], ['Contrast / Pivot', '1.000 / 0.435', 'Kontras dan titik tengahnya'], ['Sat', '50', 'Saturasi. 0 = hitam putih'], ['Temp / Tint', '0 / 0', 'Hangat-dingin / hijau-magenta'], ['Color Boost', '0', 'Menaikkan warna yang masih pucat saja']], false)}
<p class="small">Angka Lift/Gamma/Gain diketik di kotak kecil di bawah tiap roda warna (urutan: Y, R, G, B). Klik ganda angka untuk mengetik.</p>
${tip('Lindungi kulit:', 'look kuat (teal & orange, Matrix, horor) bisa membuat wajah ikut berubah. Buat node paralel (' + k('Option P') + '), pilih kulit dengan Qualifier, lalu kembalikan Hue dan Sat kulit ke normal di node itu.', 'good')}
<h2>Simpan supaya bisa dipakai di project lain</h2>
${steps(['Setelah look jadi, klik kanan viewer → ' + c('Grab Still') + '.', 'Di panel Gallery, seret still ke album <b>PowerGrade</b>: still di sana muncul di semua project.', 'Untuk dipakai di aplikasi lain: klik kanan thumbnail klip → ' + c('Generate LUT') + ' → <b>33 Point Cube</b>. File .cube bisa dipakai di CapCut, Premiere, atau Final Cut.', 'Beri nama yang jelas, misalnya <code>Look_Wedding-Airy_v1</code>.'])}
<h2>Semua resep</h2>
<div id="recipeList"></div>
${tip('Catatan jujur:', 'resep "terinspirasi film" adalah perkiraan arah warna yang dibuat dengan teknik colorist umum (warna komplementer teal-oranye, bleach bypass, film emulation). Ini bukan grade resmi film tersebut, dan setiap footage butuh penyesuaian. Preview di atas adalah simulasi sederhana, bukan render DaVinci.', 'warn')}
${task(['Pilih 5 resep yang paling cocok dengan gayamu dan coba di klip yang sama.', 'Simpan 3 favorit ke album PowerGrade.', 'Buat versi Valentine atau wedding dari footage teman/keluarga sebagai portofolio.'])}
${out('koleksi look pribadi yang bisa dipakai ulang dan dijual sebagai jasa grading.')}` },

{ id: 'malam', lv: 4, title: 'Video malam, foto, HLG, timelapse', dur: '40 menit', html: () => `
<div class="goal"><b>Tujuan:</b> menangani situasi di luar footage siang biasa.</div>
${cards([['Video malam', '<ol><li>Kamera: <b>SuperNight</b> (4K/2.7K/1080p 16:9, 24–60 fps) untuk kota gelap; lampu kota biasa cukup mode biasa.</li><li>24–30 fps, shutter 1/50–1/60, ISO 400–1600. Tambah lampu LED kecil untuk wajah.</li><li>Hindari D-Log M di gelap pekat.</li><li>DaVinci: noise reduction dulu (Temporal 2–3 frame, Motion Estimation Better, Spatial threshold rendah), baru sharpen. Angka ini titik awal, uji di klipmu.</li><li>Jangan angkat bayangan terlalu tinggi; malam indah karena kontras lampu.</li><li>Akhiri dengan grain halus.</li></ol>'], ['Foto', '<ul><li>Osmo memotret sampai 7296×5472, JPEG dan RAW (DNG), shutter sampai 30 detik.</li><li>Resolve 21 punya halaman <b>Photo</b>: impor RAW, album, grading dengan node.</li><li>Grade video bisa disalin ke foto supaya feed seragam.</li><li>Foto di timeline video: Inspector → Dynamic Zoom pelan 3–4 detik.</li></ul>'], ['HLG', '<p>Mode HDR. Pakai hanya kalau mau upload video HDR. Untuk video biasa: Color Space Transform, input Rec.2100 HLG → output Rec.709 Gamma 2.4.</p>'], ['Slow-mo & timelapse', '<ul><li>Slow-mo (100–240 fps) tanpa stabilisasi elektronik: pegang stabil atau pakai Inspector → Stabilization.</li><li>Timelapse: kunci exposure dan WB. Kalau berkedip: efek Deflicker <span class="tag">Studio</span>.</li></ul>']])}
${S('nr_nodes', 'Noise reduction di palet Motion Effects', [[300, 505, 'Buka palet <b>Motion Effects</b>'], [118, 581, 'Temporal NR → Frames: 2 (Studio). Paling ampuh untuk video malam'], [380, 582, 'Spatial NR: tambahan kalau masih berbintik'], [800, 262, 'Taruh di node pertama, matikan dengan Cmd D saat editing supaya ringan']])}
${task(['Rekam 1 menit video malam dengan SuperNight dan 1 menit tanpa.', 'Bersihkan noise dan bandingkan hasilnya.', 'Buat carousel 5 foto dengan grade yang sama seperti videomu.'])}
${out('kamu bisa menerima job apa pun, termasuk acara malam.')}` },

{ id: 'fusion', lv: 4, title: 'Judul animasi dan motion graphic', dur: '45 menit', html: () => `
<div class="goal"><b>Tujuan:</b> teks bergerak yang halus tanpa After Effects.</div>
${S('fusion', 'Halaman Fusion: teks sebagai node', [[732, 813, 'Tombol halaman <b>Fusion</b>'], [97, 530, 'Tombol tambah <b>Text+</b>'], [110, 693, 'Klip asli (MediaIn)'], [499, 693, 'Node Text+ ditaruh di jalur klip'], [858, 693, 'MediaOut: hasil yang kembali ke timeline'], [1160, 340, 'Inspector: tulis teks, pilih font dan ukuran']])}
${steps(['Cara cepat: Effects → Titles → <b>Fusion Titles</b> (misalnya Background Reveal) → seret ke V2 → edit teks di Inspector.', 'Animasi manual di Edit page: Inspector → Transform → klik ikon wajik (keyframe) di Position/Zoom pada awal; geser playhead 10 frame; ubah nilai.', 'Klik kanan keyframe → <b>Ease In/Out</b> supaya gerakan tidak kaku.', 'Tingkat lanjut: klik kanan Text+ → ' + c('Open in Fusion Page') + '. Di Fusion kamu bisa menambah node <b>Follower</b> untuk animasi per huruf.', 'Simpan judul animasi favorit: di Fusion, klik kanan node → Settings → Save As, atau buat <b>Macro</b> supaya muncul di daftar Titles.'])}
${tip('Prinsip gerak:', 'masuk cepat dan berhenti pelan (ease-out), 8–15 frame. Semua teks dalam satu video memakai gaya animasi yang sama.')}
${task(['Buat satu judul pembuka animasi dan satu lower third animasi.', 'Simpan keduanya sebagai template.'])}
${out('paket judul animasi pribadi.')}` },

{ id: 'showreel', lv: 4, title: 'Showreel 60 detik', dur: '2–3 jam', html: () => `
<div class="goal"><b>Tujuan:</b> satu video yang membuktikan kemampuanmu ke calon klien.</div>
${steps(['Kumpulkan 15–25 shot terbaik dari semua latihanmu (grading paling bagus, gerakan paling menarik).', 'Pilih satu lagu energik 60–90 detik bebas royalti.', 'Buka dengan 3 shot terkuatmu; jangan simpan yang terbaik untuk akhir.', 'Potong di ketukan; shot 1–2 detik.', 'Tampilkan variasi: wajah, perjalanan, malam, slow-mo, judul animasi, sebelum/sesudah grading (split screen).', 'Akhiri dengan nama, kontak, dan jenis layanan.', 'Export 4K, upload ke YouTube (unlisted) dan Instagram.'])}
${tip('Sebelum/sesudah:', 'buat satu shot split screen footage D-Log M asli vs hasil grading. Klien paling mudah memahami nilai grading dari perbandingan ini.')}
${out('showreel. Level 4 selesai: kamu punya bukti kemampuan yang bisa dijual.')}` },

/* ============ LEVEL 5 ============ */
{ id: 'sop', lv: 5, title: 'SOP: alur kerja cepat dari awal sampai upload', dur: 'dipakai tiap project', html: () => `
<div class="goal"><b>Tujuan:</b> setiap project berjalan dengan urutan yang sama sehingga cepat dan tidak ada yang terlupa.</div>
<p>Centang sambil bekerja. Tersimpan di browser ini; tekan Reset untuk project baru.</p>
<p><b id="ptxt"></b> <button class="btn ghost" id="copySop">Copy sebagai teks</button> <button class="btn ghost" id="reset">Reset</button></p>
<div class="sop" id="sopGrid"></div>` },

{ id: 'freelance', lv: 5, title: 'Freelance: portofolio, harga, dan klien', dur: '45 menit', html: () => `
<div class="goal"><b>Tujuan:</b> menjawab "bisa freelance nggak?" Jawabannya: bisa, realistisnya mulai setelah Level 3, dan makin kuat setelah Level 4.</div>
${table(['Level', 'Jenis job yang realistis'], [['Setelah Level 2', 'Short sederhana untuk UMKM teman, potong video acara keluarga'], ['Setelah Level 3', 'Editing vlog YouTuber kecil, reels bisnis, video event, travel video'], ['Setelah Level 4', 'Paket bulanan konten, color grading, video brand, wedding highlight'], ['Profesional', 'Klien tetap, agensi, production house, kursus/edukasi']], false)}
<h2>Cara menentukan harga (rumus, bukan tebakan)</h2>
${steps(['Tentukan target penghasilan per jam kerja.', 'Hitung jam nyata per project: rapat + editing + grading + audio + revisi + export. Pemula biasanya 3–5 jam per menit video jadi untuk vlog; short 1–3 jam per video.', 'Harga = jam × tarif per jam + biaya musik/aset + margin.', 'Bandingkan dengan harga yang dipasang editor lain di platform yang sama, lalu sesuaikan dengan kualitas portofoliomu.', 'Naikkan harga setiap 3–5 klien puas.'])}
<p class="small">Contoh: target Rp75.000/jam × 6 jam untuk satu reels bisnis = Rp450.000 + musik. Angka ini contoh hitungan, bukan patokan pasar; cek sendiri harga di platform.</p>
${cards([['Tempat mencari klien', '<ul><li>Lingkaran sendiri: teman, UMKM sekitar, komunitas</li><li>Instagram/TikTok: unggah sebelum-sesudah, DM bisnis lokal dengan contoh gratis 15 detik</li><li>Platform lokal: Fastwork, Sribulancer, Projects.co.id</li><li>Platform global: Fiverr, Upwork</li><li>LinkedIn untuk klien korporat</li></ul>'], ['Alur kerja dengan klien', '<ol><li>Brief tertulis: tujuan, durasi, platform, referensi, deadline</li><li>Penawaran + jumlah revisi (misalnya 2x)</li><li>DP 50% sebelum mulai</li><li>Preview dengan watermark / resolusi rendah</li><li>Revisi sesuai kesepakatan</li><li>Pelunasan → file final</li></ol>'], ['Yang membuatmu dibayar lebih', '<ul><li>Color grading (banyak editor lemah di sini)</li><li>Audio jernih</li><li>Tepat waktu dan komunikasi jelas</li><li>Paket bulanan (misalnya 8 short/bulan)</li><li>Spesialisasi: travel, kuliner, properti, wedding</li></ul>']])}
${tip('Lisensi:', 'gunakan musik dan font yang lisensinya boleh untuk komersial. Font Google gratis untuk komersial; musik "bebas royalti" untuk YouTube pribadi belum tentu boleh untuk iklan klien. Cek lisensinya.', 'warn')}
${task(['Buat halaman portofolio sederhana (Instagram khusus atau Google Drive rapi) berisi showreel + 3 karya.', 'Hitung tarifmu dengan rumus di atas.', 'Tawarkan satu job kecil ke kenalan.'])}
${out('siap menerima klien pertama.')}` },

{ id: 'masalah', lv: 5, title: 'Masalah teknis dan cara mengatasinya', dur: 'referensi', html: () => `
<div class="goal"><b>Tujuan:</b> menyelesaikan masalah sendiri tanpa panik.</div>
<div id="faq"></div>
<h2>Shortcut Color page</h2>
${table(['Tombol', 'Fungsi'], [[k('Option S'), 'Node serial baru'], [k('Option P'), 'Node paralel'], [k('Cmd D'), 'Matikan/nyalakan node'], [k('Shift D'), 'Before/after seluruh grade'], [k('Shift H'), 'Highlight area qualifier'], [k('Cmd F'), 'Viewer layar penuh'], [k('Shift F'), 'Viewer diperbesar'], [k('Shift 9'), 'Project Settings'], [k('Cmd S'), 'Simpan']], false)}
<p class="small">Shortcut default Resolve 21 di Mac. Cek di menu DaVinci Resolve → Keyboard Customization kalau ada yang berbeda.</p>` },

{ id: 'ilmu', lv: 5, title: 'Buku dan jurnal untuk terus berkembang', dur: 'referensi', html: () => `
<div class="goal"><b>Tujuan:</b> sumber belajar terpercaya setelah kursus ini selesai. Semua kutipan sudah diverifikasi.</div>
<h2>Buku</h2>
<div class="cards" id="books"></div>
${tip('Catatan jujur:', 'rule of thirds menurut Amirshahi dkk. (2014, <i>Art & Perception</i>) hanya berperan kecil pada foto berkualitas tinggi. Keseimbangan bobot visual lebih penting. Anggap aturan komposisi sebagai titik awal, bukan hukum.')}` }
];


/* resep look: [nama, kelompok, inspirasi/mood, pakai untuk, langkah, preview]
   preview: l=lift rgb, g=gain rgb, c=contrast, s=saturasi (1=normal), e=exposure, t=temp */
const RECIPES = [
['Blockbuster superhero', 'Film', 'Teal & orange tegas ala film superhero Hollywood', 'Action, travel kota, intro dramatis', ['Contrast 1.150, Pivot 0.400', 'Lift R -0.03 · G 0.00 · B +0.04 (bayangan teal)', 'Gain R 1.06 · G 1.00 · B 0.94 (terang oranye)', 'Sat 58', 'Curves → Hue vs Sat: oranye +10%, hijau -30%', 'Color Warper (Studio & Free): tarik titik hijau ke arah teal', 'Node paralel untuk melindungi kulit'], {l: [-.03, 0, .04], g: [1.06, 1, .93], c: 1.15, s: 1.15}],
['Fantasi gelap', 'Film', 'Hijau-amber dan lampu hangat, terinspirasi film fantasi Guillermo del Toro', 'Cerita malam, kafe tua, suasana misterius', ['Offset 23.5 (sedikit lebih gelap)', 'Lift R -0.01 · G +0.02 · B +0.03', 'Gain R 1.04 · G 1.01 · B 0.88 (amber)', 'Sat 45', 'Hue vs Sat: kuning & oranye +15% (lampu tetap hangat)', 'Power Window lingkaran, feather lebar, di luar Gain 0.92 (vignette)', 'Effects → Glow ringan + Film Grain halus'], {l: [-.01, .03, .03], g: [1.03, 1, .85], c: 1.1, s: .85, e: -.05}],
['Hijau digital', 'Film', 'Dunia komputer kehijauan, terinspirasi The Matrix', 'Video teknologi, kantor, konten gaming', ['Contrast 1.200', 'Lift G +0.02', 'Gain R 0.93 · G 1.05 · B 0.90', 'Sat 38', 'Hue vs Hue: biru digeser ke cyan-hijau', 'Kulit: node paralel, kurangi hijau di kulit sedikit saja'], {l: [0, .03, 0], g: [.92, 1.05, .9], c: 1.2, s: .6}],
['Neon malam', 'Film', 'Teal-magenta berkabut, terinspirasi Blade Runner 2049', 'Kota malam, lampu jalan, konten estetik', ['Offset 23 (malam tetap gelap)', 'Lift B +0.05 · G +0.02', 'Gain R 1.05 · G 0.92 · B 1.04 (highlight magenta)', 'Sat 60, Color Boost 20', 'Effects → Glow: threshold rendah, spread lebar', 'Opsional: Effects → Fog / Haze tipis'], {l: [0, .02, .05], g: [1.06, .92, 1.04], c: 1.15, s: 1.2, e: -.08}],
['Gurun epik', 'Film', 'Monokrom hangat dan luas, terinspirasi Dune', 'Pantai, bukit pasir, lanskap kering', ['Temp +600', 'Lift R +0.02 · G +0.01 · B -0.01 (bayangan cokelat)', 'Gain R 1.06 · G 1.00 · B 0.88', 'Sat 32', 'Hue vs Sat: biru -50% (langit pucat)', 'Contrast 1.080, Pivot 0.500'], {l: [.02, .01, -.01], g: [1.06, 1, .86], c: 1.08, s: .55, t: .03}],
['Post-apokaliptik', 'Film', 'Oranye membara dan langit teal, terinspirasi Mad Max: Fury Road', 'Off-road, motor, olahraga ekstrem', ['Contrast 1.300', 'Lift B +0.05', 'Gain R 1.10 · G 1.00 · B 0.85', 'Sat 65, Color Boost 30', 'Hue vs Hue: biru langit → teal', 'Sharpen ringan (radius 0.48)'], {l: [-.02, .01, .06], g: [1.12, 1, .82], c: 1.3, s: 1.3}],
['Pastel simetris', 'Film', 'Pastel lembut dan hangat, terinspirasi film Wes Anderson', 'Kafe, interior, konten lucu, fashion', ['Contrast 0.900', 'Lift Y +0.05 (hitam terangkat, lembut)', 'Temp +200', 'Sat 58, Gain Y 0.98', 'Hue vs Sat: pink & kuning +20%', 'Hue vs Hue: hijau → mint-kuning'], {l: [.06, .05, .05], g: [1.02, .98, .95], c: .85, s: 1.1}],
['Nordik dingin', 'Gaya', 'Pucat, dingin, dan tenang ala sinema Skandinavia', 'Hujan, pegunungan, cerita sedih', ['Temp -400', 'Lift Y +0.03 · B +0.02', 'Gain B 1.04', 'Sat 38', 'Contrast 0.950', 'Hue vs Sat: oranye -10% (kecuali kulit)'], {l: [.02, .03, .05], g: [.96, 1, 1.04], c: .95, s: .65, t: -.03}],
['Film potret hangat', 'Film emulation', 'Kulit lembut dan hangat seperti film negatif potret (gaya Kodak Portra)', 'Potret, keluarga, wedding, pre-wedding', ['Lift R +0.01 · G +0.01', 'Curves: turunkan titik putih ke 0.95 dan lengkungkan bahu atas (highlight lembut)', 'Sat 52', 'Hue vs Sat: hijau -20%', 'Hue vs Hue: hijau → olive-kuning', 'Film Grain halus (35mm, strength rendah)'], {l: [.03, .02, .01], g: [1.03, 1, .95], c: 1, s: .95}],
['Dokumenter jalanan', 'Film emulation', 'Warna kalem dan kontras dewasa (gaya Fujifilm Classic Chrome)', 'Street, perjalanan kota, dokumenter', ['Contrast 1.120', 'Lift G +0.01 · B +0.03', 'Sat 42', 'Hue vs Sat: merah -20%, biru -10%', 'Hue vs Hue: biru → teal'], {l: [0, .02, .03], g: [1.02, 1, .97], c: 1.12, s: .7}],
['Wedding bright & airy', 'Wedding', 'Terang, lembut, putih bersih, kulit peach', 'Akad, resepsi siang, pre-wedding outdoor', ['Offset 26.5 (lebih terang)', 'Lift Y +0.04', 'Contrast 0.900', 'Temp +150', 'Sat 45', 'Hue vs Sat: hijau -30%', 'Effects → Mist / Glow sangat halus di highlight'], {l: [.04, .04, .04], g: [1.03, 1.01, .99], c: .88, s: .85, e: .06}],
['Wedding golden romantis', 'Wedding', 'Cahaya emas sore, hangat dan berkilau', 'Sesi sunset, resepsi outdoor, highlight film', ['Temp +400', 'Lift R +0.01', 'Gain R 1.05 · G 1.01 · B 0.92', 'Sat 55', 'Glow halus + vignette lembut (Gain 0.95 di luar window)', 'Lindungi kulit agar tidak terlalu oranye'], {l: [.02, .01, 0], g: [1.06, 1.01, .88], c: 1.02, s: 1.05, t: .02}],
['Wedding klasik elegan', 'Wedding', 'Netral, kontras lembut, warna gaun tetap putih', 'Gereja, ballroom, upacara adat', ['Exposure dan WB sempurna dulu (putih gaun di Parade sejajar)', 'Contrast 1.050', 'Sat 48', 'Curves: highlight sedikit diturunkan supaya detail gaun tidak hilang', 'Film Grain sangat halus'], {l: [.01, .01, .01], g: [1.01, 1, .99], c: 1.05, s: .92}],
['Valentine rose', 'Musiman', 'Pink kemerahan dan bayangan ungu lembut', 'Konten Valentine, pasangan, hadiah, kafe romantis', ['Lift R +0.02 · B +0.03 (bayangan ungu)', 'Gain R 1.04 · G 0.97 · B 1.00 (highlight pink)', 'Hue vs Hue: merah → pink (jaga kulit tetap oranye)', 'Sat 55', 'Contrast 0.950', 'Mist / Glow halus'], {l: [.03, 0, .04], g: [1.05, .95, 1], c: .95, s: 1.05}],
['Lebaran & Natal hangat', 'Musiman', 'Hangat, terang, penuh lampu, nyaman', 'Kumpul keluarga, dekorasi hari raya', ['Temp +300', 'Gain R 1.04 · B 0.94', 'Sat 56, Color Boost 15', 'Glow di lampu (threshold tinggi)', 'Contrast 1.050'], {l: [.01, .01, 0], g: [1.05, 1.02, .9], c: 1.05, s: 1.12, t: .02}],
['Vintage 70-an', 'Gaya', 'Hitam pudar, kuning-cokelat, seperti foto lama', 'Throwback, cerita masa lalu, musik retro', ['Curves: angkat titik hitam ke 0.08 (faded)', 'Temp +500', 'Lift R +0.03 · G +0.02', 'Gain B 0.86', 'Sat 40', 'Film Grain kasar, strength sedang'], {l: [.08, .06, .03], g: [1.02, .98, .85], c: .9, s: .7, t: .03}],
['Noir hitam putih', 'Gaya', 'Hitam putih kontras tinggi', 'Cerita dramatis, potret, transisi kilas balik', ['Sat 0 (atau RGB Mixer → Monochrome)', 'RGB Mixer monochrome: R 0.5 · G 0.4 · B 0.1 (kulit lebih terang)', 'Contrast 1.300', 'Vignette kuat', 'Film Grain sedang'], {c: 1.3, s: 0}],
['Bleach bypass', 'Film', 'Warna pucat, kontras keras, gritty, ala film perang', 'Olahraga keras, cerita tegang, konten berat', ['Buat Layer node (' + k('Option L') + ')', 'Node atas: Sat 0, Contrast 1.3', 'Klik kanan Layer Mixer → Composite Mode: <b>Overlay</b> atau Luminosity, Key Output Gain 0.5', 'Sat keseluruhan 30', 'Sharpen ringan'], {c: 1.3, s: .45}],
['Moody travel', 'Media sosial', 'Matte, hijau olive, langit teal kalem', 'Feed Instagram, travel santai, hutan, pantai mendung', ['Offset 24.5', 'Lift Y +0.02 (matte)', 'Hue vs Hue: hijau → teal-olive', 'Hue vs Sat: hijau -40%, biru -20%, oranye +10%', 'Sat 45, Contrast 1.050'], {l: [.03, .04, .04], g: [1, .98, .96], c: 1.05, s: .75, e: -.04}],
['Kuliner menggoda', 'Media sosial', 'Hangat, jenuh, tekstur tajam', 'Review makanan, kafe, produk F&B', ['Temp +250', 'Gain sedikit naik (Y 1.05)', 'Sat 60, Color Boost 20', 'Midtone Detail +15 (tekstur makanan)', 'Hue vs Sat: merah & oranye +15%, biru -15%', 'Sharpen ringan'], {g: [1.08, 1.02, .92], c: 1.1, s: 1.25}],
['Cyberpunk kota', 'Gaya', 'Biru-ungu dan magenta neon, gelap dan jenuh', 'Malam kota besar, event musik, gaming', ['Offset 22.5', 'Lift R +0.02 · B +0.08', 'Gain R 1.04 · G 0.90 · B 1.08', 'Sat 65 di neon (Hue vs Sat magenta & biru +30%)', 'Glow kuat', 'Hindari kulit terlalu ungu: node paralel kulit'], {l: [.02, 0, .08], g: [1.04, .9, 1.08], c: 1.2, s: 1.3, e: -.1}],
['Siang jadi malam', 'Teknik', 'Day for night: siang direkam, terlihat malam', 'Adegan malam tanpa lampu cukup', ['Rekam siang dengan langit sesedikit mungkin', 'Gain Y 0.45 (turun ±1,5 stop)', 'Temp -1000, Sat 40 (biru bulan)', 'Langit: Power Window gradient, gelapkan lagi', 'Lift sedikit turun, tambahkan glow di lampu yang ada'], {g: [.38, .45, .6], c: 1.1, s: .5}],
['Pantai musim panas', 'Media sosial', 'Biru laut turquoise, cerah dan segar', 'Liburan, pantai, olahraga air', ['Temp +100', 'Sat 62, Color Boost 25', 'Hue vs Hue: biru laut → turquoise', 'Power Window gradient di langit: Sat +, sedikit lebih gelap', 'Contrast 1.100'], {l: [-.01, 0, .01], g: [1.04, 1.03, 1], c: 1.1, s: 1.35}],
['Horor dingin', 'Gaya', 'Hijau kebiruan, gelap, tidak nyaman', 'Cerita seram, rumah tua, malam Jumat', ['Offset 23', 'Temp -300, Tint -10 (lebih hijau)', 'Lift G +0.02 · B +0.03', 'Sat 35, Contrast 1.200', 'Vignette kuat, grain sedang'], {l: [0, .03, .04], g: [.9, .98, .98], c: 1.2, s: .55, e: -.08}],
['Langit anime', 'Gaya', 'Langit cyan cerah dan awan putih bersih, terinspirasi film animasi Jepang modern', 'Pemandangan, langit sore, video musik', ['Hue vs Sat: biru +40%', 'Hue vs Lum: biru -10% (langit lebih pekat)', 'Hijau dibuat emerald (Hue vs Hue sedikit ke biru)', 'Sat 60', 'Glow halus di awan'], {l: [0, .01, .02], g: [1, 1.03, 1.06], c: 1, s: 1.35}],
['Natural dokumenter', 'Dasar', 'Bersih dan jujur, tanpa gaya berlebihan', 'Tutorial, review produk, berita, vlog harian', ['Koreksi exposure & WB dengan scopes', 'Contrast 1.050', 'Sat 52', 'Kulit di skin tone line', 'Tidak ada look tambahan'], {c: 1.05, s: 1.02}]
];

/* data pendukung */
const MURCH = [['Emosi', 51], ['Cerita', 23], ['Ritme', 10], ['Arah pandang mata', 7], ['Bidang layar 2D', 5], ['Ruang 3D', 4]];
const STRUCT1 = [['Hook', 4, 'var(--pink)', '0:00–0:20', 'momen paling menarik dulu'], ['Konteks', 8, 'var(--violet)', '0:20–1:00', 'mau ke mana, kenapa penonton peduli'], ['Bagian 1', 26, 'var(--blue)', '1:00–3:00', 'A-roll + B-roll'], ['Bagian 2', 26, 'var(--teal)', '3:00–5:00', 'ada masalah atau kejutan'], ['Puncak', 20, 'var(--orange)', '5:00–6:40', 'momen terbaik, musik naik'], ['Penutup', 16, 'var(--yellow)', '6:40–8:00', 'kesimpulan + ajakan dengan pertanyaan']];
const STRUCT2 = [['Hook', 7, 'var(--pink)', '0–3 dtk', 'visual + kalimat terkuat'], ['Janji', 13, 'var(--violet)', '3–9 dtk', 'apa yang didapat penonton'], ['Isi', 55, 'var(--blue)', '9–34 dtk', 'ganti shot tiap 2–3 dtk, teks besar'], ['Payoff', 17, 'var(--orange)', '34–42 dtk', 'jawaban / favoritmu'], ['Loop', 8, 'var(--yellow)', '42–45 dtk', 'kalimat yang menyambung ke awal']];
const PAPERS = [['Potong di gerakan', 'potongan yang jatuh saat gerakan mulai lebih sering tidak disadari.', 'Smith & Henderson 2008, <i>Journal of Eye Movement Research</i>'], ['Taruh hal penting di titik pandang', 'continuity bekerja karena mengarahkan perhatian.', 'Smith 2012, <i>Projections</i>'], ['Tempo bukan cuma jumlah potongan', 'energi datang dari laju potongan, gerakan, dan perubahan terang.', 'Cutting 2016, <i>Cognitive Research</i>'], ['Campur shot pendek dan panjang', 'ritme film modern mengikuti pola perhatian manusia.', 'Cutting, DeLong & Nothelfer 2010, <i>Psychological Science</i>'], ['Wajah kecil butuh waktu lebih lama', 'close-up boleh dipotong lebih cepat dari shot lebar.', 'Cutting & Armstrong 2016, <i>Attention, Perception, & Psychophysics</i>'], ['Ganti bab di perubahan aksi', 'lompatan tempat dan waktu mudah diterima; perubahan aksi terasa bab baru.', 'Magliano & Zacks 2011, <i>Cognitive Science</i>'], ['Audio menentukan kredibilitas', 'isi yang sama dinilai kurang meyakinkan saat suaranya buruk.', 'Newman & Schwarz 2018, <i>Science Communication</i>'], ['Video penjelasan: bagian pendek', 'keterlibatan turun setelah sekitar 6 menit.', 'Guo, Kim & Rubin 2014, ACM Learning@Scale']];
const LOOKS = [['Bersih & cerah', ['#3a3f4a', '#d9b79a', '#f4f4f2'], 'Gain naik sedikit · Sat 55–60 · kontras rendah · kulit hangat'], ['Teal & orange', ['#0f5f6a', '#c98d62', '#ffd7a8'], 'Lift ke teal · Gain ke oranye · jaga kulit di skin line'], ['Golden hour', ['#4a2a1a', '#e19a55', '#ffe3b0'], 'Temp +200–400 · Gamma ke kuning · Glow halus'], ['Film lembut', ['#2b3030', '#9e9a82', '#efe6d2'], 'Lift naik sedikit · Sat 45 · grain + vignette'], ['Moody hijau-biru', ['#10232a', '#4f6f6a', '#c7d1cc'], 'Exposure turun · Hue vs Hue hijau → teal'], ['Punchy untuk short', ['#141428', '#ff5a7a', '#ffe066'], 'Kontras tinggi · Sat 60–65 · Color Boost · sharpen ringan']];
const BOOKS = [['Grammar of the Shot & Grammar of the Edit', 'Christopher J. Bowen, Routledge (ed. 4, 2017)', 'Headroom, arah layar, kapan cut vs dissolve.'], ['In the Blink of an Eye', 'Walter Murch, Silman-James Press', 'Aturan Enam; emosi di atas kesinambungan.'], ['The Five C\'s of Cinematography', 'Joseph V. Mascelli, 1965', 'Angle, continuity, cutting, close-up, composition.'], ['The Filmmaker\'s Eye', 'Gustavo Mercado, Routledge (ed. 2, 2022)', 'Fungsi tiap ukuran shot.'], ['The Visual Story', 'Bruce Block, Routledge (ed. 3)', 'Kontras dan afinitas untuk membangun intensitas.'], ['Cutting Rhythms', 'Karen Pearlman, Focal Press (ed. 2, 2016)', 'Ritme: timing, pacing, trajectory.'], ['Color Correction Handbook', 'Alexis Van Hurkman, Peachpit (ed. 2, 2014; ed. 3, 2022)', 'Urutan grading: primer, sekunder, look.'], ['The Art and Technique of Digital Color Correction', 'Steve Hullfish, Focal Press (ed. 2, 2012)', 'Shot matching dan tutorial Resolve.'], ['If It\'s Purple, Someone\'s Gonna Die', 'Patti Bellantoni, Focal Press, 2005', 'Makna emosional warna di film.'], ['Cinematography: Theory and Practice', 'Blain Brown, Routledge (ed. 4, 2021)', 'Cahaya dan exposure untuk bercerita.'], ['The Photographer\'s Eye', 'Michael Freeman, Focal Press, 2007', 'Bobot visual dan keseimbangan.'], ['Digital Video and HD', 'Charles Poynton, Morgan Kaufmann (ed. 2, 2012)', 'Gamma, 10-bit, Rec.709.'], ['Video Encoding by the Numbers', 'Jan Ozer, Doceo, 2017', 'Memilih bitrate berdasarkan kualitas.']];
const FAQ = [['Media Offline (layar merah)', 'Drive belum tercolok atau folder dipindah. Colok drive; kalau masih merah, klik kanan klip → Relink Selected Clips → pilih folder footage.'], ['Playback patah-patah', 'Playback → Timeline Proxy Resolution → Half; Generate Proxy Media; pakai SSD; matikan node Noise Reduction selama editing.'], ['Footage D-Log M oranye/aneh setelah LUT', 'LUT terpasang di klip Normal, atau WB kamera Auto. Atur Temp/Tint di node sebelum LUT.'], ['Kulit terlalu merah/kuning', 'Vectorscope + Skin Tone Indicator, Qualifier kulit, geser Hue, turunkan Sat.'], ['Noise di bagian gelap', 'Expose lebih terang saat rekam; Noise Reduction (Studio) di node pertama; grain halus.'], ['Audio dan video tidak sinkron', 'Pilih video + audio mic di Media Pool → klik kanan → Auto Sync Audio → Based on Waveform.'], ['File export terlalu besar', 'H.265 atau Restrict bitrate sesuai tabel export.'], ['Hasil upload lebih pucat', 'Use Mac display color profiles; pilih tag Rec.709 atau Rec.709-A (lihat kelas Export).'], ['Mac kehabisan memori', 'Working Folders cache & proxy ke drive eksternal. Playback → Delete Render Cache → All. Hapus proxy project lama.'], ['DaVinci crash', 'Live Save dan Project Backups menyelamatkan pekerjaan. Buka lagi, Project Manager → klik kanan project → Project Backups.']];
const SOP = [['Sebelum shooting', ['Satu ide video dalam satu kalimat', 'Tulis hook dan 3 poin', 'Charge baterai kamera & mic, kosongkan kartu', 'Lap lensa', 'Pilih mode warna: Normal atau D-Log M', 'Set resolusi, fps, WB, ISO, NR -2, sharpness -1', 'Tes mic 5 detik']], ['Saat shooting', ['Tepuk tangan di awal take', 'Ulang kalimat salah dari awal kalimat', 'B-roll 5–10 detik per shot', 'Shot wide, medium, detail', 'Rekam 10 detik room tone', 'Cek exposure wajah']], ['Pindah & backup', ['Buat folder YYYY-MM-DD_Judul', 'Copy footage ke 01_Footage', 'Copy audio mic ke 02_Audio', 'Cek jumlah & ukuran file', 'Backup ke drive kedua', 'Format kartu di kamera']], ['Setup DaVinci', ['Project baru dengan nama sama', 'Resolusi & frame rate', 'Cache & proxy ke drive eksternal', 'Impor & buat bin', 'Proxy kalau berat']], ['Editing', ['Rough cut cerita', 'Potong jeda & pengulangan', 'Tonton 1,5x, potong yang lambat', 'B-roll di V2', 'Punch-in di jump cut', 'J/L cut', 'Cek hook 3 detik']], ['Color', ['Node: WB/exposure → LUT → kontras', 'Cek waveform & vectorscope', 'Kulit di skin line', 'Samakan semua klip', 'Look secukupnya', 'Before/after Shift+D']], ['Audio', ['Voice Isolation ringan', 'EQ high-pass 80–100 Hz', 'Compressor ringan', 'Musik -20 s/d -28 dB', 'SFX', 'Loudness -14 LUFS, peak -1']], ['Finishing & export', ['Judul, lower third, subtitle', 'Cek ejaan', 'Tonton full tanpa berhenti', 'Export sesuai tabel', 'Cek di HP', 'Thumbnail dari Grab Still', 'Export .drp ke 05_Project_Resolve', 'Upload + subtitle .srt']]];
const SOFTWARE = [['DaVinci Resolve', 'Mac, Windows, Linux, iPad · Gratis, Studio USD 295 sekali bayar', ['Color grading terbaik di kelasnya', 'Edit, warna, motion, audio dalam satu aplikasi', 'Studio sekali bayar, update gratis'], ['Kurva belajar lebih curam', 'Butuh laptop cukup kuat untuk 4K'], 'Footage 10-bit, ingin warna bagus, belajar skill profesional. Pilihan kamu.', 1], ['Adobe Premiere Pro', 'Mac, Windows · Langganan ±USD 23/bulan (kontrak tahunan)', ['Standar di agensi dan YouTuber besar', 'Terhubung dengan After Effects & Photoshop'], ['Harus berlangganan terus', 'Tool warna di bawah DaVinci'], 'Bekerja di tim yang memakai Adobe.', 0], ['Final Cut Pro', 'Mac & iPad · USD 299,99 sekali beli atau Apple Creator Studio USD 12,99/bulan', ['Paling ringan dan cepat di Mac', 'Magnetic timeline'], ['Hanya Apple', 'Grading kurang mendalam', 'Sebagian fitur premium baru hanya untuk pelanggan'], 'Prioritas kecepatan di Mac, tidak terlalu peduli grading.', 0], ['CapCut', 'HP, Mac, Windows, web · Gratis + Pro', ['Template & efek tren', 'Auto caption mudah'], ['Fitur bagus dikunci di Pro', 'Kontrol warna terbatas', 'Baca ketentuan data sebelum dipakai untuk klien'], 'Pelengkap tren TikTok/Reels.', 0], ['iMovie', 'Mac, iPhone · Gratis', ['Sangat mudah'], ['Kontrol warna & audio sangat terbatas'], 'Edit keluarga cepat.', 0], ['DJI Mimo / LightCut', 'HP · Gratis', ['Terhubung ke Osmo', 'Auto-edit satu tombol'], ['Hampir tanpa kendali kreatif'], 'Membagikan klip cepat dari lokasi.', 0], ['Avid Media Composer', 'Mac, Windows · Langganan', ['Standar film Hollywood & TV'], ['Rumit untuk pemula'], 'Karier editor film/TV.', 0], ['Filmora & Kdenlive', 'Filmora berbayar · Kdenlive gratis', ['Mudah (Filmora), jalan di Linux (Kdenlive)'], ['Grading & audio jauh di bawah DaVinci'], 'Laptop lemah atau Linux.', 0]];
const OS = [['macOS (Apple Silicon)', 95, 'Chip Apple dipakai untuk memutar H.264/H.265 10-bit dari DJI. Paling nyaman untuk kamu.'], ['Windows', 80, 'Kuat dengan kartu grafis NVIDIA. Di versi gratis decode H.265 memakai CPU, jadi file DJI 4K bisa berat.'], ['Linux', 50, 'Versi gratis sulit membaca H.264/H.265 dan audio AAC tidak terbaca (suara hilang). Footage harus dikonversi.'], ['iPad (chip M)', 65, 'Bagus untuk potong cepat & grading saat bepergian, tapi tidak selengkap Mac.']];
