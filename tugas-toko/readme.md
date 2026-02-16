# Frontend Ionic - Toko App

Aplikasi Client untuk input dan view data.

## Fitur Code (Clean Code & Type Safe)
1. **Interface (`barang.interface.ts`):** Kami membuat kontrak tipe data `Barang` agar tidak menggunakan `any`.
2. **Service (`barang.service.ts`):** Memisahkan logika koneksi API dari tampilan (UI).
3. **HTTP Client:** Didaftarkan melalui `provideHttpClient()` di `main.ts`.

## Alur Aplikasi
1. Saat aplikasi dibuka, fungsi `ngOnInit` memanggil Service GET.
2. User mengisi form dan klik "Simpan".
3. Fungsi `simpanBarang` memanggil Service POST.
4. Jika sukses, list data direfresh otomatis.

## Cara Menjalankan 
**Terminal (Frontend):**
   ```bash
   cd tugas-toko
   npm install
   ionic serve
   ```
