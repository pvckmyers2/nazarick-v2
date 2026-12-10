# Web Nazarick v2 — satu basis dengan Android

Frontend yang sama dengan Android (Tauri). Di web, `invoke()` diarahkan ke
server Node (`POST /api/invoke`) dan `listen()` ke SSE (`/api/events`)
lewat shim Tauri, seperti web lama yang terbukti jalan.

Syarat sejak awal:
- Gerbang kata sandi wajib; server menolak jalan tanpa kata sandi web.
- Cookie anggota hanya di server, terenkripsi AES-256-GCM, tidak ke browser/log.
- State persisten di Supabase (`supabase/schema.sql`), bukan filesystem.
- Cadangan & Pulihkan JSON `nazarick-backup` v1 + `.maam` terenkripsi
  (tempel teks Copy encrypted data + passphrase) sejak hari pertama.
- Rantai diskusi antre satu per satu, tanpa plafon giliran Review/A2A,
  checkpoint per giliran, giliran terputus ditandai terlihat, tidak dobel.
