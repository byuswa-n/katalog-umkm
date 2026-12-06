import Link from "next/link";
import { toko } from "@/lib/toko";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-garis bg-permukaan">
      <div className="mx-auto flex max-w-5xl flex-col gap-5 px-4 py-10 text-sm text-teks-lembut sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <p className="font-serif text-lg font-bold text-utama">{toko.nama}</p>
          <p>{toko.alamat}</p>
          <p>{toko.jamBuka}</p>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/tentang" className="font-medium underline underline-offset-4 transition-colors hover:text-utama">
            Tentang &amp; kontak
          </Link>
          <Link href="/admin" className="font-medium underline underline-offset-4 transition-colors hover:text-utama">
            Masuk sebagai admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
