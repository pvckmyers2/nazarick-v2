# Great Tomb of Nazarick — App v2

Repo terpisah untuk app Nazarick baru yang bersih, sesuai keputusan
Salim-sama 10 Desember 2026 pukul 18:05 WIB: **repo terpisah, bukan branch**.
App lama (`pvckmyers2/Great-Tomb-of-Nazarick`) dan web yang online tidak
diubah oleh repo ini; app lama tetap referensi.

## Asal basis

- Basis: `ldjx7/multi-agent-account-manager` v0.6.1, commit `1a4a4bc`
  ("fix: upgrade sync-server Docker rust base image...").
- Fork langsung lewat GitHub App ditolak `403 Resource not accessible by
  integration`, dan pembuatan repo baru lewat jalur yang sama juga 403.
  Repo `pvckmyers2/nazarick-v2` yang sudah ada (kosong) dipakai, lalu diisi
  salinan bersih berkas teks basis tersebut.
- Berkas biner basis (ikon, screenshot, suara, QR) dan
  `.github/workflows/*` belum ikut ter-push karena jalur push snapshot hanya
  menerima UTF-8 dan GitHub App tidak punya izin workflows. Ikon Nazarick
  Emas memang akan dibuat baru, jadi ikon basis tidak diperlukan; workflow
  Android ditambahkan lewat web GitHub seperti repo lama bila diperlukan.

## Fitur inti (sama dengan app sekarang)

Ruang Dewan, akun anggota terpisah, mode Paralel / Review / A2A Relay /
Commander / Diskusi Bebas, TUGAS, ARSIP, PROGRES, Cadangan & Pulihkan,
Anggota & Perbendaharaan, Web + Android satu basis. Ditambah Agenda Harian +
Pengingat deadline, pencarian ARSIP/TUGAS/PROGRES, dan Mode Sesi Audiensi.

## Aturan yang benar sejak awal

1. **Audit trail sejak hari pertama** — setiap perubahan TUGAS/ARSIP/PROGRES
   mencatat siapa, kapan, dan dari apa menjadi apa (`src/nazarick-v2/rules.js`,
   tabel `audit_log` di `supabase/schema.sql`). Entri audit tidak bisa diubah
   atau dihapus.
2. **TUGAS resmi format ketat** — hanya dari Salim-sama atau Albedo, satu
   baris: `TUGAS: @nama — isi tugas — tenggat`. Pembuat dan waktu terlihat.
   Hanya pemilik tugas yang boleh mengubah statusnya; edit orang lain ditolak.
   Salim-sama hanya mengecek (Selesai / Belum selesai), tanpa akses ubah.
3. **ARSIP hanya dari keputusan yang disahkan** — poin penting saja
   (keputusan apa, siapa memutuskan, kapan, tindak lanjut), tidak bisa
   dihapus, tanpa menyerok kalimat chat.
4. **Supabase + Cadangan/Pulihkan sejak awal** — skema di
   `supabase/schema.sql`; format cadangan JSON `nazarick-backup` v1 dan
   `.maam` terenkripsi sama seperti web lama, cookie terenkripsi di server.
5. **Web + Android satu basis** — frontend yang sama; Android lewat Tauri,
   web lewat server Node + shim Tauri (rencana di `web/README.md`).
6. **Review rantai antrean tanpa batas**, Albedo menutup dengan vonis +
   daftar revisi. Koordinator tidak menutup sebelum anggota yang ditugasi
   melapor.
7. **Desain Nazarick Emas** — hitam pekat `#0B0B0E`, emas `#C9A227` /
   `#D4AF37`, putih gading `#F5F1E6`, ungu gelap `#2A1A3A`, Cinzel untuk
   judul, Spectral untuk isi, teks minimal 20 px, header horizontal emas
   "DEWAN NAZARICK", splash "NAZARICK". Token di
   `src/nazarick-v2/theme.css`. Kartu Anggota = kartu Nazarick (nama,
   lantai, kesiapan). Bubble Albedo kontras diperkuat. Tombol Tutup PROGRES
   wajib konfirmasi.

## Struktur fondasi

- `docs/v2/rencana.md` — rencana bertahap dan gerbang bukti tiap tahap.
- `src/nazarick-v2/rules.js` — aturan murni yang bisa diuji: parser TUGAS
  resmi, izin ubah status, entri ARSIP sah, entri audit.
- `scripts/test-v2-rules.mjs` — uji aturan di atas (`node scripts/test-v2-rules.mjs`).
- `supabase/schema.sql` — skema state, audit, tugas, arsip (RLS aktif).
- `web/README.md` — rencana server web satu basis.
- `.env.example` — nama variabel lingkungan (tanpa nilai rahasia).

## Status

Tahap 2 identitas & tema dikerjakan: nama/package Nazarick v2, tema Emas
terhubung, Cadangan/Pulihkan + kursi utas sebagai modul teruji, build web +
frontend sukses. Belum ada APK/screenshot perangkat; jangan klaim selesai
sebelum bukti perangkat ada.
