import Link from "next/link";
import HesapFormu from "../hesap/HesapFormu";
import { kayitOl } from "../hesap/actions";

export default function KayitSayfasi() {
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Kayıt ol</h1>
      <HesapFormu eylem={kayitOl} kayit />
      <p className="text-sm">
        Zaten hesabın var mı?{" "}
        <Link href="/giris" className="text-blue-600 hover:underline">
          Giriş yap
        </Link>
      </p>
    </main>
  );
}
