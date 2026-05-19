# Menabung

Aplikasi tabungan / celengan modern yang smooth, responsive, dan mobile-friendly. Dibangun dengan Next.js 14, React, Tailwind CSS, dan Framer Motion.

## Fitur Utama

- **Dashboard** - Ringkasan keuangan, progress tabungan, statistik, dan grafik
- **Target Tabungan** - Kelola target pembelian dengan progress bar dan thumbnail (gambar disimpan offline sebagai base64)
- **Transaksi** - Catat pemasukan & pengeluaran dengan filter dan search
- **Search** - Cari tabungan dan transaksi dengan filter kategori
- **Profil** - Kelola profil, statistik, export/import data JSON
- **Backup & Restore** - Simpan dan muat data dari file JSON
- **Dark Mode / Light Mode** - Tema yang nyaman di mata
- **PWA Support** - Bisa di-install di Android seperti aplikasi native
- **Offline Support** - Service worker untuk caching halaman, data tersimpan di localStorage
- **Upload Gambar Offline** - Gambar thumbnail di-compress dan disimpan sebagai base64 di localStorage, tanpa butuh cloud storage

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Charts:** Recharts
- **Storage:** localStorage (data + gambar base64)

## Cara Install & Run

```bash
cd celengan-app
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Build & Deploy ke Vercel

```bash
npm run build
vercel --prod
```

Atau push ke GitHub lalu import ke [vercel.com](https://vercel.com).

## Cara Upload Gambar Thumbnail

1. Saat tambah target tabungan, klik area upload gambar
2. Pilih foto dari galeri HP/kamera
3. Gambar otomatis di-compress (max 400px, quality 70%) dan di-convert ke base64
4. Gambar tersimpan langsung di localStorage perangkat Anda
5. **Tidak perlu internet atau cloud storage!**

## Catatan Penting

- Semua data (transaksi, tabungan, gambar) tersimpan di **localStorage** perangkat
- Gambar di-compress otomatis agar tidak memenuhi localStorage (maks ~5MB per gambar)
- Gunakan fitur **Export** di halaman Profil untuk backup data lengkap dengan gambar
- Gunakan fitur **Import** untuk restore data dari backup JSON

## License

MIT License
