# Musik Latar Gim (music-bg)

Letakkan file musik latar berformat `.mp3`, `.ogg`, `.wav`, atau `.m4a` di folder ini.

## Cara Kerja Otomatis
1. **Saat dijalankan via server web / PWA (`https://barter.mikhayl.my.id/`)**:
   Server otomatis memindai **semua file audio** apa pun namanya melalui `/assets/suara/music-bg/available.json` dan memutarnya secara berulang dengan fallback musik 16-bit bila folder masih kosong.
2. **Saat dijalankan langsung lewat double-klik lokal (`file://`)**:
   Gim akan langsung mencari nama file standar berikut di `assets/suara/music-bg/` (atau `public/assets/suara/music-bg/`):
   - Umum (untuk seluruh layar): `music-bg.mp3` / `tema_utama.mp3` / `bgm.mp3` / `nusantara.mp3`
   - Khusus suasana (opsional): `prolog.mp3`, `epilog.mp3`, `title.mp3`, `coastal.mp3`, `valley.mp3`, `harbor.mp3`, `festival.mp3`, `otanaha.mp3`
   *(Mendukung ekstensi `.mp3`, `.ogg`, `.wav`, dan `.m4a`.)*

Jika belum ada file audio di folder ini, gim otomatis memainkan musik pentatonik Nusantara 16-bit tanpa jeda.
