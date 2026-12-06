import Link from "next/link";
import { notFound } from "next/navigation";
import TombolWhatsApp from "@/components/TombolWhatsApp";
import { createServerClient } from "@/lib/supabase/server";
import { formatRupiah } from "@/lib/format";
import { resolveFotoProduk } from "@/lib/foto";

export default async function HalamanDetailProduk({ params }) {
  const { id } = await params;

  const supabase = createServerClient();
  const { data: produk, error } = await supabase
    .from("produk")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !produk) {
    notFound();
  }

  const fotoUrl = resolveFotoProduk(produk);

  return (
    <article className="grid gap-8 py-8 md:grid-cols-2 md:items-start md:py-12">
      <div className="overflow-hidden rounded-3xl border border-garis bg-permukaan shadow-[0_10px_30px_-12px_rgba(54,33,18,0.18)]">
        <img
          src={fotoUrl}
          alt={produk.nama}
          className="aspect-square w-full object-cover"
        />
      </div>
      <div className="flex flex-col gap-4">
        <Link href="/" className="self-start text-sm font-medium text-teks-lembut underline underline-offset-4 transition-colors hover:text-utama">
          Kembali ke katalog
        </Link>
        <p className="text-sm font-medium text-teks-lembut">{produk.kategori}</p>
        <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-teks sm:text-4xl">
          {produk.nama}
        </h1>
        <p className="self-start rounded-full bg-harga-latar px-4 py-1.5 text-lg font-bold text-harga">
          {formatRupiah(produk.harga)}
        </p>
        <p className="max-w-prose leading-relaxed text-teks-lembut">{produk.deskripsi}</p>
        <div className="pt-2">
          <TombolWhatsApp produk={produk} />
        </div>
      </div>
    </article>
  );
}
