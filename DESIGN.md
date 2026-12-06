# Panduan Tampilan — NusaBite

Ikuti panduan ini setiap kali membuat atau mengubah tampilan, supaya semua halaman terlihat konsisten. Tampilan NusaBite memakai palet warna hangat bernuansa *homey* (krem lembut, beige hangat, dan cokelat tua) yang terinspirasi dari sajian jajanan tradisional seperti lanting dan sale pisang. Untuk menyesuaikan warna atau huruf, ubah token di `app/globals.css` (bagian `@theme`), dan untuk data usaha ubah `lib/toko.js`.

## Identitas

- **Nama usaha:** NusaBite
- **Fokus produk:** Jajanan tradisional rumahan (seperti lanting, sale pisang, getuk goreng, dan camilan Nusantara).
- **Nuansa visual:** Estetik, hangat, dan *homey* dengan perpaduan krem lembut, beige hangat, dan cokelat tua panggang untuk teks serta aksen.
- **Sumber data toko:** Nama toko, tagline, nomor WhatsApp, alamat dapur/pengiriman, dan jam buka dikelola terpusat di `lib/toko.js`.

## Warna

| Token | Nilai | Dipakai untuk |
| --- | --- | --- |
| `latar` | `#faf5ed` | Latar halaman dan kartu (krem lembut hangat) |
| `permukaan` | `#f1e4d1` | Latar bagian sekunder, hero katalog, blok cerita, footer, kepala tabel (beige hangat) |
| `garis` | `#e2cfb6` | Garis tepi dan pemisah bernuansa pasir hangat |
| `teks` | `#362112` | Teks utama (cokelat tua pekat) |
| `teks-lembut` | `#6e4f3a` | Teks pendukung: kategori, keterangan (cokelat kopi susu) |
| `utama` | `#7a411e` | Tombol utama, tautan aktif, nama toko, kartu sorotan (cokelat karamel tua) |
| `utama-gelap` | `#592d12` | Tombol utama saat disorot |
| `harga` / `harga-latar` | `#6b3b12` / `#f7e6c4` | Label harga dan lencana kategori |
| `bahaya` | `#b42318` | Aksi hapus dan pesan error |

Pakai sebagai kelas Tailwind, misalnya `bg-utama`, `text-teks-lembut`, `border-garis`. Jangan menulis kode warna langsung di kelas.

## Huruf

- Judul tampilan & aksen editorial (`font-serif`): Playfair Display (hangat, elegan, dan mudah dibaca).
- Teks isi & antarmuka (`font-sans`): Plus Jakarta Sans.
- Judul halaman: `text-2xl` sampai `text-5xl`, `font-bold`.
- Teks biasa: ukuran bawaan, panjang baris maksimal sekitar 70 karakter (`max-w-prose`).
- Tulisan memakai huruf kecil biasa (sentence case), bukan HURUF BESAR semua.

## Komponen

Gunakan komponen yang sudah ada sebelum membuat yang baru:

| Komponen | Fungsi |
| --- | --- |
| `Tombol` | Tombol dan tautan berbentuk pil (`rounded-full`) dengan bayangan halus (varian `utama`, `garis`, `bahaya`) |
| `Input` | Kolom isian beserta label, termasuk textarea |
| `KartuProduk` | Kartu di katalog dengan sudut membulat (`rounded-3xl`) dan *drop shadow* lembut |
| `EtalaseKatalog` | Filter kategori, kotak pencarian, dan daftar kartu katalog |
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
