import { type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { oyunlariGetir, oyunEkle } from "@/lib/oyunlar";

// GET /api/oyunlar  veya  /api/oyunlar?tur=Aksiyon
export async function GET(request: NextRequest) {
  const tur = request.nextUrl.searchParams.get("tur") ?? undefined;
  const liste = await oyunlariGetir(tur);
  return Response.json(liste);
}

// POST /api/oyunlar   gövde: { "baslik": "...", "tur": "...", "aciklama": "..." }
export async function POST(request: Request) {
  let govde: Record<string, unknown>;
  try {
    govde = await request.json();
  } catch {
    return Response.json({ hata: "Geçersiz JSON gövdesi" }, { status: 400 });
  }

  if (!govde.baslik || !govde.tur) {
    return Response.json({ hata: "baslik ve tur zorunludur" }, { status: 400 });
  }

  const yeni = await oyunEkle({
    baslik: String(govde.baslik),
    tur: String(govde.tur),
    aciklama: String(govde.aciklama ?? ""),
  });

  revalidatePath("/oyunlar");
  return Response.json(yeni, { status: 201 });
}
