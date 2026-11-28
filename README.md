# Market FC Mobile Adiastra

Website katalog jual beli akun EA FC Mobile menggunakan Next.js 15, TypeScript, Tailwind CSS v4, dan Vercel Blob.

## Fitur
- Landing page, katalog akun, dan halaman testimoni.
- Dashboard admin untuk mengelola katalog, testimoni, dan pengaturan kontak.
- Login admin berbasis cookie httpOnly.
- Upload gambar ke Vercel Blob (maksimal 5 MB per gambar).
- Tombol WhatsApp untuk menghubungi admin.

## Menjalankan secara lokal
1. Gunakan Node.js versi LTS yang kompatibel.
2. Install dependency: `npm install`.
3. Salin `.env.example` menjadi `.env.local`.
4. Isi `ADMIN_PASSWORD` dan `BLOB_READ_WRITE_TOKEN` dengan nilai milikmu.
5. Jalankan `npm run dev`, lalu buka http://localhost:3000.

## Environment variables
- `ADMIN_PASSWORD`: password kuat untuk login admin.
- `BLOB_READ_WRITE_TOKEN`: token write access dari Vercel Blob Store.

Jangan commit file `.env.local` atau token rahasia ke GitHub.

## Deploy ke Vercel
1. Import repository ini di Vercel dan deploy.
2. Buat Vercel Blob Store dari tab Storage.
3. Tambahkan `ADMIN_PASSWORD` di Settings → Environment Variables.
4. Pastikan `BLOB_READ_WRITE_TOKEN` tersedia untuk environment deployment.
5. Redeploy agar environment variables diterapkan.

## Halaman
- `/` — Beranda
- `/katalog` — Katalog akun
- `/testimoni` — Testimoni pembeli
- `/admin/login` — Login admin
- `/admin` — Dashboard admin (memerlukan login)

## Catatan
Data katalog, testimoni, pengaturan, dan gambar disimpan di Vercel Blob. Nilai kontak awal di `lib/store.ts` adalah placeholder dan sebaiknya diganti melalui dashboard admin setelah deployment.
