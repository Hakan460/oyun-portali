-- Hafta 9: Örnek Veri, Kısıt Testleri ve Temel Sorgular
-- Önce \i sema.sql çalıştırılmış olmalıdır.

-- =========================================================
-- Adım 3: Örnek veri ekleme
-- =========================================================

INSERT INTO oyuncular (kullanici_adi, eposta) VALUES
    ('ayse', 'ayse@ornek.com'),
    ('mehmet', 'mehmet@ornek.com');

INSERT INTO oyunlar (baslik, tur, aciklama) VALUES
    ('Uzay Avcısı', 'Aksiyon', 'Galaksiyi istilacılardan koru.'),
    ('Bulmaca Krallığı', 'Bulmaca', '100 bölümlük mantık macerası.');

INSERT INTO skorlar (oyuncu_id, oyun_id, puan) VALUES
    (1, 1, 1500),
    (1, 2, 900),
    (2, 1, 2100);

INSERT INTO rozetler (ad, aciklama, nadir) VALUES
    ('İlk Adım', 'İlk skorunu kaydet.', false),
    ('Usta Avcı', 'Uzay Avcısında 2000 puanı geç.', true);

INSERT INTO oyuncu_rozetleri (oyuncu_id, rozet_id) VALUES
    (1, 1),
    (2, 1),
    (2, 2);

-- Envanter sistemi örnek verileri
INSERT INTO itemlar (ad, tur, fiyat) VALUES
    ('Can İksiri', 'Tüketilebilir', 25.50),
    ('Plazma Kalkanı', 'Zırh', 149.99),
    ('Lazer Kılıcı', 'Silah', 299.00);

INSERT INTO envanter (oyuncu_id, item_id, adet) VALUES
    (1, 1, 5),
    (1, 2, 1),
    (2, 1, 2),
    (2, 3, 1);

-- =========================================================
-- Adım 4: Kısıt sınamaları (Her biri hata vermelidir)
-- =========================================================

-- Var olmayan oyuncuya skor (FOREIGN KEY ihlali)
-- INSERT INTO skorlar (oyuncu_id, oyun_id, puan) VALUES (99, 1, 500);

-- Negatif puan (CHECK ihlali)
-- INSERT INTO skorlar (oyuncu_id, oyun_id, puan) VALUES (1, 1, -10);

-- Aynı e-posta ikinci kez (UNIQUE ihlali)
-- INSERT INTO oyuncular (kullanici_adi, eposta) VALUES ('ayse2', 'ayse@ornek.com');

-- Aynı rozet aynı oyuncuya ikinci kez (Bileşik PRIMARY KEY ihlali)
-- INSERT INTO oyuncu_rozetleri (oyuncu_id, rozet_id) VALUES (1, 1);

-- Negatif envanter adedi (CHECK ihlali)
-- INSERT INTO envanter (oyuncu_id, item_id, adet) VALUES (1, 3, -2);

-- Aynı item aynı oyuncunun envanterinde ikinci kez (Bileşik PRIMARY KEY ihlali)
-- INSERT INTO envanter (oyuncu_id, item_id, adet) VALUES (1, 1, 3);

-- =========================================================
-- Adım 5: Basit sorgular
-- =========================================================

SELECT * FROM oyuncular;
SELECT puan, kayit_tarihi FROM skorlar WHERE oyuncu_id = 1;
SELECT ad FROM rozetler WHERE nadir = true;
SELECT * FROM itemlar;
SELECT item_id, adet FROM envanter WHERE oyuncu_id = 1;
