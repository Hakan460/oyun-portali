import { oyunGetir } from "@/lib/oyunlar";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const oyun = await oyunGetir(Number(id));
  if (!oyun) {
    return Response.json({ hata: "Oyun bulunamadı" }, { status: 404 });
  }
  return Response.json(oyun);
}
