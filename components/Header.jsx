import Link from "next/link";
import { toko } from "@/lib/toko";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-garis/80 bg-latar/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5">
        <Link href="/" className="font-serif text-xl font-bold tracking-tight text-utama">
          {toko.nama}
        </Link>
        <nav aria-label="Navigasi utama" className="flex items-center gap-4 text-sm font-medium text-teks-lembut sm:gap-6">
          <Link href="/#produk" className="transition-colors hover:text-utama">
            Katalog
          </Link>
          <Link href="/#tentang" className="transition-colors hover:text-utama">
            Cerita kami
          </Link>
        </nav>
      </div>
    </header>
  );
}
