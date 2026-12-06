"use client";

import { useMemo, useState } from "react";
import KartuProduk from "@/components/KartuProduk";
import Tombol from "@/components/Tombol";

export default function EtalaseKatalog({ daftarProduk }) {
  const [kataKunci, setKataKunci] = useState("");
  const [kategoriAktif, setKategoriAktif] = useState("Semua");

  const daftarKategori = useMemo(() => {
    const unik = new Set();
    for (const produk of daftarProduk) {
      const kat = (produk.kategori || "").trim();
      if (kat) unik.add(kat);
    }
    return ["Semua", ...unik];
  }, [daftarProduk]);

  const produkTersaring = useMemo(() => {
    const query = kataKunci.trim().toLowerCase();

    return daftarProduk.filter((produk) => {
      const cocokKategori =
        kategoriAktif === "Semua" ||
        (produk.kategori || "").trim().toLowerCase() === kategoriAktif.toLowerCase();

      if (!cocokKategori) return false;
      if (!query) return true;

      const nama = (produk.nama || "").toLowerCase();
      const kategori = (produk.kategori || "").toLowerCase();
      const deskripsi = (produk.deskripsi || "").toLowerCase();
      return nama.includes(query) || kategori.includes(query) || deskripsi.includes(query);
    });
  }, [daftarProduk, kataKunci, kategoriAktif]);

  function resetFilter() {
    setKataKunci("");
    setKategoriAktif("Semua");
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-garis bg-permukaan/75 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori">
          {daftarKategori.map((kategori) => {
            const aktif = kategoriAktif === kategori;
            return (
              <button
                key={kategori}
                type="button"
                onClick={() => setKategoriAktif(kategori)}
                aria-pressed={aktif}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  aktif
                    ? "border-utama bg-utama text-white shadow-xs"
                    : "border-garis bg-latar text-teks-lembut hover:border-utama hover:text-utama"
                }`}
              >
                {kategori}
              </button>
            );
          })}
        </div>

        <label className="relative block w-full sm:w-64">
          <span className="sr-only">Cari jajanan</span>
          <input
            type="search"
            value={kataKunci}
            onChange={(e) => setKataKunci(e.target.value)}
            placeholder="Cari lanting, sale pisang..."
            className="w-full rounded-full border border-garis bg-latar px-4 py-2 text-sm text-teks placeholder:text-teks-lembut focus:border-utama focus:outline-none"
          />
        </label>
      </div>

      {produkTersaring.length === 0 ? (
        <div className="flex flex-col items-start gap-3 rounded-2xl border border-garis bg-permukaan p-6 text-sm">
          <p className="font-semibold text-teks">
            Tidak ada jajanan yang cocok dengan pencarian atau kategori tersebut.
          </p>
          <Tombol type="button" varian="garis" onClick={resetFilter}>
            Tampilkan semua jajanan
          </Tombol>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3">
          {produkTersaring.map((produk) => (
            <KartuProduk key={produk.id} produk={produk} />
          ))}
        </div>
      )}
    </div>
  );
}
