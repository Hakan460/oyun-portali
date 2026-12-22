import { revalidatePath } from "next/cache";
import {
  gorevGetir,
  gorevTamamlaKaydet,
  kullaniciGoreviTamamladiMi,
  tamamlananGorevleriGetir,
} from "@/lib/gorevler";
import { hata, idOku, yetkiKontrol } from "@/lib/api";

type Baglam = { params: Promise<{ id: string }> };

// Hafta 12 Ödev: POST /api/gorevler/[id]/tamamla
// Giriş yapmış herhangi bir kullanıcı (rol şartı yok) görevi tamamlayabilir.
// Aynı kullanıcı aynı görevi ikinci kez tamamlarsa 409 döner; başka kullanıcı tamamlayabilir.
export async function POST(_request: Request, { params }: Baglam) {
  const yetki = await yetkiKontrol();
  if ("yanit" in yetki) return yetki.yanit;

  const id = idOku((await params).id);
  if (id === null) return hata(400, "Geçersiz id");

  const gorev = await gorevGetir(id);
  if (!gorev) return hata(404, "Görev bulunamadı");
  if (!gorev.aktif) return hata(409, "Pasif görev tamamlanamaz");

  const { kullanici } = yetki;
  if (await kullaniciGoreviTamamladiMi(kullanici.id, gorev.id)) {
    return hata(409, "Bu görevi zaten tamamladınız");
  }

  await gorevTamamlaKaydet(kullanici.id, gorev);
  revalidatePath("/profil");

  const tamamlananlar = await tamamlananGorevleriGetir(kullanici.id);
  const toplamXp = tamamlananlar.reduce((t, g) => t + g.xp, 0);

  return Response.json({
    oyuncu: kullanici.ad,
    gorevId: gorev.id,
    kazanilanXp: gorev.xp,
    toplamXp,
  });
}
