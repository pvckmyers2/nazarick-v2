import assert from "node:assert/strict";
import { parseProgres, parseAgenda, ringkasanProgres, bacaPanel, KUNCI_PROGRES } from "../src/nazarick-v2/panels.js";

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
console.log("test-v2-panels: semua lolos");
