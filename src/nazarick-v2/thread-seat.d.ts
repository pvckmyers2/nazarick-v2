export interface KursiUtas { akun: string; utasId: string; utasJudul: string }
export declare function buatKursiUtas(args: { akun: string; utasId: string; utasJudul?: string }): KursiUtas;
export declare function verifikasiTujuan(kursi: KursiUtas | null, tujuanAktif: { utasId: string; utasJudul?: string } | null): boolean;
export declare function targetMention(teks: string, anggota: string[], bubbleTarget?: string | null): string[];
export declare function bolehMenutup(args: { ditugasi: string[]; sudahMelapor: string[]; nyangkut?: string[]; kataSalim?: string }): boolean;
