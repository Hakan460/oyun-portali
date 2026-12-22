import * as z from "zod";
import { GirisSemasi } from "@/lib/semalar";
import { kimlikDogrula, mevcutKullanici } from "@/lib/dal";
import { oturumOlustur, oturumSil } from "@/lib/oturum";
import { govdeOku, hata } from "@/lib/api";

// GET /api/oturum → giriş yapmış kullanıcı
export async function GET() {
  const kullanici = await mevcutKullanici();
  if (!kullanici) return hata(401, "Giriş yapılmamış");
  return Response.json(kullanici);
}

// POST /api/oturum → giriş yap, oturum çerezini ayarla
export async function POST(request: Request) {
  const govde = await govdeOku(request);
  if (govde === undefined) return hata(400, "İstek gövdesi geçerli JSON olmalı");

  const sonuc = GirisSemasi.safeParse(govde);
  if (!sonuc.success) {
    return hata(400, "Geçersiz girdi", z.flattenError(sonuc.error).fieldErrors);
  }

  const kullanici = await kimlikDogrula(sonuc.data.eposta, sonuc.data.parola);
  if (!kullanici) return hata(401, "E-posta veya parola hatalı");

  await oturumOlustur({ kullaniciId: kullanici.id, rol: kullanici.rol });
  return Response.json({
    id: kullanici.id,
    ad: kullanici.ad,
    rol: kullanici.rol,
  });
}

// DELETE /api/oturum → çıkış yap
export async function DELETE() {
  await oturumSil();
  return new Response(null, { status: 204 });
}
