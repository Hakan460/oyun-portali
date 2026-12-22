import Link from "next/link";
import HesapFormu from "../hesap/HesapFormu";
import { girisYap } from "../hesap/actions";

export default function GirisSayfasi() {
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Giriş yap</h1>
      <HesapFormu eylem={girisYap} />
      <p className="text-sm">
        Hesabın yok mu?{" "}
        <Link href="/kayit" className="text-blue-600 hover:underline">
          Kayıt ol
        </Link>
      </p>
    </main>
  );
}
