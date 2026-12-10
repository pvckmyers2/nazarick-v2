// Panel PROGRES / AGENDA Nazarick v2 — hanya membaca catatan resmi terstruktur
// (pembagian resmi Albedo / keputusan Salim-sama). Panel ini tidak menyerok
// chat dan tidak menyediakan ubah apa pun: Salim-sama hanya melihat status
// selesai / belum selesai.

export const KUNCI_PROGRES = "nazarick-v2.progres.v1";
export const KUNCI_AGENDA = "nazarick-v2.agenda.v1";

function teks(v) {
  return typeof v === "string" ? v.trim() : "";
}

export function statusSelesai(status) {
  if (status === true) return true;
  const s = teks(status).toLowerCase().replace(/\s+/g, " ");
  // Hanya status tuntas persis yang dihitung selesai. Negasi / proses /
  // "selesai sebagian" / "menunggu bukti" tidak boleh terbaca selesai
  // hanya karena mengandung kata "selesai".
  return ["selesai", "selesai terverifikasi", "done", "completed", "complete"].includes(s);
}

function daftarMentah(mentah) {
  let data = mentah;
  if (typeof mentah === "string") {
    if (!mentah.trim()) return [];
    try {
      data = JSON.parse(mentah);
    } catch {
      return [];
    }
  }
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.kartu)) return data.kartu;
  if (data && Array.isArray(data.agenda)) return data.agenda;
  return [];
}

// Satu kartu per PR/proyek resmi. Kartu tanpa nama, koordinator, atau sumber
// resmi dibuang — bukan ditebak dari chat.
export function parseProgres(mentah) {
  const kartu = [];
  for (const item of daftarMentah(mentah)) {
    if (!item || typeof item !== "object") continue;
    const nama = teks(item.nama);
    const koordinator = teks(item.koordinator);
    const sumber = teks(item.sumber);
    if (!nama || !koordinator || !sumber) continue;
    const subTugas = (Array.isArray(item.subTugas) ? item.subTugas : [])
      .filter((s) => s && teks(s.anggota) && teks(s.tugas))
      .map((s) => ({
        anggota: teks(s.anggota),
        tugas: teks(s.tugas),
        selesai: statusSelesai(s.status),
      }));
    kartu.push({
      id: teks(item.id) || nama,
      nama,
      koordinator,
      sumber,
      updateTerakhir: teks(item.updateTerakhir),
      buktiUrl: /^https?:\/\//i.test(teks(item.buktiUrl)) ? teks(item.buktiUrl) : "",
      subTugas,
    });
  }
  return kartu;
}

export function ringkasanProgres(kartu) {
  const total = kartu.subTugas.length;
  const selesai = kartu.subTugas.filter((s) => s.selesai).length;
  return { selesai, total, label: `${selesai} dari ${total} selesai` };
}

export function parseAgenda(mentah) {
  const agenda = [];
  for (const item of daftarMentah(mentah)) {
    if (!item || typeof item !== "object") continue;
    const judul = teks(item.judul);
    const sumber = teks(item.sumber);
    if (!judul || !sumber) continue;
    agenda.push({
      id: teks(item.id) || judul,
      judul,
      sumber,
      waktu: teks(item.waktu),
      penanggungJawab: teks(item.penanggungJawab),
      catatan: teks(item.catatan),
      selesai: statusSelesai(item.status),
    });
  }
  return agenda;
}

export function bacaPanel(storage, kunci, parser) {
  try {
    return parser(storage?.getItem(kunci) ?? "");
  } catch {
    return [];
  }
}
