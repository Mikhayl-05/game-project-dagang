# ANCIENT MERCHANT: JEJAK BARTER NUSANTARA
## Full Game Design Document (GDD) & Rencana Implementasi
**Versi:** 1.0  
**Tanggal:** 22 November 2026  
**Status:** Dokumen perencanaan — siap dijadikan dasar prototipe  
**Genre:** Puzzle strategi berbasis giliran, simulasi barter, edukasi sejarah dan ekonomi  
**Platform sasaran:** Web/Android (rilis awal berbasis web lebih disarankan)  
**Target pemain:** Pelajar dan pemain kasual; materi dapat disesuaikan untuk usia 10+  

---

# 0. Ringkasan Eksekutif

**Ancient Merchant: Jejak Barter Nusantara** adalah game edukasi 2D tentang seorang pedagang yang menjelajahi pasar-pasar di kepulauan Nusantara. Pemain menyelesaikan misi dengan menukar barang, membaca kebutuhan pedagang, mengelola persediaan, dan beradaptasi terhadap perubahan kondisi pasar.

Game ini tidak menggunakan uang sebagai mekanik utama. Nilai barang muncul dari kebutuhan dan ketersediaannya. Pemain belajar bahwa barang yang melimpah belum tentu bernilai tinggi, sedangkan barang yang langka atau sedang dibutuhkan bisa menjadi sangat berharga.

### Pilar utama
1. **Barter yang mudah dipahami:** pemain melihat barang yang dimiliki, barang yang diminta, dan barang yang akan diterima.
2. **Puzzle yang adil:** setiap level memiliki solusi yang masuk akal dan petunjuk yang cukup.
3. **Ekonomi melalui pengalaman:** kelangkaan, penawaran, permintaan, biaya peluang, dan barang mudah rusak ditunjukkan melalui permainan.
4. **Sejarah yang bertanggung jawab:** komoditas, tempat, dan jalur perdagangan diperkenalkan dengan keterangan singkat serta sumber yang dapat diverifikasi.
5. **Proyek yang realistis:** versi pertama menggunakan ilustrasi 2D, antarmuka sederhana, dan sistem transaksi berbasis data.

### Keputusan desain penting
- Game awal dibuat sebagai **single-player**, tanpa akun dan tanpa koneksi internet wajib.
- Mode utama berupa level buatan tangan, bukan dunia terbuka.
- Cuaca dan event acak tidak boleh membuat level mustahil diselesaikan.
- Fitur tawar-menawar bersifat opsional dan tidak boleh menjadi satu-satunya cara menyelesaikan level.
- Semua transaksi memiliki pratinjau sebelum dikonfirmasi.
- Versi pertama memprioritaskan sistem barter, inventaris, level, jurnal, dan penyimpanan progres. Fitur lanjutan ditambahkan setelah prototipe teruji.

---

# 1. Visi, Misi, dan Identitas Produk

## 1.1 Visi
Menghadirkan pengalaman belajar ekonomi dan sejarah perdagangan Nusantara melalui teka-teki barter yang menyenangkan, mudah dimainkan, dan memiliki nilai edukasi yang dapat dipertanggungjawabkan.

## 1.2 Misi
- Membuat konsep ekonomi abstrak menjadi keputusan nyata di dalam permainan.
- Memperkenalkan komoditas perdagangan Nusantara seperti rempah, hasil hutan, hasil laut, kain, dan bahan pangan.
- Melatih pemain menyusun urutan transaksi dan memperkirakan akibat keputusan.
- Menyediakan materi singkat yang dapat digunakan sebagai bahan diskusi kelas.

## 1.3 Elevator pitch
“Bayangkan sebuah game puzzle ketika kamu tidak bisa membeli barang dengan uang. Untuk mendapatkan satu guci keramik, kamu harus memahami apa yang dibutuhkan nelayan, petani, penenun, dan pedagang asing. Setiap barang memiliki nilai yang berubah sesuai kondisi pasar. Itulah Ancient Merchant.”

## 1.4 Unique Selling Point (USP)
- Barter berantai sebagai inti puzzle.
- Kondisi pasar berubah karena musim, cuaca, dan ketersediaan barang.
- Jurnal komoditas dengan konteks sejarah Nusantara.
- Perkembangan desa yang memberi tujuan jangka panjang.
- Materi ekonomi dipelajari lewat keputusan, bukan sekadar kuis definisi.

## 1.5 Batasan ruang lingkup
Game ini adalah **simulasi edukatif**, bukan rekonstruksi sejarah yang sepenuhnya akurat. Rasio barter dalam level dibuat untuk kebutuhan puzzle. Rasio tersebut tidak boleh disajikan sebagai harga atau praktik historis yang benar-benar terjadi, kecuali didukung sumber sejarah yang jelas.

---

# 2. Target Pemain dan Pengalaman yang Diharapkan

## 2.1 Target pemain
- Pelajar SMP dan SMA/MA.
- Pemain kasual yang menyukai puzzle dan strategi ringan.
- Guru yang ingin menggunakan game sebagai pemantik diskusi ekonomi atau sejarah.

## 2.2 Pengalaman yang ingin dibangun
Pemain diharapkan merasa:
- **Paham:** mengerti tujuan level dalam waktu singkat.
- **Tertantang:** perlu merencanakan beberapa transaksi ke depan.
- **Pintar:** berhasil menemukan rantai barter yang efisien.
- **Penasaran:** ingin membuka komoditas dan wilayah baru.
- **Belajar:** dapat menjelaskan alasan suatu barang menjadi langka atau bernilai.

## 2.3 Prinsip aksesibilitas
- Teks utama menggunakan Bahasa Indonesia sederhana.
- Ikon barang selalu disertai nama; jangan mengandalkan warna saja.
- Ukuran tombol cukup besar untuk layar sentuh.
- Informasi penting tidak hanya dibedakan dengan warna.
- Sediakan pengaturan suara, animasi, dan kecepatan teks.
- Hindari batas waktu real-time pada mode utama; gunakan jumlah giliran agar pemain bisa berpikir.

---

# 3. Dunia, Cerita, dan Struktur Narasi

## 3.1 Premis cerita
Pemain menjadi **Raka**, seorang pedagang muda yang membantu membangun kembali jaringan perdagangan di beberapa kawasan kepulauan. Perjalanan dimulai di sebuah desa pesisir. Kepala desa memberi misi untuk memperoleh barang tertentu, sementara para pedagang memiliki kebutuhan dan persediaan masing-masing.

Seiring kemajuan permainan, pemain mengunjungi pasar desa, pelabuhan, lembah pertanian, kawasan penghasil rempah, dan bandar perdagangan. Setiap tempat memperkenalkan komoditas serta tantangan ekonomi baru.

> Catatan produksi: nama tokoh dan desa dapat diganti. Jika menggunakan nama tempat historis nyata, deskripsi, periode, dan komoditasnya harus ditinjau berdasarkan sumber tepercaya.

## 3.2 Nada cerita
- Hangat, penuh rasa ingin tahu, dan petualangan.
- Tidak terlalu serius atau penuh dialog panjang.
- Humor ringan boleh digunakan, tetapi tidak merendahkan budaya tertentu.
- Pedagang asing digambarkan sebagai individu dengan kebutuhan dan latar berbeda, bukan stereotip kelompok.

## 3.3 Struktur bab
| Bab | Kawasan tematik | Fokus pembelajaran |
|---|---|---|
| 1 | Desa Pesisir | Dasar barter dan inventaris |
| 2 | Lembah Pertanian | Kelangkaan dan kebutuhan |
| 3 | Pasar Kerajinan | Produksi dan rantai pasok |
| 4 | Pelabuhan Rempah | Perdagangan antardaerah |
| 5 | Bandar Internasional | Perubahan permintaan dan negosiasi |
| 6 | Kota Perdagangan | Strategi ekonomi gabungan |

---

# 4. Core Gameplay

## 4.1 Siklus utama permainan
1. **Briefing:** pemain membaca misi, modal awal, batas giliran, kondisi pasar, dan rumor.
2. **Observasi:** pemain memeriksa pedagang, persediaan, kebutuhan, dan penawaran.
3. **Perencanaan:** pemain menentukan urutan transaksi.
4. **Barter:** pemain memilih barang yang diserahkan dan barang yang diterima.
5. **Perubahan giliran:** efek barang mudah rusak, event, atau perubahan pasar diterapkan sesuai aturan level.
6. **Evaluasi:** sistem memeriksa apakah target tercapai dan menghitung skor.
7. **Hadiah:** pemain memperoleh bintang, membuka entri jurnal, dan menerima bahan pembangunan desa.

## 4.2 Istilah inti
- **Inventaris:** barang yang sedang dimiliki pemain.
- **Penawaran (supply):** barang yang bersedia diberikan pedagang.
- **Permintaan (demand):** barang yang diminta pedagang.
- **Rasio barter:** jumlah barang yang harus diserahkan untuk memperoleh barang lain.
- **Giliran:** satu kesempatan transaksi atau tindakan yang ditentukan aturan level.
- **Kelangkaan:** kondisi ketika jumlah barang yang tersedia sedikit dibanding kebutuhan.
- **Barang mudah rusak:** barang yang memiliki masa simpan terbatas.
- **Rumor:** petunjuk naratif tentang keadaan pasar; rumor dapat benar, sebagian benar, atau tidak lengkap.

## 4.3 Aturan giliran
Untuk versi pertama, gunakan aturan yang konsisten:
- Satu transaksi yang berhasil menghabiskan **1 giliran**.
- Membuka profil pedagang, membaca jurnal, dan melihat inventaris tidak menghabiskan giliran.
- Transaksi yang tidak memenuhi syarat tidak menghabiskan giliran.
- Tawar-menawar yang gagal tetap menghabiskan 1 giliran hanya jika pemain telah menekan konfirmasi.
- Efek pembusukan dihitung setelah transaksi berhasil dan giliran berakhir.
- Event yang dijadwalkan pada giliran tertentu muncul setelah transaksi yang mengakhiri giliran tersebut.

Aturan dapat diubah per mode, tetapi harus dijelaskan sebelum level dimulai.

## 4.4 Kondisi menang
Pemain menang apabila:
- Barang target dan jumlah target terpenuhi.
- Syarat tambahan level, jika ada, terpenuhi atau dinyatakan opsional.
- Level tidak memiliki prasyarat tersembunyi.

## 4.5 Kondisi gagal
Pemain gagal apabila:
- Giliran habis sebelum target terpenuhi.
- Barang wajib untuk solusi hilang akibat pembusukan atau keputusan yang tidak dapat dipulihkan.
- Kondisi khusus level gagal dipenuhi.

**Prinsip fairness:** level yang menggunakan barang mudah rusak harus memberi tahu masa simpannya dan menyediakan solusi yang dapat ditemukan dari informasi yang tersedia.

## 4.6 Bantuan pemain
Tiga tingkat bantuan:
1. **Petunjuk ringan:** mengarahkan perhatian pada pedagang atau komoditas tertentu.
2. **Petunjuk strategi:** menunjukkan urutan awal, tanpa langsung memberi semua transaksi.
3. **Solusi lengkap:** memperlihatkan rantai barter. Penggunaan solusi dapat mengurangi bonus skor, tetapi tidak menghalangi progres.

---

# 5. Sistem Barter dan Ekonomi

## 5.1 Sistem transaksi dasar
Setiap pedagang memiliki:
- Identitas pedagang.
- Nama dan deskripsi.
- Barang yang diminta.
- Jumlah barang yang diminta.
- Barang yang ditawarkan.
- Jumlah barang yang ditawarkan.
- Stok transaksi.
- Kondisi khusus, jika ada.

Contoh:
- Pedagang: Nelayan
- Meminta: 1 Garam
- Menawarkan: 1 Ikan Segar
- Stok transaksi: 1 kali

Jika pemain memiliki setidaknya 1 Garam dan nelayan masih memiliki stok, transaksi dapat dilakukan.

## 5.2 Validasi transaksi
Sebelum barter:
1. Pastikan pedagang tersedia.
2. Pastikan stok transaksi masih ada.
3. Pastikan inventaris pemain mencukupi.
4. Hitung inventaris setelah transaksi.
5. Pastikan tidak ada nilai inventaris negatif.
6. Tampilkan pratinjau.
7. Setelah pemain mengonfirmasi, jalankan transaksi secara atomik: kurangi barang yang diserahkan, tambahkan barang yang diterima, kurangi stok pedagang, dan gunakan giliran.

Transaksi harus **atomik**: jangan sampai barang pemain berkurang jika proses penambahan barang gagal.

## 5.3 Supply dan demand
Pada versi pertama, perubahan nilai ekonomi direpresentasikan melalui rasio barter yang telah ditentukan per level. Ini lebih mudah dipahami dan diseimbangkan daripada simulasi pasar penuh.

Contoh:
- Kondisi normal: 1 kendi air ditukar dengan 1 beras.
- Kemarau: 1 kendi air dapat ditukar dengan 2 beras.
- Panen raya: beras melimpah sehingga pedagang mungkin meminta lebih banyak barang untuk menukarnya.

Jangan menyebut perubahan rasio tersebut sebagai inflasi secara otomatis. **Inflasi** adalah kenaikan tingkat harga secara umum dalam suatu perekonomian; perubahan nilai satu barang karena kelangkaan lebih tepat dijelaskan sebagai perubahan harga relatif atau perubahan daya tawar barang.

## 5.4 Kelangkaan
Kelangkaan dapat dipicu oleh:
- Cuaca atau musim.
- Gangguan distribusi.
- Stok pedagang yang terbatas.
- Permintaan khusus dari warga.
- Event cerita.

Sediakan panel kondisi pasar yang menjelaskan sebab dan akibat, misalnya:
“Musim kemarau membuat persediaan air bersih berkurang. Warga membutuhkan air lebih banyak, sehingga air menjadi barang yang sangat dicari.”

## 5.5 Biaya peluang
Pada level lanjutan, pemain mungkin memiliki satu barang yang dapat digunakan untuk dua transaksi berbeda. Memilih salah satunya berarti kehilangan kesempatan menggunakan barang tersebut untuk pilihan lain.

Jurnal pembelajaran dapat menjelaskan:
“Biaya peluang adalah pilihan terbaik yang harus dilepaskan ketika kita memilih pilihan lain.”

## 5.6 Barang mudah rusak
Setiap barang yang mudah rusak memiliki:
- `shelf_life_turns`: jumlah giliran barang dapat bertahan.
- `freshness_remaining`: sisa giliran sebelum rusak.
- aturan kapan penghitung berkurang.

Rekomendasi aturan sederhana:
- Barang yang baru diperoleh mulai menghitung masa simpan setelah giliran berikutnya.
- Setiap akhir giliran, kurangi masa simpan semua barang mudah rusak yang sudah dimiliki.
- Jika masa simpan mencapai nol, barang rusak dan dihapus dari inventaris.
- Tampilkan peringatan sebelum transaksi yang berpotensi membuat barang rusak.

Untuk mencegah kebingungan, tampilkan ikon jam pasir dan teks seperti “bertahan 2 giliran lagi”.

## 5.7 Tawar-menawar
Mini-game tawar-menawar bukan sistem refleks yang menghukum pemain secara berlebihan.

**Alur:**
1. Pemain memilih tombol “Tawar”.
2. Pedagang menampilkan rentang penawaran yang mungkin.
3. Indikator bergerak pada bilah sederhana.
4. Pemain menekan tombol untuk menghentikannya.
5. Hasil ditentukan berdasarkan zona hasil.

Contoh hasil:
- Zona tepat: pedagang menerima syarat barter yang lebih ringan.
- Zona cukup: syarat sedikit lebih baik.
- Zona meleset: tawaran ditolak; pemain dapat memilih transaksi normal jika masih memungkinkan.

Batasan:
- Tidak ada barang yang otomatis hilang hanya karena pemain mencoba melihat mini-game.
- Tampilkan konsekuensi sebelum pemain mengonfirmasi.
- Sediakan opsi aksesibilitas “negosiasi tanpa timing” untuk pemain yang kesulitan dengan permainan refleks.
- Tawar-menawar tidak boleh menjadi satu-satunya jalan untuk menyelesaikan level wajib.

## 5.8 Event pedagang keliling
Pedagang keliling dapat muncul pada giliran tertentu dan hanya tersedia selama beberapa giliran.

Data event:
- Waktu kemunculan.
- Durasi.
- Lokasi/karakter.
- Barang yang ditawarkan.
- Syarat barter.
- Apakah event wajib atau opsional.

Event harus diumumkan dengan jelas. Hindari event acak yang dapat membuat solusi level tidak mungkin.

---

# 6. Fitur Game

## 6.1 Fitur wajib versi pertama (MVP)
| Fitur | Fungsi | Prioritas |
|---|---|---|
| Menu utama | Mulai, lanjutkan, pengaturan | P0 |
| Tutorial | Mengajarkan transaksi dasar | P0 |
| Sistem level | Memuat misi dan aturan | P0 |
| Inventaris | Menampilkan jumlah barang | P0 |
| Pedagang | Menampilkan kebutuhan dan penawaran | P0 |
| Sistem barter | Validasi dan menjalankan transaksi | P0 |
| Kondisi menang/gagal | Menentukan hasil level | P0 |
| Simpan progres | Menyimpan level dan jurnal terbuka | P0 |
| Jurnal komoditas | Informasi barang dan pembelajaran | P0 |
| Audio dasar | Efek tombol dan transaksi | P1 |

## 6.2 Fitur lanjutan
| Fitur | Fungsi | Prioritas |
|---|---|---|
| Cuaca dan musim | Mengubah kondisi pasar | P1 |
| Rumor pasar | Memberi petunjuk | P1 |
| Barang mudah rusak | Menambah tekanan strategi | P1 |
| Tawar-menawar | Variasi transaksi | P2 |
| Pedagang misterius | Event terbatas | P2 |
| Bangun desa | Progres antarleval | P2 |
| Tantangan harian | Puzzle khusus | P3 |
| Papan peringkat | Kompetisi skor | P3 |

## 6.3 Merchant's Journal — Jurnal Pedagang
Jurnal berisi:
- Nama komoditas.
- Ilustrasi.
- Kategori.
- Asal atau kawasan yang berkaitan.
- Kegunaan umum.
- Fakta sejarah singkat.
- Konsep ekonomi yang terkait.
- Sumber bacaan.

Jurnal tidak boleh mengarang asal-usul komoditas. Jika informasi sejarah belum diverifikasi, gunakan label “informasi sementara” atau jangan tampilkan sebagai fakta.

## 6.4 Town Progression — Bangun Desa
Pemain mengumpulkan **Poin Kemajuan Desa (PKD)** dari penyelesaian level. PKD bukan mata uang barter di dalam level; ini hanya sumber daya progres meta-game.

Bangunan:
- **Gudang:** meningkatkan kapasitas inventaris awal pada level tertentu.
- **Dermaga:** membuka bab atau rute pelabuhan.
- **Pasar:** membuka informasi rumor tambahan.
- **Balai Pengetahuan:** membuka artikel jurnal tambahan.

Upgrade sebaiknya memberi variasi atau kenyamanan, bukan membuat level lama menjadi terlalu mudah.

---

# 7. Desain Level dan Kurikulum

## 7.1 Prinsip desain level
- Satu konsep baru diperkenalkan dalam satu level.
- Level awal memiliki solusi yang jelas dan sedikit pedagang.
- Level menengah menggabungkan dua atau tiga konsep.
- Level sulit membutuhkan perencanaan beberapa transaksi.
- Semua level diuji oleh pembuat dan pemain uji.
- Rasio barter dan stok ditulis dalam data, bukan ditanam langsung dalam kode.

## 7.2 Template spesifikasi level
Setiap level wajib memiliki:
1. ID dan nama.
2. Bab dan lokasi tematik.
3. Tujuan pembelajaran.
4. Cerita pembuka.
5. Kondisi pasar.
6. Inventaris awal.
7. Barang target.
8. Batas giliran.
9. Daftar pedagang.
10. Event dan rumor.
11. Solusi yang diharapkan.
12. Petunjuk.
13. Kondisi gagal.
14. Skor dan hadiah.
15. Catatan validasi sejarah.

## 7.3 Level contoh 1 — Pasar Desa Pesisir
**Tujuan:** memahami barter satu langkah dan barter berantai.  
**Cuaca:** cerah.  
**Modal awal:** 2 Garam.  
**Target:** 1 Pedang Besi.  
**Batas:** 3 transaksi.

Pedagang:
| Pedagang | Pemain menyerahkan | Pemain menerima |
|---|---|---|
| Nelayan | 1 Garam | 1 Ikan Segar |
| Penebang Kayu | 1 Garam | 1 Kayu Bakar |
| Pandai Besi | 1 Ikan Segar + 1 Kayu Bakar | 1 Pedang Besi |

**Solusi:**  
1. Tukar 1 Garam dengan Nelayan untuk memperoleh 1 Ikan Segar.  
2. Tukar 1 Garam dengan Penebang Kayu untuk memperoleh 1 Kayu Bakar.  
3. Tukar 1 Ikan Segar dan 1 Kayu Bakar dengan Pandai Besi untuk memperoleh Pedang Besi.

**Hasil belajar:** satu barang target dapat diperoleh melalui rangkaian pertukaran.  
**Catatan desain:** level ini memakai 3 transaksi, jadi batas 3 transaksi, bukan 4. Pedang besi adalah representasi item permainan, bukan klaim rasio barter historis.

## 7.4 Level contoh 2 — Kemarau di Lembah
**Tujuan:** memahami kelangkaan dan kebutuhan.  
**Kondisi:** kemarau; air bersih sangat dibutuhkan.  
**Modal:** 1 Kendi Air, 1 Kain Polos.  
**Target:** 1 Bubuk Cengkih.  
**Batas:** 3 transaksi.

Pedagang:
| Pedagang | Pemain menyerahkan | Pemain menerima |
|---|---|---|
| Warga Desa | 1 Kendi Air | 2 Beras |
| Pencari Kayu | 1 Kain Polos | 1 Kayu Bakar |
| Petani Rempah | 2 Beras + 1 Kayu Bakar | 1 Bubuk Cengkih |

**Solusi:** barter air untuk beras, kain untuk kayu, lalu tukar keduanya dengan bubuk cengkih.  
**Rumor:** “Persediaan air di lembah menipis; warga sangat membutuhkannya.”  
**Hasil belajar:** kelangkaan dan permintaan dapat mengubah nilai tukar relatif.

## 7.5 Level contoh 3 — Kapal dari Seberang
**Tujuan:** memahami perdagangan antardaerah dan event terbatas.  
**Modal:** 2 Lada.  
**Target:** 1 Guci Keramik.  
**Batas:** 3 transaksi.  
**Event:** pedagang kapal datang pada awal giliran kedua dan bertahan dua giliran.

Pedagang:
| Pedagang | Pemain menyerahkan | Pemain menerima |
|---|---|---|
| Penenun | 1 Lada | 1 Kain |
| Pedagang Kapal | 2 Kain | 1 Guci Keramik |

**Solusi:** tukar 2 Lada secara terpisah untuk memperoleh 2 Kain, lalu tukarkan 2 Kain dengan guci.  
**Catatan:** jika event datang pada giliran kedua, pemain harus diberi pemberitahuan sebelum kesempatan barter terakhir. Jangan membuat event muncul setelah jendela transaksinya berakhir.

## 7.6 Struktur progresi 20 level awal
| Level | Tema | Konsep baru |
|---|---|---|
| 1 | Pasar Pesisir | Barter dasar |
| 2 | Pasar Pesisir | Barter berantai |
| 3 | Kampung Nelayan | Stok terbatas |
| 4 | Lembah Pertanian | Kelangkaan |
| 5 | Lembah Pertanian | Permintaan |
| 6 | Kebun Rempah | Komoditas |
| 7 | Hutan Produksi | Barang alternatif |
| 8 | Pasar Kerajinan | Produksi |
| 9 | Pasar Kerajinan | Biaya peluang |
| 10 | Gudang Pelabuhan | Kapasitas inventaris |
| 11 | Dermaga | Event terbatas |
| 12 | Jalur Laut | Cuaca dan distribusi |
| 13 | Bandar Rempah | Permintaan antardaerah |
| 14 | Bandar Rempah | Rumor pasar |
| 15 | Pasar Musiman | Barang mudah rusak |
| 16 | Kota Pelabuhan | Negosiasi |
| 17 | Kota Pelabuhan | Kombinasi mekanik |
| 18 | Pusat Perdagangan | Rantai barter panjang |
| 19 | Pusat Perdagangan | Pilihan dengan konsekuensi |
| 20 | Festival Perdagangan | Ujian gabungan |

---

# 8. Sistem Skor dan Hadiah

## 8.1 Skor level
Skor dapat dihitung dari:
- Keberhasilan misi.
- Jumlah giliran yang tersisa.
- Penggunaan petunjuk.
- Bonus tantangan opsional.
- Barang yang tersisa, jika relevan.

Contoh bobot awal:
- Menyelesaikan misi: 60 poin.
- Setiap giliran tersisa: 5 poin, maksimal 20.
- Tanpa petunjuk: 10 poin.
- Tantangan opsional: 10 poin.

Maksimum awal 100 poin. Angka ini hanya rancangan awal dan perlu diuji.

## 8.2 Bintang
- 1 bintang: menyelesaikan level.
- 2 bintang: menyelesaikan level dengan skor minimal yang ditentukan.
- 3 bintang: memenuhi target efisiensi dan tantangan tambahan.

Jangan membuat tiga bintang wajib untuk membuka bab utama, agar pemain yang kesulitan tetap bisa melanjutkan.

## 8.3 Hadiah
- Jurnal komoditas terbuka.
- Poin Kemajuan Desa.
- Dekorasi pasar.
- Dialog cerita tambahan.
- Level bonus.

---

# 9. UI/UX dan Alur Layar

## 9.1 Daftar layar
1. Splash screen.
2. Menu utama.
3. Pilih bab.
4. Peta perjalanan.
5. Briefing level.
6. Area pasar.
7. Profil pedagang.
8. Konfirmasi barter.
9. Hasil transaksi.
10. Jurnal komoditas.
11. Hasil level.
12. Bangun desa.
13. Pengaturan.
14. Jeda permainan.

## 9.2 Layout layar pasar
**Header:**
- Nama level.
- Target barang.
- Sisa giliran.
- Ikon cuaca/kondisi pasar.
- Tombol jurnal dan jeda.

**Area tengah:**
- Latar pasar.
- Karakter pedagang.
- Indikator pedagang aktif.
- Rumor atau notifikasi event.

**Panel bawah:**
- Inventaris pemain.
- Jumlah barang.
- Indikator barang mudah rusak.
- Tombol transaksi.

## 9.3 Alur barter
1. Pemain memilih pedagang.
2. Panel penawaran terbuka.
3. Pemain melihat “Kamu berikan” dan “Kamu dapatkan”.
4. Sistem menampilkan apakah inventaris cukup.
5. Pemain menekan “Periksa barter”.
6. Dialog konfirmasi muncul.
7. Setelah konfirmasi, transaksi berjalan.
8. Inventaris dan stok diperbarui.
9. Notifikasi hasil ditampilkan.

## 9.4 Prinsip visual
- Palet: cokelat kayu, krem, biru laut, hijau daun, dan aksen emas.
- Gaya: ilustrasi 2D sederhana, bentuk jelas, siluet mudah dibedakan.
- Latar tidak boleh mengganggu keterbacaan kartu barang.
- Ikon barang harus konsisten dari tutorial sampai level akhir.
- Animasi singkat: barang berpindah, pedagang mengangguk, panel hasil muncul.

## 9.5 Arah seni
Referensi visual yang dapat dijadikan arahan:
- Pasar pesisir tradisional.
- Perahu layar dan dermaga.
- Gudang kayu dan kios.
- Kain tenun, keranjang, kendi, rempah, ikan, beras, kayu, keramik.

Hindari mencampur simbol budaya dari periode dan wilayah berbeda tanpa alasan naratif. Gunakan riset visual sebelum menggambarkan pakaian, bangunan, kapal, atau artefak tertentu sebagai representasi sejarah.

---

# 10. Arsitektur Teknis

## 10.1 Rekomendasi teknologi
Untuk tim pemula:
- **GDevelop atau Construct 3:** cocok jika ingin membuat prototipe dengan visual event system.
- **Godot:** cocok jika ingin kontrol lebih besar dan bersedia belajar scripting.
- **HTML/CSS/JavaScript:** cocok untuk game berbasis kartu dan antarmuka web sederhana.

**Rekomendasi implementasi:** mulai dengan GDevelop/Construct 3 untuk prototipe cepat, atau Godot jika proyek ditujukan untuk dikembangkan lebih jauh. Jangan mengerjakan Android dan web secara bersamaan sebelum versi inti stabil.

## 10.2 Arsitektur modul
Pisahkan sistem menjadi:
1. `GameManager` — status permainan dan perpindahan layar.
2. `LevelManager` — memuat data level dan memeriksa tujuan.
3. `InventoryManager` — menyimpan jumlah barang dan masa simpan.
4. `TradeManager` — validasi dan pelaksanaan barter.
5. `TurnManager` — giliran dan efek akhir giliran.
6. `EventManager` — cuaca, rumor, pedagang keliling.
7. `JournalManager` — entri jurnal yang terbuka.
8. `ProgressManager` — bab, bintang, dan upgrade desa.
9. `SaveManager` — simpan dan muat progres.
10. `AudioManager` — musik dan efek suara.

## 10.3 Model data
Contoh struktur data konseptual:

```json
{
  "item_id": "salt",
  "name": "Garam",
  "category": "bahan_pangan",
  "perishable": false,
  "shelf_life_turns": null,
  "journal_id": "journal_salt",
  "icon": "items/salt.png"
}
```

Contoh definisi barter:

```json
{
  "trade_id": "fisher_salt_fish",
  "merchant_id": "fisher_01",
  "cost": [{"item_id": "salt", "amount": 1}],
  "reward": [{"item_id": "fresh_fish", "amount": 1}],
  "stock": 1,
  "turn_cost": 1,
  "requires": []
}
```

Contoh data level:

```json
{
  "level_id": "chapter1_level1",
  "title": "Pasar Desa Pesisir",
  "starting_inventory": {"salt": 2},
  "target": {"item_id": "iron_sword", "amount": 1},
  "max_turns": 3,
  "weather_id": "clear",
  "merchant_ids": ["fisher_01", "woodcutter_01", "smith_01"],
  "event_ids": [],
  "tutorial_hint": "Perhatikan barang yang diminta setiap pedagang."
}
```

Contoh tersebut merupakan format rancangan. Implementasi akhir harus memvalidasi ID dan tipe data saat level dimuat.

## 10.4 Pseudocode transaksi

```text
function can_trade(player_inventory, trade, merchant_stock):
    if merchant_stock <= 0:
        return false

    for item in trade.cost:
        if player_inventory[item.id] < item.amount:
            return false

    return true


function execute_trade(state, trade):
    if not can_trade(state.inventory, trade, trade.stock):
        return error("Transaksi tidak tersedia")

    new_inventory = copy(state.inventory)

    for item in trade.cost:
        new_inventory[item.id] -= item.amount

    for item in trade.reward:
        new_inventory[item.id] += item.amount

    if any inventory amount < 0:
        return error("Inventaris tidak valid")

    state.inventory = new_inventory
    trade.stock -= 1
    state.turns_used += trade.turn_cost

    apply_end_of_turn_effects(state)
    check_level_result(state)

    return success
```

**Catatan:** kode nyata perlu menangani item yang tidak ada, stok per pemain, barang mudah rusak, dan transaksi yang memberi beberapa jenis barang. Lakukan validasi sebelum mengubah state agar transaksi aman.

## 10.5 Penyimpanan progres
Data yang disimpan:
- Versi format save.
- Level terakhir terbuka.
- Bintang tiap level.
- Jurnal terbuka.
- PKD dan upgrade desa.
- Pengaturan audio dan aksesibilitas.

Gunakan penyimpanan lokal pada versi awal. Tambahkan sistem cloud hanya jika benar-benar diperlukan. Jangan menyimpan informasi pribadi pemain yang tidak dibutuhkan.

## 10.6 Kinerja
Target awal:
- Antarmuka responsif pada ponsel kelas menengah.
- Aset gambar dikompresi.
- Hindari animasi berat dan efek partikel berlebihan.
- Muat aset per bab bila memungkinkan.
- Uji pada ukuran layar kecil dan besar.

---

# 11. Konten, Aset, dan Produksi

## 11.1 Daftar aset minimum
| Aset | Jumlah awal | Catatan |
|---|---:|---|
| Latar pasar | 3 | Pesisir, lembah, pelabuhan |
| Potret pedagang | 6 | Bisa digunakan ulang |
| Ikon barang | 15–20 | Bentuk konsisten |
| Ikon cuaca | 4 | Cerah, hujan, kemarau, badai |
| Panel UI | 8–12 | Tombol, kartu, dialog |
| Efek suara | 8 | Klik, barter, sukses, gagal |
| Musik latar | 2–3 | Loop sederhana |

## 11.2 Daftar komoditas awal
- Garam.
- Ikan segar.
- Ikan asin.
- Beras.
- Air bersih.
- Kayu.
- Kain polos.
- Kain tenun.
- Lada.
- Cengkih.
- Pala.
- Keramik.
- Guci.
- Tembikar.
- Hasil hutan.

Setiap komoditas harus memiliki deskripsi yang membedakan **fungsi gameplay** dan **keterangan sejarah**.

## 11.3 Audio
- Musik latar instrumental ringan.
- Suara suasana pasar dengan volume rendah.
- Efek transaksi singkat.
- Tombol mute dan pengaturan volume.
- Jangan memakai rekaman atau musik berhak cipta tanpa izin/lisensi yang sesuai.

## 11.4 Sumber dan hak penggunaan aset
Gunakan aset buatan sendiri atau aset dengan lisensi yang mengizinkan penggunaan proyek. Catat:
- Nama kreator.
- Sumber aset.
- Jenis lisensi.
- Kewajiban atribusi.
- Tanggal pengunduhan.

---

# 12. Rencana Implementasi Bertahap

## 12.1 Tahap 0 — Persiapan
**Tujuan:** memastikan ruang lingkup realistis.

Pekerjaan:
- Menetapkan platform pertama.
- Memilih engine.
- Menetapkan gaya visual sementara.
- Menentukan 5 komoditas awal.
- Menyusun 3 level tutorial.
- Membuat daftar risiko dan kebutuhan aset.

Keluaran:
- Dokumen GDD.
- Daftar tugas.
- Struktur folder proyek.
- Sketsa UI.

## 12.2 Tahap 1 — Prototipe inti
**Tujuan:** membuktikan bahwa barter terasa menyenangkan.

Bangun:
- Satu layar pasar.
- Inventaris.
- Tiga pedagang.
- Satu target level.
- Sistem transaksi.
- Kondisi menang/gagal.

Belum perlu:
- Cerita panjang.
- Cuaca kompleks.
- Pedagang misterius.
- Bangun desa.
- Animasi detail.

Kriteria selesai:
- Pemain dapat menyelesaikan satu level dari awal sampai akhir.
- Inventaris tidak pernah bernilai negatif.
- Transaksi yang tidak valid tidak mengubah state.
- Level dapat diulang.

## 12.3 Tahap 2 — Vertical slice
**Tujuan:** membuat satu bagian kecil yang mendekati kualitas produk akhir.

Tambahkan:
- Tutorial.
- Tiga level.
- UI yang konsisten.
- Jurnal komoditas.
- Audio dasar.
- Penyimpanan progres.
- Satu kondisi cuaca.

Kriteria selesai:
- Pemain baru memahami cara bermain tanpa penjelasan lisan panjang.
- Tidak ada bug blocker.
- Semua level memiliki solusi yang dapat dicapai.
- Data level terpisah dari kode sistem.

## 12.4 Tahap 3 — Produksi konten
Tambahkan:
- Level 4–20.
- Komoditas tambahan.
- Rumor pasar.
- Barang mudah rusak.
- Event pedagang keliling.
- Sistem skor dan bintang.

## 12.5 Tahap 4 — Fitur meta-game
Tambahkan:
- Bangun desa.
- Upgrade.
- Dekorasi.
- Bab dan peta perjalanan.
- Tantangan bonus.

## 12.6 Tahap 5 — Pengujian dan rilis
- Uji fungsi.
- Uji keseimbangan level.
- Uji keterbacaan.
- Uji perangkat.
- Perbaiki bug.
- Siapkan halaman informasi game.
- Rilis versi beta terbatas.
- Kumpulkan umpan balik dan revisi.

---

# 13. Jadwal Kerja Contoh

Jadwal ini perkiraan untuk proyek kecil yang dikerjakan satu atau beberapa orang. Waktu dapat berubah sesuai pengalaman, ketersediaan perangkat, dan kompleksitas engine.

| Minggu | Fokus | Hasil |
|---|---|---|
| 1 | Perencanaan, riset, sketsa UI | GDD ringkas dan prototype layout |
| 2 | Inventaris dan transaksi | Barter dasar berfungsi |
| 3 | Level manager dan kondisi menang/gagal | 3 level dapat dimainkan |
| 4 | Tutorial, jurnal, save | Vertical slice |
| 5 | Cuaca, rumor, pembusukan | Sistem ekonomi lanjutan |
| 6 | Tawar-menawar dan event | Variasi gameplay |
| 7 | Bangun desa dan konten | Progres jangka panjang |
| 8 | Pengujian, perbaikan, rilis beta | Build uji |

**Saran:** jika ini proyek sekolah atau proyek pertama, targetkan MVP 2–4 minggu terlebih dahulu. Jangan menjadikan seluruh fitur lanjutan sebagai syarat sebelum game bisa dimainkan.

---

# 14. Pengujian dan Quality Assurance

## 14.1 Pengujian fungsi
- Apakah barter mengurangi dan menambah jumlah barang dengan benar?
- Apakah transaksi ditolak jika stok habis?
- Apakah pemain tidak dapat melakukan transaksi tanpa barang cukup?
- Apakah jumlah barang tidak pernah negatif?
- Apakah giliran berkurang tepat satu kali?
- Apakah kondisi menang terdeteksi segera setelah target tercapai?
- Apakah level dapat diulang tanpa membawa state lama?

## 14.2 Pengujian level
Untuk setiap level:
- Temukan minimal satu solusi.
- Pastikan solusi sesuai batas giliran.
- Periksa apakah ada solusi alternatif.
- Periksa apakah event dapat mengunci solusi.
- Pastikan petunjuk sesuai aturan.
- Pastikan pemain tidak dapat terjebak tanpa peringatan.

## 14.3 Pengujian pengguna
Minta beberapa pemain yang belum melihat game untuk mencoba:
- Apakah mereka memahami target?
- Apakah mereka tahu barang apa yang dimiliki?
- Apakah mereka mengerti syarat barter?
- Bagian mana yang membingungkan?
- Apakah mereka merasa level terlalu mudah atau terlalu sulit?
- Apa konsep baru yang mereka pelajari?

Jangan hanya bertanya “apakah game-nya bagus?” Amati tindakan pemain dan catat bagian yang membuat mereka berhenti atau salah paham.

## 14.4 Kriteria rilis MVP
- Tidak ada bug yang menghilangkan progres.
- Semua level tutorial dapat diselesaikan.
- Tidak ada transaksi yang menghasilkan inventaris negatif.
- Teks terbaca pada perangkat sasaran.
- Tombol utama dapat digunakan dengan sentuhan.
- Progres tersimpan dan dapat dimuat kembali.
- Kredit aset dan sumber dicantumkan.

---

# 15. Pengukuran Keberhasilan

Metrik awal:
- Persentase pemain yang menyelesaikan tutorial.
- Persentase pemain yang menyelesaikan level 1–3.
- Jumlah percobaan rata-rata per level.
- Level yang paling sering membuat pemain berhenti.
- Penggunaan petunjuk.
- Jawaban kuis refleksi sebelum dan sesudah bermain.

Indikator pembelajaran:
- Pemain dapat menjelaskan barter dengan kata-kata sendiri.
- Pemain dapat memberi contoh kelangkaan.
- Pemain memahami bahwa kebutuhan dan ketersediaan memengaruhi nilai tukar.
- Pemain dapat membedakan perubahan harga relatif dan inflasi umum.

Jangan mengklaim game meningkatkan hasil belajar secara ilmiah tanpa evaluasi yang memadai. Untuk klaim pembelajaran, gunakan uji sederhana dengan pertanyaan sebelum dan sesudah bermain, lalu laporkan hasilnya secara jujur.

---

# 16. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Terlalu banyak fitur | Proyek tidak selesai | Dahulukan MVP |
| Level tidak seimbang | Pemain frustrasi | Uji solusi dan batas giliran |
| Event membuat level mustahil | Pengalaman tidak adil | Event wajib ditentukan dan diuji |
| Informasi sejarah keliru | Nilai edukasi menurun | Verifikasi sumber |
| UI terlalu ramai | Pemain bingung | Prioritaskan target, giliran, inventaris |
| Aset tidak konsisten | Tampilan kurang rapi | Gunakan panduan visual |
| Save rusak | Progres hilang | Versi save dan pengujian pemulihan |
| Perangkat lambat | Game sulit dimainkan | Optimasi aset dan animasi |
| Tawar-menawar terasa acak | Pemain merasa tidak adil | Tampilkan peluang dan opsi barter normal |

---

# 17. Riset Sejarah dan Standar Akurasi

Game memakai latar perdagangan Nusantara, sehingga konten sejarah perlu diperiksa.

## 17.1 Aturan penulisan sejarah
- Bedakan fakta sejarah, interpretasi, dan fiksi permainan.
- Jangan menyatakan satu komoditas berasal dari satu tempat secara eksklusif jika sejarahnya lebih kompleks.
- Jangan menyamakan semua periode sejarah menjadi satu era.
- Hindari menyebut rasio barter buatan sebagai praktik sejarah nyata.
- Untuk setiap entri jurnal, simpan sumber dan tanggal pemeriksaan.

## 17.2 Sumber riset yang disarankan
- Buku sejarah Indonesia dari penerbit akademik atau lembaga pendidikan.
- Museum nasional dan museum daerah.
- Arsip dan publikasi lembaga pemerintah.
- Artikel jurnal sejarah dan arkeologi.
- Materi pendidikan dari lembaga tepercaya.

## 17.3 Template entri jurnal
**Nama:**  
**Kategori:**  
**Kawasan terkait:**  
**Kegunaan:**  
**Keterangan sejarah:**  
**Hubungan dengan gameplay:**  
**Sumber:**  
**Tanggal verifikasi:**  

---

# 18. Struktur Folder Proyek

Contoh struktur yang dapat disesuaikan dengan engine:

```text
AncientMerchant/
├── docs/
│   ├── GDD.md
│   ├── level_design.md
│   ├── economy_rules.md
│   └── research_sources.md
├── assets/
│   ├── backgrounds/
│   ├── characters/
│   ├── items/
│   ├── ui/
│   ├── audio/
│   └── fonts/
├── data/
│   ├── items.json
│   ├── merchants.json
│   ├── levels/
│   ├── events.json
│   └── journal.json
├── scenes/
│   ├── main_menu
│   ├── level_select
│   ├── market
│   ├── journal
│   └── village
├── scripts/
│   ├── game_manager
│   ├── level_manager
│   ├── inventory_manager
│   ├── trade_manager
│   ├── turn_manager
│   ├── event_manager
│   ├── journal_manager
│   └── save_manager
└── tests/
    ├── trade_tests
    └── level_tests
```

---

# 19. Backlog Pengembangan

## P0 — Harus ada untuk prototipe
- [ ] Layar pasar.
- [ ] Data barang.
- [ ] Data pedagang.
- [ ] Inventaris.
- [ ] Validasi barter.
- [ ] Transaksi berhasil.
- [ ] Pengurangan giliran.
- [ ] Kondisi menang/gagal.
- [ ] Tombol ulang level.

## P1 — Harus ada untuk vertical slice
- [ ] Menu utama.
- [ ] Tutorial.
- [ ] Tiga level.
- [ ] Jurnal sederhana.
- [ ] Simpan progres.
- [ ] Kondisi cuaca.
- [ ] Efek suara dasar.

## P2 — Setelah vertical slice stabil
- [ ] Rumor pasar.
- [ ] Barang mudah rusak.
- [ ] Tawar-menawar.
- [ ] Pedagang keliling.
- [ ] Sistem skor.
- [ ] Bangun desa.

## P3 — Pengembangan jangka panjang
- [ ] Tantangan harian.
- [ ] Level buatan komunitas.
- [ ] Statistik belajar.
- [ ] Bahasa tambahan.
- [ ] Sinkronisasi cloud, jika diperlukan.

---

# 20. Contoh Skenario Pemain

Pemain masuk ke level “Pasar Desa Pesisir”. Di bagian atas layar terlihat target 1 Pedang Besi dan sisa 3 giliran. Inventaris menunjukkan 2 Garam.

Pemain membuka profil Nelayan. Nelayan meminta 1 Garam dan menawarkan 1 Ikan Segar. Pemain memeriksa barter, lalu mengonfirmasi. Inventaris berubah menjadi 1 Garam dan 1 Ikan Segar. Sisa giliran menjadi 2.

Pemain kemudian menemui Penebang Kayu. Ia meminta 1 Garam dan menawarkan 1 Kayu Bakar. Setelah transaksi, pemain memiliki 1 Ikan Segar dan 1 Kayu Bakar.

Terakhir, pemain menemui Pandai Besi. Ia meminta kedua barang tersebut dan menawarkan 1 Pedang Besi. Pemain mengonfirmasi transaksi. Target tercapai, level selesai, dan jurnal membuka entri “Pedang Besi” sebagai item permainan.

Pada layar hasil, game menjelaskan bahwa pemain berhasil menyusun barter berantai. Pemain menerima bintang dan Poin Kemajuan Desa.

---

# 21. Naskah Presentasi Singkat

“Ancient Merchant: Jejak Barter Nusantara adalah game edukasi berbasis puzzle strategi yang mengajak pemain belajar ekonomi dan sejarah perdagangan melalui sistem barter.

Dalam game ini, pemain berperan sebagai pedagang yang mengunjungi berbagai pasar. Pemain tidak menggunakan uang, tetapi harus menukar barang dengan barang lain untuk menyelesaikan misi.

Setiap pedagang memiliki kebutuhan dan penawaran berbeda. Pemain harus merencanakan urutan transaksi, memperhatikan stok, dan menghadapi kondisi seperti kemarau atau badai yang dapat mengubah ketersediaan barang.

Game ini juga memiliki Jurnal Pedagang yang mengenalkan komoditas Nusantara, serta fitur pembangunan desa sebagai bentuk perkembangan permainan.

Keunggulan konsep ini adalah materi ekonomi seperti barter, kelangkaan, penawaran, permintaan, dan biaya peluang dipelajari melalui pengalaman bermain. Untuk tahap awal, game akan dibuat dalam bentuk 2D sederhana agar realistis dikembangkan oleh tim kecil.”

---

# 22. Keputusan yang Harus Ditetapkan Sebelum Produksi

Sebelum mulai membuat game, tim perlu menetapkan:
1. Engine yang akan digunakan.
2. Platform pertama: web atau Android.
3. Nama tokoh utama dan gaya cerita.
4. Gaya visual final.
5. Jumlah level untuk versi pertama.
6. Daftar komoditas yang akan digunakan.
7. Apakah proyek dikerjakan sendiri atau berkelompok.
8. Pembagian tugas tim.
9. Sumber sejarah untuk jurnal.
10. Batas waktu dan target demonstrasi.

## Rekomendasi keputusan awal
- Platform: web terlebih dahulu.
- Engine: GDevelop/Construct 3 untuk pemula; Godot untuk kontrol lebih luas.
- Versi demonstrasi: 3 level.
- Komoditas awal: 8–10 item.
- Pedagang awal: 5–6 karakter.
- Fitur demonstrasi: barter, inventaris, giliran, satu kondisi pasar, dan jurnal.
- Fitur yang ditunda: papan peringkat, akun online, multiplayer, dan ekonomi simulasi kompleks.

---

# 23. Definisi Selesai (Definition of Done)

Sebuah fitur dianggap selesai jika:
- Berfungsi sesuai spesifikasi.
- Tidak merusak sistem lain.
- Memiliki tampilan dan pesan yang jelas.
- Diuji pada skenario normal dan skenario gagal.
- Tidak menghasilkan state yang tidak valid.
- Dapat digunakan pada perangkat sasaran.
- Memiliki dokumentasi singkat jika logikanya kompleks.

Sebuah level dianggap selesai jika:
- Tujuan dan aturan jelas.
- Minimal satu solusi telah diverifikasi.
- Batas giliran masuk akal.
- Petunjuk sesuai dengan solusi.
- Tidak ada event yang mengunci level secara tidak sengaja.
- Sudah diuji oleh orang selain pembuatnya.

---

# 24. Penutup

Ancient Merchant sebaiknya dikembangkan secara bertahap. Keberhasilan awal bukan diukur dari banyaknya fitur, melainkan dari apakah pemain dapat memahami sistem barter, menikmati proses mencari solusi, dan mengingat konsep ekonomi setelah bermain.

**Urutan paling aman:** buat satu level yang benar-benar berfungsi → uji dengan pemain → buat tiga level tutorial → rapikan UI → tambahkan jurnal → baru kembangkan cuaca, event, tawar-menawar, dan pembangunan desa.

Dokumen ini merupakan blueprint awal yang dapat diperbarui setelah engine, platform, kapasitas tim, dan hasil pengujian prototipe ditetapkan.
