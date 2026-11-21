import Link from "next/link";
import { oyunlariGetir } from "@/lib/oyunlar";
import OyunKarti from "../components/OyunKarti";
import OyunEkleFormu from "./OyunEkleFormu";

export default async function OyunlarSayfasi() {
  const oyunlar = await oyunlariGetir();
  return (
    <main className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Oyunlar</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {oyunlar.map((oyun) => (
          <Link key={oyun.id} href={`/oyunlar/${oyun.id}`}>
            <OyunKarti baslik={oyun.baslik} tur={oyun.tur} />
          </Link>
        ))}
      </div>
      <OyunEkleFormu />
    </main>
  );
}
