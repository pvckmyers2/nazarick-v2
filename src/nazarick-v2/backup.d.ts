export interface AkunCadangan {
  name: string; email: string; proxyUrl: string | null;
  cookies: Array<Record<string, unknown>>;
}
export declare function parseBackupJson(text: string): AkunCadangan[];
export declare function buatCadanganJson(
  accounts: Array<{ name: string; email?: string; proxyUrl?: string | null; cookies?: unknown[] }>,
  exportedAt?: number
): string;
export declare function rencanaPulihkan(
  akunCadangan: AkunCadangan[],
  akunAda: Array<{ name: string; email?: string; cookies?: unknown[] }>,
  nowSec?: number
): { masuk: Array<AkunCadangan & { existing: boolean }>; dilewati: string[]; perluLogin: string[]; laporan: string };
