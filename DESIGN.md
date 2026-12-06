# Panduan Tampilan — NusaBite

Ikuti panduan ini setiap kali membuat atau mengubah tampilan, supaya semua halaman terlihat konsisten. Tampilan NusaBite memakai palet warna hangat yang terinspirasi dari jajanan tradisional seperti lanting dan sale pisang. Untuk menyesuaikan warna, ubah token di `app/globals.css` (bagian `@theme`), dan untuk data usaha ubah `lib/toko.js`.

## Identitas

- **Nama usaha:** NusaBite
- **Fokus produk:** Jajanan tradisional rumahan (seperti lanting, sale pisang, dan camilan Nusantara).
- **Nuansa visual:** Hangat, bersih, dan menggugah selera dengan perpaduan krem gading, cokelat gula aren, terakota, dan aksen madu keemasan.
- **Sumber data toko:** Nama toko, tagline, nomor WhatsApp, alamat dapur/pengiriman, dan jam buka dikelola terpusat di `lib/toko.js`.

## Warna

| Token | Nilai | Dipakai untuk |
| --- | --- | --- |
| `latar` | `#fffbf5` | Latar halaman dan kartu (krem gading hangat) |
| `permukaan` | `#f5ebdc` | Latar bagian sekunder, hero katalog, footer, kepala tabel |
| `garis` | `#e4d5c1` | Garis tepi dan pemisah bernuansa pasir hangat |
| `teks` | `#2c1e14` | Teks utama (cokelat gula aren gelap) |
| `teks-lembut` | `#6e5a49` | Teks pendukung: kategori, keterangan |
| `utama` | `#9c4215` | Tombol utama, tautan aktif, nama toko (terakota hangat) |
| `utama-gelap` | `#78310d` | Tombol utama saat disorot |
| `harga` / `harga-latar` | `#7c4308` / `#fdecc8` | Label harga dan lencana kategori hero |
| `bahaya` | `#b42318` | Aksi hapus dan pesan error |

Pakai sebagai kelas Tailwind, misalnya `bg-utama`, `text-teks-lembut`, `border-garis`. Jangan menulis kode warna langsung di kelas.

## Huruf

- Satu jenis huruf: Plus Jakarta Sans.
- Judul halaman: `text-2xl` sampai `text-5xl`, `font-extrabold`.
- Teks biasa: ukuran bawaan, panjang baris maksimal sekitar 70 karakter (`max-w-prose`).
- Tulisan memakai huruf kecil biasa (sentence case), bukan HURUF BESAR semua.

## Komponen

Gunakan komponen yang sudah ada sebelum membuat yang baru:

| Komponen | Fungsi |
| --- | --- |
| `Tombol` | Tombol dan tautan berbentuk tombol (varian `utama`, `garis`, `bahaya`) |
| `Input` | Kolom isian beserta label, termasuk textarea |
| `KartuProduk` | Kartu di katalog |
| `TabelProduk` | Daftar produk di halaman admin |
| `FormProduk` | Form tambah dan ubah produk |
| `NavAdmin` | Menu di halaman admin |

## Tata letak

- Lebar konten maksimal `max-w-5xl`, rata kiri.
- Katalog: 2 kolom di HP, 3 kolom di layar lebar.
- Selalu cek tampilan di lebar HP (sekitar 390 px).

## Bahasa

- Gunakan bahasa Indonesia yang singkat dan jelas.
- Label tombol menyebut aksinya: "Simpan produk", bukan "Submit".
- Pesan error menjelaskan apa yang salah dan cara memperbaikinya.
