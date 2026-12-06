import Tombol from "@/components/Tombol";
import { toko } from "@/lib/toko";

export const metadata = {
  title: `Tentang & Kontak — ${toko.nama}`,
  description: `Profil usaha, jam operasional, dan kontak WhatsApp ${toko.nama}.`,
};

function formatNomorTampil(nomor) {
  if (!nomor) return "";
  return `+${nomor}`;
}

export default function HalamanTentang() {
  const pesanWhatsApp = `Halo ${toko.nama}, saya ingin bertanya atau memesan jajanan tradisional.`;
  const tautanWhatsApp = `https://wa.me/${toko.nomorWhatsApp}?text=${encodeURIComponent(pesanWhatsApp)}`;

  return (
    <div className="flex flex-col gap-10 py-8 sm:py-12">
      <section className="grid items-center gap-6 overflow-hidden rounded-3xl border border-garis bg-permukaan p-6 shadow-[0_12px_32px_-16px_rgba(54,33,18,0.2)] sm:p-10 md:grid-cols-12">
        <div className="flex flex-col items-start md:col-span-6">
          <span className="inline-block rounded-full bg-harga-latar px-3 py-1 text-xs font-semibold text-harga">
            Profil &amp; kontak toko
          </span>
          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-teks sm:text-4xl">
            Tentang {toko.nama}
          </h1>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-teks-lembut sm:text-base">
            {toko.tagline}
          </p>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-teks-lembut sm:text-base">
            Kami menjaga cita rasa klasik camilan Nusantara seperti lanting berbumbu bawang, sale
            pisang legit, keripik singkong balado, getuk goreng, hingga kue nastar gula aren yang
            diolah secara rumahan dengan bahan-bahan alami pilihan.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={tautanWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-utama px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-utama-gelap hover:shadow"
            >
              Hubungi via WhatsApp
            </a>
            <Tombol href="/" varian="garis">
              Kembali ke katalog
            </Tombol>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-garis bg-latar shadow-sm md:col-span-6">
          <img
            src="/cerita-nusabite.svg"
            alt={`Dapur rumahan dan sajian camilan ${toko.nama}`}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </section>

      <section aria-labelledby="judul-kontak" className="flex flex-col gap-5">
        <div>
          <p className="font-serif text-sm italic text-teks-lembut">Informasi pemesanan</p>
          <h2 id="judul-kontak" className="font-serif text-2xl font-bold text-teks sm:text-3xl">
            Alamat, jam buka &amp; kontak
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-garis bg-latar p-5 shadow-xs">
            <p className="text-xs font-semibold text-teks-lembut">
              Alamat dapur
            </p>
            <p className="mt-2 text-sm font-medium leading-relaxed text-teks">{toko.alamat}</p>
          </div>

          <div className="rounded-2xl border border-garis bg-latar p-5 shadow-xs">
            <p className="text-xs font-semibold text-teks-lembut">
              Jam operasional
            </p>
            <p className="mt-2 text-sm font-medium leading-relaxed text-teks">{toko.jamBuka}</p>
          </div>

          <div className="rounded-2xl border border-garis bg-latar p-5 shadow-xs">
            <p className="text-xs font-semibold text-teks-lembut">
              WhatsApp toko
            </p>
            <p className="mt-2 text-sm font-semibold text-teks">
              {formatNomorTampil(toko.nomorWhatsApp)}
            </p>
            <a
              href={tautanWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm font-semibold text-utama underline underline-offset-4 hover:text-utama-gelap"
            >
              Chat langsung sekarang
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
