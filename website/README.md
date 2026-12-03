# Portfolio Yusuf Okan

Website portfolio satu halaman (single page) dengan tema gelap/terang, animasi, filter proyek,
modal studi kasus, slider testimoni, dan form kontak yang benar-benar menyimpan pesan lewat PHP.

## Menjalankan

Folder ini berada di `C:\xampp\htdocs\portfolio okan`.

1. Jalankan **Apache** dari XAMPP Control Panel.
2. Buka `http://localhost/portfolio%20okan/`.
3. Form kontak memerlukan Apache + PHP (bukan dibuka lewat `file://`).

Alternatif tanpa Apache:

```bash
C:/xampp/php/php.exe -S localhost:8000
# lalu buka http://localhost:8000
```

## Struktur

```
index.html               Halaman utama (semua section)
send.php                 Endpoint form kontak (validasi + simpan pesan)
assets/css/style.css     Semua styling, tema, responsif, dan gaya cetak CV
assets/js/data.js        Data proyek, pengalaman, sertifikat, testimoni
assets/js/main.js        Interaksi: tema, menu, filter, modal, slider, form
assets/images/           Foto profil dan gambar proyek
data/messages.jsonl      Pesan masuk (dibuat otomatis, diblokir dari web)
```

## Mengubah konten

- **Proyek, pengalaman, sertifikat, testimoni:** edit `assets/js/data.js`.
- **Teks profil, kontak, statistik:** edit `index.html` (cari section `#about`, `#contact`, `.stats-bar`).
- **Warna dan font:** ubah variabel CSS di bagian `:root` dan `[data-theme="light"]` pada `style.css`.
- **Gambar:** ganti file di `assets/images/` dengan nama yang sama.

## Form kontak

- Pesan disimpan di `data/messages.jsonl` (satu baris JSON per pesan).
- Folder `data/` diproteksi `.htaccess` (`Require all denied`).
- Ada honeypot anti-bot dan batas 1 pesan / 30 detik per sesi.
- Notifikasi email opsional: buka `send.php` dan aktifkan baris `mail(...)` bila server sudah dikonfigurasi.

Melihat pesan masuk:

```bash
tail -n 20 data/messages.jsonl
```

## CV / cetak

Tombol **Unduh CV** membuka dialog cetak dengan tata letak khusus cetak (section penting saja).
Pilih **Save as PDF** untuk mendapatkan berkas PDF.
Agar CV lebih lengkap, Anda bisa membuat halaman `resume.html` terpisah dan mengarahkan tombolnya ke sana.

## Catatan

Semua isi (nama, kontak, riwayat, tautan sosial, angka statistik) adalah **contoh**.
Ganti dengan data asli sebelum dipublikasikan. Tautan demo/github saat ini mengarah ke `#` atau profil contoh.
