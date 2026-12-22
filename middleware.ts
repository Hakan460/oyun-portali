// middleware.ts (Next.js 15 karşılığı — Next.js 16'daki proxy.ts ile aynı işlev)
import { NextResponse, type NextRequest } from "next/server";
import { dogrula } from "@/lib/jwt";

// İyimser kontrol: yalnızca çereze bakar, veritabanına gitmez.
// Asıl kontrol sayfada, Server Action'da ve Route Handler'da (DAL) tekrar yapılır.
export async function middleware(request: NextRequest) {
  const oturum = await dogrula(request.cookies.get("oturum")?.value);

  if (!oturum) {
    return NextResponse.redirect(new URL("/giris", request.nextUrl));
  }
  if (
    request.nextUrl.pathname.startsWith("/gorevler/yeni") &&
    oturum.rol !== "yonetici"
  ) {
    return NextResponse.redirect(new URL("/gorevler", request.nextUrl));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/profil", "/gorevler/yeni"],
};
