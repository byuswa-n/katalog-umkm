import EtalaseKatalog from "@/components/EtalaseKatalog";
import Tombol from "@/components/Tombol";
import { createServerClient } from "@/lib/supabase/server";
import { toko } from "@/lib/toko";

export const dynamic = "force-dynamic";

const BATAS_ETALASE = 6;
const KATEGORI_DIKECUALIKAN = new Set(["kerajinan", "kain", "minuman", "bumbu"]);

const KEUNGGULAN_TOKO = [
  {
    judul: "Renyah & Hangat",
    keterangan: "Diolah dalam batch kecil agar rasa gurih dan manisnya selalu terjaga.",
  },
  {
    judul: "Bahan Pilihan",
    keterangan: "Singkong, pisang, dan gula kelapa alami tanpa pemanis buatan.",
  },
  {
    judul: "Pesan Praktis",
    keterangan: "Pilih camilan favoritmu lalu kirim pesanan langsung lewat WhatsApp.",
  },
];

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
      <section className="my-5 overflow-hidden rounded-3xl border border-garis bg-permukaan shadow-[0_14px_36px_-18px_rgba(54,33,18,0.22)] sm:my-8">
        <div className="grid items-center md:grid-cols-12">
          <div className="flex flex-col items-start p-6 sm:p-10 md:col-span-6">
            <span className="inline-block rounded-full bg-harga-latar px-3 py-1 text-xs font-semibold text-harga">
              Jajanan tradisional Nusantara
            </span>
            <p className="mt-4 font-serif text-lg italic text-teks-lembut">
              Selamat datang di
            </p>
            <h1 className="mt-1 font-serif text-4xl font-bold leading-tight tracking-tight text-teks sm:text-5xl">
              {toko.nama}
            </h1>
            <p className="mt-3 max-w-prose text-sm leading-relaxed text-teks-lembut sm:text-base">
              {toko.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Tombol href="#produk">Lihat jajanan</Tombol>
              <Tombol href="/tentang" varian="garis">
                Tentang &amp; kontak
              </Tombol>
            </div>
            <p className="mt-5 text-xs font-medium text-teks-lembut">{toko.jamBuka}</p>
          </div>
          <div className="h-60 w-full overflow-hidden bg-latar sm:h-72 md:col-span-6 md:h-full md:min-h-[380px]">
            <img
              src="/hero-nusabite.svg"
              alt="Sajian hangat lanting dan sale pisang NusaBite"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-label="Keunggulan NusaBite" className="grid gap-3 sm:grid-cols-3">
        {KEUNGGULAN_TOKO.map((item) => (
          <div
            key={item.judul}
            className="rounded-2xl border border-garis bg-utama px-5 py-4 text-latar shadow-sm"
          >
            <h2 className="font-serif text-base font-bold">{item.judul}</h2>
            <p className="mt-1 text-xs leading-relaxed text-latar/85">{item.keterangan}</p>
          </div>
        ))}
      </section>

      <section id="produk" aria-labelledby="judul-produk" className="mt-12 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-serif text-sm italic text-teks-lembut">Pilihan dapur kami</p>
            <h2 id="judul-produk" className="font-serif text-2xl font-bold text-teks sm:text-3xl">
              Etalase jajanan
            </h2>
          </div>
          {daftarProduk.length > 0 && (
            <span className="rounded-full bg-harga-latar px-3 py-1 text-xs font-semibold text-harga">
              {daftarProduk.length} pilihan tersedia
            </span>
          )}
        </div>

        {pesanError ? (
          <div className="rounded-2xl border border-garis bg-permukaan p-4 text-sm text-bahaya">
            <p className="font-semibold">Gagal memuat produk: {pesanError}</p>
          </div>
        ) : daftarProduk.length === 0 ? (
          <p className="text-teks-lembut">Belum ada produk</p>
        ) : (
          <EtalaseKatalog daftarProduk={daftarProduk} />
        )}
      </section>

      <section
        id="tentang"
        aria-labelledby="judul-tentang"
        className="mt-14 grid items-center gap-6 overflow-hidden rounded-3xl border border-garis bg-permukaan p-6 shadow-[0_12px_30px_-16px_rgba(54,33,18,0.18)] sm:p-8 md:grid-cols-12"
      >
        <div className="md:col-span-6">
          <h2 id="judul-tentang" className="font-serif text-2xl font-bold text-teks sm:text-3xl">
            Tentang rasa rumahan
          </h2>
          <p className="mt-1 font-serif text-sm italic text-teks-lembut">
            Hangat, renyah, dan diracik sepenuh hati
          </p>
          <div className="mt-3 flex gap-1.5" aria-hidden="true">
            <span className="h-1 w-8 rounded-full bg-utama" />
            <span className="h-1 w-3 rounded-full bg-utama/60" />
            <span className="h-1 w-2 rounded-full bg-utama/40" />
          </div>
          <p className="mt-4 max-w-prose text-sm leading-relaxed text-teks-lembut sm:text-base">
            Di {toko.nama}, setiap toples lanting dan sale pisang dibuat dari bahan pilihan dengan
            resep rumahan. Cocok untuk menemani waktu minum teh sore, sajian tamu, atau oleh-oleh
            keluarga.
          </p>
          <p className="mt-3 text-xs font-medium text-teks-lembut">{toko.alamat}</p>
          <div className="mt-5">
            <Tombol href="/tentang" varian="garis">
              Lihat profil &amp; kontak toko
            </Tombol>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-garis bg-latar shadow-sm md:col-span-6">
          <img
            src="/cerita-nusabite.svg"
            alt="Suasana dapur dan toples camilan NusaBite"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </section>
    </>
  );
}
