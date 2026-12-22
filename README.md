# Oyun Portalı

Next.js (App Router) + TypeScript + Tailwind CSS ile geliştirilen full-stack oyun portalı ve görev (quest) platformu.

## Kurulum ve Çalıştırma

1. Bağımlılıkları kurun:
   ```bash
   npm install
   ```
2. Proje kökünde `.env.local` dosyası oluşturun (örnek için `.env.example` dosyasına bakın):
   ```env
   OTURUM_ANAHTARI=<openssl rand -base64 32 çıktısı>
   YONETICI_EPOSTA=hoca@ornek.edu.tr
   ```
3. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```
   Tarayıcıda http://localhost:3000 adresini açın.

## Haftalık Özellik Özeti

- **Hafta 6:** Responsive Tailwind CSS düzeni, `OyunKarti` bileşeni ve dark mode (`TemaSaglayici`, `TemaButonu`).
- **Hafta 7:** Oyun kataloğu veri katmanı (`lib/oyunlar.ts`), `/api/oyunlar` & `/api/oyunlar/[id]` Route Handler'ları, Server Action ile oyun ekleme formu ve dinamik `/oyunlar/[id]` detay sayfası.
- **Hafta 9:** PostgreSQL ilişkisel veri modeli (`sema.sql`), çoka-çok envanter tabloları (`itemlar`, `envanter`), örnek veriler (`ornek_veri.sql`) ve ER diyagramı (`ER_DIYAGRAMI.md`).
- **Hafta 11:** Görev (Quest) CRUD API'si (`/api/gorevler`, `/api/gorevler/[id]`, `/api/gorevler/[id]/tamamla`), Zod 4 doğrulama şemaları (`lib/semalar.ts`), tutarlı hata yanıtları (`lib/api.ts`), `server-only` koruması ve `useActionState` tabanlı `GorevFormu`.
- **Hafta 12:** Özel imzalı JWT oturum katmanı (`jose`, `HttpOnly` çerez, `node:crypto` `scrypt` + tuz + `timingSafeEqual`), Veri Erişim Katmanı (`lib/dal.ts`), iyimser `middleware.ts` (Next.js 15 / `proxy.ts` karşılığı) yönlendirmesi, kayıt/giriş/profil sayfaları, `/api/oturum`, oturuma bağlı görev tamamlama ve yönetici için rol güncelleme ucu (`PATCH /api/kullanicilar/[id]`).

## Kimlik Doğrulama Seçimi

Bu projede kimlik doğrulama ve yetkilendirme için Hafta 12 kapsamındaki **kendi yazdığımız durumsuz JWT (`jose`) + `scrypt` parola hash + DAL (Data Access Layer)** mimarisi kullanılmıştır. Tüm yazma işlemlerinde ve korumalı sayfalarda rol kontrolü sunucu tarafında kayıttan okunarak yapılır.
