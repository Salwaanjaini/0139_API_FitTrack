USE fittrack_db;
INSERT IGNORE INTO kategori_olahraga (nama_kategori,deskripsi) VALUES
('Kardio','Olahraga untuk melatih daya tahan jantung dan paru-paru.'),
('Kekuatan','Olahraga untuk meningkatkan kekuatan otot.'),
('Fleksibilitas','Olahraga untuk melatih kelenturan tubuh.');
INSERT INTO olahraga (id_kategori,nama_olahraga,deskripsi,status)
SELECT id_kategori,'Lari','Aktivitas kardio dengan berlari.','aktif' FROM kategori_olahraga k
WHERE nama_kategori='Kardio' AND NOT EXISTS (SELECT 1 FROM olahraga WHERE nama_olahraga='Lari');
INSERT INTO olahraga (id_kategori,nama_olahraga,deskripsi,status)
SELECT id_kategori,'Bersepeda','Aktivitas kardio menggunakan sepeda.','aktif' FROM kategori_olahraga k
WHERE nama_kategori='Kardio' AND NOT EXISTS (SELECT 1 FROM olahraga WHERE nama_olahraga='Bersepeda');
INSERT INTO olahraga (id_kategori,nama_olahraga,deskripsi,status)
SELECT id_kategori,'Push Up','Latihan kekuatan menggunakan berat badan.','aktif' FROM kategori_olahraga k
WHERE nama_kategori='Kekuatan' AND NOT EXISTS (SELECT 1 FROM olahraga WHERE nama_olahraga='Push Up');
INSERT INTO olahraga (id_kategori,nama_olahraga,deskripsi,status)
SELECT id_kategori,'Yoga','Latihan fleksibilitas dan keseimbangan.','aktif' FROM kategori_olahraga k
WHERE nama_kategori='Fleksibilitas' AND NOT EXISTS (SELECT 1 FROM olahraga WHERE nama_olahraga='Yoga');
