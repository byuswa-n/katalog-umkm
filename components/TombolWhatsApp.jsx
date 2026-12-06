import { toko } from "@/lib/toko";
import { formatRupiah } from "@/lib/format";

export default function TombolWhatsApp({ produk }) {
  const pesan = `Halo, saya ingin memesan:\n${produk.nama} – ${formatRupiah(produk.harga)}`;
  const url = `https://wa.me/${toko.nomorWhatsApp}?text=${encodeURIComponent(pesan)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-full items-center justify-center rounded-full bg-utama px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-utama-gelap hover:shadow sm:w-auto"
    >
      Pesan via WhatsApp
    </a>
  );
}
