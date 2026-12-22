import { revalidatePath } from "next/cache";
import { kullaniciRolGuncelle } from "@/lib/kullanicilar";
import { RolGuncelleSemasi } from "@/lib/semalar";
import { dogrulamaHatasi, govdeOku, hata, idOku, yetkiKontrol } from "@/lib/api";

type Baglam = { params: Promise<{ id: string }> };

// Bonus (Hafta 12): PATCH /api/kullanicilar/[id]  gövde: { "rol": "oyuncu" | "yonetici" }
// Yalnızca yönetici rol değiştirebilir; DAL rolü kayıttan okuduğu için eski çerezle bile yeni rol geçerli olur.
export async function PATCH(request: Request, { params }: Baglam) {
  const yetki = await yetkiKontrol("yonetici");
  if ("yanit" in yetki) return yetki.yanit;

  const id = idOku((await params).id);
  if (id === null) return hata(400, "Geçersiz id");

  const govde = await govdeOku(request);
  if (govde === undefined) return hata(400, "İstek gövdesi geçerli JSON olmalı");

  const sonuc = RolGuncelleSemasi.safeParse(govde);
  if (!sonuc.success) return dogrulamaHatasi(sonuc.error);

  const guncellenen = await kullaniciRolGuncelle(id, sonuc.data.rol);
  if (!guncellenen) return hata(404, "Kullanıcı bulunamadı");

  revalidatePath("/profil");
  return Response.json({
    id: guncellenen.id,
    ad: guncellenen.ad,
    rol: guncellenen.rol,
  });
}
