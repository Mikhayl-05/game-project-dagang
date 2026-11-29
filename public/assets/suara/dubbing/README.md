# Struktur Aset Suara Dubbing Karakter (`assets/suara/dubbing`)

Gim **Ancient Merchant: Jejak Barter Nusantara** sudah terhubung otomatis dengan folder `public/assets/suara/dubbing/` (yang diakses melalui jalur web `/assets/suara/dubbing/`).

Ketika berkas rekaman suara (`.mp3`, `.wav`, `.ogg`, atau `.m4a`) ditempatkan di folder yang sesuai dengan nama berkas di bawah ini, gim akan langsung memutar suara dubbing asli karakter tersebut dan menyinkronkan animasi bibir karakter saat berbicara. Jika berkas belum diisi, gim otomatis memutar efek suara bicara 16-bit sebagai cadangan.

## 1. Prolog (`public/assets/suara/dubbing/prolog/`)
- `01_narator_fajar.mp3` — Narator: *"Fajar menyingsing di pesisir Teluk Tomini..."*
- `02_raka_garam.mp3` — Raka: *"Ka'ani, warga desa ingin menyiapkan barang untuk pasar dan gelar karya..."*
- `03_kaani_nilai.mp3` — Ka'ani: *"Jangan khawatir, Raka! Di pasar barter, nilai lahir dari kebutuhan..."*
- `04_raka_kapal.mp3` — Raka: *"Lihat di kejauhan—perahu-perahu sudah mulai merapat!..."*
- `05_narator_langkah.mp3` — Narator: *"Dengan dua takar garam di tas, Raka dan Ka'ani melangkah..."*

## 2. Epilog (`public/assets/suara/dubbing/epilog/`)
- `01_narator_otanaha.mp3` — Narator
- `02_kaani_gelar_karya.mp3` — Ka'ani
- `03_raka_nusantara.mp3` — Raka

## 3. Pemandu Ka'ani (`public/assets/suara/dubbing/kaani/`)
- `bab_1_intro.mp3` s.d. `bab_7_intro.mp3` — Pengantar misi tiap bab
- `bab_1_menang.mp3` s.d. `bab_7_menang.mp3` — Ucapan kemenangan tiap bab
- `giliran_habis.mp3` — Peringatan saat giliran habis

## 4. Pedagang Pasar per Bab (`public/assets/suara/dubbing/pedagang/bab_1/` s.d. `bab_7/`)
Setiap kios pedagang memiliki slot:
- `<id_pedagang>_sapaan.mp3` — Dialog sapaan pedagang saat kios dipilih
- `<id_pedagang>_terkunci.mp3` — Dialog saat kapal/kios belum merapat
- `<id_pedagang>_event.mp3` — Dialog baru setelah event kapal terjadi

Daftar lengkap naskah dan kunci berkas tersedia di `manifest.json` maupun `daftar_dialog.txt` di tiap subfolder.
