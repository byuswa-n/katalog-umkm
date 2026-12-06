-- Skema database Katalog UMKM
-- Cara pakai: Supabase > SQL Editor > New query > tempel seluruh isi file ini > Run.
-- Aman dijalankan ulang.

-- 1. Tabel produk
create table if not exists public.produk (
  id bigint generated always as identity primary key,
  nama text not null,
  harga integer not null check (harga >= 0),
  deskripsi text,
  foto_url text,
  kategori text,
  created_at timestamptz not null default now()
);

-- 2. Row Level Security
-- Tidak ada izin untuk publik: akses langsung ke tabel dari luar aplikasi ditolak.
-- Hanya admin yang sudah login yang boleh membaca dan mengubah data.
alter table public.produk enable row level security;

drop policy if exists "admin_baca_produk" on public.produk;
drop policy if exists "admin_tambah_produk" on public.produk;
drop policy if exists "admin_ubah_produk" on public.produk;
drop policy if exists "admin_hapus_produk" on public.produk;

create policy "admin_baca_produk" on public.produk
  for select to authenticated using (true);

create policy "admin_tambah_produk" on public.produk
  for insert to authenticated with check (true);

create policy "admin_ubah_produk" on public.produk
  for update to authenticated using (true) with check (true);

create policy "admin_hapus_produk" on public.produk
  for delete to authenticated using (true);

-- 3. Data produk awal NusaBite (6 item jajanan tradisional, hanya diisi jika tabel masih kosong)
insert into public.produk (nama, harga, deskripsi, foto_url, kategori)
select * from (values
  ('Lanting Bumbu Bawang 250 g', 18000, 'Lanting singkong renyah berbentuk angka delapan dengan bumbu bawang gurih khas rumahan, cocok untuk teman santai.', '/produk/lanting.svg', 'Camilan gurih'),
  ('Sale Pisang Crispy 200 g', 22000, 'Pisang ambon pilihan yang diiris tipis, dijemur alami, lalu digoreng renyah dengan rasa manis legit.', '/produk/sale-pisang.svg', 'Camilan manis'),
  ('Sale Pisang Gulung Asap 250 g', 25000, 'Sale pisang tradisional beraroma asap lembut dengan tekstur kenyal manis alami tanpa pemanis buatan.', '/produk/sale-pisang.svg', 'Camilan manis'),
  ('Keripik Singkong Balado 250 g', 16000, 'Singkong iris tipis digoreng renyah lalu dibalut bumbu balado pedas manis buatan rumahan.', '/produk/keripik.svg', 'Camilan gurih'),
  ('Getuk Goreng Sokaraja 300 g', 24000, 'Getuk singkong legit berpadu gula kelapa murni, digoreng hangat dengan cita rasa manis khas Nusantara.', '/produk/getuk.svg', 'Jajanan tradisional'),
  ('Kue Nastar Gula Aren 350 g', 55000, 'Kue kering lembut dengan isian selai nanas rumahan dan sentuhan aroma gula aren dalam kemasan toples kedap udara.', '/produk/nastar.svg', 'Kue kering')
) as data_awal (nama, harga, deskripsi, foto_url, kategori)
where not exists (select 1 from public.produk);

-- 4. Opsional: jika database lama masih berisi data contoh non-jajanan atau data uji paginasi,
--    jalankan query berikut secara manual di SQL Editor untuk merapikan tabel produk:
--    delete from public.produk
--    where deskripsi like 'Contoh untuk uji paginasi%'
--       or kategori in ('Kerajinan', 'Kain', 'Minuman', 'Bumbu');
