# Backend API Toko

Server sederhana menggunakan Express.js.

## Endpoints
1. **GET `/api/barang`**
   - Fungsi: Mengirimkan semua data barang ke Ionic.
2. **POST `/api/barang`**
   - Fungsi: Menerima data barang baru dari Ionic.
   - *Log:* Data yang masuk akan ditampilkan di terminal ini.

## Keamanan (CORS)
Menggunakan `corsOptions` dengan origin `http://localhost:8100`. 
Artinya, hanya aplikasi Ionic kita yang boleh mengakses data ini.

## Cara Menjalankan 
**Terminal (Backend):**
   ```bash
   cd tugas-api-toko
   node server.js
   ```