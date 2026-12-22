# Oyun Platformu Veri Modeli — ER Diyagramı (Hafta 9)

Bu belge, PostgreSQL veritabanı şemasının ([sema.sql](sema.sql)) varlık–ilişki (ER) diyagramını ve tablo ilişkilerini özetler.

## ER Diyagramı

```mermaid
erDiagram
    oyuncular ||--o{ skorlar : "kaydeder (1:N)"
    oyunlar ||--o{ skorlar : "sahiptir (1:N)"
    oyuncular ||--o{ oyuncu_rozetleri : "kazanir (1:N)"
    rozetler ||--o{ oyuncu_rozetleri : "verilir (1:N)"
    oyuncular ||--o{ envanter : "tasir (1:N)"
    itemlar ||--o{ envanter : "bulunur (1:N)"

    oyuncular {
        integer id PK "GENERATED ALWAYS AS IDENTITY"
        varchar_30 kullanici_adi UK "NOT NULL"
        text eposta UK "NOT NULL"
        integer seviye "DEFAULT 1, CHECK 1..100"
        timestamptz olusturma_tarihi "DEFAULT now()"
    }

    oyunlar {
        integer id PK "GENERATED ALWAYS AS IDENTITY"
        varchar_100 baslik UK "NOT NULL"
        varchar_30 tur "NOT NULL"
        text aciklama
    }

    skorlar {
        integer id PK "GENERATED ALWAYS AS IDENTITY"
        integer oyuncu_id FK "ON DELETE CASCADE"
        integer oyun_id FK "ON DELETE CASCADE"
        integer puan "CHECK >= 0"
        timestamptz kayit_tarihi "DEFAULT now()"
    }

    rozetler {
        integer id PK "GENERATED ALWAYS AS IDENTITY"
        varchar_50 ad UK "NOT NULL"
        text aciklama "NOT NULL"
        boolean nadir "DEFAULT false"
    }

    oyuncu_rozetleri {
        integer oyuncu_id PK, FK "ON DELETE CASCADE"
        integer rozet_id PK, FK "ON DELETE CASCADE"
        timestamptz kazanma_tarihi "DEFAULT now()"
    }

    itemlar {
        integer id PK "GENERATED ALWAYS AS IDENTITY"
        varchar_100 ad UK "NOT NULL"
        varchar_30 tur "NOT NULL"
        numeric_10_2 fiyat "CHECK >= 0"
    }

    envanter {
        integer oyuncu_id PK, FK "ON DELETE CASCADE"
        integer item_id PK, FK "ON DELETE CASCADE"
        integer adet "DEFAULT 1, CHECK >= 0"
        timestamptz guncelleme_tarihi "DEFAULT now()"
    }
```

## İlişki Türleri ve Tasarım Kararları

| İlişki | Tür | Açıklama |
| --- | --- | --- |
| `oyuncular` — `skorlar` | Bire-çok (1:N) | Bir oyuncunun birden fazla skoru olabilir; her skor tek bir oyuncuya aittir. |
| `oyunlar` — `skorlar` | Bire-çok (1:N) | Bir oyuna ait çok sayıda skor olabilir; her skor tek bir oyuna aittir. |
| `oyuncular` — `rozetler` | Çoka-çok (N:M) | `oyuncu_rozetleri` ara tablosu ve `(oyuncu_id, rozet_id)` bileşik birincil anahtarıyla modellenmiştir. |
| `oyuncular` — `itemlar` | Çoka-çok (N:M) | Bir oyuncu birden fazla item'a sahip olabilir; aynı item birden fazla oyuncunun envanterinde bulunabilir. `envanter` ara tablosu ile modellenmiştir. |

## Envanter Kısıtları

- **Kesin fiyat tipi:** `itemlar.fiyat` için yuvarlama hatası yapmayan `numeric(10, 2)` ve `CHECK (fiyat >= 0)` kullanılmıştır.
- **Negatif adet engeli:** `envanter.adet` sütunu `CHECK (adet >= 0)` kısıtı ile korunur.
- **Tekil envanter satırı:** `PRIMARY KEY (oyuncu_id, item_id)` bileşik birincil anahtarı sayesinde aynı item bir oyuncunun envanterinde iki ayrı satır olarak bulunamaz.
- **Referans bütünlüğü:** Yabancı anahtarlar `ON DELETE CASCADE` ile tanımlanmıştır.
