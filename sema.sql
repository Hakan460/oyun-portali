-- Hafta 9: Oyun Platformu İlişkisel Veritabanı Şeması (PostgreSQL)
-- Kullanım:
--   CREATE DATABASE oyun_platformu;
--   \c oyun_platformu
--   \i sema.sql

-- 1. Oyuncular tablosu
CREATE TABLE oyuncular (
    id               integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    kullanici_adi    varchar(30) NOT NULL UNIQUE,
    eposta           text NOT NULL UNIQUE,
    seviye           integer NOT NULL DEFAULT 1 CHECK (seviye BETWEEN 1 AND 100),
    olusturma_tarihi timestamptz NOT NULL DEFAULT now()
);

-- 2. Oyunlar tablosu
CREATE TABLE oyunlar (
    id       integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    baslik   varchar(100) NOT NULL UNIQUE,
    tur      varchar(30) NOT NULL,
    aciklama text
);

-- 3. Skorlar tablosu (oyuncular 1:N skorlar, oyunlar 1:N skorlar)
CREATE TABLE skorlar (
    id           integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    oyuncu_id    integer NOT NULL REFERENCES oyuncular(id) ON DELETE CASCADE,
    oyun_id      integer NOT NULL REFERENCES oyunlar(id) ON DELETE CASCADE,
    puan         integer NOT NULL CHECK (puan >= 0),
    kayit_tarihi timestamptz NOT NULL DEFAULT now()
);

-- 4. Rozetler tablosu
CREATE TABLE rozetler (
    id       integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    ad       varchar(50) NOT NULL UNIQUE,
    aciklama text NOT NULL,
    nadir    boolean NOT NULL DEFAULT false
);

-- 5. Oyuncu Rozetleri ara tablosu (oyuncular N:M rozetler)
CREATE TABLE oyuncu_rozetleri (
    oyuncu_id      integer NOT NULL REFERENCES oyuncular(id) ON DELETE CASCADE,
    rozet_id       integer NOT NULL REFERENCES rozetler(id) ON DELETE CASCADE,
    kazanma_tarihi timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (oyuncu_id, rozet_id)
);

-- 6. Itemlar tablosu (Teslim: Oyun Envanteri)
CREATE TABLE itemlar (
    id    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    ad    varchar(100) NOT NULL UNIQUE,
    tur   varchar(30) NOT NULL,
    fiyat numeric(10, 2) NOT NULL CHECK (fiyat >= 0)
);

-- 7. Envanter ara tablosu (oyuncular N:M itemlar)
-- Bileşik birincil anahtar (oyuncu_id, item_id) sayesinde aynı item bir oyuncunun
-- envanterinde iki ayrı satır olarak bulunamaz; CHECK (adet >= 0) ile negatif adet engellenir.
CREATE TABLE envanter (
    oyuncu_id         integer NOT NULL REFERENCES oyuncular(id) ON DELETE CASCADE,
    item_id           integer NOT NULL REFERENCES itemlar(id) ON DELETE CASCADE,
    adet              integer NOT NULL DEFAULT 1 CHECK (adet >= 0),
    guncelleme_tarihi timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (oyuncu_id, item_id)
);
