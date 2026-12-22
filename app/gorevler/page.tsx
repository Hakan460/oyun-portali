import Link from "next/link";
import { gorevleriListele } from "@/lib/gorevler";

export default async function GorevlerSayfasi() {
  const gorevler = await gorevleriListele();

  return (
    <main className="p-6 space-y-4 max-w-xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Görevler</h1>
        <Link href="/gorevler/yeni" className="text-blue-600 hover:underline">
          + Yeni görev
        </Link>
      </div>
      <ul className="space-y-2">
        {gorevler.map((g) => (
          <li key={g.id} className="p-3 rounded-lg border dark:border-slate-700">
            <div className="font-semibold">{g.baslik}</div>
            {g.aciklama && (
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {g.aciklama}
              </p>
            )}
            <div className="text-sm text-slate-500">
              {g.zorluk} · {g.xp} XP {g.aktif ? "" : "· pasif"}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
