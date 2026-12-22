import "server-only";

export type Rol = "oyuncu" | "yonetici";

export interface Kullanici {
  id: number;
  ad: string;
  eposta: string;
  parolaHash: string;
  rol: Rol;
}

// Bellekte (Hafta 11'deki gibi globalThis üzerinde); kendi projenizde veritabanı
const depo = globalThis as unknown as {
  kullanicilar?: Kullanici[];
  sonKullaniciId?: number;
};
depo.kullanicilar ??= [];
const kullanicilar = depo.kullanicilar;

export async function kullaniciBulEposta(eposta: string) {
  return kullanicilar.find((k) => k.eposta === eposta);
}

export async function kullaniciGetir(id: number) {
  return kullanicilar.find((k) => k.id === id);
}

export async function kullaniciOlustur(veri: {
  ad: string;
  eposta: string;
  parolaHash: string;
}) {
  depo.sonKullaniciId = (depo.sonKullaniciId ?? 0) + 1;
  // .env.local'daki YONETICI_EPOSTA ile kayıt olan kişi yönetici olur
  const yoneticiEposta = process.env.YONETICI_EPOSTA?.trim().toLowerCase();
  const rol: Rol =
    yoneticiEposta && veri.eposta === yoneticiEposta ? "yonetici" : "oyuncu";
  const yeni: Kullanici = { id: depo.sonKullaniciId, ...veri, rol };
  kullanicilar.push(yeni);
  return yeni;
}

// Bonus: Yönetici tarafından bir kullanıcının rolünü güncelleme
export async function kullaniciRolGuncelle(id: number, rol: Rol) {
  const kullanici = kullanicilar.find((k) => k.id === id);
  if (!kullanici) return undefined;
  kullanici.rol = rol;
  return kullanici;
}
