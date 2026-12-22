import Link from "next/link";
import { girisGerekli } from "@/lib/dal";
import { tamamlananGorevleriGetir } from "@/lib/gorevler";
import { cikisYap } from "../hesap/actions";

export default async function ProfilSayfasi() {
  const kullanici = await girisGerekli(); // proxy/middleware olsa da olmasa da kontrol burada
  const tamamlananlar = await tamamlananGorevleriGetir(kullanici.id);
  const toplamXp = tamamlananlar.reduce((toplam, g) => toplam + g.xp, 0);

  return (
    <main className="p-6 space-y-6 max-w-xl">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Merhaba, {kullanici.ad}</h1>
        <p>
          Rolün:{" "}
          <b>{kullanici.rol === "yonetici" ? "Yönetici" : "Oyuncu"}</b>
        </p>
        <p className="text-lg">
          Toplam XP: <b>{toplamXp} XP</b>
        </p>
      </div>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Tamamlanan Görevler</h2>
        {tamamlananlar.length === 0 ? (
          <p className="text-sm text-slate-500">
            Henüz tamamladığın bir görev yok.{" "}
            <Link href="/gorevler" className="text-blue-600 hover:underline">
              Görevlere göz at
            </Link>
          </p>
        ) : (
          <ul className="space-y-2">
            {tamamlananlar.map((g) => (
              <li
                key={g.gorevId}
                className="p-3 rounded-lg border dark:border-slate-700 flex items-center justify-between"
              >
                <div>
                  <div className="font-semibold">{g.baslik}</div>
                  <div className="text-xs text-slate-500">{g.zorluk}</div>
                </div>
                <span className="font-semibold text-green-600 dark:text-green-400">
                  +{g.xp} XP
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="flex items-center gap-4">
        {kullanici.rol === "yonetici" && (
          <Link
            href="/gorevler/yeni"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            + Yeni görev ekle
          </Link>
        )}
        <form action={cikisYap}>
          <button className="border px-4 py-2 rounded dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800">
            Çıkış yap
          </button>
        </form>
      </div>
    </main>
  );
}
