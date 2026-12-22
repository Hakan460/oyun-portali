"use client";

import { useActionState } from "react";
import { gorevEkle, type FormDurumu } from "../actions";

const baslangic: FormDurumu = {};

export default function GorevFormu() {
  const [durum, formAction, bekliyor] = useActionState(gorevEkle, baslangic);
  const h = durum.hatalar;
  const d = durum.degerler;

  return (
    <form action={formAction} className="grid gap-3 max-w-md">
      <label className="grid gap-1">
        Başlık
        <input
          name="baslik"
          defaultValue={d?.baslik}
          className="border p-2 rounded dark:bg-slate-800 dark:border-slate-700"
        />
        {h?.baslik && <span className="text-sm text-red-600">{h.baslik[0]}</span>}
      </label>

      <label className="grid gap-1">
        Açıklama
        <textarea
          name="aciklama"
          defaultValue={d?.aciklama}
          className="border p-2 rounded dark:bg-slate-800 dark:border-slate-700"
        />
        {h?.aciklama && (
          <span className="text-sm text-red-600">{h.aciklama[0]}</span>
        )}
      </label>

      <label className="grid gap-1">
        XP
        <input
          name="xp"
          type="number"
          defaultValue={d?.xp}
          className="border p-2 rounded dark:bg-slate-800 dark:border-slate-700"
        />
        {h?.xp && <span className="text-sm text-red-600">{h.xp[0]}</span>}
      </label>

      <label className="grid gap-1">
        Zorluk
        <select
          name="zorluk"
          defaultValue={d?.zorluk ?? "kolay"}
          className="border p-2 rounded dark:bg-slate-800 dark:border-slate-700"
        >
          <option value="kolay">Kolay</option>
          <option value="orta">Orta</option>
          <option value="zor">Zor</option>
        </select>
        {h?.zorluk && <span className="text-sm text-red-600">{h.zorluk[0]}</span>}
      </label>

      <label className="flex items-center gap-2">
        <input name="aktif" type="checkbox" defaultChecked /> Aktif
      </label>

      {durum.mesaj && <p className="text-sm text-red-600">{durum.mesaj}</p>}

      <button
        disabled={bekliyor}
        className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded disabled:opacity-50"
      >
        {bekliyor ? "Kaydediliyor…" : "Görevi ekle"}
      </button>
    </form>
  );
}
