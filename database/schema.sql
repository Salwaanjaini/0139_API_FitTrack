CREATE DATABASE IF NOT EXISTS fittrack_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE fittrack_db;

CREATE TABLE IF NOT EXISTS users (
 id_user INT UNSIGNED NOT NULL AUTO_INCREMENT,
 nama VARCHAR(100) NOT NULL,
 email VARCHAR(150) NOT NULL,
 password_hash VARCHAR(255) NOT NULL,
 role ENUM('admin','user') NOT NULL DEFAULT 'user',
 foto_path VARCHAR(255) NULL,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY (id_user), UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS kategori_olahraga (
 id_kategori INT UNSIGNED NOT NULL AUTO_INCREMENT,
 nama_kategori VARCHAR(100) NOT NULL,
 deskripsi TEXT NULL,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY (id_kategori), UNIQUE KEY uq_kategori_nama (nama_kategori)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS olahraga (
 id_olahraga INT UNSIGNED NOT NULL AUTO_INCREMENT,
 id_kategori INT UNSIGNED NOT NULL,
 nama_olahraga VARCHAR(120) NOT NULL,
 deskripsi TEXT NULL,
 status VARCHAR(30) NOT NULL DEFAULT 'aktif',
 PRIMARY KEY (id_olahraga), KEY idx_olahraga_kategori (id_kategori),
 CONSTRAINT fk_olahraga_kategori FOREIGN KEY (id_kategori) REFERENCES kategori_olahraga(id_kategori) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS aktivitas_olahraga (
 id_aktivitas INT UNSIGNED NOT NULL AUTO_INCREMENT,
 id_user INT UNSIGNED NOT NULL,
 id_olahraga INT UNSIGNED NOT NULL,
 tanggal DATE NOT NULL,
 durasi_menit INT UNSIGNED NOT NULL,
 intensitas VARCHAR(30) NULL,
 catatan TEXT NULL,
 PRIMARY KEY (id_aktivitas), KEY idx_aktivitas_user_tanggal (id_user,tanggal), KEY idx_aktivitas_olahraga (id_olahraga),
 CONSTRAINT fk_aktivitas_user FOREIGN KEY (id_user) REFERENCES users(id_user) ON UPDATE CASCADE ON DELETE CASCADE,
 CONSTRAINT fk_aktivitas_olahraga FOREIGN KEY (id_olahraga) REFERENCES olahraga(id_olahraga) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS jadwal_olahraga (
 id_jadwal INT UNSIGNED NOT NULL AUTO_INCREMENT,
 id_user INT UNSIGNED NOT NULL,
 id_olahraga INT UNSIGNED NOT NULL,
 tanggal DATE NOT NULL,
 waktu TIME NOT NULL,
 status VARCHAR(30) NOT NULL DEFAULT 'terjadwal',
 PRIMARY KEY (id_jadwal), KEY idx_jadwal_user_tanggal (id_user,tanggal), KEY idx_jadwal_olahraga (id_olahraga),
 CONSTRAINT fk_jadwal_user FOREIGN KEY (id_user) REFERENCES users(id_user) ON UPDATE CASCADE ON DELETE CASCADE,
 CONSTRAINT fk_jadwal_olahraga FOREIGN KEY (id_olahraga) REFERENCES olahraga(id_olahraga) ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS target_olahraga (
 id_target INT UNSIGNED NOT NULL AUTO_INCREMENT,
 id_user INT UNSIGNED NOT NULL,
 nama_target VARCHAR(120) NOT NULL,
 target_durasi_menit INT UNSIGNED NOT NULL,
 periode VARCHAR(30) NOT NULL,
 tanggal_mulai DATE NOT NULL,
 tanggal_selesai DATE NOT NULL,
 status VARCHAR(30) NOT NULL DEFAULT 'aktif',
 PRIMARY KEY (id_target), KEY idx_target_user_status (id_user,status),
 CONSTRAINT fk_target_user FOREIGN KEY (id_user) REFERENCES users(id_user) ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;
