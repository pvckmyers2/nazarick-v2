import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseProgres, parseAgenda, ringkasanProgres, bacaPanel, statusSelesai, KUNCI_PROGRES } from "../src/nazarick-v2/panels.js";

const progres = parseProgres(JSON.stringify([
  {
    nama: "Nazarick v2", koordinator: "Albedo", sumber: "Pembagian resmi Albedo",
    updateTerakhir: "2026-12-10 19:46 WIB", buktiUrl: "https://github.com/pvckmyers2/nazarick-v2",
    subTugas: [
      { anggota: "Demiurge", tugas: "Panel PROGRES/AGENDA", status: "Berjalan" },
      { anggota: "CZ", tugas: "Periksa teknis", status: "Selesai terverifikasi" },
      { anggota: "", tugas: "tanpa anggota", status: "Selesai" },
    ],
  },
  { nama: "Serokan chat", koordinator: "?", subTugas: [] },
  { koordinator: "Albedo", sumber: "resmi" },
]));
assert.equal(progres.length, 1, "hanya kartu resmi bernama+koordinator+sumber");
assert.deepEqual(ringkasanProgres(progres[0]), { selesai: 1, total: 2, label: "1 dari 2 selesai" });

const agenda = parseAgenda([
  { judul: "Uji perangkat APK v2", sumber: "Keputusan Salim-sama", penanggungJawab: "Salim-sama", status: "Belum selesai" },
  { judul: "Tanpa sumber resmi", status: "Selesai" },
]);
assert.equal(agenda.length, 1);
assert.equal(agenda[0].selesai, false);

assert.deepEqual(parseProgres("bukan json"), []);
assert.deepEqual(bacaPanel({ getItem: () => null }, KUNCI_PROGRES, parseProgres), []);
const theme = readFileSync("src/nazarick-v2/theme.css", "utf8");
for (const nama of ["progres", "agenda", "tugas", "arsip"]) {
  assert.ok(theme.includes(`[data-nazarick-header="${nama}"]`), `header ${nama} ada`);
}
assert.ok(
  theme.includes("padding-top: calc(max(env(safe-area-inset-top, 0px), 32px) + 10px)"),
  "header panel di bawah status bar (safe-area inset)"
);
for (const [status, hasil] of [
  ["Selesai", true], ["Selesai terverifikasi", true], [" selesai ", true], [true, true],
  ["Belum selesai", false], ["Tidak selesai", false], ["Selesai sebagian", false],
  ["Menunggu bukti", false], ["Berjalan", false], ["Belum mulai", false], ["", false], [null, false],
]) assert.equal(statusSelesai(status), hasil, `statusSelesai(${JSON.stringify(status)})`);
console.log("test-v2-panels: semua lolos");
