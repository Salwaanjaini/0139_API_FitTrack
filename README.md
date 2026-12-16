# FitTrack Backend

REST API backend untuk aplikasi mobile **FitTrack**, aplikasi pencatatan dan pengelolaan aktivitas olahraga yang dibangun menggunakan **Node.js, Express.js, dan MySQL**.

Backend ini menyediakan layanan autentikasi pengguna, pengelolaan kategori olahraga, data olahraga, pencatatan aktivitas, jadwal olahraga, target olahraga, riwayat aktivitas, statistik, serta manajemen profil pengguna.

## Teknologi yang Digunakan

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL
- **Authentication:** JSON Web Token (JWT)
- **Password Hashing:** bcrypt
- **File Upload:** Multer
- **Testing:** Node.js Test Runner
- **API Architecture:** RESTful API

## Struktur Folder

```text
FitTrack_Backend/
├── database/
│   ├── seeds/
│   │   └── seedAdmin.js       # Seeding akun admin awal
│   ├── schema.sql             # Struktur tabel database
│   └── seed.sql               # Data awal database
├── docs/
│   └── API.md                 # Dokumentasi REST API
├── src/
│   ├── config/
│   │   └── database.js        # Konfigurasi koneksi MySQL
│   ├── constants/
│   │   └── resources.js       # Konstanta resource aplikasi
│   ├── controllers/           # Handler request dan response
│   │   ├── authController.js
│   │   ├── historyController.js
│   │   ├── profileController.js
│   │   └── resourceController.js
│   ├── middlewares/           # Middleware autentikasi,
│   │   ├── auth.js            # JWT authentication
│   │   ├── errorHandler.js    # Centralized error handling
│   │   └── upload.js          # File upload middleware
│   ├── routes/                # Definisi endpoint REST API
│   │   ├── authRoutes.js
│   │   ├── index.js
│   │   ├── profileRoutes.js
│   │   └── resourceRoutes.js
│   ├── services/
│   │   └── resourceService.js # Business logic resource
│   ├── utils/                 # Helper dan utility aplikasi
│   ├── app.js                 # Inisialisasi Express application
│   └── server.js              # Entry point server
├── tests/
│   └── appError.test.js       # Error handling tests
├── uploads/                   # Penyimpanan file upload
├── .env.example               # Template environment variables
├── .gitignore
├── package.json
└── package-lock.json
```

## Database Structure

Database FitTrack menggunakan MySQL dengan enam tabel utama:

1. `users` — Menyimpan data pengguna dan akun.
2. `kategori_olahraga` — Menyimpan kategori olahraga.
3. `olahraga` — Menyimpan informasi jenis olahraga.
4. `aktivitas_olahraga` — Menyimpan catatan aktivitas olahraga pengguna.
5. `jadwal_olahraga` — Menyimpan jadwal olahraga pengguna.
6. `target_olahraga` — Menyimpan target aktivitas olahraga pengguna.

## Setup Lokal

1. Buat database MySQL dengan nama `fittrack_db`.

2. Import struktur database melalui:

   `database/schema.sql`

3. Import data awal melalui:

   `database/seed.sql`

4. Salin `.env.example` menjadi `.env`, kemudian sesuaikan konfigurasi database dan JWT secret.

5. Install dependencies:

   ```bash
   npm install
   ```

6. Buat akun Admin awal:

   ```bash
   npm run seed:admin
   ```

7. Jalankan server dalam mode development:

   ```bash
   npm run dev
   ```

8. Jalankan integration test:

   ```bash
   npm test
   ```

## Base URL

```text
http://localhost:3000/api/v1
```

## Daftar Endpoint REST API

Seluruh endpoint menggunakan prefix `/api/v1`.

### Health Check

- `GET /api/v1` — Memeriksa status dan ketersediaan FitTrack API.

### Authentication & Session

- `POST /api/v1/auth/register` — Registrasi akun pengguna baru.
- `POST /api/v1/auth/login` — Login pengguna menggunakan kredensial akun.
- `GET /api/v1/auth/me` *(Auth)* — Mendapatkan informasi pengguna dari sesi aktif.

### Category Management

- `GET /api/v1/kategori` *(Auth)* — Menampilkan daftar kategori olahraga.
- `GET /api/v1/kategori/:id` *(Auth)* — Mendapatkan detail kategori.
- `POST /api/v1/kategori` *(Admin)* — Menambahkan kategori olahraga.
- `PUT /api/v1/kategori/:id` *(Admin)* — Memperbarui kategori olahraga.
- `DELETE /api/v1/kategori/:id` *(Admin)* — Menghapus kategori olahraga.

### Sports Management

- `GET /api/v1/olahraga` *(Auth)* — Menampilkan daftar olahraga.
- `GET /api/v1/olahraga/:id` *(Auth)* — Mendapatkan detail olahraga.
- `POST /api/v1/olahraga` *(Admin)* — Menambahkan data olahraga.
- `PUT /api/v1/olahraga/:id` *(Admin)* — Memperbarui data olahraga.
- `DELETE /api/v1/olahraga/:id` *(Admin)* — Menghapus data olahraga.

### Activity Management

- `GET /api/v1/aktivitas` *(Auth)* — Menampilkan aktivitas olahraga pengguna.
- `GET /api/v1/aktivitas/:id` *(Auth)* — Mendapatkan detail aktivitas olahraga.
- `POST /api/v1/aktivitas` *(Auth)* — Mencatat aktivitas olahraga baru.
- `PUT /api/v1/aktivitas/:id` *(Auth)* — Memperbarui catatan aktivitas.
- `DELETE /api/v1/aktivitas/:id` *(Auth)* — Menghapus catatan aktivitas.

### Schedule Management

- `GET /api/v1/jadwal` *(Auth)* — Menampilkan jadwal olahraga pengguna.
- `GET /api/v1/jadwal/:id` *(Auth)* — Mendapatkan detail jadwal olahraga.
- `POST /api/v1/jadwal` *(Auth)* — Membuat jadwal olahraga baru.
- `PUT /api/v1/jadwal/:id` *(Auth)* — Memperbarui jadwal olahraga.
- `DELETE /api/v1/jadwal/:id` *(Auth)* — Menghapus jadwal olahraga.

### Target Management

- `GET /api/v1/target` *(Auth)* — Menampilkan target olahraga pengguna.
- `GET /api/v1/target/:id` *(Auth)* — Mendapatkan detail target olahraga.
- `POST /api/v1/target` *(Auth)* — Membuat target olahraga baru.
- `PUT /api/v1/target/:id` *(Auth)* — Memperbarui target olahraga.
- `DELETE /api/v1/target/:id` *(Auth)* — Menghapus target olahraga.

### History & Statistics

- `GET /api/v1/riwayat` *(Auth)* — Menampilkan riwayat aktivitas olahraga pengguna.
- `GET /api/v1/statistik` *(Auth)* — Mendapatkan statistik aktivitas olahraga pengguna.

### User Profile Management

- `GET /api/v1/profile` *(Auth)* — Mendapatkan informasi profil pengguna.
- `PUT /api/v1/profile` *(Auth)* — Memperbarui informasi profil pengguna.
- `POST /api/v1/profile/photo` *(Auth)* — Mengunggah foto profil pengguna.

## Authentication & Authorization

FitTrack Backend menggunakan **JSON Web Token (JWT)** untuk mengamankan endpoint yang memerlukan autentikasi.

Ketentuan autentikasi:

- Pengguna harus melakukan login untuk memperoleh access token.
- Token dikirim melalui HTTP Authorization Header.
- Format autentikasi menggunakan `Bearer Token`.
- Endpoint tertentu hanya dapat diakses oleh Admin.
- Pengelolaan aktivitas, jadwal, target, dan profil mengikuti kepemilikan data pengguna.

Contoh Authorization Header:

```http
Authorization: Bearer <access_token>
```

## API Response

API menggunakan format JSON untuk mengirimkan response kepada client.

Contoh response health check:

```json
{
  "success": true,
  "message": "FitTrack API berhasil berjalan!",
  "version": "1.0.0"
}
```

## Error Handling & Testing

Backend menggunakan centralized error handling untuk menangani kesalahan request dan response secara konsisten.

Pengujian dilakukan menggunakan Node.js Test Runner untuk memeriksa komponen aplikasi, termasuk error handling.

## Repository

**Project:** FitTrack Backend

**Platform:** GitHub

**Architecture:** RESTful API

**Database:** MySQL
