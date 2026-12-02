# Cut & Co.

Website reservasi barbershop Cut & Co. dengan tampilan clean modern dan bahasa yang santai. Dibuat sebagai proyek UI/UX statis tanpa backend.

## Fitur

- Lima halaman responsif: beranda, layanan, stylist, reservasi, konfirmasi.
- Katalog layanan dengan filter kategori dan navigasi mobile.
- Reservasi empat tahap: layanan, stylist, jadwal, data pelanggan.
- Kalender interaktif; tutup setiap Senin; slot yang sudah dipesan tidak dapat dipilih kembali untuk stylist dan tanggal yang sama.
- Validasi formulir; draft, daftar reservasi, dan konfirmasi memakai LocalStorage.
- Cetak konfirmasi melalui dialog cetak browser.

## Teknologi

HTML5, CSS3 murni (custom properties, Grid, Flexbox, media queries), Vanilla JavaScript, data dummy, LocalStorage. Google Fonts dan foto Unsplash dimuat secara online.

## Struktur

```text
index.html, services.html, stylists.html, booking.html, confirmation.html
css/  style.css, components.css, responsive.css
js/   data.js, main.js, booking.js
```

## Menjalankan

Buka `index.html` langsung di browser, atau jalankan server statis dari folder proyek (misalnya `python -m http.server 8000`), lalu buka `http://localhost:8000`.

## Batasan

Data reservasi hanya tersimpan di browser/perangkat saat ini dan tidak tersinkron antarperangkat. Slot simulasi tidak dikunci antar pengguna. Foto dan font memerlukan koneksi internet. Tidak ada pembayaran atau backend.
