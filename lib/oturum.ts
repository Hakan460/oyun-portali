import "server-only";
import { cookies } from "next/headers";
import { dogrula, imzala, type OturumVerisi } from "./jwt";

export { dogrula, imzala, type OturumVerisi };

const YEDI_GUN = 7 * 24 * 60 * 60 * 1000;

export async function oturumOlustur(veri: OturumVerisi) {
  const cerezler = await cookies();
  cerezler.set("oturum", await imzala(veri), {
    httpOnly: true, // tarayıcıdaki JavaScript okuyamaz
    secure: process.env.NODE_ENV === "production", // canlıda yalnızca HTTPS
    sameSite: "lax",
    path: "/",
    expires: new Date(Date.now() + YEDI_GUN),
  });
}

export async function oturumSil() {
  (await cookies()).delete("oturum");
}

export async function oturumuOku() {
  return dogrula((await cookies()).get("oturum")?.value);
}
