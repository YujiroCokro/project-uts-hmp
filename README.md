**Cara Instalasi**
1. Download Node.js
2. di CMD ketik npm install -g @ionic/cli
3. ionic start nama_file blank --type=angular
4. Pilih Angular
5. Pilih NgModules
6. Pilih no untuk pembuatan free account
7. npm install dexie --force
8. npm install leaflet @types/leaflet @capacitor/camera @ionic/pwa-elements

**Cara Jalanin Aplikasi**
1. di terminal ketik cd namafile
2. ionic serve

**Cara Jalanin Backend**
1. Backend memakai PHP + MySQL yang sudah di-hosting di server ubaya.fun, jadi tidak perlu dijalankan di laptop.
2. Semua file PHP ada di folder /var/www/html/hybrid/160423201 pada server (di-upload lewat FileZilla).
3. Aplikasi memanggil API lewat base URL https://ubaya.fun/hybrid/160423201/. Jika URL server diganti, ubah di src/app/services/produk.ts dan src/app/services/transaksi.ts, serta alamat branches.php di halaman Cabang.
4. Kredensial database (host, user, password, nama database) hanya ada di dalam file PHP di server dan tidak perlu dikonfigurasi di aplikasi.
5. Database MySQL berisi tabel products, transactions, transaction_items, dan cabang.
6. Endpoint yang dipakai (base URL: https://ubaya.fun/hybrid/160423201/) :
   - GET products.php : daftar produk
   - GET product_detail.php?id= : detail produk
   - POST new_product.php : tambah produk
   - POST update_product.php : ubah produk
   - POST delete_product.php : hapus produk
   - POST upload_image.php : upload foto produk (base64)
   - GET transactions.php : riwayat transaksi
   - GET transaction_detail.php?id= : detail transaksi (nested JSON: data pelanggan dan array item)
   - POST save_transaction.php : simpan transaksi
   - GET branches.php : data cabang (id, nama, alamat, jam_operasional, latitude, longitude)

**Cara Jalanin PWA**
1. ionic build --prod
2. Salin seluruh isi folder www ke folder pwa160423201 di server.
3. Buka aplikasi lewat alamat folder tersebut di browser (wajib HTTPS), lalu pilih Install untuk memasangnya ke home screen.

**Fitur**
1. Dashboard: jumlah produk, jumlah transaksi hari ini, dan produk terlaris.
2. Produk: daftar produk, pencarian berdasarkan nama, tambah dan ubah produk (Reactive Form dengan validasi), serta halaman detail dengan animasi.
3. Keranjang: tambah item dari halaman detail (dibatasi sesuai stok), hapus item dengan geser, dan konfirmasi transaksi.
4. Transaksi: riwayat transaksi dan detail item per transaksi.
5. Mode gelap: pilihan tema disimpan di localStorage.
6. Navigasi: menu samping dan tab bawah.
7. Integrasi Web Service: data produk dan transaksi diambil dari REST API (PHP + MySQL), lengkap dengan loading indicator dan pesan error.
8. Nested JSON: detail transaksi berisi data pelanggan dan array item produk, ditampilkan dengan interface TypeScript.
9. CRUD Produk via API: tambah, ubah, dan hapus produk tersimpan ke database server.
10. Local Storage: isi keranjang yang belum checkout ikut disimpan di localStorage.
11. Kamera: ambil foto produk dengan Capacitor Camera, ada pesan jika izin kamera ditolak.
12. Mode offline: daftar produk terakhir disimpan di IndexedDB (Dexie.js). Saat offline, aplikasi mengecek server tiap 5 detik dan menyinkronkan data otomatis begitu koneksi kembali.
13. PWA: bisa di-install ke home screen, ada ikon, splash screen, dan halaman fallback saat offline total
14. Peta Cabang: 3 lokasi cabang dari database (lewat branches.php) ditampilkan dengan Leaflet, marker bisa diklik untuk melihat nama, alamat, dan jam operasional.
