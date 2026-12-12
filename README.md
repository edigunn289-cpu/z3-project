# Z3 PROJECT

Website relaksasi visual bertema alam dengan desain glassmorphism, warna biru langit, putih gading, dan hitam.

## Cara menjalankan
1. Ekstrak ZIP.
2. Klik dua kali `run.bat` (Windows), atau buka `index.html` langsung di browser.
3. Jika Windows menampilkan peringatan, pilih **More info → Run anyway** hanya jika kamu sudah memeriksa isi file BAT.

Tidak perlu instalasi package atau build tools.

## Fitur
- Galeri 200 item pemandangan alam (24 foto pilihan awal dan koleksi tambahan yang dimuat bertahap), dengan kategori, pencarian, favorit, dan rekomendasi suasana hati (tenang, segar, takjub, hangat).
- Foto dan kutipan Nature of the Day yang berganti otomatis setiap hari.
- Tombol sumber foto yang membuka halaman sumber/hasil pencarian foto.
- Favorit tersimpan di `localStorage` browser.
- Login/daftar demo lokal untuk pengalaman profil.
- Sesi tenang layar penuh dengan durasi 1, 5, 10, atau 15 menit; foto berganti setiap 3, 5, 8, atau 12 detik; jeda dan akhiri sesi.
- Suara ambience hujan, ombak, dan angin yang dibuat langsung oleh browser (tanpa file audio eksternal).
- Statistik sesi, total menit, hari aktif, riwayat singkat, dan lencana pencapaian yang tersimpan lokal.
- Mode gelap, transisi foto yang lebih halus, desain gradasi biru dengan lapisan glassmorphism transparan 20%, tampilan responsif, dan navigasi sederhana.

## Upload ke GitHub
1. Buat repository baru di GitHub.
2. Upload semua isi folder ini (pastikan `index.html` berada di root repository).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu Save.
5. Tunggu proses deploy, lalu buka URL GitHub Pages yang diberikan.

## Catatan penting sebelum dipublikasikan
- Website ini adalah prototype front-end statis. Login tetap berupa demo lokal, bukan autentikasi sungguhan: data akun dan favorit disimpan di browser yang sama menggunakan localStorage. Jangan gunakan password asli. Akun aman lintas perangkat, sinkronisasi favorit, dan profil online memerlukan backend/auth service (misalnya Supabase atau Firebase) beserta konfigurasi proyek dan kebijakan keamanan; bagian ini sengaja tidak dipalsukan agar versi statis tetap stabil.
- Foto pilihan awal menggunakan URL gambar Unsplash. Koleksi tambahan memakai layanan gambar eksternal LoremFlickr dan membutuhkan koneksi internet. Tombol sumber mengarah ke halaman Unsplash terkait atau pencarian kategori; pastikan lisensi dan atribusi masing-masing foto sebelum penggunaan publik/komersial. Ketersediaan URL gambar dapat berubah.
- Galeri saat ini memakai kumpulan foto contoh yang sudah dipilih, bukan otomatis mengambil seluruh foto internet. Mengambil foto dari seluruh internet tanpa izin/atribusi bukan praktik yang aman. Tahap berikutnya bisa memakai API penyedia foto dengan atribusi dan batas penggunaan yang sesuai.
- Tidak ada foto yang sengaja dipilih dengan manusia sebagai subjek utama, tetapi sumber eksternal dapat berubah dan tidak menjamin setiap foto bebas dari orang. Periksa gambar sebelum dipublikasikan.
