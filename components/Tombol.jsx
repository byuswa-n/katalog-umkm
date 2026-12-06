import Link from "next/link";

const gaya = {
  utama: "bg-utama text-white shadow-sm hover:bg-utama-gelap hover:shadow",
  garis: "border border-garis bg-latar text-teks shadow-xs hover:border-utama hover:text-utama",
  bahaya: "border border-garis bg-latar text-bahaya hover:border-bahaya",
};

export default function Tombol({ href, varian = "utama", className = "", children, ...props }) {
  const kelas = `inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${gaya[varian]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={kelas}>
        {children}
      </Link>
    );
  }

  return (
    <button className={kelas} {...props}>
      {children}
    </button>
  );
}
