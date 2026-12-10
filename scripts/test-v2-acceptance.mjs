// Uji penerimaan v2: pola gagal app lama + Tingkat 1 butir 5 (audit).
import assert from "node:assert";
import crypto from "node:crypto";
import { parseTugasResmi, bolehUbahStatus, entriArsipSah, buatEntriAudit } from "../src/nazarick-v2/rules.js";
import { parseBackupJson, buatCadanganJson, rencanaPulihkan, dekripsiMaam, akunDariPayloadMaam } from "../src/nazarick-v2/backup.js";
import { buatKursiUtas, verifikasiTujuan, targetMention, bolehMenutup, saringJawabanDobel } from "../src/nazarick-v2/thread-seat.js";

// --- Tingkat 1 butir 5: empat langkah audit ---
const tugas = { ...parseTugasResmi("TUGAS: @CZ — periksa jejak audit — hari ini", "Albedo"), status: "Belum mulai" };
assert.ok(tugas.dibuatOleh === "Albedo");                       // 1. pembuat terbaca
assert.equal(bolehUbahStatus(tugas, "CZ"), true);              // 2. pemilik ubah sendiri
assert.equal(bolehUbahStatus(tugas, "Demiurge"), false);       // 3. orang lain ditolak
assert.equal(bolehUbahStatus(tugas, "Salim"), false);          //    Salim hanya mengecek
const arsip = { disahkan: true, keputusan: "v2 repo terpisah", diputuskanOleh: "Salim-sama", waktu: "2026-12-10", tindakLanjut: "fondasi" };
assert.equal(entriArsipSah(arsip), true);                      // 4. ARSIP sah; hapus tidak ada di API aturan
assert.equal(Object.isFrozen(buatEntriAudit({ aktor: "CZ", aksi: "ubah-status", objek: "tugas-1" })), true);

// --- Pola gagal lama: jawaban dobel, mention, penutupan prematur ---
assert.equal(saringJawabanDobel([{ dari: "CZ", teks: "siap" }, { dari: "CZ", teks: "siap" }]).length, 1);
assert.deepEqual(targetMention("@Yuri Alpha periksa", ["Albedo", "Yuri Alpha", "CZ"]), ["Yuri Alpha"]);
assert.deepEqual(targetMention("halo semua", ["Albedo", "CZ"]), ["Albedo", "CZ"]);
assert.equal(bolehMenutup({ ditugasi: ["CZ", "Titus"], sudahMelapor: ["CZ"] }), false);
assert.equal(bolehMenutup({ ditugasi: ["CZ"], sudahMelapor: ["CZ"], kataSalim: "lanjut" }), false);
assert.equal(bolehMenutup({ ditugasi: ["CZ"], sudahMelapor: ["CZ"] }), true);
assert.equal(bolehMenutup({ ditugasi: ["CZ", "Titus"], sudahMelapor: ["CZ"], nyangkut: ["Titus"] }), true);
assert.equal(bolehMenutup({ ditugasi: ["CZ"], sudahMelapor: ["CZ"], kataSalim: "belum kelar" }), false);
assert.equal(bolehMenutup({ ditugasi: ["CZ"], sudahMelapor: ["CZ"], kataSalim: "lanjut lagi" }), false);
assert.equal(bolehMenutup({ ditugasi: ["CZ"], sudahMelapor: [], kataSalim: "terus" }), false);

// --- Kursi utas: tujuan salah = tidak kirim, alasan terlihat ---
const kursi = buatKursiUtas({ akun: "Titus", utasId: "utas-titus", utasJudul: "Titus — Dewan Nazarick" });
assert.equal(verifikasiTujuan(kursi, { utasId: "utas-titus" }), true);
assert.throws(() => verifikasiTujuan(kursi, { utasId: "chat-utama" }), /tidak cocok.*tidak dikirim/);
assert.throws(() => verifikasiTujuan(null, { utasId: "x" }), /belum terikat/);

// --- Cadangan/Pulihkan JSON: masuk/dilewati/perlu login, tanpa dobel ---
const hidup = [{ name: "c", value: "v", expirationDate: Date.now() / 1000 + 9999 }];
const cadangan = parseBackupJson(buatCadanganJson([
  { name: "Albedo", email: "", cookies: hidup },
  { name: "CZ", email: "", cookies: [] },
]));
let r = rencanaPulihkan(cadangan, [{ name: "Albedo", email: "", cookies: hidup }]);
assert.deepEqual([r.masuk.length, r.dilewati.length, r.perluLogin.length], [0, 1, 1]);
r = rencanaPulihkan(cadangan, []);
assert.deepEqual([r.masuk.length, r.perluLogin.length], [1, 1]);

// --- .maam tempel teks: passphrase benar masuk, salah tidak mengubah apa pun ---
function buatMaam(payload, pass) {
  const salt = crypto.randomBytes(16), nonce = crypto.randomBytes(12), iterations = 120000;
  const key = crypto.pbkdf2Sync(pass, salt, iterations, 32, "sha256");
  const c = crypto.createCipheriv("aes-256-gcm", key, nonce);
  const ct = Buffer.concat([c.update(JSON.stringify(payload), "utf8"), c.final(), c.getAuthTag()]);
  return JSON.stringify({ magic: "MAAM_SYNC", version: 1, kdf: "pbkdf2-sha256", iterations,
    cipher: "aes-256-gcm", saltB64: salt.toString("base64"), nonceB64: nonce.toString("base64"),
    ciphertextB64: ct.toString("base64"), createdAtMs: Date.now(), sourcePlatform: "test", accountCount: 1 });
}
const teks = "  " + buatMaam({ accounts: [{ id: "1", name: "Titus", providerId: "muse" }],
  accountCookies: { "muse:1": hidup } }, "rahasia-uji") + "\n";
assert.throws(() => dekripsiMaam(teks, "salah", crypto), /Passphrase.*salah/);
const akun = akunDariPayloadMaam(dekripsiMaam(teks, "rahasia-uji", crypto));
assert.equal(akun[0].name, "Titus");
assert.equal(rencanaPulihkan(akun, []).masuk.length, 1);

console.log("test-v2-acceptance: semua lolos");
