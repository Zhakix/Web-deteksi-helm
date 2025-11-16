# TokoKu - E-Commerce Modern

Website e-commerce modern yang dibangun dengan Next.js 16, React 19, TypeScript, dan Tailwind CSS.

## 🌟 Fitur

### Halaman Utama
- **Grid Produk Responsif**: Menampilkan semua produk dalam layout yang menarik
- **Pencarian Produk**: Cari produk berdasarkan nama atau deskripsi
- **Filter Kategori**: Filter produk berdasarkan kategori (Elektronik, Fashion, Rumah Tangga)
- **Hero Section**: Banner menarik dengan informasi toko

### Halaman Detail Produk
- **Informasi Lengkap**: Nama, harga, deskripsi, rating, dan stok produk
- **Galeri Gambar**: Tampilan gambar produk berkualitas tinggi
- **Pilihan Jumlah**: Atur jumlah produk yang ingin dibeli
- **Tambah ke Keranjang**: Langsung tambahkan produk ke keranjang

### Keranjang Belanja
- **Daftar Produk**: Lihat semua produk yang ada di keranjang
- **Ubah Jumlah**: Tambah atau kurangi jumlah produk
- **Hapus Item**: Hapus produk dari keranjang
- **Ringkasan Harga**: Total harga, biaya pengiriman, dan total akhir
- **Persistensi**: Keranjang tersimpan di localStorage

### Checkout
- **Form Informasi**: Nama, email, nomor telepon
- **Alamat Pengiriman**: Alamat lengkap, kota, dan kode pos
- **Metode Pembayaran**: Pilihan kartu kredit, transfer bank, atau COD
- **Ringkasan Pesanan**: Review semua item sebelum checkout

### Fitur Lainnya
- **Header Responsif**: Navigasi mudah dengan indikator jumlah item di keranjang
- **State Management**: Context API untuk manajemen keranjang global
- **TypeScript**: Type-safe untuk kode yang lebih maintainable
- **Responsive Design**: Tampil sempurna di semua ukuran layar

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js 18+ terinstall
- npm atau yarn

### Instalasi

1. Clone repository atau navigasi ke folder project:
\`\`\`bash
cd deteksi-helm
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Jalankan development server:
\`\`\`bash
npm run dev
\`\`\`

4. Buka browser dan akses:
\`\`\`
http://localhost:3000
\`\`\`

## 📁 Struktur Folder

\`\`\`
deteksi-helm/
├── app/                      # Next.js App Router
│   ├── page.tsx             # Halaman utama (beranda)
│   ├── layout.tsx           # Layout global dengan CartProvider
│   ├── globals.css          # Styling global
│   ├── cart/
│   │   └── page.tsx         # Halaman keranjang belanja
│   ├── checkout/
│   │   └── page.tsx         # Halaman checkout
│   └── products/
│       └── [id]/
│           └── page.tsx     # Halaman detail produk (dynamic)
├── components/              # Komponen reusable
│   ├── Header.tsx           # Header navigasi
│   ├── ProductCard.tsx      # Card produk
│   └── CartItem.tsx         # Item keranjang
├── context/                 # Context API
│   └── CartContext.tsx      # State management keranjang
├── data/                    # Data mock
│   └── products.ts          # Data produk
├── types/                   # TypeScript types
│   └── index.ts             # Interface & types
└── public/                  # Static assets
\`\`\`

## 🛠️ Teknologi yang Digunakan

- **Next.js 16**: Framework React dengan App Router
- **React 19**: Library UI
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **Context API**: State management

## 📦 Data Produk

Website ini memiliki 12 produk sample di 3 kategori:
- **Elektronik**: Laptop, smartphone, headphone, smartwatch, kamera, mouse, keyboard
- **Fashion**: Tas ransel, sepatu sneakers, jaket hoodie
- **Rumah Tangga**: Coffee maker, blender

Setiap produk memiliki:
- Nama dan deskripsi
- Harga dalam Rupiah
- Gambar berkualitas tinggi dari Unsplash
- Rating dan jumlah review
- Informasi stok
- Kategori

## 🎨 Fitur UI/UX

- **Responsive Design**: Mobile-first approach
- **Smooth Animations**: Transisi halus antar halaman
- **Loading States**: Feedback visual saat loading
- **Error Handling**: Pesan error yang jelas
- **Accessibility**: Focus states dan ARIA labels
- **Modern Design**: Clean dan minimalis

## 📝 Script NPM

- \`npm run dev\`: Menjalankan development server
- \`npm run build\`: Build untuk production
- \`npm run start\`: Menjalankan production server
- \`npm run lint\`: Linting kode

## 🔄 State Management

Website menggunakan React Context API untuk mengelola state keranjang:
- **CartProvider**: Provider yang membungkus seluruh aplikasi
- **useCart Hook**: Custom hook untuk akses state keranjang
- **localStorage**: Persistensi keranjang antar session

## 🌐 Routing

- \`/\`: Halaman utama dengan grid produk
- \`/products/[id]\`: Detail produk (dynamic route)
- \`/cart\`: Halaman keranjang belanja
- \`/checkout\`: Halaman checkout

## 💡 Tips Penggunaan

1. **Menambah Produk**: Klik tombol "Tambah" pada card produk atau atur jumlah di halaman detail
2. **Melihat Keranjang**: Klik tombol "Keranjang" di header untuk melihat item
3. **Checkout**: Dari halaman keranjang, klik "Lanjut ke Pembayaran"
4. **Filter**: Gunakan tombol kategori untuk filter produk
5. **Pencarian**: Ketik di search bar untuk mencari produk

## 🚧 Pengembangan Selanjutnya

Fitur yang bisa ditambahkan:
- [ ] Integrasi payment gateway real
- [ ] User authentication & profile
- [ ] Wishlist/favorites
- [ ] Product reviews & ratings
- [ ] Order history
- [ ] Admin dashboard
- [ ] Real-time inventory updates
- [ ] Product recommendations
- [ ] Multiple product images
- [ ] Advanced filtering & sorting

## 📄 License

Project ini dibuat untuk tujuan pembelajaran dan portfolio.

---

Dibuat dengan ❤️ menggunakan Next.js dan React
