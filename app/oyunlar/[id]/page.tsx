import Link from "next/link";
import { notFound } from "next/navigation";
import { oyunGetir } from "@/lib/oyunlar";

export default async function OyunDetay({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const oyun = await oyunGetir(Number(id));
  if (!oyun) notFound();

  return (
    <main className="p-6 space-y-2">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-white">{oyun.baslik}</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400">Tür: {oyun.tur}</p>
      <p className="text-slate-700 dark:text-slate-300">{oyun.aciklama}</p>
      <div className="pt-4">
        <Link
          href="/oyunlar"
          className="text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          ← Oyunlara dön
        </Link>
      </div>
    </main>
  );
}
