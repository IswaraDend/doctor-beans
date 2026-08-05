# Doctor Beans ☕

Website landing page untuk brand kopi **Doctor Beans**, bertema elegan emas & hitam. Dibangun sebagai single-page site yang menampilkan profil brand, menu, keunggulan, testimoni, hingga kontak/pemesanan.

## Fitur

- **Hero** — headline utama, statistik brand, dan logo animasi
- **Tentang** — cerita brand dan poin keunggulan (biji kopi pilihan, barista ahli, komunitas)
- **Menu** — daftar produk per kategori (Signature, Kopi Dingin, Kudapan) dengan tab interaktif
- **Keunggulan** — 4 alasan memilih Doctor Beans
- **Testimoni** — ulasan pelanggan dengan rating bintang
- **Kontak** — informasi lokasi/kontak dan form pemesanan
- Desain responsif, animasi halus (Framer Motion), tema warna emas & hitam yang mewah

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 7](https://vite.dev/) — build tool & dev server
- [Tailwind CSS 4](https://tailwindcss.com/) — styling utility-first
- [Framer Motion](https://motion.dev/) — animasi
- [Lucide React](https://lucide.dev/) — ikon

## Prasyarat

- [Node.js](https://nodejs.org/) versi 18 atau lebih baru
- npm (terinstal bersama Node.js)

## Cara Setup

1. **Clone repository**

   ```bash
   git clone <url-repository-ini>
   cd doctor-beans
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Jalankan development server**

   ```bash
   npm run dev
   ```

   Buka [http://localhost:5173](http://localhost:5173) di browser.

## Script yang Tersedia

| Perintah          | Kegunaan                                      |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Menjalankan development server dengan HMR       |
| `npm run build`   | Type-check + build production ke folder `dist` |
| `npm run preview` | Menjalankan preview hasil build production      |
| `npm run lint`    | Menjalankan ESLint untuk cek kualitas kode      |

## Struktur Project

```
src/
├── assets/           # Aset gambar (logo, dll)
├── components/       # Komponen halaman (Navbar, Hero, About, Menu, dst)
├── App.tsx           # Komposisi seluruh halaman
├── index.css         # Konfigurasi tema Tailwind (warna, font)
└── main.tsx          # Entry point React
```
