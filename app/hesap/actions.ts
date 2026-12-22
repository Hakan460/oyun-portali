"use server";

import * as z from "zod";
import { redirect } from "next/navigation";
import { KayitSemasi, GirisSemasi } from "@/lib/semalar";
import { kullaniciBulEposta, kullaniciOlustur } from "@/lib/kullanicilar";
import { parolaHashle } from "@/lib/parola";
import { oturumOlustur, oturumSil } from "@/lib/oturum";
import { kimlikDogrula } from "@/lib/dal";

export type HesapDurumu = {
  hatalar?: Partial<Record<string, string[]>>;
  mesaj?: string;
  degerler?: { ad?: string; eposta?: string };
};

export async function kayitOl(
  _onceki: HesapDurumu,
  formData: FormData
): Promise<HesapDurumu> {
  const ham = {
    ad: String(formData.get("ad") ?? ""),
    eposta: String(formData.get("eposta") ?? ""),
    parola: String(formData.get("parola") ?? ""),
  };
  const degerler = { ad: ham.ad, eposta: ham.eposta }; // parola asla geri gönderilmez

  const sonuc = KayitSemasi.safeParse(ham);
  if (!sonuc.success) {
    return { hatalar: z.flattenError(sonuc.error).fieldErrors, degerler };
  }

  const { ad, eposta, parola } = sonuc.data;
  if (await kullaniciBulEposta(eposta)) {
    return { mesaj: "Bu e-posta ile kayıtlı bir hesap var.", degerler };
  }

  const kullanici = await kullaniciOlustur({
    ad,
    eposta,
    parolaHash: await parolaHashle(parola),
  });
  await oturumOlustur({ kullaniciId: kullanici.id, rol: kullanici.rol });
  redirect("/profil");
}

export async function girisYap(
  _onceki: HesapDurumu,
  formData: FormData
): Promise<HesapDurumu> {
  const ham = {
    eposta: String(formData.get("eposta") ?? ""),
    parola: String(formData.get("parola") ?? ""),
  };
  const degerler = { eposta: ham.eposta };

  const sonuc = GirisSemasi.safeParse(ham);
  if (!sonuc.success) {
    return { hatalar: z.flattenError(sonuc.error).fieldErrors, degerler };
  }

  const kullanici = await kimlikDogrula(sonuc.data.eposta, sonuc.data.parola);
  // Hangisinin yanlış olduğunu söylemiyoruz: e-posta mı, parola mı
  if (!kullanici) return { mesaj: "E-posta veya parola hatalı.", degerler };

  await oturumOlustur({ kullaniciId: kullanici.id, rol: kullanici.rol });
  redirect("/profil");
}

export async function cikisYap() {
  await oturumSil();
  redirect("/giris");
}
