// Cadangan & Pulihkan Nazarick v2 — sejak hari pertama.
// Format sama dengan web lama yang terbukti: JSON `nazarick-backup` v1 dan
// `.maam` terenkripsi (tempel teks Copy encrypted data + passphrase).
// Murni & bisa diuji; tidak ada nilai rahasia di repo. Passphrase hanya
// dipakai sesaat untuk dekripsi, tidak disimpan/dilog di sini.

export function parseBackupJson(text) {
  let data;
  try { data = JSON.parse(String(text).trim()); } catch {
    throw new Error("Cadangan bukan JSON yang valid.");
  }
  if (!data || data.app !== "nazarick-backup" || data.version !== 1 || !Array.isArray(data.accounts)) {
    throw new Error("Format cadangan tidak dikenal (wajib nazarick-backup v1).");
  }
  return data.accounts.map((a) => ({
    name: String(a?.name ?? "").trim(),
    email: String(a?.email ?? "").trim(),
    proxyUrl: a?.proxyUrl ?? null,
    cookies: Array.isArray(a?.cookies) ? a.cookies : [],
  })).filter((a) => a.name);
}

export function buatCadanganJson(accounts, exportedAt = Date.now()) {
  return JSON.stringify({
    app: "nazarick-backup", version: 1, exportedAt,
    accounts: accounts.map((a) => ({
      name: a.name, email: a.email ?? "", proxyUrl: a.proxyUrl ?? null,
      hasMetaCookies: Array.isArray(a.cookies) && a.cookies.length > 0,
      cookies: a.cookies ?? [],
    })),
  });
}

const cookieHidup = (c, nowSec) =>
  c && typeof c === "object" && (c.value ?? c.Value) &&
  !(Number(c.expirationDate ?? c.expires ?? 0) > 0 && Number(c.expirationDate ?? c.expires) < nowSec);

// Rencana pulihkan tanpa menimpa/mendobel: akun nama+email sama yang sudah
// ber-cookie dilewati; cookie kosong/kedaluwarsa dihitung perlu login.
export function rencanaPulihkan(akunCadangan, akunAda, nowSec = Date.now() / 1000) {
  const ada = new Map(akunAda.map((a) => [`${a.name}|${a.email ?? ""}`, a]));
  const masuk = [], dilewati = [], perluLogin = [];
  for (const a of akunCadangan) {
    const k = `${a.name}|${a.email ?? ""}`;
    const lama = ada.get(k) ?? akunAda.find((x) => x.name === a.name);
    if (lama && Array.isArray(lama.cookies) && lama.cookies.some((c) => cookieHidup(c, nowSec))) {
      dilewati.push(a.name); continue;
    }
    if (!a.cookies.some((c) => cookieHidup(c, nowSec))) { perluLogin.push(a.name); continue; }
    masuk.push({ ...a, existing: Boolean(lama) });
  }
  return { masuk, dilewati, perluLogin,
    laporan: `${masuk.length} masuk, ${dilewati.length} dilewati, ${perluLogin.length} perlu login` };
}

// Dekripsi envelope .maam persis sync_bundle.rs / web lama:
// magic MAAM_SYNC v1, PBKDF2-HMAC-SHA256 (iterations dari envelope),
// AES-256-GCM. `cryptoImpl` = node:crypto di server/test; di browser
// pemanggil memakai jalur server (cookie tidak pernah ke browser).
export function dekripsiMaam(text, passphrase, cryptoImpl) {
  let env;
  try { env = JSON.parse(String(text).trim()); } catch {
    throw new Error("Teks cadangan .maam tidak valid.");
  }
  if (!env || env.magic !== "MAAM_SYNC" || env.version !== 1 ||
      env.cipher !== "aes-256-gcm" || env.kdf !== "pbkdf2-sha256") {
    throw new Error("File bukan cadangan .maam Nazarick (MAAM_SYNC v1).");
  }
  const iterations = Number(env.iterations);
  if (!(iterations >= 10000 && iterations <= 1000000)) throw new Error("Cadangan .maam rusak (iterations).");
  const salt = Buffer.from(String(env.saltB64 || ""), "base64");
  const nonce = Buffer.from(String(env.nonceB64 || ""), "base64");
  const ct = Buffer.from(String(env.ciphertextB64 || ""), "base64");
  if (!salt.length || nonce.length !== 12 || ct.length <= 16) throw new Error("Cadangan .maam rusak.");
  const key = cryptoImpl.pbkdf2Sync(String(passphrase), salt, iterations, 32, "sha256");
  try {
    const d = cryptoImpl.createDecipheriv("aes-256-gcm", key, nonce);
    d.setAuthTag(ct.subarray(ct.length - 16));
    const plain = Buffer.concat([d.update(ct.subarray(0, ct.length - 16)), d.final()]);
    return JSON.parse(plain.toString("utf8"));
  } catch {
    throw new Error("Passphrase cadangan .maam salah atau file rusak; tidak ada akun yang diubah.");
  }
}

// Payload .maam -> daftar akun bentuk cadangan JSON (provider Muse saja).
export function akunDariPayloadMaam(payload) {
  const cookies = payload?.accountCookies ?? {};
  return (payload?.accounts ?? [])
    .filter((a) => !a.providerId || a.providerId === "muse")
    .map((a) => ({
      name: String(a.name ?? a.alias ?? "").trim(),
      email: String(a.email ?? "").trim(),
      proxyUrl: a.proxyUrl ?? null,
      cookies: cookies[`muse:${a.id}`] ?? cookies[a.id] ?? [],
    })).filter((a) => a.name);
}
