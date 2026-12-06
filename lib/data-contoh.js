// DATA CONTOH: 6 item awal jajanan dan camilan tradisional NusaBite.
// Nama kolom sama persis dengan tabel "produk" di docs/schema.sql.

export const produkContoh = [
  {
    id: 1,
    nama: "Lanting Bumbu Bawang 250 g",
    harga: 18000,
    deskripsi:
      "Lanting singkong renyah berbentuk angka delapan dengan bumbu bawang gurih khas rumahan, cocok untuk teman santai.",
    foto_url: "/produk/lanting.svg",
    kategori: "Camilan gurih",
  },
  {
    id: 2,
    nama: "Sale Pisang Crispy 200 g",
    harga: 22000,
    deskripsi:
      "Pisang ambon pilihan yang diiris tipis, dijemur alami, lalu digoreng renyah dengan rasa manis legit.",
    foto_url: "/produk/sale-pisang.svg",
    kategori: "Camilan manis",
  },
  {
    id: 3,
    nama: "Sale Pisang Gulung Asap 250 g",
    harga: 25000,
    deskripsi:
      "Sale pisang tradisional beraroma asap lembut dengan tekstur kenyal manis alami tanpa pemanis buatan.",
    foto_url: "/produk/sale-pisang.svg",
    kategori: "Camilan manis",
  },
  {
    id: 4,
    nama: "Keripik Singkong Balado 250 g",
    harga: 16000,
    deskripsi:
      "Singkong iris tipis digoreng renyah lalu dibalut bumbu balado pedas manis buatan rumahan.",
    foto_url: "/produk/keripik.svg",
    kategori: "Camilan gurih",
  },
  {
    id: 5,
    nama: "Getuk Goreng Sokaraja 300 g",
    harga: 24000,
    deskripsi:
      "Getuk singkong legit berpadu gula kelapa murni, digoreng hangat dengan cita rasa manis khas Nusantara.",
    foto_url: "/produk/getuk.svg",
    kategori: "Jajanan tradisional",
  },
  {
    id: 6,
    nama: "Kue Nastar Gula Aren 350 g",
    harga: 55000,
    deskripsi:
      "Kue kering lembut dengan isian selai nanas rumahan dan sentuhan aroma gula aren dalam kemasan toples kedap udara.",
    foto_url: "/produk/nastar.svg",
    kategori: "Kue kering",
  },
];

export function cariProdukContoh(id) {
  return produkContoh.find((produk) => String(produk.id) === String(id));
}
