import "server-only";

export interface Gorev {
  id: number;
  baslik: string;
  aciklama: string;
  xp: number;
  zorluk: "kolay" | "orta" | "zor";
  aktif: boolean;
}

export interface TamamlananGorev {
  kullaniciId: number;
  gorevId: number;
  baslik: string;
  xp: number;
  zorluk: Gorev["zorluk"];
  tamamlanmaTarihi: string;
}

// Şimdilik bellekte. Route Handler'lar ve sayfalar ayrı paketlere derlendiği için
// veriyi globalThis üzerinde tutuyoruz; böylece hepsi aynı diziyi görür.
const depo = globalThis as unknown as {
  gorevler?: Gorev[];
  sonId?: number;
  tamamlananlar?: TamamlananGorev[];
};
depo.gorevler ??= [
  {
    id: 1,
    baslik: "İlk giriş",
    aciklama: "Platforma ilk kez giriş yap.",
    xp: 10,
    zorluk: "kolay",
    aktif: true,
  },
  {
    id: 2,
    baslik: "Quiz ustası",
    aciklama: "Bir quizi hatasız bitir.",
    xp: 50,
    zorluk: "zor",
    aktif: true,
  },
];
depo.sonId ??= 2;
depo.tamamlananlar ??= [];
const gorevler = depo.gorevler;
const tamamlananlar = depo.tamamlananlar;

export async function gorevleriListele(
  filtre: { zorluk?: Gorev["zorluk"]; aktif?: boolean } = {}
) {
  return gorevler.filter(
    (g) =>
      (filtre.zorluk === undefined || g.zorluk === filtre.zorluk) &&
      (filtre.aktif === undefined || g.aktif === filtre.aktif)
  );
}

export async function gorevGetir(id: number) {
  return gorevler.find((g) => g.id === id);
}

export async function gorevOlustur(veri: Omit<Gorev, "id">) {
  depo.sonId = (depo.sonId ?? 0) + 1;
  const yeni: Gorev = { id: depo.sonId, ...veri };
  gorevler.push(yeni);
  return yeni;
}

export async function gorevGuncelle(
  id: number,
  degisiklik: Partial<Omit<Gorev, "id">>
) {
  const gorev = gorevler.find((g) => g.id === id);
  if (!gorev) return undefined;
  Object.assign(gorev, degisiklik);
  return gorev;
}

export async function gorevSil(id: number) {
  const sira = gorevler.findIndex((g) => g.id === id);
  if (sira === -1) return false;
  gorevler.splice(sira, 1);
  return true;
}

// Hafta 12 Ödev: Her kullanıcının tamamladığı görevleri ayrı takip et
export async function kullaniciGoreviTamamladiMi(
  kullaniciId: number,
  gorevId: number
) {
  return tamamlananlar.some(
    (t) => t.kullaniciId === kullaniciId && t.gorevId === gorevId
  );
}

export async function gorevTamamlaKaydet(kullaniciId: number, gorev: Gorev) {
  const kayit: TamamlananGorev = {
    kullaniciId,
    gorevId: gorev.id,
    baslik: gorev.baslik,
    xp: gorev.xp,
    zorluk: gorev.zorluk,
    tamamlanmaTarihi: new Date().toISOString(),
  };
  tamamlananlar.push(kayit);
  return kayit;
}

export async function tamamlananGorevleriGetir(kullaniciId: number) {
  return tamamlananlar.filter((t) => t.kullaniciId === kullaniciId);
}
