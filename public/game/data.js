(function (global) {
  "use strict";

  var ITEMS = {
    salt: {
      id: "salt",
      name: "Garam",
      localName: "Garam Pesisir",
      category: "Bahan Pangan",
      origin: "Tambak Garam Teluk Tomini",
      role: "Komoditas Barter Dasar",
      perishable: false,
      shelfLife: null,
      description: "Garam laut yang dijemur di bawah terik matahari pesisir dan dikemas dalam anyaman daun. Sangat bernilai untuk mengawetkan ikan dan membumbui masakan."
    },
    fish: {
      id: "fish",
      name: "Ikan Segar",
      localName: "Ikan Teluk Tomini",
      category: "Hasil Laut",
      origin: "Dermaga Teluk Tomini",
      role: "Bahan Pangan & Masakan",
      perishable: true,
      shelfLife: 1,
      description: "Ikan pesisir perak yang baru didaratkan perahu katir. Dalam misi bertanda mudah rusak, ikan segar harus segera ditukarkan pada giliran berikutnya sebelum membusuk."
    },
    firewood: {
      id: "firewood",
      name: "Kayu Bakar",
      localName: "Kayu Bakar Kering",
      category: "Bahan Bakar",
      origin: "Perbukitan Pesisir",
      role: "Bahan Bakar Tungku",
      perishable: false,
      shelfLife: null,
      description: "Ikatan kayu keras kering yang dibelah rapi. Menghasilkan bara stabil untuk tungku pandai besi, dapur warga, dan perapian."
    },
    sword: {
      id: "sword",
      name: "Pedang Besi",
      localName: "Pedang Besi Tempa",
      category: "Perkakas & Pertahanan",
      origin: "Bengkel Pandai Besi Desa",
      role: "Item Target Misi",
      perishable: false,
      shelfLife: null,
      description: "Bilah besi tempaan pandai besi pesisir sebagai representasi barang bernilai tinggi dalam simulasi barter berantai."
    },
    water: {
      id: "water",
      name: "Kendi Air",
      localName: "Air Bersih Lembah",
      category: "Kebutuhan Pokok",
      origin: "Mata Air Perbukitan",
      role: "Komoditas Saat Kemarau",
      perishable: false,
      shelfLife: null,
      description: "Air bersih dalam kendi tanah liat. Saat kemarau melanda lembah, ketersediaan air menurun sehingga daya tawarnya meningkat."
    },
    rice: {
      id: "rice",
      name: "Beras",
      localName: "Beras Lembah",
      category: "Bahan Pangan",
      origin: "Lembah Pertanian",
      role: "Pangan Pokok Barter",
      perishable: false,
      shelfLife: null,
      description: "Gabah yang telah ditumbuk menjadi beras putih. Menjadi alat tukar penting ketika para perajin membutuhkan pasokan pangan."
    },
    cloth: {
      id: "cloth",
      name: "Kain Polos",
      localName: "Kain Tenun Dasar",
      category: "Sandang & Bahan Kerajinan",
      origin: "Lapak Penenun Pesisir",
      role: "Bahan Baku Sulam & Anyam",
      perishable: false,
      shelfLife: null,
      description: "Gulungan kain polos yang menjadi bahan dasar untuk disulam menjadi karawo atau diolah bersama perajin."
    },
    karawo: {
      id: "karawo",
      name: "Kain Karawo",
      localName: "Sulaman Karawo Gorontalo",
      category: "Kerajinan Tradisional",
      origin: "Gorontalo",
      role: "Target Kerajinan Budaya",
      perishable: false,
      shelfLife: null,
      description: "Kain sulaman khas Gorontalo yang dibuat dengan mengiris, menarik benang, dan menyulam kembali bidang kain menjadi motif bernilai tinggi."
    },
    pepper: {
      id: "pepper",
      name: "Lada",
      localName: "Lada Nusantara",
      category: "Rempah-Rempah",
      origin: "Kebun Rempah Nusantara",
      role: "Komoditas Perdagangan Bernilai",
      perishable: false,
      shelfLife: null,
      description: "Rempah pedas beraroma tajam yang sejak berabad-abad lalu menjadi komoditas dagang penting di kepulauan Nusantara."
    },
    cap: {
      id: "cap",
      name: "Upiya Karanji",
      localName: "Peci Anyaman Mintu",
      category: "Kerajinan Tradisional",
      origin: "Gorontalo",
      role: "Target Kerajinan Budaya",
      perishable: false,
      shelfLife: null,
      description: "Penutup kepala anyaman tradisional Gorontalo dari serat tanaman mintu yang sejuk dipakai dan diakui sebagai Warisan Budaya Takbenda."
    },
    jar: {
      id: "jar",
      name: "Guci Keramik",
      localName: "Guci Dagang Seberang",
      category: "Barang Pecah Belah",
      origin: "Kapal Niaga Seberang",
      role: "Barang Dagang Antardaerah",
      perishable: false,
      shelfLife: null,
      description: "Guci keramik yang dibawa oleh pedagang kapal niaga. Berguna sebagai wadah penyimpanan bernilai tinggi sekaligus barang tukar penting."
    },
    clove: {
      id: "clove",
      name: "Bubuk Cengkih",
      localName: "Cengkih Olahan",
      category: "Rempah-Rempah",
      origin: "Kepulauan Rempah",
      role: "Target Rempah Bernilai Tinggi",
      perishable: false,
      shelfLife: null,
      description: "Rempah harum dari kuncup bunga cengkih kering yang dihaluskan untuk kebutuhan dapur, pengawet alami, dan perdagangan antarbandar."
    }
  };

  var WEATHER_TYPES = {
    sunny: {
      id: "sunny",
      label: "Cerah",
      detail: "Cerah (Laut Tenang)",
      efficiency: 1.0,
      efficiencyText: "100% (Optimal)"
    },
    rainy: {
      id: "rainy",
      label: "Hujan",
      detail: "Hujan (Skor 75%)",
      efficiency: 0.75,
      efficiencyText: "75% (Dermaga Basah)"
    }
  };

  var PROLOGUE_LINES = [
    {
      speaker: "Narator",
      scene: "coastal",
      text: "Pagi mulai terang di pesisir Teluk Tomini. Di rumah panggung dekat dermaga, Raka terbangun setelah bermimpi tentang sebuah kapal niaga yang penuh kain dan rempah."
    },
    {
      speaker: "Raka",
      scene: "coastal",
      text: "Ka'ani, warga desa ingin menyiapkan barang untuk pasar dan gelar karya. Kita hanya punya dua kantong garam laut untuk memulai."
    },
    {
      speaker: "Ka'ani",
      scene: "coastal",
      text: "Jangan khawatir! Di pasar barter, nilai barang lahir dari kebutuhan. Dengarkan kabar pasar, periksa stok pedagang, dan susun urutan tukarmu dengan cermat."
    },
    {
      speaker: "Narator",
      scene: "coastal",
      text: "Dengan bekal garam di tas, Raka dan Ka'ani melangkah ke Pasar Desa Pesisir. Petualangan Saudagar Nusantara dimulai!"
    }
  ];

  var EPILOGUE_LINES = [
    {
      speaker: "Narator",
      scene: "otanaha",
      text: "Dari dermaga Teluk Tomini hingga perbukitan Benteng Otanaha, setiap pertukaran telah mengajarkan arti kelangkaan, waktu, dan pilihan strategis."
    },
    {
      speaker: "Ka'ani",
      scene: "festival",
      text: "Lihatlah, warga kini piawai membaca perubahan pasokan. Bahkan tanpa uang, barang yang tepat di waktu yang tepat membuka jalan bagi semua perajin."
    },
    {
      speaker: "Raka",
      scene: "harbor",
      text: "Perjalanan dagang baru saja dimulai. Catatan barter ini akan kita bawa ke pelabuhan-pelabuhan berikutnya di Nusantara!"
    }
  ];

  var JOURNAL_ENTRIES = [
    {
      id: "karawo",
      name: "Karawo",
      sprite: "karawo",
      category: "Kerajinan Tradisional",
      region: "Gorontalo",
      usage: "Sulaman hias pada pakaian adat, kain upacara, dan busana resmi.",
      history: "Karawo adalah teknik sulam khas Gorontalo. Perajin menyiapkan pola dengan mengiris dan menarik sebagian benang kain, lalu menyulam ulang bidang yang terbuka hingga membentuk motif rapi.",
      economy: "Produk kerajinan bernilai tambah tinggi karena membutuhkan bahan baku kain polos sekaligus keahlian dan waktu kerja perajin.",
      source: "Pemerintah Provinsi Gorontalo, Peraturan Gubernur tentang Hari Karawo (2014), Pasal 1.",
      verifiedAt: "Terverifikasi · Rujukan Resmi Daerah",
      verified: true
    },
    {
      id: "upiya",
      name: "Upiya Karanji",
      sprite: "cap",
      category: "Kerajinan Tradisional",
      region: "Gorontalo",
      usage: "Penutup kepala anyaman yang ringan dan sejuk dipakai sehari-hari maupun acara adat.",
      history: "Upiya karanji dibuat menggunakan teknik menganyam serat alami tanaman mintu. Keterampilan ini tercatat dalam penetapan Warisan Budaya Takbenda Indonesia tahun 2019.",
      economy: "Menunjukkan rantai produksi: penganyam membutuhkan bahan penunjang sebelum menghasilkan barang jadi bernilai budaya.",
      source: "Kemendikbud RI, SK Penetapan Warisan Budaya Takbenda Indonesia 2019, Entri 252.",
      verifiedAt: "Terverifikasi · Arsip Kebudayaan Nasional",
      verified: true
    },
    {
      id: "otanaha",
      name: "Kawasan Benteng Otanaha",
      sprite: "jar",
      category: "Jejak Sejarah",
      region: "Pesisir Danau Limboto, Gorontalo",
      usage: "Situs benteng pengamatan dan pertahanan yang menghadap Danau Limboto.",
      history: "Kawasan perbukitan ini memiliki tiga bangunan benteng batu yaitu Otanaha, Otahiya, dan Ulupahu yang dahulu berfungsi sebagai titik pengawasan wilayah dan jalur perhubungan.",
      economy: "Lokasi strategis di simpul darat dan perairan mendorong pertukaran barang antara wilayah pedalaman dan pesisir.",
      source: "Marzuki, 'Benteng-Benteng Pertahanan di Gorontalo: Bentuk, Peran, dan Fungsinya', PURBAWIDYA 9(1), 2020.",
      verifiedAt: "Terverifikasi · Jurnal Arkeologi",
      verified: true
    },
    {
      id: "salt",
      name: "Garam Pesisir",
      sprite: "salt",
      category: "Komoditas Pangan & Pengawet",
      region: "Teluk Tomini & Pesisir Nusantara",
      usage: "Pengawet ikan tangkapan laut, bumbu dapur, dan bahan kebutuhan rumah tangga.",
      history: "Di wilayah kepulauan, garam pesisir menjadi komoditas pertukaran penting antara masyarakat pantai dan wilayah pedalaman atau perbukitan.",
      economy: "Ketika kapal pengangkut garam terlambat, pasokan berkurang sehingga daya tawar garam meningkat di pasar pesisir.",
      source: "Catatan Permainan Edukasi Ancient Merchant · Informasi Budaya Umum (rasio barter bersifat simulatif).",
      verifiedAt: "Rujukan Umum · Simulasi Permainan",
      verified: true
    },
    {
      id: "fish",
      name: "Ikan Segar & Daya Simpan",
      sprite: "fish",
      category: "Hasil Laut Mudah Rusak",
      region: "Perairan Teluk Tomini",
      usage: "Sumber protein utama masyarakat pesisir yang diolah segera atau diawetkan dengan garam.",
      history: "Sebelum pendingin modern ada, nelayan pesisir harus segera menjual, memasak, atau menggarami ikan hasil tangkapan sebelum kualitasnya menurun.",
      economy: "Mengajarkan pentingnya urutan waktu: barang mudah rusak harus diperoleh tepat sebelum transaksi berikutnya.",
      source: "Pedoman Desain Ancient Merchant · Bab Ekonomi Barang Mudah Rusak.",
      verifiedAt: "Konsep Ekonomi Terverifikasi",
      verified: true
    },
    {
      id: "pepper_clove",
      name: "Lada & Cengkih Nusantara",
      sprite: "clove",
      category: "Rempah Perdagangan",
      region: "Kepulauan Nusantara & Maluku-Sulawesi",
      usage: "Bumbu masakan, pengawet alami, dan komoditas unggulan pelayaran niaga.",
      history: "Rempah seperti lada dan cengkih menarik kapal-kapal niaga antardaerah dan mancanegara untuk berlabuh dan menukar barang seperti kain serta keramik.",
      economy: "Menjelaskan bagaimana perdagangan antardaerah mempertemukan barang khas masing-masing wilayah dengan nilai tukar berbeda.",
      source: "Materi Pendidikan Sejarah Perdagangan Maritim Nusantara.",
      verifiedAt: "Rujukan Umum · Rasio Barter Bersifat Simulatif",
      verified: true
    },
    {
      id: "concept_scarcity",
      name: "Kelangkaan & Nilai Tukar Relatif",
      sprite: "water",
      category: "Konsep Ekonomi",
      region: "Prinsip Pasar",
      usage: "Memahami mengapa penawaran pedagang berubah saat pasokan terganggu.",
      history: "Dalam sistem barter, nilai barang tidak ditentukan oleh uang, melainkan perbandingan kebutuhan dan ketersediaan pada saat itu.",
      economy: "Jika air atau garam langka sementara kebutuhan tinggi, daya tawarnya naik. Ini adalah perubahan nilai tukar relatif, bukan inflasi umum.",
      source: "Kurikulum Ekonomi Dasar · Blueprint Ancient Merchant §5.3.",
      verifiedAt: "Konsep Ekonomi Terverifikasi",
      verified: true
    },
    {
      id: "concept_opportunity",
      name: "Biaya Peluang (Opportunity Cost)",
      sprite: "scroll",
      category: "Konsep Ekonomi",
      region: "Prinsip Pengambilan Keputusan",
      usage: "Menimbang alternatif terbaik yang harus dilepaskan saat memilih suatu transaksi.",
      history: "Pedagang dengan modal dan giliran terbatas tidak dapat mengambil semua penawaran yang ada di pasar.",
      economy: "Memilih menukar kain untuk guci berarti melepaskan kesempatan menukar kain itu demi Upiya Karanji—pilihan terbaik yang dilepas itulah biaya peluang.",
      source: "Kurikulum Ekonomi Dasar · Blueprint Ancient Merchant §5.5.",
      verifiedAt: "Konsep Ekonomi Terverifikasi",
      verified: true
    }
  ];

  var VILLAGE_BUILDINGS = [
    {
      id: "dermaga",
      name: "Dermaga Kayu Tomini",
      cost: 2,
      sprite: "fish",
      benefit: "Membuka catatan rute pelabuhan dan menambah semangat pelayaran desa.",
      desc: "Memperkuat tambatan perahu katir agar kapal niaga mudah berlabuh."
    },
    {
      id: "pasar",
      name: "Los Pasar Rakyat",
      cost: 3,
      sprite: "scroll",
      benefit: "Menambahkan kabar pasar dan penataan lapak perajin yang lebih rapi.",
      desc: "Atap rumbia dan meja kayu yang nyaman bagi para pedagang lokal."
    },
    {
      id: "balai",
      name: "Balai Pengetahuan & Karawo",
      cost: 4,
      sprite: "karawo",
      benefit: "Menjadi pusat belajar kerajinan Karawo, Upiya Karanji, dan sejarah Otanaha.",
      desc: "Tempat warga dan generasi muda berlatih menyulam dan menganyam."
    },
    {
      id: "gudang",
      name: "Gudang Komoditas Desa",
      cost: 5,
      sprite: "salt",
      benefit: "Menyimpan persediaan garam dan rempah cadangan untuk musim kemarau.",
      desc: "Gudang kayu berventilasi baik untuk menjaga kualitas barang niaga."
    }
  ];

  var ACHIEVEMENTS = [
    { id: "first_trade", title: "Saudagar Pemula", desc: "Menyelesaikan misi barter pertamamu di Pasar Desa Pesisir." },
    { id: "three_stars", title: "Ahli Efisiensi", desc: "Meraih 3 bintang pada salah satu bab perjalanan." },
    { id: "scholar_3", title: "Penjelajah Budaya", desc: "Menyelesaikan minimal 3 misi sampingan edukatif." },
    { id: "master_merchant", title: "Nakhoda Nusantara", desc: "Menyelesaikan seluruh 7 bab perjalanan barter." },
    { id: "village_builder", title: "Pembangun Desa", desc: "Membangun minimal 2 bangunan kemajuan desa." }
  ];

  var LEVELS = [
    {
      id: 1,
      chapter: "Bab 1 · Pesisir",
      title: "Pasar Desa Pesisir",
      topic: "Barter berantai dasar",
      region: "coastal",
      allowWeatherToggle: true,
      weather: "sunny",
      maxTurns: 3,
      rewardLabel: "Lencana Pelabuhan",
      targetItem: "sword",
      targetQty: 1,
      startingInventory: { salt: 2 },
      storyIntro: "Pagi di tepian Teluk Tomini! Kepala desa membutuhkan 1 Pedang Besi untuk pengawalan kapal dagang. Kamu hanya membawa 2 Garam laut dan memiliki 3 giliran.",
      storyEnding: "Pedang Besi berkilau gagah! Kamu telah membuktikan bahwa dua komoditas dasar dapat dirangkai menjadi barang bernilai tinggi.",
      marketCondition: {
        title: "Pasar Pesisir Normal",
        badge: "Pasokan Stabil",
        reason: "Saat cerah efisiensi skor barter 100%. Klik indikator cuaca di atas jika ingin menguji mode hujan (efisiensi skor 75%).",
        comparison: null
      },
      rumors: [
        "Pandai Besi hanya akan menyalakan tungkunya jika sudah mendapat Ikan Segar dan Kayu Bakar kering.",
        "Garam laut dari pasang pagi sangat dicari oleh Nelayan maupun Penebang Kayu.",
        "Setiap kios pedagang hanya menyimpan 1 unit stok selama berlangsungnya Pasar Desa Pesisir.",
        "Saat cuaca Hujan, efisiensi skor barter turun menjadi 75%, tetapi seluruh transaksi tetap selesai dalam 3 giliran!"
      ],
      events: [],
      merchants: [
        {
          id: "fisherman",
          name: "Nelayan",
          role: "Nelayan Teluk Tomini",
          sprite: "fisherman",
          awning: ["#2a7b9b", "#fff6dc"],
          requires: [{ item: "salt", qty: 1 }],
          gives: [{ item: "fish", qty: 1 }],
          maxStock: 1,
          greeting: "Pasang pagi membawa ikan perak! Tukar 1 Garam laut dengan 1 Ikan Segar tangkapan subuh ini."
        },
        {
          id: "woodcutter",
          name: "Penebang Kayu",
          role: "Penebang Kayu Pesisir",
          sprite: "woodcutter",
          awning: ["#478342", "#f2cb57"],
          requires: [{ item: "salt", qty: 1 }],
          gives: [{ item: "firewood", qty: 1 }],
          maxStock: 1,
          greeting: "Aku membelah kayu keras kering saat matahari terbit. Beri 1 Garam dan bawa pulang 1 Kayu Bakar!"
        },
        {
          id: "blacksmith",
          name: "Pandai Besi",
          role: "Pandai Besi Desa",
          sprite: "blacksmith",
          awning: ["#8a3622", "#c68b52"],
          requires: [{ item: "fish", qty: 1 }, { item: "firewood", qty: 1 }],
          gives: [{ item: "sword", qty: 1 }],
          maxStock: 1,
          greeting: "Paronku sudah siap! Bawakan 1 Ikan Segar dan 1 Kayu Bakar untuk tungku—lalu akan kutempa Pedang Besi."
        }
      ],
      hints: [
        "Petunjuk Ringan: Periksa syarat Pandai Besi terlebih dahulu. Ia membutuhkan Ikan Segar dan Kayu Bakar.",
        "Petunjuk Strategi: Kamu punya 2 Garam. Gunakan 1 Garam di Nelayan dan 1 Garam di Penebang Kayu terlebih dahulu.",
        "Solusi Lengkap: (1) Tukar 1 Garam -> Ikan Segar di Nelayan. (2) Tukar 1 Garam -> Kayu Bakar di Penebang Kayu. (3) Tukar Ikan + Kayu -> Pedang Besi di Pandai Besi."
      ],
      lesson: "Barter berantai menghubungkan kebutuhan beberapa pedagang secara berurutan untuk mencapai barang tujuan yang tidak bisa dibeli langsung.",
      quest: {
        title: "Memahami Barter Berantai",
        prompt: "Mengapa Raka menukar Garam dengan Nelayan dan Penebang Kayu terlebih dahulu sebelum menemui Pandai Besi?",
        choices: [
          "Karena Pandai Besi hanya mau menukar Pedang Besi dengan Ikan Segar dan Kayu Bakar",
          "Karena Garam akan langsung hilang jika tidak segera ditukar di giliran pertama",
          "Karena Nelayan dan Penebang Kayu memiliki Pedang Besi cadangan"
        ],
        answer: 0,
        why: "Pandai Besi membutuhkan Ikan Segar dan Kayu Bakar. Raka menyusun rantai barter untuk memenuhi syarat tersebut.",
        journalId: "salt"
      }
    },
    {
      id: 2,
      chapter: "Bab 2 · Lembah",
      title: "Kemarau di Lembah",
      topic: "Kelangkaan & nilai tukar",
      region: "valley",
      allowWeatherToggle: false,
      weather: "sunny",
      maxTurns: 3,
      rewardLabel: "Lencana Lembah",
      targetItem: "karawo",
      targetQty: 1,
      startingInventory: { water: 1, cloth: 1 },
      storyIntro: "Perjalanan berlanjut ke Lembah Pertanian yang dilanda kemarau panjang. Persediaan air bersih menipis! Bantu warga memperoleh air dan bawakan Kain Karawo untuk gelar karya.",
      storyEnding: "Kain Karawo indah berhasil diperoleh! Sebelum berpisah, Ina menyarankanmu menuju dermaga untuk mencari Upiya Karanji.",
      marketCondition: {
        title: "Kemarau Panjang di Lembah",
        badge: "Air Bersih Langka",
        reason: "Musim kemarau membuat air bersih sulit diperoleh sementara warga tetap membutuhkannya. Daya tawar 1 Kendi Air naik dari 1 menjadi 2 takar Beras.",
        comparison: {
          title: "Penawaran Tia untuk 1 Kendi Air",
          normal: "1 Beras (kondisi normal)",
          current: "2 Beras (kemarau langka)"
        }
      },
      rumors: [
        "Warga lembah kesulitan mencari air bersih sehingga menawarkan 2 Beras untuk 1 Kendi Air.",
        "Ina sang Perajin Karawo hanya bersedia melepas Kain Karawo jika menerima 2 Beras dan 1 Kayu Bakar.",
        "Penjual Bekal membutuhkan Kain Polos untuk membungkus perbekalan perjalanan."
      ],
      events: [],
      merchants: [
        {
          id: "tia",
          name: "Tia · Warga",
          role: "Warga Lembah Pertanian",
          sprite: "tia",
          awning: ["#c98a38", "#fff6dc"],
          requires: [{ item: "water", qty: 1 }],
          gives: [{ item: "rice", qty: 2 }],
          maxStock: 1,
          greeting: "Sudah berminggu-minggu hujan tak turun. Jika kamu bawa 1 Kendi Air, aku tukar dengan 2 takar Beras!"
        },
        {
          id: "jali",
          name: "Jali · Bekal",
          role: "Penjual Bekal Lembah",
          sprite: "woodcutter",
          awning: ["#7c5832", "#f2cb57"],
          requires: [{ item: "cloth", qty: 1 }],
          gives: [{ item: "firewood", qty: 1 }],
          maxStock: 1,
          greeting: "Aku butuh Kain Polos untuk membungkus bekal perjalanan. Ayo tukar 1 Kain Polos dengan 1 Kayu Bakar."
        },
        {
          id: "ina",
          name: "Ina · Karawo",
          role: "Perajin Sulam Karawo",
          sprite: "ina",
          awning: ["#8a3622", "#f7edd4"],
          requires: [{ item: "rice", qty: 2 }, { item: "firewood", qty: 1 }],
          gives: [{ item: "karawo", qty: 1 }],
          maxStock: 1,
          greeting: "Aku sedang menyiapkan sulaman untuk gelar karya. Bawakan 2 Beras dan 1 Kayu Bakar untuk 1 Kain Karawo!"
        }
      ],
      hints: [
        "Petunjuk Ringan: Perhatikan kebutuhan Ina: 2 Beras dan 1 Kayu Bakar.",
        "Petunjuk Strategi: Tukarkan Kendi Air dengan Tia untuk mendapat 2 Beras sekaligus karena kelangkaan air.",
        "Solusi Lengkap: (1) Tukar 1 Kendi Air -> 2 Beras di Tia. (2) Tukar 1 Kain Polos -> 1 Kayu Bakar di Jali. (3) Tukar 2 Beras + 1 Kayu Bakar -> 1 Kain Karawo di Ina."
      ],
      lesson: "Kelangkaan muncul ketika persediaan barang terbatas dibanding kebutuhan. Kondisi ini mengubah nilai tukar relatif antarbarang tanpa harus melibatkan uang atau inflasi umum.",
      quest: {
        title: "Membaca Perubahan Nilai Tukar",
        prompt: "Mengapa Tia menawarkan 2 takar Beras untuk 1 Kendi Air pada bab ini?",
        choices: [
          "Karena persediaan air sangat langka saat kemarau sementara kebutuhan warga tetap tinggi",
          "Karena beras mengalami penurunan kualitas",
          "Karena kemarau selalu disebut inflasi umum"
        ],
        answer: 0,
        why: "Kelangkaan air meningkatkan daya tawar air relatif terhadap beras. Perubahan nilai satu barang akibat kelangkaan bukan inflasi umum.",
        journalId: "concept_scarcity"
      }
    },
    {
      id: 3,
      chapter: "Bab 3 · Dermaga",
      title: "Kapal dari Seberang",
      topic: "Event terbatas & biaya peluang",
      region: "harbor",
      allowWeatherToggle: false,
      weather: "sunny",
      maxTurns: 3,
      rewardLabel: "Lencana Dermaga",
      targetItem: "cap",
      targetQty: 1,
      startingInventory: { pepper: 2 },
      storyIntro: "Di Dermaga Pelabuhan, Ari meminta 2 gulung Kain Polos untuk sebuah Upiya Karanji. Setelah transaksi pertamamu, sebuah kapal seberang akan berlabuh membawa Guci Keramik yang menggoda!",
      storyEnding: "Upiya Karanji aman di tangan! Kamu berhasil menahan godaan guci demi mencapai tujuan utama dalam 3 giliran.",
      marketCondition: {
        title: "Jadwal Kapal Seberang",
        badge: "Event Giliran 2",
        reason: "Kapal niaga akan merapat setelah transaksi ke-1 dan membuka lapak Sani (1 Kain -> 1 Guci Keramik). Hati-hati terhadap biaya peluang!",
        comparison: null
      },
      rumors: [
        "Bela memiliki 2 stok Kain Polos yang masing-masing bisa ditukar dengan 1 Lada.",
        "Pedagang Kapal akan membuka lapak setelah transaksi pertamamu, menawarkan Guci Keramik.",
        "Jika kamu menukar kain dengan Guci Keramik, kainmu tidak akan cukup untuk Upiya Karanji!"
      ],
      events: [
        {
          triggerAfterTurn: 1,
          title: "Kapal dari Seberang Berlabuh!",
          message: "Sani (Pedagang Kapal) kini membuka lapak di dermaga dengan penawaran 1 Kain Polos -> 1 Guci Keramik.",
          shipDocked: true
        }
      ],
      merchants: [
        {
          id: "bela",
          name: "Bela · Penenun",
          role: "Pedagang Kain Dermaga",
          sprite: "bela",
          awning: ["#2a7b9b", "#f4d263"],
          requires: [{ item: "pepper", qty: 1 }],
          gives: [{ item: "cloth", qty: 1 }],
          maxStock: 2,
          greeting: "Lada Nusantara selalu dicari! Aku punya 2 gulung Kain Polos, masing-masing seharga 1 Lada."
        },
        {
          id: "sani",
          name: "Sani · Kapal",
          role: "Pedagang Kapal Seberang",
          sprite: "sani",
          awning: ["#5d6a75", "#fff6dc"],
          opensAtTurn: 1,
          requires: [{ item: "cloth", qty: 1 }],
          gives: [{ item: "jar", qty: 1 }],
          maxStock: 1,
          lockedGreeting: "Kapalku sedang merapat ke dermaga dan akan buka setelah transaksi pertamamu.",
          greeting: "Baru mendarat dari pelayaran! Mau tukar 1 Kain Polos dengan 1 Guci Keramik halus ini?"
        },
        {
          id: "ari",
          name: "Ari · Penganyam",
          role: "Penganyam Upiya Karanji",
          sprite: "ari",
          awning: ["#478342", "#fff6dc"],
          requires: [{ item: "cloth", qty: 2 }],
          gives: [{ item: "cap", qty: 1 }],
          maxStock: 1,
          greeting: "Untuk menganyam dan melapisi Upiya Karanji ini aku butuh 2 gulung Kain Polos."
        }
      ],
      hints: [
        "Petunjuk Ringan: Periksa jumlah Kain Polos yang dibutuhkan Ari untuk Upiya Karanji.",
        "Petunjuk Strategi: Jangan tergoda menukar Kain dengan Guci saat kapal datang, karena stok Lada dan giliranmu terbatas.",
        "Solusi Lengkap: (1) Tukar 1 Lada -> 1 Kain Polos di Bela. (2) Tukar 1 Lada -> 1 Kain Polos lagi di Bela. (3) Tukar 2 Kain Polos -> 1 Upiya Karanji di Ari."
      ],
      lesson: "Dengan sumber daya dan giliran terbatas, memilih satu barang berarti melepaskan pilihan lain. Guci yang dilepas adalah biaya peluang dari memilih Upiya Karanji.",
      quest: {
        title: "Jejak Upiya Karanji & Biaya Peluang",
        prompt: "Dalam ilmu ekonomi, apa yang dimaksud dengan biaya peluang pada misi kapal ini?",
        choices: [
          "Kesempatan memperoleh Guci Keramik yang harus dilepaskan agar Kain cukup untuk Upiya Karanji",
          "Biaya tambat kapal yang dibayar dengan uang logam",
          "Diskon harga karena pedagang kapal baru datang"
        ],
        answer: 0,
        why: "Biaya peluang adalah nilai alternatif terbaik (Guci Keramik) yang harus dilepaskan saat memutuskan memakai kain untuk Upiya Karanji.",
        journalId: "upiya"
      }
    },
    {
      id: 4,
      chapter: "Bab 4 · Pesisir Berangin",
      title: "Kapal Terlambat di Pasar",
      topic: "Kelangkaan garam & prioritas",
      region: "coastal_windy",
      allowWeatherToggle: false,
      weather: "rainy",
      maxTurns: 2,
      rewardLabel: "Lencana Angin Barat",
      targetItem: "cloth",
      targetQty: 1,
      startingInventory: { salt: 2 },
      storyIntro: "Angin kencang menunda kapal pengangkut garam! Nelayan Yusuf sangat membutuhkan garam untuk mengolah tangkapannya, sedangkan warga butuh 1 Kain Polos dalam 2 giliran saja.",
      storyEnding: "1 Kain Polos berhasil dibawa ke balai desa—bahkan kamu masih menyisakan 1 Garam untuk perjalanan berikutnya!",
      marketCondition: {
        title: "Kapal Pengangkut Garam Terlambat",
        badge: "Garam Langka",
        reason: "Karena kapal garam tertunda badai, pasokan garam menipis. Yusuf menaikkan penawarannya dari 1 menjadi 2 Ikan Segar untuk 1 Garam!",
        comparison: {
          title: "Tawaran Yusuf untuk 1 Takar Garam",
          normal: "1 Ikan Segar (pasokan normal)",
          current: "2 Ikan Segar (kapal garam terlambat)"
        }
      },
      rumors: [
        "Yusuf sedang kekurangan garam pengawet sehingga memberi 2 Ikan Segar untuk 1 Garam!",
        "Lela membutuhkan tepat 2 Ikan Segar untuk ditukar dengan 1 Kain Polos.",
        "Hati-hati: Rahim menawarkan Kayu Bakar yang tidak dibutuhkan dalam misi 2 giliran ini."
      ],
      events: [],
      merchants: [
        {
          id: "yusuf",
          name: "Yusuf · Nelayan",
          role: "Nelayan Pesisir Berangin",
          sprite: "fisherman",
          awning: ["#2a7b9b", "#fff6dc"],
          requires: [{ item: "salt", qty: 1 }],
          gives: [{ item: "fish", qty: 2 }],
          maxStock: 1,
          greeting: "Kapal garam belum tiba! Biasanya 1 Ikan, tapi hari ini kuberi 2 Ikan Segar untuk 1 takar Garam."
        },
        {
          id: "lela",
          name: "Lela · Kain",
          role: "Pedagang Kain Pesisir",
          sprite: "bela",
          awning: ["#8a3622", "#f4d263"],
          requires: [{ item: "fish", qty: 2 }],
          gives: [{ item: "cloth", qty: 1 }],
          maxStock: 1,
          greeting: "Punya 2 Ikan Segar? Bawa kemari! Aku tukar langsung dengan 1 gulung Kain Polos."
        },
        {
          id: "rahim",
          name: "Rahim · Kayu",
          role: "Penjual Kayu",
          sprite: "woodcutter",
          awning: ["#478342", "#c68b52"],
          requires: [{ item: "salt", qty: 1 }],
          gives: [{ item: "firewood", qty: 1 }],
          maxStock: 1,
          greeting: "Kalau perlu Kayu Bakar, aku bisa tukar dengan 1 Garam. Tapi apakah misimu butuh kayu?"
        }
      ],
      hints: [
        "Petunjuk Ringan: Kamu hanya punya 2 giliran. Hindari menukar barang yang tidak diminta Lela.",
        "Petunjuk Strategi: Manfaatkan penawaran langka Yusuf (1 Garam -> 2 Ikan), lalu bawa kedua ikan ke Lela.",
        "Solusi Lengkap: (1) Tukar 1 Garam -> 2 Ikan Segar di Yusuf. (2) Tukar 2 Ikan Segar -> 1 Kain Polos di Lela. Kamu selesai dalam 2 giliran dengan 1 Garam tersisa!"
      ],
      lesson: "Saat distribusi terganggu dan stok komoditas menipis, barang yang kamu miliki bisa memiliki daya tawar lebih tinggi—asalkan kamu menukarnya ke pihak yang tepat.",
      quest: {
        title: "Analisis Gangguan Pasokan",
        prompt: "Mengapa Yusuf bersedia memberikan 2 Ikan Segar untuk 1 Garam pada misi ini?",
        choices: [
          "Karena kapal garam terlambat sehingga pasokan garam menipis sementara kebutuhan Yusuf tetap ada",
          "Karena ikan segar tidak laku dimakan warga desa",
          "Karena Yusuf ingin membuka toko kayu bakar"
        ],
        answer: 0,
        why: "Keterlambatan kapal mengurangi pasokan garam. Kebutuhan Yusuf yang mendesak membuat nilai tukar garam meningkat.",
        journalId: "salt"
      }
    },
    {
      id: 5,
      chapter: "Bab 5 · Gelar Karya",
      title: "Pasar Hidup: Gelar Karya",
      topic: "Pasokan berubah & strategi",
      region: "festival",
      allowWeatherToggle: false,
      weather: "sunny",
      maxTurns: 3,
      rewardLabel: "Lencana Gelar Karya",
      targetItem: "cloth",
      targetQty: 2,
      startingInventory: { salt: 2 },
      storyIntro: "Hari Gelar Karya tiba! Warga butuh 2 gulung Kain Polos dalam 3 giliran. Kapal pembawa garam akan berlabuh tepat SETELAH transaksi pertamamu, mengubah harga tukar pasar!",
      storyEnding: "Dua gulung Kain Polos tiba tepat waktu di Balai Desa! Kamu mengerti kapan harus bertindak sebelum pasar berubah dan kapan harus menyimpan modal.",
      marketCondition: {
        title: "Pasar Dinamis: Kapal Garam Akan Tiba",
        badge: "Perubahan Giliran 2",
        reason: "Saat ini garam masih langka (Ilham: 1 Garam -> 2 Ikan). Setelah transaksi ke-1, kapal berlabuh: tawaran Ilham turun menjadi 1 Ikan, dan lapak Suri terbuka (1 Garam -> 1 Kain)!",
        comparison: {
          title: "Efek Kedatangan Kapal (Setelah Giliran 1)",
          normal: "Sebelum kapal: Ilham 1 Garam -> 2 Ikan · Suri Tutup",
          current: "Setelah kapal: Ilham 1 Garam -> 1 Ikan · Suri Buka (1 Garam -> 1 Kain)"
        }
      },
      rumors: [
        "Segera manfaatkan penawaran 2 Ikan dari Ilham pada giliran ke-1 sebelum kapal garam tiba!",
        "Setelah kapal tiba, Ilham hanya memberi 1 Ikan per Garam karena pasokan garam sudah pulih.",
        "Simpan 1 takar Garam terakhir untuk ditukar di lapak cadangan Suri setelah kapal berlabuh."
      ],
      events: [
        {
          triggerAfterTurn: 1,
          title: "Kapal Pembawa Garam Berlabuh!",
          message: "Pasokan garam kembali pulih! Ilham kini hanya menukar 1 Garam -> 1 Ikan Segar, sedangkan Suri membuka lapak Kain Cadangan.",
          shipDocked: true,
          merchantUpdates: [
            {
              id: "ilham",
              gives: [{ item: "fish", qty: 1 }],
              greeting: "Kapal sudah berlabuh! Garam kembali melimpah, jadi sekarang 1 Garam hanya kutukar dengan 1 Ikan Segar."
            }
          ]
        }
      ],
      merchants: [
        {
          id: "ilham",
          name: "Ilham · Nelayan",
          role: "Nelayan Pasar Hidup",
          sprite: "fisherman",
          awning: ["#2a7b9b", "#fff6dc"],
          requires: [{ item: "salt", qty: 1 }],
          gives: [{ item: "fish", qty: 2 }],
          maxStock: 2,
          greeting: "Kapal belum datang! Kalau tukar 1 Garam sekarang, aku beri 2 Ikan Segar."
        },
        {
          id: "amina",
          name: "Amina · Kain",
          role: "Pedagang Kain Gelar Karya",
          sprite: "ina",
          awning: ["#8a3622", "#f7edd4"],
          requires: [{ item: "fish", qty: 2 }],
          gives: [{ item: "cloth", qty: 1 }],
          maxStock: 1,
          greeting: "Bawa 2 Ikan Segar kemari, akan kutukar dengan 1 gulung Kain Polos!"
        },
        {
          id: "suri",
          name: "Suri · Panitia",
          role: "Pengelola Gelar Karya",
          sprite: "bela",
          awning: ["#d39a2b", "#fff6dc"],
          opensAtTurn: 1,
          requires: [{ item: "salt", qty: 1 }],
          gives: [{ item: "cloth", qty: 1 }],
          maxStock: 1,
          lockedGreeting: "Tunggu kapal tiba setelah giliran ke-1; aku akan membuka kain cadangan jika kamu masih menyimpan 1 Garam!",
          greeting: "Kapal sudah tiba! Kalau kamu masih menyimpan 1 Garam untuk dapur gelar karya, tukar dengan Kain Polos cadanganku."
        }
      ],
      hints: [
        "Petunjuk Ringan: Perhatikan bahwa tawaran Ilham akan turun menjadi 1 Ikan setelah giliran ke-1!",
        "Petunjuk Strategi: Ambil 2 Ikan dari Ilham di giliran pertama, tukar ke Amina, lalu simpan 1 Garam untuk Suri.",
        "Solusi Lengkap: (1) Giliran 1: Ilham (1 Garam -> 2 Ikan). Kapal tiba! (2) Amina (2 Ikan -> 1 Kain). (3) Suri (1 Garam tersisa -> 1 Kain). Total 2 Kain!"
      ],
      lesson: "Ketika pasokan barang bertambah di pasar, daya tawar barang tersebut menurun. Membaca momentum event dan menyisakan modal membuka peluang transaksi terbaik.",
      quest: {
        title: "Strategi Menghadapi Pasokan Pulih",
        prompt: "Mengapa Raka menyisakan 1 takar Garam untuk ditukar setelah kapal tiba?",
        choices: [
          "Karena nilai tukar garam di lapak Ilham turun, sedangkan Garam dibutuhkan untuk menukar Kain cadangan dari Suri",
          "Karena Garam hanya bisa dipakai untuk membeli guci keramik",
          "Karena Amina juga meminta Garam di giliran kedua"
        ],
        answer: 0,
        why: "Menyimpan 1 Garam memungkinkan Raka memanfaatkan terbukanya lapak Suri begitu kapal berlabuh.",
        journalId: "karawo"
      }
    },
    {
      id: 6,
      chapter: "Bab 6 · Siang Terik",
      title: "Dermaga Panas & Ikan Segar",
      topic: "Barang mudah rusak & urutan waktu",
      region: "harbor_hot",
      allowWeatherToggle: false,
      weather: "sunny",
      maxTurns: 3,
      rewardLabel: "Lencana Ketepatan Waktu",
      targetItem: "clove",
      targetQty: 1,
      startingInventory: { salt: 1, cloth: 1 },
      storyIntro: "Matahari terik menyengat dermaga! Kamu perlu 1 Bubuk Cengkih dalam 3 giliran. Awas: Ikan Segar kini MUDAH RUSAK dan hanya bertahan untuk 1 giliran berikutnya setelah diperoleh!",
      storyEnding: "Bubuk Cengkih beraroma tajam berhasil diraih sebelum ikan sempat membusuk! Pengaturan urutan waktu membuat barang mudah rusak tetap bernilai.",
      marketCondition: {
        title: "Panas Terik: Barang Mudah Rusak",
        badge: "Ikan Bertahan 1 Giliran",
        reason: "Ikan Segar yang diperoleh harus segera ditukar pada giliran berikutnya. Jika dibiarkan di tas melewati akhir giliran kedua sejak diperoleh, ikan membusuk dan hilang!",
        comparison: null
      },
      rumors: [
        "Peramu Rempah meminta 1 Ikan Segar dan 1 Kayu Bakar sekaligus untuk 1 Bubuk Cengkih.",
        "Jika kamu mengambil Ikan Segar di giliran 1 lalu Kayu Bakar di giliran 2, ikanmu akan rusak sebelum giliran 3!",
        "Ambil barang tahan lama (Kayu Bakar) lebih dulu, barulah ambil Ikan Segar tepat sebelum bertemu Peramu Rempah."
      ],
      events: [],
      merchants: [
        {
          id: "fisherman_hot",
          name: "Nelayan Pesisir",
          role: "Pemasok Ikan Segar",
          sprite: "fisherman",
          awning: ["#2a7b9b", "#fff6dc"],
          requires: [{ item: "salt", qty: 1 }],
          gives: [{ item: "fish", qty: 1 }],
          maxStock: 1,
          greeting: "Cuaca panas sekali! Jika ambil 1 Ikan Segar dariku, pastikan langsung ditukar pada giliran berikutnya ya."
        },
        {
          id: "wood_hot",
          name: "Penjual Kayu",
          role: "Penjual Kayu Tahan Lama",
          sprite: "woodcutter",
          awning: ["#478342", "#f2cb57"],
          requires: [{ item: "cloth", qty: 1 }],
          gives: [{ item: "firewood", qty: 1 }],
          maxStock: 1,
          greeting: "Kayu Bakar tidak akan membusuk terkena panas! Tukar 1 Kain Polosmu dengan 1 Kayu Bakar."
        },
        {
          id: "spice_maker",
          name: "Peramu Rempah",
          role: "Pengolah Cengkih",
          sprite: "ina",
          awning: ["#8a3622", "#f4d263"],
          requires: [{ item: "fish", qty: 1 }, { item: "firewood", qty: 1 }],
          gives: [{ item: "clove", qty: 1 }],
          maxStock: 1,
          greeting: "Aku butuh 1 Ikan Segar yang belum rusak dan 1 Kayu Bakar untuk asap pengeringan—kuberi 1 Bubuk Cengkih."
        }
      ],
      hints: [
        "Petunjuk Ringan: Kayu Bakar tahan lama, sedangkan Ikan Segar membusuk jika disimpan lebih dari 1 giliran.",
        "Petunjuk Strategi: Tukarkan Kain Polos menjadi Kayu Bakar di giliran ke-1, baru ambil Ikan Segar di giliran ke-2.",
        "Solusi Lengkap: (1) Penjual Kayu (1 Kain Polos -> 1 Kayu Bakar). (2) Nelayan (1 Garam -> 1 Ikan Segar). (3) Peramu Rempah (1 Ikan Segar + 1 Kayu Bakar -> 1 Bubuk Cengkih)."
      ],
      lesson: "Barang mudah rusak (perishable goods) menuntut manajemen waktu dan urutan transaksi: siapkan bahan tahan lama lebih dulu sebelum mengambil komoditas cepat rusak.",
      quest: {
        title: "Mengelola Barang Mudah Rusak",
        prompt: "Mengapa urutan 'ambil Kayu Bakar dulu, baru Ikan Segar' berhasil menyelamatkan transaksi?",
        choices: [
          "Karena Kayu Bakar tahan lama, sehingga Ikan Segar bisa langsung ditukar pada giliran berikutnya sebelum membusuk",
          "Karena Kayu Bakar mengubah Ikan Segar menjadi Garam",
          "Karena Peramu Rempah tidak peduli apakah ikan sudah rusak"
        ],
        answer: 0,
        why: "Menunda pengambilan barang mudah rusak hingga sesaat sebelum dipakai mencegah hilangnya nilai akibat pembusukan.",
        journalId: "fish"
      }
    },
    {
      id: 7,
      chapter: "Bab 7 · Benteng Otanaha",
      title: "Bandar Dagang Otanaha",
      topic: "Strategi gabungan Nusantara",
      region: "otanaha",
      allowWeatherToggle: false,
      weather: "sunny",
      maxTurns: 5,
      rewardLabel: "Mahkota Saudagar",
      targetItem: "karawo",
      targetQty: 1,
      startingInventory: { pepper: 2, salt: 1 },
      storyIntro: "Ujian terakhir di kawasan perbukitan Benteng Otanaha! Gabungkan seluruh keahlianmu: kelangkaan, kedatangan kapal dagang setelah giliran ke-2, dan menghindari tawaran yang memboroskan modal.",
      storyEnding: "Luar biasa! Kain Karawo pusaka dari Bandar Otanaha kini lengkap. Kamu telah menuntaskan seluruh Jejak Barter Nusantara!",
      marketCondition: {
        title: "Bandar Gabungan Otanaha",
        badge: "Kapal Tiba Giliran 3",
        reason: "Garam langka di Danau Limboto (Yusuf: 1 Garam -> 2 Ikan). Saudagar Kapal Sani baru membuka lapak setelah transaksi ke-2 (awal giliran ke-3) dan menawarkan Guci Keramik!",
        comparison: null
      },
      rumors: [
        "Penenun Otanaha membutuhkan 1 Kain Polos dan 1 Guci Keramik untuk menghasilkan 1 Kain Karawo.",
        "Saudagar Kapal baru berlabuh setelah transaksi ke-2, meminta 1 Kain Polos dan 2 Ikan Segar untuk Guci Keramik.",
        "Rahim menawarkan Kayu Bakar untuk Lada—jika kamu mengambilnya, Lada tidak akan cukup untuk 2 gulung Kain Polos!"
      ],
      events: [
        {
          triggerAfterTurn: 2,
          title: "Kapal Niaga Otanaha Tiba!",
          message: "Saudagar Kapal kini membuka lapak di tepi bandar! Tukar 1 Kain Polos + 2 Ikan Segar untuk memperoleh Guci Keramik.",
          shipDocked: true
        }
      ],
      merchants: [
        {
          id: "bela_otanaha",
          name: "Bela · Kain",
          role: "Penenun Kaki Bukit",
          sprite: "bela",
          awning: ["#2a7b9b", "#fff6dc"],
          requires: [{ item: "pepper", qty: 1 }],
          gives: [{ item: "cloth", qty: 1 }],
          maxStock: 2,
          greeting: "Lada selalu berharga di bandar ini. Aku punya 2 gulung Kain Polos—masing-masing untuk 1 Lada."
        },
        {
          id: "yusuf_otanaha",
          name: "Yusuf · Danau",
          role: "Nelayan Tepi Danau",
          sprite: "fisherman",
          awning: ["#1b5673", "#8ad4df"],
          requires: [{ item: "salt", qty: 1 }],
          gives: [{ item: "fish", qty: 2 }],
          maxStock: 1,
          greeting: "Garam sulit sampai ke perbukitan! Untuk 1 Garam, kuberi 2 Ikan Segar sekaligus."
        },
        {
          id: "sani_otanaha",
          name: "Sani · Kapal",
          role: "Saudagar Kapal Niaga",
          sprite: "sani",
          awning: ["#5d6a75", "#f4d263"],
          opensAtTurn: 2,
          requires: [{ item: "cloth", qty: 1 }, { item: "fish", qty: 2 }],
          gives: [{ item: "jar", qty: 1 }],
          maxStock: 1,
          lockedGreeting: "Kapalku baru akan tiba setelah transaksi ke-2. Siapkan 1 Kain Polos dan 2 Ikan Segar!",
          greeting: "Tepat waktu! Tukar 1 Kain Polos dan 2 Ikan Segar ini dengan 1 Guci Keramik pilihan."
        },
        {
          id: "ina_otanaha",
          name: "Ina · Otanaha",
          role: "Empu Karawo Otanaha",
          sprite: "ina",
          awning: ["#8a3622", "#f2cb57"],
          requires: [{ item: "cloth", qty: 1 }, { item: "jar", qty: 1 }],
          gives: [{ item: "karawo", qty: 1 }],
          maxStock: 1,
          greeting: "Aku butuh 1 Kain Polos untuk disulam dan 1 Guci Keramik untuk menyimpan pewarna alami. Imbalannya 1 Kain Karawo!"
        },
        {
          id: "rahim_otanaha",
          name: "Rahim · Kayu",
          role: "Penjual Kayu Bukit",
          sprite: "woodcutter",
          awning: ["#478342", "#c68b52"],
          requires: [{ item: "pepper", qty: 1 }],
          gives: [{ item: "firewood", qty: 2 }],
          maxStock: 1,
          greeting: "Kayu Bakar berkualitas tinggi, 2 ikat untuk 1 Lada! Tapi cek dulu apakah misimu membutuhkan kayu."
        }
      ],
      hints: [
        "Petunjuk Ringan: Kamu butuh 2 gulung Kain Polos total (1 untuk Saudagar Kapal, 1 untuk Ina). Jangan habiskan Lada pada Kayu Bakar!",
        "Petunjuk Strategi: Tukar 1 Lada->Kain dan 1 Garam->2 Ikan pada dua giliran awal agar saat Sani tiba di giliran 3 kamu siap menukar Guci.",
        "Solusi Lengkap: (1) Bela: 1 Lada->1 Kain. (2) Yusuf: 1 Garam->2 Ikan. (3) Sani: 1 Kain+2 Ikan->1 Guci. (4) Bela: 1 Lada->1 Kain. (5) Ina: 1 Kain+1 Guci->1 Kain Karawo."
      ],
      lesson: "Strategi dagang terbaik memadukan pembacaan kelangkaan, kesiapan menyambut event terbatas, dan ketegasan menolak tawaran yang mengalihkan modal utama.",
      quest: {
        title: "Jejak Sejarah Kawasan Otanaha",
        prompt: "Mengapa kawasan Benteng Otanaha disebut strategis dalam catatan sejarah dan perdagangan lokal?",
        choices: [
          "Berada di atas bukit yang menghadap Danau Limboto dengan tiga benteng pengawasan (Otanaha, Otahiya, Ulupahu)",
          "Merupakan pelabuhan laut dalam di tengah Samudra Pasifik",
          "Merupakan pabrik logam modern abad ke-21"
        ],
        answer: 0,
        why: "Kawasan Otanaha terdiri atas tiga benteng di bukit yang menghadap Danau Limboto sebagai simpul pengawasan wilayah.",
        journalId: "otanaha"
      }
    }
  ];

  global.AMData = {
    ITEMS: ITEMS,
    WEATHER_TYPES: WEATHER_TYPES,
    PROLOGUE_LINES: PROLOGUE_LINES,
    EPILOGUE_LINES: EPILOGUE_LINES,
    JOURNAL_ENTRIES: JOURNAL_ENTRIES,
    VILLAGE_BUILDINGS: VILLAGE_BUILDINGS,
    ACHIEVEMENTS: ACHIEVEMENTS,
    LEVELS: LEVELS
  };
})(window);
