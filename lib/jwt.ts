import { SignJWT, jwtVerify } from "jose";

export type OturumRol = "oyuncu" | "yonetici";
export type OturumVerisi = { kullaniciId: number; rol: OturumRol };

function anahtarGetir() {
  return new TextEncoder().encode(process.env.OTURUM_ANAHTARI);
}

// JWT imzalanır, şifrelenmez: içeriğini herkes okuyabilir, ama kimse değiştiremez
export async function imzala(veri: OturumVerisi) {
  return new SignJWT(veri)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(anahtarGetir());
}

export async function dogrula(
  token: string | undefined
): Promise<OturumVerisi | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify<OturumVerisi>(token, anahtarGetir(), {
      algorithms: ["HS256"],
    });
    return { kullaniciId: payload.kullaniciId, rol: payload.rol };
  } catch {
    return null; // imza bozuk veya süresi dolmuş
  }
}
