# Until We Meet Again — Version 3

## Asset yang sudah dipasang
- `assets/opening-background.jpg` adalah background opening yang kamu kirim (langit, bubbles, dan bukit rumput).

## Tambahkan video
Taruh video hasil edit kamu di `assets/` dengan nama `memories.mp4`.

## Personalisasi teks
Buka `index.html`, lalu ganti:
- `[NAMA TEMAN]`
- `[NAMAMU]`
- Isi surat dan pesan penutup sesuai cerita kalian.

## Alur website
1. Link dibuka → background opening tampil.
2. Pengunjung klik gift box → animasi tutup hadiah terbuka.
3. Opening berganti ke video, lalu video otomatis dicoba diputar.
4. Setelah video selesai, video tetap terlihat dan petunjuk "SCROLL DOWN TO CONTINUE" muncul dengan animasi panah.
5. Pengunjung scroll sendiri untuk membaca surat dan pesan penutup.

## Upload ke GitHub
Upload semua isi folder project ke repository GitHub. Pastikan `index.html` berada di root repository. Hubungkan repo ke Netlify atau aktifkan GitHub Pages.

Catatan: autoplay dimulai setelah klik tombol hadiah. Jika browser/perangkat memblokir autoplay, periksa pengaturan video/perangkat. File video harus berada di `assets/memories.mp4`.


## Update versi 4
Judul OPEN THE GIFT! sekarang menggunakan SVG text-on-path agar huruf mengikuti lengkungan seperti referensi, dengan font bubble tebal, isi merah, outline putih, dan bayangan.


## Update gift box 3D
Gift box diperbarui menjadi konstruksi CSS 3D dengan bidang depan, samping, atas, tutup, dan pita emas. Sudut pandang three-quarter, highlight dan bayangan memberi kesan volume; saat diklik, tutup terangkat dan berputar.


## Update versi 6 — Mobile-first
Website dioptimalkan untuk pengunjung yang membuka QR code lewat HP:
- Area utama mengikuti lebar layar HP dan tinggi viewport.
- Opening menggunakan background portrait dan posisi elemen responsif.
- Video memenuhi layar HP tanpa memotong frame video (`object-fit: contain`).
- Area surat dan penutup nyaman dibaca di layar kecil.
- Jika dibuka dari laptop, website tampil sebagai preview halaman mobile dengan lebar maksimum 480px.
- Tidak perlu membuat QR code berbeda untuk tiap ukuran layar; gunakan satu URL GitHub Pages/Netlify.


## Update SPARKS — tombol kirim email otomatis

Tombol kecil `SPARKS!` dengan caption `Sparks to us!` sudah ditambahkan di bagian paling bawah website. Saat ditekan, browser meminta izin GPS, lalu website mengambil koordinat dan waktu tepat saat tombol ditekan. Setelah itu EmailJS mengirim email dengan format:
- Subject: `someone is missing u!`
- Location: koordinat GPS dan tautan Google Maps
- Time: waktu lokal perangkat saat tombol ditekan
- Message: `Kangen`

### Penting: sambungkan EmailJS sebelum website dipublikasikan

Fitur belum dapat mengirim email sampai tiga ID EmailJS diisi. EmailJS diperlukan karena GitHub Pages hanya menyajikan file statis dan tidak bisa mengirim email sendiri.

1. Buat akun di https://www.emailjs.com/ dan sambungkan layanan email pengirim.
2. Buat Email Template baru.
3. Pada kolom **To Email**, masukkan dua penerima tetap berikut (bukan input dari pengunjung):
   - aditsamudra429@gmail.com
   - salwa.alvionita.rahmadani@gmail.com
4. Atur **Subject** menjadi `{{subject}}`.
5. Isi body template seperti ini:

   Location: {{location}}

   Time: {{time}}

   {{message}}

6. Simpan template, lalu salin **Service ID**, **Template ID**, dan **Public Key** dari dashboard EmailJS.
7. Buka `script.js`, cari bagian `SPARKS email automation`, lalu ganti:
   - `YOUR_EMAILJS_PUBLIC_KEY`
   - `YOUR_EMAILJS_SERVICE_ID`
   - `YOUR_EMAILJS_TEMPLATE_ID`
8. Di pengaturan keamanan EmailJS, batasi allowed origins/domain ke domain website GitHub Pages milikmu dan aktifkan batas pengiriman/rate limit yang tersedia.

### Catatan privasi dan perangkat
- GPS hanya diminta setelah pengunjung menekan tombol SPARKS.
- Jika izin lokasi ditolak, lokasi tidak tersedia, atau pengiriman email gagal, website menampilkan pesan error dan tidak menampilkan `Spark sent!`.
- Email berisi koordinat GPS yang cukup akurat dan tautan Google Maps. Pengunjung harus mengetahui bahwa lokasi mereka akan dikirim ke kedua penerima.
- Website harus dibuka melalui HTTPS (GitHub Pages sudah menggunakan HTTPS).
- Karena EmailJS memakai public key di browser, batasi domain yang diizinkan dan aktifkan rate limit. Untuk proteksi yang lebih kuat, gunakan backend/serverless dengan secret yang tidak disimpan di repository publik.
