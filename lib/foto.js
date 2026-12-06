/**
 * Memastikan setiap produk memiliki jalur gambar yang valid dan konsisten
 * antara kartu katalog dan halaman detail produk.
 */
export function resolveFotoProduk(produk) {
  const foto = (produk?.foto_url || "").trim();
  if (foto) {
    return foto;
  }

  const nama = (produk?.nama || "").toLowerCase();
  if (nama.includes("lanting")) return "/produk/lanting.svg";
  if (nama.includes("sale") || nama.includes("pisang")) return "/produk/sale-pisang.svg";
  if (nama.includes("keripik")) return "/produk/keripik.svg";
  if (nama.includes("getuk")) return "/produk/getuk.svg";
  if (nama.includes("nastar")) return "/produk/nastar.svg";

  return "/produk/lanting.svg";
}
