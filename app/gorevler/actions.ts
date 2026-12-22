"use server";

import * as z from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { gorevOlustur } from "@/lib/gorevler";
import { GorevOlusturSemasi } from "@/lib/semalar";
import { mevcutKullanici } from "@/lib/dal";

export type FormDurumu = {
  hatalar?: Partial<Record<string, string[]>>;
  mesaj?: string;
  degerler?: Record<string, string>;
};

export async function gorevEkle(
  _onceki: FormDurumu,
  formData: FormData
): Promise<FormDurumu> {
  // Form yalnızca yöneticiye gösterilse de kontrol burada yapılır
  const kullanici = await mevcutKullanici();
  if (kullanici?.rol !== "yonetici") {
    return { mesaj: "Bu işlem için yönetici olmalısınız." };
  }

  const ham = {
    baslik: String(formData.get("baslik") ?? ""),
    aciklama: String(formData.get("aciklama") ?? ""),
    xp: String(formData.get("xp") ?? ""),
    zorluk: String(formData.get("zorluk") ?? ""),
  };

  const sonuc = GorevOlusturSemasi.safeParse({
    ...ham,
    aktif: formData.get("aktif") === "on",
  });
  if (!sonuc.success) {
    // Hataları ve girilen değerleri forma geri gönder
    return {
      hatalar: z.flattenError(sonuc.error).fieldErrors,
      degerler: ham,
    };
  }

  await gorevOlustur(sonuc.data);
  revalidatePath("/gorevler");
  redirect("/gorevler");
}
