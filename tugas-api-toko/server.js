/**
 * BACKEND SERVER - TOKO API
 * Fokus: Menyediakan data barang & Menerima input baru.
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// --- 1. KEAMANAN (CORS HANDLING) ---
// Kami membatasi akses agar hanya aplikasi Ionic (Port 8100)
// yang bisa mengambil data, mencegah akses ilegal dari website lain.
const corsOptions = {
    origin: 'http://localhost:8100', 
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(bodyParser.json());

// --- 2. DATA DUMMY (Database Sementara) ---
// Array berisi 1 contoh barang awal.
let dataBarang = [
    { id: 1, nama_barang: 'Beras 5kg', harga: 65000 }
];

// --- 3. ENDPOINTS (Pintu Masuk API) ---

// [GET] Mengambil semua data barang
app.get('/api/barang', (req, res) => {
    // Kirim seluruh data array ke frontend
    res.json(dataBarang);
});

// [POST] Menambah barang baru
app.post('/api/barang', (req, res) => {
    const input = req.body;

    // Validasi sederhana: Pastikan data tidak kosong
    if(!input.nama_barang || !input.harga) {
        return res.status(400).json({ pesan: 'Data tidak lengkap!' });
    }

    // Generate ID Otomatis (Auto-Increment Logic)
    // Kami membuat ID unik secara otomatis berdasarkan ID terakhir + 1.
    const lastItem = dataBarang[dataBarang.length - 1];
    const newId = lastItem ? lastItem.id + 1 : 1;

    const barangBaru = {
        id: newId,
        nama_barang: input.nama_barang,
        harga: Number(input.harga) // Pastikan jadi angka
    };

    // Simpan ke array
    dataBarang.push(barangBaru);

    // LOGGING (
    console.log('--- BARANG BARU DITERIMA ---');
    console.log(barangBaru);

    res.status(201).json({ pesan: 'Sukses', data: barangBaru });
});

// Jalankan Server
app.listen(PORT, () => {
    console.log(`Server Toko berjalan di http://localhost:${PORT}`);
});