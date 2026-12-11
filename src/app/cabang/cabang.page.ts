import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import * as L from 'leaflet';
import { Produk } from '../services/produk';

export interface DataCabang {
  id: number;
  nama: string;
  alamat: string;
  jam_operasional: string;
  latitude: number;
  longitude: number;
}

@Component({
  selector: 'app-cabang',
  templateUrl: './cabang.page.html',
  styleUrls: ['./cabang.page.scss'],
  standalone: false,
})
export class CabangPage implements OnInit, OnDestroy {

  private map: L.Map | undefined;
  private markerLayerGroup: L.LayerGroup = L.layerGroup();

  loading = true;
  errorMessage = '';
  selectedCabang: DataCabang | null = null;

  // Data cabang diambil dari database via API (branches.php)
  cabangList: DataCabang[] = [];

  constructor(
    private produkService: Produk,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadBranches();
  }

  ionViewDidEnter() {
    if (this.map) {
      setTimeout(() => {
        this.map?.invalidateSize();
      }, 150);
    }
  }

  ngOnDestroy() {
    if (this.map) {
      this.map.remove();
      this.map = undefined;
    }
  }

  // Ambil data cabang (termasuk latitude & longitude) dari database lewat service Produk
  loadBranches() {
    this.loading = true;
    this.errorMessage = '';
    this.cdr.markForCheck();

    this.produkService.getBranches().subscribe({
      next: (data: any) => {
        this.cabangList = Array.isArray(data)
          ? data.map((item: any) => ({
              id: Number(item.id),
              nama: item.nama,
              alamat: item.alamat,
              jam_operasional: item.jam_operasional,
              latitude: Number(item.latitude),
              longitude: Number(item.longitude)
            }))
          : [];

        this.loading = false;
        this.cdr.markForCheck();

        if (this.cabangList.length === 0) {
          this.errorMessage = 'Data lokasi cabang belum tersedia di database.';
          this.cdr.markForCheck();
          return;
        }

        setTimeout(() => {
          this.initMap();
        }, 100);
      },
      error: (err) => {
        console.error('Gagal memuat data cabang dari API:', err);
        this.errorMessage = 'Gagal memuat data cabang. Periksa koneksi internet dan coba muat ulang halaman.';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  private initMap() {
    try {
      const mapEl = document.getElementById('map');
      if (!mapEl) {
        this.errorMessage = 'Container peta (#map) tidak ditemukan.';
        this.loading = false;
        this.cdr.markForCheck();
        return;
      }

      if (this.map) {
        this.map.remove();
      }

      this.markerLayerGroup.clearLayers();

      const cabangAwal = this.cabangList[0];
      this.map = L.map('map').setView([cabangAwal.latitude, cabangAwal.longitude], 12);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap contributors'
      }).addTo(this.map);

      this.markerLayerGroup.addTo(this.map);

      const markerIcon = L.icon({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });

      const bounds: L.LatLngExpression[] = [];

      this.cabangList.forEach((cabang) => {
        const marker = L.marker([cabang.latitude, cabang.longitude], { icon: markerIcon });

        const popupContent = `
          <div>
            <strong>${cabang.nama}</strong><br/>
            <span>${cabang.alamat}</span><br/>
            <small>Jam Operasional: ${cabang.jam_operasional}</small>
          </div>
        `;

        marker.bindPopup(popupContent);
        marker.on('click', () => {
          this.pilihCabang(cabang, false);
        });

        marker.addTo(this.markerLayerGroup);
        bounds.push([cabang.latitude, cabang.longitude]);
      });

      if (bounds.length > 1) {
        this.map.fitBounds(L.latLngBounds(bounds), { padding: [30, 30] });
      }

      this.selectedCabang = cabangAwal;
      this.loading = false;
      this.cdr.markForCheck();

      setTimeout(() => {
        this.map?.invalidateSize();
      }, 200);
    } catch (err: any) {
      console.error('Gagal memuat peta Leaflet:', err);
      this.errorMessage = 'Gagal memuat peta cabang. Periksa koneksi internet dan coba muat ulang halaman.';
      this.loading = false;
      this.cdr.markForCheck();
    }
  }

  pilihCabang(cabang: DataCabang, fokusKePeta = true) {
    this.selectedCabang = cabang;
    if (fokusKePeta && this.map) {
      this.map.setView([cabang.latitude, cabang.longitude], 15, { animate: true });
    }
    this.cdr.markForCheck();
  }
}