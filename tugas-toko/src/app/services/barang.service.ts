import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Barang } from '../interfaces/barang.interface';

@Injectable({
  providedIn: 'root'
})
export class BarangService {
  
  // Alamat Server Express
  private apiUrl = 'http://localhost:3000/api/barang';

  constructor(private http: HttpClient) { }

  // Method GET: Mengambil daftar barang 
  // Service ini meminta data array Barang dari backend.
  getBarang(): Observable<Barang[]> {
    return this.http.get<Barang[]>(this.apiUrl);
  }

  // Method POST: Mengirim barang baru
  // Service ini mengirim object Barang ke backend untuk disimpan.
  tambahBarang(data: Barang): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}