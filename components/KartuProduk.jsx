import Link from "next/link";
import { formatRupiah } from "@/lib/format";
import { resolveFotoProduk } from "@/lib/foto";

export default function KartuProduk({ produk }) {
  const fotoUrl = resolveFotoProduk(produk);

  return (
    <Link
      href={`/produk/${produk.id}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-garis bg-latar shadow-[0_6px_20px_-8px_rgba(54,33,18,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-utama/40 hover:shadow-[0_14px_30px_-10px_rgba(54,33,18,0.22)]"
    >
      <div className="aspect-square w-full overflow-hidden bg-permukaan">
        <img
          src={fotoUrl}
          alt={produk.nama}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3.5 sm:p-4">
        <p className="text-xs font-medium tracking-wide text-teks-lembut">{produk.kategori}</p>
        <h3 className="font-serif text-base font-bold leading-snug text-teks transition-colors group-hover:text-utama sm:text-lg">
          {produk.nama}
        </h3>
        <p className="mt-auto self-start rounded-full bg-harga-latar px-3 py-1 text-xs font-bold text-harga sm:text-sm">
          {formatRupiah(produk.harga)}
        </p>
      </div>
    </Link>
  );
}
