#  Cut & Co. — Website Reservasi Barbershop

**Tugas Akhir Semester (UAS) Mata Kuliah Web Desain**  
**Kelompok 6**

Cut & Co. merupakan proyek website reservasi barbershop dengan desain clean, modern, dan penggunaan bahasa yang santai. Website ini dirancang untuk memberikan pengalaman kepada pelanggan dalam melihat layanan, memilih stylist, menentukan jadwal, hingga melakukan simulasi reservasi secara online.

Proyek ini dibuat sebagai tugas akhir semester mata kuliah Web Desain dengan menggunakan HTML, CSS, dan JavaScript tanpa backend.

##  Anggota Kelompok 6

| No. | Nama | NPM |
|---|---|---|
| 1. | Rainal Hanafi | 2025606601044 |
| 2. | Gemi Pranata | 2025606601034 |
| 3. | Freda Adi Wardana | 2025606601011 |
| 4. | Aulia Zahrotul Janah | 2025606601029 |
| 4. | Tirta Saputra | 2025606601028 |

##  Fitur Website

- **Lima Halaman Responsif:** Beranda, layanan, stylist, reservasi, dan konfirmasi.
- **Katalog Layanan:** Menampilkan berbagai layanan barbershop dengan filter kategori dan navigasi mobile.
- **Reservasi Empat Tahap:** Pemilihan layanan, stylist, jadwal, dan pengisian data pelanggan.
- **Kalender Interaktif:** Pelanggan dapat memilih tanggal dan jam reservasi. Hari Senin menjadi hari libur.
- **Pengelolaan Slot:** Slot yang sudah dipesan tidak dapat dipilih kembali untuk stylist dan tanggal yang sama pada browser tersebut.
- **Validasi Formulir:** Memastikan data pelanggan diisi sesuai ketentuan.
- **LocalStorage:** Menyimpan draft, daftar reservasi, dan data konfirmasi pada browser.
- **Cetak Konfirmasi:** Memungkinkan pelanggan mencetak bukti reservasi melalui dialog cetak browser.

##  Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| HTML5 | Struktur halaman website |
| CSS3 | Desain dan tata letak website |
| Vanilla JavaScript | Interaksi dan logika reservasi |
| CSS Grid & Flexbox | Pengaturan layout responsif |
| LocalStorage | Penyimpanan data pada browser |
| Google Fonts | Tipografi website |
| Unsplash | Sumber foto untuk tampilan website |

##  Struktur Folder

```text
Cut & Co/
│
├── index.html
├── services.html
├── stylists.html
├── booking.html
├── confirmation.html
│
├── css/
│   ├── style.css
│   ├── components.css
│   └── responsive.css
│
└── js/
    ├── data.js
    ├── main.js
    └── booking.js
```

##  Cara Menjalankan Website

Website dapat dijalankan secara langsung melalui browser maupun menggunakan server lokal.

**Cara 1 — Langsung melalui Browser**

1. Download atau clone repository ini.
2. Buka folder proyek.
3. Jalankan file `index.html` menggunakan browser.

**Cara 2 — Menggunakan Local Server**

Jalankan perintah berikut dari folder proyek:

```bash
python -m http.server 8000
```

Kemudian buka alamat berikut pada browser:

```text
http://localhost:8000
```

##  Batasan Proyek

- Website bersifat statis dan belum menggunakan backend.
- Data reservasi hanya tersimpan pada LocalStorage di browser dan perangkat yang digunakan.
- Data tidak tersinkronisasi antarperangkat.
- Slot reservasi merupakan simulasi dan tidak dikunci secara global antar pengguna.
- Foto Unsplash dan Google Fonts membutuhkan koneksi internet.
- Website belum memiliki fitur pembayaran online.

##  Tujuan Pembuatan

Proyek ini dibuat sebagai bentuk penerapan materi mata kuliah Web Desain dalam membangun website yang memiliki tampilan menarik, responsif, dan interaktif. Melalui Cut & Co., kami mengembangkan konsep website reservasi barbershop yang memudahkan pelanggan dalam mengenal layanan dan melakukan simulasi pemesanan secara online.

---

**Cut & Co. — Look Sharp, Feel Confident.**

*Dibuat oleh Kelompok 6 untuk memenuhi Tugas Akhir Semester Mata Kuliah Web Desain.*
