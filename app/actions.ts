"use server";

import { revalidatePath } from "next/cache";
import { oyunEkle } from "@/lib/oyunlar";

export async function oyunEkleEylemi(formData: FormData) {
  const baslik = String(formData.get("baslik") ?? "").trim();
  const tur = String(formData.get("tur") ?? "").trim();
  const aciklama = String(formData.get("aciklama") ?? "").trim();
  if (!baslik || !tur) return; // basit doğrulama; ayrıntılısı 13. haftada
  await oyunEkle({ baslik, tur, aciklama });
  revalidatePath("/oyunlar"); // listeyi yeni oyunla yeniden üret
}
