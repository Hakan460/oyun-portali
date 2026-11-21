import { oyunEkleEylemi } from "../actions";

export default function OyunEkleFormu() {
  return (
    <form
      action={oyunEkleEylemi}
      className="grid gap-2 max-w-md p-4 rounded-lg border dark:border-slate-700"
    >
      <h2 className="text-lg font-semibold">Yeni oyun ekle</h2>
      <input
        name="baslik"
        placeholder="Başlık"
        required
        className="border p-2 rounded dark:bg-slate-800 dark:border-slate-700"
      />
      <input
        name="tur"
        placeholder="Tür (örn. Aksiyon)"
        required
        className="border p-2 rounded dark:bg-slate-800 dark:border-slate-700"
      />
      <textarea
        name="aciklama"
        placeholder="Kısa açıklama"
        className="border p-2 rounded dark:bg-slate-800 dark:border-slate-700"
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded"
      >
        Ekle
      </button>
    </form>
  );
}
