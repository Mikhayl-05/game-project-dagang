================================================================================
PANDUAN DUBBING SUARA — ANCIENT MERCHANT: JEJAK BARTER NUSANTARA
================================================================================

Folder ini disiapkan untuk menampung rekaman suara (dubbing) seluruh dialog
di dalam gim: Prolog, Epilog, Briefing Level (21 bab), Ka'ani (Pemandu Pasar),
seluruh Pedagang di setiap bab, dan Narator. Selama berkas audio belum
dimasukkan, gim otomatis memutar efek suara 16-bit (voice blip) sebagai
pengganti tanpa error.

1. STRUKTUR FOLDER
------------------
assets/suara/dubbing/
├── README_DUBBING.txt
├── prolog/
│   └── naskah_prolog.txt
├── epilog/
│   └── naskah_epilog.txt
├── briefing/
│   └── naskah_briefing_level.txt
├── kaani/
│   └── naskah_kaani.txt
├── narator/
│   └── naskah_narator.txt
└── pedagang/
    ├── naskah_pedagang.txt
    ├── bab_1/ ... bab_21/

2. FORMAT & PENAMAAN BERKAS AUDIO
---------------------------------
Format yang didukung: .mp3 (disarankan), .ogg, .wav, .m4a, .webm
Simpan berkas rekaman sesuai nama ID cue yang tertulis pada file naskah .txt:

- Prolog:
  assets/suara/dubbing/prolog/01_narator_fajar.mp3
  assets/suara/dubbing/prolog/02_raka_garam.mp3
  ... (01 s.d. 05)

- Epilog:
  assets/suara/dubbing/epilog/01_narator_otanaha.mp3
  assets/suara/dubbing/epilog/02_kaani_gelar_karya.mp3
  assets/suara/dubbing/epilog/03_raka_nusantara.mp3

- Briefing Level (tombol "Putar Suara Briefing" di Briefing Strategi):
  assets/suara/dubbing/briefing/bab_1.mp3  s.d.  bab_21.mp3

- Dialog Ka'ani (tombol suara Ka'ani saat bermain / menang / giliran habis):
  assets/suara/dubbing/kaani/bab_1_intro.mp3   (saat masih berlangsung)
  assets/suara/dubbing/kaani/bab_1_menang.mp3  (saat target tercapai)
  ... (bab_1 s.d. bab_21)
  assets/suara/dubbing/kaani/giliran_habis.mp3 (saat kehabisan giliran)

- Dialog Pedagang (otomatis berbunyi saat kios pedagang diklik):
  assets/suara/dubbing/pedagang/bab_1/<id_pedagang>_sapaan.mp3
  assets/suara/dubbing/pedagang/bab_1/<id_pedagang>_terkunci.mp3 (jika terkunci)
  assets/suara/dubbing/pedagang/bab_1/<id_pedagang>_event.mp3    (jika ada event kapal/pasar)
  Lihat detail <id_pedagang> pada pedagang/naskah_pedagang.txt.

- Narator:
  Rekap seluruh adegan narator (prolog, epilog, dan pengantar bab) tercantum di
  narator/naskah_narator.txt.

3. CARA KERJA OTOMATIS DI DALAM GIM
-----------------------------------
- Saat server Node berjalan, gim memindai seluruh subfolder di atas secara
  otomatis melalui endpoint GET /api/dubbing-manifest.
- Jika berkas suara ditemukan untuk suatu adegan:
  * Musik latar (BGM) otomatis dikecilkan (audio ducking) selama suara diputar.
  * Animasi berbicara karakter aktif selaras dengan pemutaran audio.
  * Efek suara ketik 16-bit (voice blip) otomatis dibisukan agar dubbing jernih.
================================================================================
