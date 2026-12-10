# Rencana App Nazarick v2

Keputusan: Salim-sama, 10 Desember 2026 18:05 WIB — repo terpisah.
Rencana singkat disetujui 17:54 WIB (daftar ubah + tambah dari Albedo).

## Tahap 1 — Fondasi (repo ini)
- Basis bersih ldjx7 v0.6.1 (`1a4a4bc`) di repo terpisah.
- Aturan audit/TUGAS/ARSIP sebagai kode murni teruji.
- Skema Supabase + format Cadangan/Pulihkan ditetapkan sejak awal.
- Token desain Nazarick Emas.
Gerbang bukti: uji aturan lolos; isi repo terbaca kembali dari GitHub.

## Tahap 2 — Identitas & tema (dikerjakan 10 Des 2026)
- Identitas: Nazarick, package com.pvckmyers2.nazarickv2, UI Bahasa
  Indonesia bawaan (src/locales/id.ts dari app lama).
- Tema Nazarick Emas terhubung ke variabel tampilan (theme.css diimpor
  sesudah styles.css); splash header emas yang sudah disetujui
  (PANDUAN-ASET.md) dipakai ulang sebagai data URI (assets.ts), latar
  ikon #0B0B0E, Cinzel/Spectral dengan fallback serif.
- Cadangan/Pulihkan sejak awal: src/nazarick-v2/backup.js (JSON
  nazarick-backup v1 + .maam tempel teks, tanpa rahasia di repo).
- Kursi utas per anggota: src/nazarick-v2/thread-seat.js (binding tetap,
  verifikasi tujuan sebelum kirim, gagal terlihat).
- Uji penerimaan pola gagal lama + audit Tingkat 1 butir 5:
  scripts/test-v2-acceptance.mjs.
Gerbang bukti: test aturan + penerimaan lolos, build web + frontend
sukses. Belum: APK/screenshot perangkat, ikon PNG biner, font biner,
literal Mandarin sisa di main.ts, Kartu Anggota.

## Tahap 3 — Ruang Dewan satu basis
- Akun terpisah, grup Dewan Nazarick + Pleiades, mention per anggota,
  mode Paralel/Review/A2A/Commander/Diskusi Bebas/Sesi Audiensi.
- Review rantai antrean tanpa batas, Albedo menutup vonis + revisi.
- Server web (Node + shim Tauri) memakai frontend yang sama.
Gerbang bukti: dua akun asli menjawab di satu ruang, web dan Android.

## Tahap 4 — Catatan resmi
- TUGAS format ketat + audit trail; ARSIP keputusan disahkan, tak terhapus;
  PROGRES satu kartu per PR + konfirmasi Tutup; pencarian ketiganya.
- Agenda Harian + Pengingat deadline.
Gerbang bukti: uji audit empat langkah (buat, pemilik ubah, orang lain
ditolak, ARSIP tak terhapus) terbukti di perangkat.

## Tahap 5 — Data & pemulihan
- Supabase persisten, Cadangan/Pulihkan JSON + .maam sejak awal,
  cookie hanya di server dan terenkripsi.
Gerbang bukti: pulihkan cadangan asli, akun aktif, balasan anggota masuk grup.

App lama tetap jalan sebagai referensi sampai v2 terbukti; keputusan
pindah sepenuhnya di tangan Salim-sama.
