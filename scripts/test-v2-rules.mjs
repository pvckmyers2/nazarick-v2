import assert from "node:assert";
import {
  parseTugasResmi,
  bolehUbahStatus,
  statusEfektif,
  entriArsipSah,
  buatEntriAudit,
} from "../src/nazarick-v2/rules.js";

// TUGAS resmi: format ketat, hanya Salim/Albedo.
assert.deepEqual(
  parseTugasResmi("TUGAS: @CZ — periksa jejak audit — hari ini", "Albedo"),
  { owner: "CZ", isi: "periksa jejak audit", tenggat: "hari ini", dibuatOleh: "Albedo" },
);
assert.equal(parseTugasResmi("TUGAS: @CZ — periksa — hari ini", "Demiurge"), null);
assert.equal(parseTugasResmi("tolong CZ periksa ya", "Albedo"), null);
assert.equal(parseTugasResmi("TUGAS: @CZ — a — b\nbaris lain", "Albedo"), null);

// Hanya pemilik yang boleh ubah status; Salim hanya mengecek.
const tugas = { owner: "CZ" };
assert.equal(bolehUbahStatus(tugas, "CZ"), true);
assert.equal(bolehUbahStatus(tugas, "Albedo"), false);
assert.equal(bolehUbahStatus(tugas, "Salim"), false);

// Selesai terverifikasi wajib bukti.
assert.equal(statusEfektif("Selesai terverifikasi", ""), "Menunggu bukti");
assert.equal(statusEfektif("Selesai terverifikasi", "screenshot"), "Selesai terverifikasi");

// ARSIP hanya keputusan disahkan dengan empat bidang nyata.
assert.equal(entriArsipSah({ disahkan: true, keputusan: "repo terpisah", diputuskanOleh: "Salim-sama", waktu: "2026-12-10 18:05 WIB", tindakLanjut: "Demiurge buat repo" }), true);
assert.equal(entriArsipSah({ disahkan: false, keputusan: "x", diputuskanOleh: "y", waktu: "z", tindakLanjut: "w" }), false);
assert.equal(entriArsipSah({ disahkan: true, keputusan: "", diputuskanOleh: "y", waktu: "z", tindakLanjut: "w" }), false);

// Audit beku dan wajib aktor/aksi/objek.
const a = buatEntriAudit({ aktor: "Albedo", aksi: "buat-tugas", objek: "tugas-1", waktu: "2026-12-10T11:05:00Z" });
assert.equal(Object.isFrozen(a), true);
assert.throws(() => buatEntriAudit({ aksi: "x", objek: "y" }));

console.log("test-v2-rules: semua lolos");
