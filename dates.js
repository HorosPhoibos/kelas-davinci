/* Ide date Jabodetabek (Jumat sore – Minggu malam).
   Format: [id, nama, wilayah, kategori, hari, harga 1-3, kisaran per orang, kenapa seru, ide rekam DJI, tips]
   hari: jum (Jumat sore/malam), sab, min. Harga: 1 = hemat (< Rp75rb), 2 = sedang (Rp75–200rb), 3 = pricey (> Rp200rb).
   Harga adalah perkiraan per orang dan bisa berubah: cek menu/tiket terbaru. id jangan diubah. */
const DCATS = ['Kopi & dessert', 'Makan', 'Main & aktivitas', 'Alam & piknik', 'Malam & view', 'Seni & budaya', 'Kelas bareng', 'Trip seharian'];
const DATES = [
['tuku', 'Toko Kopi Tuku (cabang asli Cipete)', 'Jakarta Selatan', 'Kopi & dessert', 'sab min', 1, 'Rp20–50rb', 'Kopi susu tetangga yang memulai tren kopi susu Jakarta, santai dan murah', 'Close-up es kopi dituang, slow-mo 120 fps; dua gelas bersulang', 'Cocok jadi pembuka hari sebelum lanjut ke Blok M atau Pasar Santa'],
['filkop', 'Filosofi Kopi Melawai', 'Jakarta Selatan', 'Kopi & dessert', 'jum sab min', 2, 'Rp50–100rb', 'Kafe dari film Filosofi Kopi, dekat MRT Blok M', 'Shot barista meracik (minta izin), kalian ngobrol di meja dengan mini tripod', 'Gabung dengan Blok M dan Melawai malam'],
['giyanti', 'Giyanti Coffee Roastery', 'Jakarta Pusat', 'Kopi & dessert', 'sab min', 2, 'Rp50–100rb', 'Kafe di rumah tua Menteng, terkenal kopinya serius', 'Cahaya jendela ke wajah, D-Log M; detail cangkir dan tangan', 'Sering antre di akhir pekan, datang pagi'],
['tak-kie', 'Kopi Es Tak Kie (Gang Gloria, Glodok)', 'Jakarta Barat', 'Kopi & dessert', 'sab min', 1, 'Rp20–40rb', 'Kedai kopi sejak 1927: date "jalan-jalan sejarah"', 'Shot papan nama tua, walking shot di gang, HorizonBalancing', 'Buka pagi sampai siang, bawa tunai'],
['common-grounds', 'Kafe kopi specialty di Senopati–SCBD', 'Jakarta Selatan', 'Kopi & dessert', 'jum sab min', 2, 'Rp60–150rb', 'Banyak pilihan kafe estetik dalam satu kawasan, cocok kafe hopping', 'Hyperlapse jalan antar kafe, cut cepat tiap kafe 2 detik', 'Pilih 2–3 kafe dan beri skor di video'],
['gelato', 'Gelato & dessert di Kemang/Senopati', 'Jakarta Selatan', 'Kopi & dessert', 'jum sab', 2, 'Rp40–90rb', 'Penutup date yang manis setelah makan malam', 'Close-up es krim slow-mo, kamera depan untuk reaksi gigitan pertama', 'Gabung dengan dinner di kawasan yang sama'],
['sabang', 'Kuliner malam Jalan Sabang', 'Jakarta Pusat', 'Makan', 'jum sab', 1, 'Rp30–75rb', 'Jajan malam klasik Jakarta: sate, nasi goreng, roti bakar', 'SuperNight, close-up wajan dan asap, slow-mo 60 fps', 'Lanjut jalan kaki ke Thamrin dan JPO Phinisi'],
['pecenongan', 'Martabak Pecenongan', 'Jakarta Pusat', 'Makan', 'jum sab', 1, 'Rp40–100rb (seloyang berdua)', 'Martabak manis legendaris dengan topping melimpah', 'Slow-mo martabak dilipat, cokelat meleleh', 'Satu loyang cukup berdua'],
['gultik', 'Gultik (gulai tikungan) Blok M', 'Jakarta Selatan', 'Makan', 'jum sab', 1, 'Rp20–40rb', 'Makan duduk di trotoar, ramai, murah, dan khas Jakarta malam', 'Shot lampu jalan, mangkuk mengepul, ngobrol ke kamera depan', 'Paling hidup setelah jam 8 malam'],
['sate-khas', 'Sate taichan atau sate Senayan', 'Jakarta Selatan', 'Makan', 'jum sab min', 1, 'Rp30–75rb', 'Pedas, cepat, cocok setelah olahraga di GBK', 'Asap bara slow-mo, close-up sambal', 'Gabung dengan sore di GBK'],
['soto-betawi', 'Soto Betawi legendaris', 'Jakarta Pusat', 'Makan', 'sab min', 1, 'Rp35–60rb', 'Sarapan khas Betawi setelah CFD', 'Uap kuah slow-mo, POV sendok', 'Datang pagi sebelum habis'],
['glodok-food', 'Food tour Petak Sembilan & Pancoran Glodok', 'Jakarta Barat', 'Makan', 'sab min', 1, 'Rp50–100rb (banyak jajanan)', 'Satu pagi mencicipi banyak jajanan Pecinan', 'Seri "satu gigitan per tempat", jump cut cepat', 'Bawa tunai kecil, jalan kaki'],
['cafe-batavia', 'Café Batavia (Kota Tua)', 'Jakarta Barat', 'Makan', 'jum sab min', 3, 'Rp200–400rb', 'Restoran di gedung kolonial menghadap Taman Fatahillah, suasana film lama', 'Look Vintage 70-an, shot dari jendela ke alun-alun', 'Bagus untuk makan siang setelah keliling Kota Tua'],
['lara-djonggrang', 'Lara Djonggrang (Menteng)', 'Jakarta Pusat', 'Makan', 'jum sab', 3, 'Rp250–450rb', 'Dekorasi seperti kuil kuno, sangat romantis untuk anniversary', 'Cahaya lilin: SuperNight atau Normal ISO ≤1600, shot lebar interior (minta izin)', 'Reservasi dulu untuk malam minggu'],
['kunstkring', 'Tugu Kunstkring Paleis (Menteng)', 'Jakarta Pusat', 'Makan', 'jum sab min', 3, 'Rp250–450rb', 'Gedung seni bersejarah dengan interior megah', 'Simetri lorong dan tangga, look Wedding klasik elegan', 'Cocok untuk afternoon tea atau dinner spesial'],
['pantjoran-food', 'Kuliner Pantjoran PIK', 'Jakarta Utara', 'Makan', 'jum sab min', 2, 'Rp75–200rb', 'Kawasan bernuansa Pecinan dengan lampion dan banyak pilihan makan', 'Lampion malam, walking shot berdua, look Lebaran & Natal hangat', 'Lanjut sunset ke pantai PIK 2'],
['m-bloc', 'M Bloc Space', 'Jakarta Selatan', 'Malam & view', 'jum sab', 1, 'Rp50–150rb', 'Gedung lama jadi ruang kreatif: musik, makanan, toko kecil', 'Shot neon dan kerumunan, hyperlapse masuk gerbang', 'Cek jadwal gig musik di Instagram mereka'],
['rooftop', 'Rooftop bar/restoran di Sudirman–Thamrin', 'Jakarta Pusat', 'Malam & view', 'jum sab', 3, 'Rp250–600rb', 'Lampu kota dari atas: momen paling "date" di Jakarta', 'Timelapse sunset ke malam, siluet berdua dengan kota di belakang', 'Ada dress code dan minimum spend, reservasi dulu'],
['jpo-phinisi', 'JPO Phinisi & Bundaran HI blue hour', 'Jakarta Pusat', 'Malam & view', 'jum sab', 1, 'Gratis', 'Lampu jembatan warna-warni dan lalu lintas kota, gratis', 'SuperNight, slow walk berdua dari belakang, timelapse lalu lintas', 'Mulai jam 6 sore untuk blue hour'],
['lap-banteng', 'Air mancur Lapangan Banteng', 'Jakarta Pusat', 'Malam & view', 'sab min', 1, 'Gratis', 'Pertunjukan air mancur menari di malam hari', 'Slow-mo percikan air, siluet kalian di depan air mancur', 'Jadwal pertunjukan bisa berubah, cek dulu'],
['skyline-krl', 'Naik MRT/LRT malam keliling kota', 'Jakarta Pusat', 'Malam & view', 'jum sab', 1, 'Rp10–30rb', 'Date murah tanpa macet: lihat lampu kota dari jalur layang', 'POV jendela, kepala bersandar, musik lo-fi di edit', 'LRT Jabodebek jembatan lengkung Kuningan paling cantik'],
['pik2', 'Sunset Pantai Pasir Putih PIK 2', 'Tangerang', 'Alam & piknik', 'sab min', 1, 'Rp0–75rb + parkir', 'Sunset pantai terdekat dari Jakarta', 'Siluet bergandengan saat matahari tenggelam, D-Log M, look Golden romantis', 'Datang 1 jam sebelum sunset'],
['ancol', 'Ancol: Pantai & Jembatan Cinta', 'Jakarta Utara', 'Alam & piknik', 'sab min', 1, 'Rp25–75rb (tiket kawasan)', 'Jembatan kayu ke laut, sunset, angin laut', 'Walking shot di jembatan, slow-mo rambut tertiup angin', 'Lanjut makan malam di kawasan Ancol'],
['tebet-eco', 'Piknik di Tebet Eco Park', 'Jakarta Selatan', 'Alam & piknik', 'sab min', 1, 'Rp30–80rb (bekal)', 'Taman cantik untuk piknik dengan tikar dan bekal', 'Top-down shot tikar dan makanan, timelapse awan', 'Cek aturan reservasi/jam buka terbaru'],
['gbk-sore', 'Jogging atau sepeda sore di GBK', 'Jakarta Pusat', 'Alam & piknik', 'jum sab min', 1, 'Gratis', 'Date sehat, lalu makan sate setelahnya', 'Slow-mo lari berdua, chest mount saat bersepeda', 'Bawa baju ganti'],
['cfd', 'Car Free Day + sarapan', 'Jakarta Pusat', 'Alam & piknik', 'min', 1, 'Rp25–60rb', 'Jalan atau sepeda di tengah Sudirman tanpa mobil', 'Hyperlapse jalan berdua, slow-mo bersepeda', 'Datang sebelum jam 7'],
['krb', 'Kebun Raya Bogor', 'Bogor', 'Alam & piknik', 'sab min', 1, 'Rp25–50rb (tiket) + KRL', 'Pohon raksasa dan danau: seperti film romantis', 'Walking shot di jalan kenari, D-Log M, look Film potret hangat', 'Naik KRL, jalan kaki dari stasiun'],
['dufan', 'Dunia Fantasi (Dufan) Ancol', 'Jakarta Utara', 'Main & aktivitas', 'sab min', 3, 'Rp250–350rb', 'Wahana seru untuk teriak bareng', 'POV di wahana (tali pengaman kamera, ikuti aturan), reaksi kamera depan', 'Ada larangan kamera di beberapa wahana'],
['aquarium', 'Jakarta Aquarium & Safari (Neo Soho)', 'Jakarta Barat', 'Main & aktivitas', 'jum sab min', 3, 'Rp200–300rb', 'Akuarium indoor, aman saat hujan', 'Siluet kalian di depan kaca akuarium biru, SuperNight', 'Matikan lampu/flash; jangan ketuk kaca'],
['arcade', 'Arcade, bowling, atau karaoke di mal', 'Jakarta Selatan', 'Main & aktivitas', 'jum sab min', 2, 'Rp75–200rb', 'Kompetisi kecil yang lucu, pemenang traktir dessert', 'Jump cut tiap ronde, skor di layar saat edit', 'Bagus untuk Jumat malam setelah kerja'],
['skating', 'Ice skating di mal', 'Jakarta Barat', 'Main & aktivitas', 'sab min', 2, 'Rp100–200rb', 'Saling pegangan karena belum jago: momen lucu', 'Kamera di tongsis rendah, slow-mo jatuh dan tertawa', 'Bawa kaus kaki tebal'],
['bioskop', 'Nonton di bioskop premium', 'Jakarta Selatan', 'Main & aktivitas', 'jum sab', 2, 'Rp75–250rb', 'Klasik tapi tetap romantis, pilih kursi couple', 'Shot sebelum masuk saja: merekam di dalam studio dilarang', 'Pesan tiket online'],
['sepeda-lipat', 'Gowes berdua (sepeda lipat) Menteng–Monas', 'Jakarta Pusat', 'Main & aktivitas', 'sab min', 1, 'Rp0–50rb (sewa sepeda kalau perlu)', 'Keliling kota pagi, berhenti di kafe', 'Kamera di setang menghadap kalian, HorizonBalancing', 'Sewa satu sepeda lagi untuknya atau pakai bike sharing'],
['escape-room', 'Escape room', 'Jakarta Selatan', 'Main & aktivitas', 'jum sab', 2, 'Rp100–200rb', 'Kerja sama memecahkan teka-teki: tes kekompakan', 'Rekam hanya di lobi/reaksi setelah keluar (biasanya dilarang di dalam)', 'Pilih tingkat mudah untuk pertama kali'],
['macan', 'Museum MACAN', 'Jakarta Barat', 'Seni & budaya', 'sab min', 2, 'Rp100–150rb', 'Pameran seni modern yang sering instagramable', 'Ikuti aturan foto/video; shot reaksi melihat karya', 'Cek pameran yang sedang berjalan'],
['museum-nasional', 'Museum Nasional & Galeri Nasional', 'Jakarta Pusat', 'Seni & budaya', 'sab min', 1, 'Rp10–50rb', 'Murah, adem, dan banyak cerita', 'Simetri lorong, narasi "fakta lucu" di edit', 'Cek jam buka, biasanya tutup Senin'],
['kota-tua-date', 'Kota Tua: sepeda ontel & foto bareng', 'Jakarta Barat', 'Seni & budaya', 'sab min', 1, 'Rp25–75rb', 'Naik sepeda ontel warna-warni di depan gedung kolonial', 'Tongsis di sepeda, look Vintage 70-an', 'Pagi lebih sepi dan cahaya lembut'],
['setu-babakan', 'Setu Babakan & kerak telor', 'Jakarta Selatan', 'Seni & budaya', 'min', 1, 'Rp25–60rb', 'Budaya Betawi, danau, dan jajanan khas', 'Slow-mo kerak telor dibalik, ondel-ondel', 'Pertunjukan biasanya akhir pekan'],
['tim-show', 'Pertunjukan di Taman Ismail Marzuki', 'Jakarta Pusat', 'Seni & budaya', 'jum sab', 2, 'Rp50–250rb', 'Teater, musik, atau film alternatif', 'Shot luar gedung dan arsitektur saja (di dalam biasanya dilarang)', 'Cek jadwal acara'],
['pottery', 'Kelas pottery / keramik berdua', 'Jakarta Selatan', 'Kelas bareng', 'sab min', 3, 'Rp250–450rb', 'Bikin mangkuk atau gelas berdua, hasilnya dibawa pulang', 'Close-up tangan di tanah liat, slow-mo putaran, timelapse proses', 'Banyak studio di Kemang–Cipete–Senopati, reservasi dulu'],
['masak', 'Kelas masak atau baking', 'Jakarta Selatan', 'Kelas bareng', 'sab min', 3, 'Rp250–500rb', 'Belajar resep bersama lalu makan hasilnya', 'Top-down shot meja kerja, slow-mo tepung', 'Cari kelas couple di studio masak'],
['lukis', 'Kelas melukis / sip & paint', 'Jakarta Selatan', 'Kelas bareng', 'jum sab', 2, 'Rp150–300rb', 'Saling melukis wajah, hasil lucu dan jadi kenangan', 'Timelapse lukisan jadi, reveal di akhir video', 'Cocok Jumat malam'],
['parfum', 'Workshop bikin parfum', 'Jakarta Selatan', 'Kelas bareng', 'sab min', 3, 'Rp250–450rb', 'Racik wangi untuk satu sama lain', 'Close-up botol dan tetesan, slow-mo', 'Reservasi dulu'],
['seribu', 'Trip Pulau Pari / Tidung 2D1N', 'Kepulauan Seribu', 'Trip seharian', 'sab min', 3, 'Rp400–900rb (paket)', 'Snorkeling, sunset, dan pantai: liburan singkat tanpa pesawat', 'Underwater shot, sunrise D-Log M, hyperlapse kapal', 'Pesan paket trip, bawa tali pengaman kamera'],
['puncak', 'Puncak: kebun teh, Telaga Warna, kopi di bukit', 'Bogor', 'Trip seharian', 'sab min', 2, 'Rp150–300rb + bensin/tol', 'Udara dingin dan kabut pagi', 'Kamera di klip kaca mobil (hyperlapse), siluet di kebun teh', 'Berangkat subuh hindari macet dan cek one way'],
['glamping', 'Glamping di Puncak/Sentul', 'Bogor', 'Trip seharian', 'sab min', 3, 'Rp500rb–1,5jt per tenda', 'Menginap di alam dengan fasilitas nyaman', 'Timelapse bintang malam, api unggun slow-mo', 'Pesan jauh hari untuk akhir pekan'],
['leuwi-hejo', 'Curug Leuwi Hejo & kopi Sentul', 'Bogor', 'Trip seharian', 'sab min', 1, 'Rp25–75rb + bensin', 'Main air hijau toska, lanjut kopi di bukit', 'Mode underwater, slow-mo lompat ke air', 'Hindari saat hujan deras'],
['taman-safari', 'Taman Safari Bogor', 'Bogor', 'Trip seharian', 'sab min', 3, 'Rp200–300rb', 'Hewan mendekat ke mobil: lucu dan seru', 'Kamera di kaca mobil menghadap luar, reaksi di kamera depan', 'Wajib mobil atau bus wisata'],
['bandung-whoosh', 'Day trip ke Bandung naik Whoosh', 'Jakarta Timur', 'Trip seharian', 'sab', 3, 'Rp300–600rb (tiket PP + makan)', 'Sarapan di Jakarta, makan siang di Bandung, pulang malam', 'Hyperlapse stasiun, POV kecepatan, montage satu hari', 'Beli tiket online jauh hari']
];

/* Rencana weekend siap pakai: [id, judul, harga, kendaraan, jumat, sabtu, minggu] */
const PLANS = [
['p1', 'Jakarta klasik', '💸 ±Rp250rb berdua', 'Jalan kaki + MRT/KRL', 'Kuliner Jalan Sabang, lalu blue hour di JPO Phinisi', 'Pagi Kota Tua naik ontel, Kopi Es Tak Kie, food tour Glodok', 'CFD + soto Betawi, sore Museum Nasional'],
['p2', 'Selatan & kopi', '💸💸 ±Rp600rb berdua', 'MRT + jalan kaki', 'Gultik Blok M dan Melawai malam', 'Tuku pagi, Pasar Santa, kelas pottery, dinner Senopati', 'Piknik Tebet Eco Park, gelato sore'],
['p3', 'Pantai utara & sunset', '💸💸 ±Rp700rb berdua', 'Mobil/motor', 'Kuliner Pantjoran PIK', 'Siang santai, sunset Pantai PIK 2', 'Ancol Jembatan Cinta pagi, Jakarta Aquarium sore (indoor)'],
['p4', 'Bogor tanpa mobil', '💸 ±Rp300rb berdua', 'KRL', 'Istirahat, siapkan baterai & kartu memori', 'KRL ke Bogor, Kebun Raya, kuliner Suryakencana', 'Kopi dekat rumah, edit video bareng'],
['p5', 'Puncak berkabut', '💸💸💸 ±Rp1,5jt berdua (glamping)', 'Mobil', 'Berangkat malam atau istirahat', 'Subuh ke kebun teh, Telaga Warna, glamping', 'Gunung Pancar/Leuwi Hejo, pulang sebelum macet sore'],
['p6', 'Pulau 2 hari 1 malam', '💸💸💸 ±Rp1,5jt berdua', 'Kapal', 'Siapkan barang, tidur cepat', 'Kapal pagi ke Pulau Pari/Tidung, snorkeling, sunset', 'Sunrise di dermaga, pulang siang'],
['p7', 'Hemat Rp200rb berdua', '💸 ±Rp200rb berdua', 'Sepeda/KRL/jalan', 'Martabak Pecenongan berdua', 'Gowes Menteng–Monas, piknik bekal di GBK', 'CFD, Lapangan Banteng malam (gratis)'],
['p8', 'Kalau hujan seharian', '💸💸 ±Rp700rb berdua', 'Mobil/ojek', 'Arcade dan karaoke', 'Museum MACAN, kelas lukis, bioskop', 'Kafe kopi di Menteng, Jakarta Aquarium'],
['p9', 'Anniversary spesial', '💸💸💸 ±Rp2jt berdua', 'Mobil', 'Dinner Lara Djonggrang', 'Kelas parfum (saling meracik), rooftop sunset', 'Afternoon tea di Tugu Kunstkring Paleis']
];

/* Cara merekam date dengan Osmo Action 5 Pro: [judul, cara] */
const DATESHOTS = [
['Follow me (tangan ditarik)', 'Dia menarik tanganmu dari depan, kamu pegang kamera di tangan satu lagi. 4K 60 fps, HorizonBalancing, Wide FOV.'],
['Selfie berdua pakai layar depan', 'Tongsis setinggi mata, layar depan untuk cek framing. Pakai 4:3 supaya bisa dipotong untuk Reels/TikTok.'],
['Mini tripod di meja', 'Taruh kamera di ujung meja kafe, rekam 10–20 detik saat kalian ngobrol. Timelapse untuk makan lama.'],
['Slow-mo momen kecil', '4K 120 fps saat bersulang, tertawa, rambut tertiup angin, atau makanan diangkat. Butuh cahaya cukup.'],
['Malam dan lampu kota', 'SuperNight atau Normal dengan ISO maksimal 1600 dan shutter 1/60. Cari lampu toko atau lampu jalan di wajah.'],
['Siluet sunset', 'Rekam ke arah matahari, D-Log M supaya langit tidak putih. Kalian berdiri berdampingan, exposure ke langit.'],
['Hyperlapse perjalanan', 'Klip kaca mobil, mount helm motor, atau kaca kereta. Hyperlapse membuat perjalanan 1 jam jadi 10 detik.'],
['1 detik tiap momen', 'Rekam 2–3 detik di setiap tempat, lalu edit jadi "satu weekend dalam 60 detik". Cocok jadi kenangan bulanan.'],
['Suara jernih', 'DJI Mic atau mic kamera dengan windscreen. Di kafe, dekatkan kamera ke kalian dan jauhkan dari mesin kopi.'],
['Hormati privasi', 'Tanya dulu dia nyaman direkam atau tidak, minta izin restoran sebelum merekam interior, dan jangan memasukkan wajah orang lain dari dekat.']
];

/* Hidden gem tambahan (riset blog & artikel 2026) */
DATES.push(
['lorong-kopi', 'Lorong Kopi (Pasar Minggu)', 'Jakarta Selatan', 'Kopi & dessert', 'sab min', 1, 'Rp25–90rb', 'Masuk lewat lorong gelap ±50 m sebelum sampai kafe: pengalaman unik', 'Walking shot menembus lorong ke terang (D-Log M supaya ujungnya tidak putih)', 'Disebut di daftar hidden gem Jaksel; cek jam buka di Google Maps'],
['membumi', 'Membumi Kopi (Cipete)', 'Jakarta Selatan', 'Kopi & dessert', 'sab min', 2, 'Rp40–100rb', 'Suasana hijau ala film animasi, tenang, dekat MRT Cipete Raya', 'Shot jendela dan tanaman, look Langit anime atau Pastel', 'Gabung jalan pagi di Cipete Raya'],
['cipete-walk', 'Jalan pagi Cipete Raya & Urban Forest Cipete', 'Jakarta Selatan', 'Alam & piknik', 'sab min', 1, 'Rp0–60rb', 'Jalan santai dari kafe ke kafe, lalu hutan kota kecil', 'Walking vlog berdua, tongsis, HorizonBalancing', 'Paling enak sebelum jam 10'],
['srengseng', 'Hutan Kota Srengseng', 'Jakarta Barat', 'Alam & piknik', 'sab min', 1, 'Gratis', 'Hutan kota rimbun dengan danau, jauh lebih sepi dari Tebet Eco Park', 'Sinar pagi di sela pohon, D-Log M, look Moody travel', 'Bawa bekal dan obat nyamuk'],
['surabaya-antik', 'Pasar antik Jalan Surabaya (Menteng)', 'Jakarta Pusat', 'Seni & budaya', 'sab min', 1, 'Rp0–100rb', 'Berburu barang antik dan piringan hitam, lalu pilih hadiah kecil untuk satu sama lain', 'Close-up barang antik, reaksi saling menunjukkan temuan', 'Tawar dengan sopan, bawa tunai'],
['onrust', 'Pulau Onrust, Kelor & Cipir', 'Kepulauan Seribu', 'Trip seharian', 'sab min', 2, 'Rp100–250rb (kapal + tiket)', 'Reruntuhan benteng dan galangan kapal Belanda abad ke-18, dekat daratan', 'Benteng Martello di Kelor saat sunset, look Gurun epik', 'Pastikan dermaga, operator kapal, jadwal pergi dan pulang sebelum berangkat'],
['kalijodo', 'Taman Kalijodo', 'Jakarta Utara', 'Malam & view', 'jum sab', 1, 'Gratis', 'Ruang publik dengan skate park dan lampu malam di bekas kawasan lama', 'Slow-mo skateboarder, SuperNight, look Neon malam', 'Ramai anak muda malam minggu'],
['phyllo', 'Phyllo Coffee (Kelapa Gading)', 'Jakarta Utara', 'Kopi & dessert', 'jum sab min', 1, 'Rp20–60rb', 'Kafe murah dengan area outdoor', 'Mini tripod di meja, timelapse sore', 'Cek jam buka terbaru'],
['culibia', 'Culibia Coffee (Duren Sawit)', 'Jakarta Timur', 'Kopi & dessert', 'jum sab min', 1, 'Rp25–70rb', 'Pintu masuk tersembunyi, suasana privat dan tenang', 'Reveal shot dari pintu masuk', 'Cocok untuk ngobrol panjang']
);

/* Transport & label: id: [saran kendaraan, jarak km sekali jalan dari rumah (Pramuka, Jakarta Pusat), tol PP mobil Rp, label, catatan jujur]
   label: gem = hidden gem, ramai = bagus tapi sering ramai/kurang nyaman, klasik = wajib sekali */
const DTRAVEL = {
'tuku': ['motor', 17, 0, 'klasik', 'Kecil dan sering antre, lebih cocok take away'],
'filkop': ['kereta', 15, 0, '', ''],
'giyanti': ['motor', 5, 0, '', 'Antre akhir pekan'],
'tak-kie': ['kereta', 10, 0, 'gem', 'Gang sempit, parkir mobil susah'],
'common-grounds': ['motor', 12, 0, '', 'Parkir mobil di Senopati terbatas dan mahal saat malam'],
'gelato': ['motor', 14, 0, '', ''],
'sabang': ['kereta', 6, 0, 'klasik', ''],
'pecenongan': ['motor', 6, 0, 'klasik', 'Parkir pinggir jalan, ramai malam minggu'],
'gultik': ['kereta', 14, 0, 'klasik', 'Duduk di trotoar, ramai dan panas'],
'sate-khas': ['motor', 11, 0, '', ''],
'soto-betawi': ['motor', 7, 0, '', ''],
'glodok-food': ['kereta', 10, 0, 'gem', ''],
'cafe-batavia': ['kereta', 11, 0, 'klasik', 'Harga turis; datang untuk suasana, bukan porsi'],
'lara-djonggrang': ['mobil', 5, 0, '', ''],
'kunstkring': ['mobil', 5, 0, 'gem', ''],
'pantjoran-food': ['mobil', 25, 30000, 'ramai', 'Macet dan penuh saat akhir pekan sore'],
'm-bloc': ['kereta', 14, 0, 'ramai', 'Sangat ramai malam minggu, cari meja susah'],
'rooftop': ['mobil', 7, 0, '', 'Minimum spend dan dress code'],
'jpo-phinisi': ['kereta', 8, 0, 'klasik', ''],
'lap-banteng': ['kereta', 4, 0, '', ''],
'skyline-krl': ['kereta', 8, 0, 'gem', ''],
'pik2': ['mobil', 35, 40000, 'ramai', 'Macet keluar kawasan saat sunset akhir pekan; berangkat lebih awal'],
'ancol': ['mobil', 11, 0, 'ramai', 'Air pantai kurang jernih: untuk sunset dan jalan, bukan berenang'],
'tebet-eco': ['kereta', 8, 0, 'ramai', 'Pengunjung sering mengeluh susah parkir dan penuh saat libur: naik KRL ke Tebet'],
'gbk-sore': ['kereta', 11, 0, '', ''],
'cfd': ['kereta', 7, 0, 'ramai', 'Setelah jam 8 sangat padat'],
'krb': ['kereta', 55, 0, 'klasik', 'Naik KRL lebih santai daripada macet Bogor'],
'dufan': ['mobil', 12, 0, 'ramai', 'Antre wahana panjang saat libur; datang hari biasa kalau bisa'],
'aquarium': ['mobil', 20, 0, '', ''],
'arcade': ['motor', 10, 0, '', ''],
'skating': ['mobil', 15, 0, '', ''],
'bioskop': ['motor', 10, 0, '', ''],
'sepeda-lipat': ['sepeda', 5, 0, 'gem', 'Dari rumah (Pramuka) ke Menteng cuma ±5 km: bisa gowes langsung dari rumah'],
'escape-room': ['motor', 12, 0, 'gem', ''],
'macan': ['mobil', 20, 0, '', ''],
'museum-nasional': ['kereta', 6, 0, 'gem', 'Murah dan sepi, sering dilewatkan'],
'kota-tua-date': ['kereta', 11, 0, 'ramai', 'Siang panas dan ramai; pagi jauh lebih enak'],
'setu-babakan': ['motor', 22, 0, 'gem', ''],
'tim-show': ['motor', 3, 0, '', 'Paling dekat dari rumah, ±10 menit'],
'pottery': ['motor', 15, 0, '', ''],
'masak': ['motor', 12, 0, '', ''],
'lukis': ['motor', 12, 0, '', ''],
'parfum': ['motor', 12, 0, 'gem', ''],
'seribu': ['kapal', 12, 0, 'klasik', 'Ombak bisa tinggi di musim hujan (sekitar Des–Feb), cek cuaca'],
'puncak': ['mobil', 80, 60000, 'ramai', 'Macet parah akhir pekan dan ada one way: berangkat subuh, pulang sebelum jam 12'],
'glamping': ['mobil', 70, 60000, '', ''],
'leuwi-hejo': ['motor', 50, 0, 'ramai', 'Penuh saat libur dan airnya keruh setelah hujan'],
'taman-safari': ['mobil', 75, 60000, 'ramai', 'Macet jalur Puncak akhir pekan'],
'bandung-whoosh': ['kereta', 9, 0, '', ''],
'lorong-kopi': ['motor', 15, 0, 'gem', ''],
'membumi': ['kereta', 16, 0, 'gem', ''],
'cipete-walk': ['kereta', 16, 0, 'gem', ''],
'srengseng': ['motor', 25, 0, 'gem', ''],
'surabaya-antik': ['motor', 4, 0, 'gem', ''],
'onrust': ['kapal', 30, 0, 'gem', ''],
'kalijodo': ['motor', 13, 0, 'gem', ''],
'phyllo': ['motor', 6, 0, 'gem', 'Dekat dari rumah (±15 menit motor)'],
'culibia': ['motor', 10, 0, 'gem', '']
};
/* asumsi biaya (Des 2026): Pertalite Rp10.000/l, motor 40 km/l, mobil 12 km/l,
   parkir resmi ±Rp2.000/jam motor & ±Rp5.000/jam mobil (mal bisa beda), 3 jam parkir */
const COST = { fuel: 10000, kmlMotor: 40, kmlMobil: 12, parkMotor: 2000, parkMobil: 5000, hours: 3 };

/* Rute gabungan, start dari rumah (Pramuka). [id, untuk, judul, moda, urutan tempat, biaya, durasi, tips] */
const ROUTES = [
['r1', 'berdua', 'Jalur MRT Selatan: Cipete → Blok M → Senayan', 'TJ Koridor 4 dari Pramuka ke Dukuh Atas, lanjut MRT', ['Pagi: turun MRT Cipete Raya, jalan kaki Cipete Raya + Urban Forest Cipete', 'Kopi di Membumi Kopi atau Tuku Cipete (1 stasiun)', 'MRT ke Blok M: Taman Literasi, Melawai, M Bloc Space', 'Sore: MRT ke Istora Mandiri, sunset jalan di GBK', 'Malam: sate Senayan, pulang MRT + TJ'], '±Rp300–450rb berdua (transport ±Rp40rb berdua)', '1 hari penuh', 'Tanpa parkir dan macet. Semua tempat dalam 5 menit jalan kaki dari stasiun'],
['r2', 'berdua', 'Kota Tua → Glodok jalan kaki', 'KRL dari Stasiun Pasar Senen ke Jakarta Kota (via Kampung Bandan), atau motor ±11 km', ['Pagi: Taman Fatahillah, sewa sepeda ontel', 'Museum Fatahillah atau Museum Bank Indonesia', 'Makan siang di Café Batavia (pricey) atau jajan Glodok (hemat)', 'Jalan kaki 15 menit ke Gang Gloria: Kopi Es Tak Kie', 'Petak Sembilan: Vihara Dharma Bhakti dan jajanan Pancoran'], '±Rp150rb (hemat) – Rp600rb (Café Batavia) berdua', 'Setengah hari (pagi–siang)', 'Datang sebelum jam 9, siang di Kota Tua sangat panas'],
['r3', 'berdua', 'Menteng–Cikini dekat rumah', 'Motor ±10 menit atau sepeda lipat dari rumah', ['Sore: Taman Ismail Marzuki (arsitektur + perpustakaan)', 'Pasar antik Jalan Surabaya: pilih hadiah kecil satu sama lain', 'Taman Suropati saat golden hour', 'Kopi di Giyanti', 'Dinner di Tugu Kunstkring Paleis atau Lara Djonggrang'], '±Rp150rb (tanpa dinner mewah) – Rp900rb berdua', 'Jumat sore–malam', 'Rute paling effortless dari rumah'],
['r4', 'berdua', 'Monas → Istiqlal → Lapangan Banteng → Pasar Baru', 'Motor ±6 km atau KRL ke Juanda', ['Sore: Monas dan Taman Medan Merdeka', 'Masjid Istiqlal dan Katedral dari luar', 'Blue hour: Lapangan Banteng air mancur', 'Malam: bakmi di Pasar Baru atau martabak Pecenongan'], '±Rp100–200rb berdua', 'Sore–malam', 'Hampir semua gratis'],
['r5', 'berdua', 'Sudirman malam: terowongan → jembatan → Sabang', 'TJ Koridor 4 dari Pramuka ke Dukuh Atas', ['Sore: Dukuh Atas & Terowongan Kendal', 'Jalan kaki ke JPO Phinisi saat lampu menyala', 'Bundaran HI, Sarinah', 'Kuliner Jalan Sabang'], '±Rp100–200rb berdua', 'Jumat sore–malam', 'Satu garis lurus, bisa jalan kaki semua'],
['r6', 'berdua', 'Pantai utara: Pantjoran PIK → sunset PIK 2', 'Mobil (tol ±Rp40rb PP) ±35 km', ['Siang: kuliner Pantjoran PIK', 'Sore: Pantai Pasir Putih PIK 2 untuk sunset', 'Malam: pulang setelah jam 8 supaya macet reda'], '±Rp350–600rb berdua + mobil ±Rp120rb', 'Sabtu/Minggu siang–malam', 'Macet akhir pekan, jangan pulang tepat setelah sunset'],
['r7', 'berdua', 'Bogor dengan KRL', 'Motor/ojek ke Manggarai, KRL ke Bogor', ['Pagi: KRL ke Bogor (±1 jam)', 'Kebun Raya Bogor', 'Makan siang Jalan Suryakencana', 'Sore: pulang KRL'], '±Rp200–350rb berdua', '1 hari', 'Hindari pulang jam 16–19 saat KRL penuh'],
['s1', 'solo', 'Tiga kereta dalam sehari (konten transportasi)', 'TJ Koridor 4 → LRT → MRT', ['TJ dari Pramuka ke Dukuh Atas: shot terowongan Kendal', 'LRT Jabodebek dari Dukuh Atas: POV jembatan lengkung Kuningan, balik lagi', 'MRT ke Lebak Bulus: POV jalur layang', 'Balik ke Blok M: M Bloc dan gultik malam'], '±Rp100rb (transport ±Rp30rb + makan)', '1 hari', 'Bawa powerbank; konten "Jakarta tanpa mobil" yang gampang viral'],
['s2', 'solo', 'Jakarta lama: Kota Tua → Sunda Kelapa → Luar Batang', 'KRL ke Jakarta Kota, lalu ojek/jalan kaki', ['Pagi: Kota Tua sebelum ramai', 'Museum Bank Indonesia (interior)', 'Ojek 10 menit ke Pelabuhan Sunda Kelapa: kapal pinisi', 'Masjid Luar Batang & Museum Bahari', 'Siang: Kopi Es Tak Kie, Petak Sembilan'], '±Rp100–150rb', '07.00–14.00', 'Look Vintage 70-an atau Gurun epik cocok untuk semua shot'],
['s3', 'solo', 'Museum & budaya pusat kota', 'Motor ±6 km atau KRL Juanda', ['Museum Nasional', 'Galeri Nasional', 'Istiqlal & Katedral', 'Pasar Baru', 'Malam: Lapangan Banteng'], '±Rp75–125rb', '1 hari', 'Cek jam buka: museum biasanya tutup Senin'],
['s4', 'solo', 'Motovlog utara malam', 'Motor dari rumah', ['Sore: Sunda Kelapa saat golden hour', 'Ancol pantai untuk sunset', 'Malam: Taman Kalijodo skate park', 'Pulang lewat Kelapa Gading: Phyllo Coffee'], '±Rp80–120rb (bensin+parkir+kopi)', 'Sore–malam', 'Kamera di helm (chin mount), atur sebelum jalan'],
['s5', 'solo', 'Pagi hijau tanpa macet', 'Motor atau KRL', ['Subuh: CFD Sudirman (Minggu) atau Tebet Eco Park (hari lain)', 'Sarapan soto Betawi', 'Urban Forest Cipete + kafe Cipete Raya', 'Siang: pulang, langsung edit'], '±Rp75–125rb', '06.00–12.00', 'Cahaya pagi paling bagus untuk D-Log M']
];
