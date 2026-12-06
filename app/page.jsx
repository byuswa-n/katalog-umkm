import KartuProduk from "@/components/KartuProduk";
import { createServerClient } from "@/lib/supabase/server";
import { toko } from "@/lib/toko";

export const dynamic = "force-dynamic";

const BATAS_ETALASE = 6;
const KATEGORI_DIKECUALIKAN = new Set(["kerajinan", "kain", "minuman", "bumbu"]);

function saringProdukEtalase(daftar) {
  const produkSesuai = daftar.filter((produk) => {
    const kategori = (produk.kategori || "").trim().toLowerCase();
    const deskripsi = (produk.deskripsi || "").trim();

    if (KATEGORI_DIKECUALIKAN.has(kategori)) return false;
    if (deskripsi.startsWith("Contoh untuk uji paginasi")) return false;
    return true;
  });

  if (produkSesuai.length <= BATAS_ETALASE) {
    return produkSesuai;
  }

  return produkSesuai.slice(-BATAS_ETALASE).reverse();
}

export default async function HalamanKatalog() {
  let daftarProduk = [];
  let pesanError = null;

  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("produk")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      pesanError = error.message;
    } else {
      daftarProduk = saringProdukEtalase(data || []);
    }
  } catch (err) {
    pesanError = err.message || "Gagal terhubung ke database.";
  }

  return (
    <>
      <section className="my-6 rounded-2xl border border-garis bg-permukaan px-6 py-8 sm:my-8 sm:px-10 sm:py-12">
        <span className="inline-block rounded-full bg-harga-latar px-3 py-1 text-xs font-semibold text-harga">
          Jajanan tradisional Nusantara
        </span>
        <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          {toko.nama}
        </h1>
        <p className="mt-3 max-w-prose text-base leading-relaxed text-teks-lembut sm:text-lg">
          {toko.tagline}
        </p>
        <p className="mt-4 text-sm font-medium text-teks-lembut">{toko.jamBuka}</p>
      </section>

      <section aria-labelledby="judul-produk" className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="judul-produk" className="text-xl font-bold">
            Produk kami
          </h2>
          {daftarProduk.length > 0 && (
            <p className="text-sm text-teks-lembut">{daftarProduk.length} pilihan</p>
          )}
        </div>

        {pesanError ? (
          <div className="rounded-lg border border-garis bg-permukaan p-4 text-sm text-bahaya">
            <p className="font-semibold">Gagal memuat produk: {pesanError}</p>
          </div>
        ) : daftarProduk.length === 0 ? (
          <p className="text-teks-lembut">Belum ada produk</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {daftarProduk.map((produk) => (
              <KartuProduk key={produk.id} produk={produk} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
