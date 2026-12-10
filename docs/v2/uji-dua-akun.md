# Uji Chat Dua Akun Nazarick v2 (Albedo + Demiurge)

Tujuan: membuktikan dua akun Muse yang benar-benar terpisah bisa masuk,
berada dalam satu Meja Dewan, dan menjawab hanya saat disebut namanya.

## Persiapan

1. Install APK `nazarick-v2-arm64-apk` terbaru dari GitHub Actions
   (repo `pvckmyers2/nazarick-v2`). Package: `com.pvckmyers2.nazarickv2`,
   terpisah dari app Nazarick lama, jadi keduanya bisa berdampingan.
2. Buka app. Bahasa antarmuka bawaan Bahasa Indonesia; periksa halaman
   **Saya** dan **Pengaturan** tidak lagi menampilkan Mandarin
   (kecuali pilihan bahasa "简体中文" itu sendiri).
3. Tambah akun pertama: **Tambah akun Muse**, beri nama **Albedo**,
   masuk dengan akun Muse milik Albedo sampai statusnya siap/online.
4. Tambah akun kedua dengan cara yang sama: nama **Demiurge**,
   masuk dengan akun Muse milik Demiurge. Sesi keduanya harus terpisah:
   membuka akun Albedo tidak mengubah sesi Demiurge, dan sebaliknya.

## Langkah uji

1. Buat/buka ruang **Meja Dewan**, masukkan Albedo dan Demiurge
   sebagai anggota.
2. Kirim pesan tanpa mention, misalnya:
   `Halo, siapa saja yang hadir di Meja Dewan?`
   Catat siapa yang menjawab.
3. Kirim pesan mention satu anggota:
   `@Demiurge laporkan statusmu dalam satu kalimat.`
   Yang diharapkan: hanya Demiurge yang menjawab, Albedo diam.
4. Balikannya:
   `@Albedo laporkan statusmu dalam satu kalimat.`
   Yang diharapkan: hanya Albedo yang menjawab, Demiurge diam.
5. Periksa identitas: jawaban Albedo mengaku sebagai Albedo,
   jawaban Demiurge mengaku sebagai Demiurge, tidak tertukar.
6. Tutup app, buka lagi: kedua akun tetap masuk (sesi tidak berakhir)
   dan riwayat Meja Dewan tetap ada.

## Bukti yang dicatat

- Tangkapan layar halaman Saya/Pengaturan berbahasa Indonesia.
- Tangkapan layar daftar akun: Albedo dan Demiurge sama-sama siap.
- Tangkapan layar Meja Dewan untuk langkah 3 dan 4 (mention dibalas
  hanya oleh yang disebut).
- Catat kegagalan apa adanya: pesan galat persisnya, akun mana,
  dan langkah ke berapa. Jangan dinyatakan lolos tanpa bukti di atas.
