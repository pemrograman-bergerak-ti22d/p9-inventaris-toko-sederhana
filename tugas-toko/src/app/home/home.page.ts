import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonList, IonItem, IonLabel, IonButton, 
  IonInput, IonCard, IonCardContent 
} from '@ionic/angular/standalone';

import { BarangService } from '../services/barang.service';
import { Barang } from '../interfaces/barang.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonList, IonItem, IonLabel, IonButton, 
    IonInput, IonCard, IonCardContent, 
    CommonModule, FormsModule
  ],
})
export class HomePage implements OnInit {

  // Variabel penampung data (Strict Type)
  listBarang: Barang[] = [];
  inputNama: string = '';
  inputHarga: number | null = null;

  constructor(private barangService: BarangService) {}

  ngOnInit() {
    this.loadData();
  }

  // Fungsi untuk memanggil Service GET
  loadData() {
    this.barangService.getBarang().subscribe({
      next: (hasil) => {
        this.listBarang = hasil;
      },
      error: (err) => console.error('Gagal ambil data:', err)
    });
  }

  // Fungsi saat tombol Simpan ditekan (Service POST)
  simpanBarang() {
    // Validasi Input di sisi Frontend
    if (!this.inputNama || !this.inputHarga) {
      alert('Nama dan Harga harus diisi!');
      return;
    }

    // Bungkus data sesuai Interface Barang
    const dataBaru: Barang = {
      nama_barang: this.inputNama,
      harga: this.inputHarga
    };

    // Kirim ke Backend
    this.barangService.tambahBarang(dataBaru).subscribe({
      next: () => {
        // Reset Form & Refresh List
        this.inputNama = '';
        this.inputHarga = null;
        this.loadData(); // Ambil data terbaru agar List update
        alert('Berhasil disimpan ke Server!');
      },
      error: (err) => console.error('Gagal simpan:', err)
    });
  }
}