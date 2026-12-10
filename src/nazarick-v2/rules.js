// Aturan inti Nazarick v2 — murni, tanpa dependensi, bisa diuji langsung.
// Audit trail, TUGAS resmi format ketat, ARSIP keputusan disahkan.

export const TUGAS_STATUSES = [
  "Belum mulai",
  "Berjalan",
  "Menunggu bukti",
  "Menunggu keputusan Salim-sama",
  "Selesai terverifikasi",
];

const TUGAS_RE = /^TUGAS:\s*@(.+?)\s+—\s+(.+?)\s+—\s+(.+)$/;

// Hanya Salim-sama atau Albedo yang boleh menerbitkan TUGAS resmi.
// Format ketat satu baris: TUGAS: @nama — isi — tenggat
export function parseTugasResmi(line, author) {
  if (author !== "Salim" && author !== "Albedo") return null;
  if (typeof line !== "string" || line.includes("\n")) return null;
  const m = line.trim().match(TUGAS_RE);
  if (!m) return null;
  const [, owner, isi, tenggat] = m.map((s) => s.trim());
  if (!owner || !isi || !tenggat) return null;
  return { owner, isi, tenggat, dibuatOleh: author };
}

// Hanya pemilik tugas yang boleh mengubah statusnya sendiri.
// Salim-sama hanya mengecek: tidak ada akses ubah sama sekali.
export function bolehUbahStatus(tugas, actor) {
  return Boolean(tugas) && actor === tugas.owner;
}

// Status Selesai terverifikasi wajib bukti; tanpa bukti turun ke Menunggu bukti.
export function statusEfektif(status, bukti) {
  if (status === "Selesai terverifikasi" && !(bukti && String(bukti).trim())) {
    return "Menunggu bukti";
  }
  return status;
}

// ARSIP hanya dari keputusan yang disahkan: empat bidang wajib terisi nyata.
export function entriArsipSah(entri) {
  if (!entri || entri.disahkan !== true) return false;
  return ["keputusan", "diputuskanOleh", "waktu", "tindakLanjut"].every(
    (k) => typeof entri[k] === "string" && entri[k].trim().length > 0,
  );
}

// Entri audit: siapa, kapan, apa yang berubah. Tidak bisa diubah/dihapus —
// ditegakkan juga di skema Supabase (tanpa policy update/delete).
export function buatEntriAudit({ aktor, aksi, objek, sebelum, sesudah, waktu }) {
  if (!aktor || !aksi || !objek) throw new Error("audit wajib aktor/aksi/objek");
  return Object.freeze({
    aktor,
    aksi,
    objek,
    sebelum: sebelum ?? null,
    sesudah: sesudah ?? null,
    waktu: waktu ?? new Date().toISOString(),
  });
}
