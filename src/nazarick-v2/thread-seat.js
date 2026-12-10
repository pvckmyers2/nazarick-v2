// Kursi utas tiap anggota — dirancang sejak awal v2.
// Binding utas tetap per akun; tujuan diverifikasi SEBELUM kirim;
// bila tidak cocok, pengiriman ditolak dengan alasan terlihat
// (tidak mengetik ke utas yang salah, tidak gagal diam-diam).

export function buatKursiUtas({ akun, utasId, utasJudul }) {
  if (!akun || !utasId) throw new Error("Kursi utas wajib akun + utasId.");
  return Object.freeze({ akun, utasId, utasJudul: utasJudul ?? "" });
}

// Lempar galat terlihat bila halaman/utas aktif bukan kursi anggota ini.
export function verifikasiTujuan(kursi, tujuanAktif) {
  if (!kursi) throw new Error("Kursi utas belum terikat untuk akun ini; pesan tidak dikirim.");
  if (!tujuanAktif || tujuanAktif.utasId !== kursi.utasId) {
    throw new Error(
      `Tujuan pesan tidak cocok untuk ${kursi.akun}: kursi utas ${kursi.utasJudul || kursi.utasId}, ` +
      `yang aktif ${tujuanAktif?.utasJudul || tujuanAktif?.utasId || "tidak diketahui"}. Pesan tidak dikirim.`);
  }
  return true;
}

// Target mention: bubble tertentu > @nama tegas > semua anggota.
// Hanya yang disebut yang menjawab; nama berspasi didukung.
export function targetMention(teks, anggota, bubbleTarget = null) {
  if (bubbleTarget) return [bubbleTarget];
  const disebut = anggota.filter((n) => teks.includes(`@${n}`));
  return disebut.length ? disebut : [...anggota];
}

// Koordinator tidak menutup sebelum yang ditugasi melapor (kecuali nyangkut
// yang dinyatakan). Kata lanjut/belum kelar = sesi belum selesai.
export function bolehMenutup({ ditugasi, sudahMelapor, nyangkut = [], kataSalim = "" }) {
  if (/^(lanjut|lanjut lagi|belum kelar|terus)\b/i.test(kataSalim.trim())) return false;
  return ditugasi.every((n) => sudahMelapor.includes(n) || nyangkut.includes(n));
}

// Saringan jawaban identik (pola gagal dobel di app lama).
export function saringJawabanDobel(jawaban) {
  const terlihat = new Set();
  return jawaban.filter((j) => {
    const kunci = `${j.dari}|${String(j.teks).trim()}`;
    if (terlihat.has(kunci)) return false;
    terlihat.add(kunci); return true;
  });
}
