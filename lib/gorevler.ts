import "server-only";

export interface Gorev {
  id: number;
  baslik: string;
  aciklama: string;
  xp: number;
  zorluk: "kolay" | "orta" | "zor";
  aktif: boolean;
}

// Şimdilik bellekte. Route Handler'lar ve sayfalar ayrı paketlere derlendiği için
// veriyi globalThis üzerinde tutuyoruz; böylece hepsi aynı diziyi görür.
// Kendi projenizde bu dosyadaki fonksiyonların içi veritabanı kodudur.
const depo = globalThis as unknown as { gorevler?: Gorev[]; sonId?: number };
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
const gorevler = depo.gorevler;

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
