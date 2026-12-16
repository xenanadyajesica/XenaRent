# XenaRent - Website Rental Kendaraan

## Identitas

- Nama: Xena Nadya Jesica
- NIM: 241091700049
- Nomor Absensi: 28
- Tema Proyek: Website Rental Kendaraan
- Mata Kuliah: Pemrograman Web 1 (3 SKS)
- Program Studi: Sistem Informasi S-1, Universitas Pamulang Kampus Serang
- Jenis Ujian: UAS Paket G, Semester Ganjil 2026/2027

## Deskripsi dan Tujuan

XenaRent adalah website sederhana untuk menyewa kendaraan. Pelanggan dapat membandingkan tarif, melihat ketersediaan, membaca persyaratan sewa, lalu mengirim pemesanan simulasi. Website dibuat tanpa database dan backend. Data kendaraan dibaca dari file JSON melalui AJAX, sedangkan data pesanan disimpan di array dan localStorage.

## Fitur Utama

- Halaman utama dengan hero dan navigasi (hamburger di layar kecil).
- Katalog kendaraan dari `data/kendaraan.json` melalui AJAX jQuery, lengkap dengan pesan berhasil atau gagal dimuat.
- Filter jenis: Semua, Mobil, Motor, Minibus.
- Status Tersedia atau Disewa. Kendaraan berstatus Disewa tidak dapat dipesan.
- Persyaratan sewa berbentuk accordion dengan efek slide.
- Formulir pemesanan dengan validasi spesifik (nama, email, telepon, kendaraan, tanggal, durasi, keterangan).
- Estimasi biaya otomatis, diskon 10 persen untuk durasi 7 hari atau lebih.
- Tabel pesanan, tombol hapus dengan konfirmasi, serta ringkasan jumlah dan total nilai.
- Penyimpanan pesanan di localStorage.
- Tampilan Neumorphism dan Material You yang responsif (360 px sampai 1440 px).

## Teknologi

- HTML5 semantik
- CSS3 (Grid, Flexbox, media query, variabel CSS)
- JavaScript murni (DOM, event handling, array, perulangan, localStorage)
- jQuery 3.7.1 (selector, manipulasi elemen, event, efek)
- AJAX (`$.ajax()` ke file JSON)

## Struktur Folder

```
rental-kendaraan-xena/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── jquery-app.js
├── data/
│   └── kendaraan.json
├── assets/
│   └── img/
│       ├── hero.png
│       ├── avanza.png
│       ├── brio.png
│       ├── vario.png
│       └── hiace.png
└── docs/
    └── screenshot/
```

## Petunjuk Menjalankan

AJAX tidak berjalan jika `index.html` dibuka langsung dari folder (protokol `file://`). Gunakan salah satu cara berikut:

1. Live Server: buka folder di VS Code, klik kanan `index.html`, pilih **Open with Live Server**.
2. Server lokal: jalankan `python -m http.server 8000` di folder proyek, lalu buka `http://localhost:8000`.
3. GitHub Pages: unggah repository, aktifkan Pages dari **Settings > Pages**.

## Tautan

- Website: [ISI_TAUTAN_GITHUB_PAGES](https://xenanadyajesica.github.io/XenaRent/ )
- Video tutorial: [ISI_TAUTAN_VIDEO](https://youtu.be/nJXRNszkkCs)
- Repository: [ISI_TAUTAN_REPOSITORY](https://github.com/xenanadyajesica/XenaRent.git)

## Screenshot
| Desktop | Smartphone |
|---|---|
| ![Desktop](assets/screenshots/desktop.png) | ![Smartphone](assets/screenshots/mobile.png) |

## Penerapan Materi

| Materi | Lokasi |
|---|---|
| HTML semantik | `index.html` (header, nav, main, section, article, form, table, footer) |
| CSS responsif | `css/style.css` |
| Variabel, tipe data, percabangan, fungsi | `js/app.js` (`hitungTotal`, `validasiForm`) |
| Array dan perulangan, `break`, `continue` | `js/app.js` (`cariKendaraan`, `tampilkanKatalog`) |
| DOM dan event | `js/app.js` (`createElement`, `addEventListener`, `preventDefault`) |
| jQuery selector, manipulasi, efek, event | `js/jquery-app.js` |
| `.on()` pada elemen dinamis | `js/jquery-app.js` (tombol Pesan dan Hapus) |
| AJAX | `js/jquery-app.js` (`muatKatalog`) |
| localStorage | `js/app.js` (`muatPesanan`, `simpanPesanan`) |
