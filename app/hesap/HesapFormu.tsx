"use client";

import { useActionState } from "react";
import type { HesapDurumu } from "./actions";

type Props = {
  eylem: (onceki: HesapDurumu, formData: FormData) => Promise<HesapDurumu>;
  kayit?: boolean; // true: kayıt formu (ad alanı da var)
};

export default function HesapFormu({ eylem, kayit = false }: Props) {
  const [durum, formAction, bekliyor] = useActionState(eylem, {});
  const h = durum.hatalar;
  const alan = "border p-2 rounded dark:bg-slate-800 dark:border-slate-700";
  const hataYazisi = "text-sm text-red-600";

  return (
    <form action={formAction} className="grid gap-3 max-w-sm">
      {kayit && (
        <label className="grid gap-1">
          Ad
          <input
            name="ad"
            defaultValue={durum.degerler?.ad}
            className={alan}
          />
          {h?.ad && <span className={hataYazisi}>{h.ad[0]}</span>}
        </label>
      )}
      <label className="grid gap-1">
        E-posta
        <input
          name="eposta"
          type="email"
          defaultValue={durum.degerler?.eposta}
          className={alan}
        />
        {h?.eposta && <span className={hataYazisi}>{h.eposta[0]}</span>}
      </label>
      <label className="grid gap-1">
        Parola
        <input name="parola" type="password" className={alan} />
        {h?.parola && <span className={hataYazisi}>{h.parola[0]}</span>}
      </label>

      {durum.mesaj && (
        <p aria-live="polite" className={hataYazisi}>
          {durum.mesaj}
        </p>
      )}

      <button
        disabled={bekliyor}
        className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded disabled:opacity-50"
      >
        {bekliyor ? "Bekleyin…" : kayit ? "Kayıt ol" : "Giriş yap"}
      </button>
    </form>
  );
}
