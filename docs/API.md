# Dokumentasi Endpoint FitTrack API

Base URL lokal: `http://localhost:3000/api/v1`. Endpoint bertanda Auth membutuhkan header `Authorization: Bearer <token>`. Format response: `{ "success": true, "message": "...", "data": ... }`.

## Health
- `GET /health` — cek server dan koneksi MySQL.

## Authentication
- `POST /auth/register` — body `{ "nama":"...", "email":"...", "password":"..." }`.
- `POST /auth/login` — body `{ "email":"...", "password":"..." }`.
- `GET /auth/me` (Auth) — profil sesi aktif.

## Profil
- `PUT /profile` (Auth) — ubah `nama` dan/atau `email`.
- `POST /profile/photo` (Auth) — multipart form-data dengan nama field `foto`, format JPG/PNG/WEBP, maksimal 2 MB.
- `DELETE /profile/photo` (Auth) — hapus foto profil.

## Kategori Olahraga
- `GET /kategori` (Auth) — daftar/cari `?q=`.
- `GET /kategori/:id` (Auth) — detail.
- `POST /kategori` (Admin) — tambah.
- `PUT /kategori/:id` (Admin) — ubah.
- `DELETE /kategori/:id` (Admin) — hapus jika tidak digunakan.

## Data Olahraga
- `GET /olahraga` (Auth) — daftar/cari `?q=&id_kategori=&status=`.
- `GET /olahraga/:id` (Auth) — detail.
- `POST /olahraga` (Admin) — tambah.
- `PUT /olahraga/:id` (Admin) — ubah.
- `DELETE /olahraga/:id` (Admin) — hapus jika tidak direferensikan.

## Aktivitas Olahraga
- `GET /aktivitas` (Auth) — daftar aktivitas akun aktif; admin dapat melihat semua.
- `GET /aktivitas/:id` (Auth) — detail.
- `POST /aktivitas` (Auth) — tambah; `id_user` diambil dari token.
- `PUT /aktivitas/:id` (Auth) — ubah data milik sendiri.
- `DELETE /aktivitas/:id` (Auth) — hapus data milik sendiri.

Body contoh: `{ "id_olahraga":1, "tanggal":"2026-12-14", "durasi_menit":30, "intensitas":"sedang", "catatan":"Latihan sore" }`.

## Jadwal Olahraga
- `GET /jadwal` (Auth) — daftar jadwal.
- `GET /jadwal/:id` (Auth) — detail.
- `POST /jadwal` (Auth) — tambah.
- `PUT /jadwal/:id` (Auth) — ubah.
- `DELETE /jadwal/:id` (Auth) — hapus.

## Target Olahraga
- `GET /target` (Auth) — daftar target.
- `GET /target/:id` (Auth) — detail.
- `POST /target` (Auth) — tambah.
- `PUT /target/:id` (Auth) — ubah.
- `DELETE /target/:id` (Auth) — hapus.

## Riwayat & Statistik
- `GET /riwayat` (Auth) — riwayat aktivitas dengan nama olahraga dan kategori.
- `GET /statistik` (Auth) — total aktivitas, durasi, jadwal, dan target aktif.

Daftar endpoint mendukung `page` dan `limit` (maksimal 100); `q` tersedia untuk modul dengan kolom pencarian.
