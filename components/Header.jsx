import Link from "next/link";
import { toko } from "@/lib/toko";

export default function Header() {
  return (
    <header className="border-b border-garis bg-latar">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-extrabold tracking-tight text-utama">
          {toko.nama}
        </Link>
        <span className="hidden text-xs font-medium text-teks-lembut sm:inline">
          Lanting, sale pisang &amp; jajanan tradisional
        </span>
      </div>
    </header>
  );
}
