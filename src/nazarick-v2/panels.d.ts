export interface SubTugasProgres {
  anggota: string;
  tugas: string;
  selesai: boolean;
}
export interface KartuProgres {
  id: string;
  nama: string;
  koordinator: string;
  sumber: string;
  updateTerakhir: string;
  buktiUrl: string;
  subTugas: SubTugasProgres[];
}
export interface ButirAgenda {
  id: string;
  judul: string;
  sumber: string;
  waktu: string;
  penanggungJawab: string;
  catatan: string;
  selesai: boolean;
}
export declare const KUNCI_PROGRES: string;
export declare const KUNCI_AGENDA: string;
export declare function statusSelesai(status: unknown): boolean;
export declare function parseProgres(mentah: unknown): KartuProgres[];
export declare function ringkasanProgres(kartu: KartuProgres): {
  selesai: number;
  total: number;
  label: string;
};
export declare function parseAgenda(mentah: unknown): ButirAgenda[];
export declare function bacaPanel<T>(
  storage: Pick<Storage, "getItem"> | null | undefined,
  kunci: string,
  parser: (mentah: unknown) => T[]
): T[];
