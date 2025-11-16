import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Syarat & Ketentuan
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Terakhir diperbarui: 15 November 2025
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
            <div className="prose max-w-none">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Pendahuluan</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Selamat datang di TokoKu. Dengan mengakses dan menggunakan situs web ini, Anda 
                menyetujui untuk terikat dengan syarat dan ketentuan berikut. Jika Anda tidak 
                setuju dengan bagian mana pun dari ketentuan ini, mohon untuk tidak menggunakan 
                layanan kami.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Definisi</h2>
              <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
                <li>"Kami", "Kita" mengacu pada TokoKu</li>
                <li>"Anda", "Pengguna" mengacu pada pengguna situs web</li>
                <li>"Layanan" mengacu pada platform e-commerce TokoKu</li>
                <li>"Produk" mengacu pada barang yang dijual di platform</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Akun Pengguna</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                <strong>3.1 Pendaftaran:</strong> Untuk menggunakan fitur tertentu, Anda mungkin 
                perlu membuat akun. Anda bertanggung jawab untuk menjaga kerahasiaan informasi akun Anda.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                <strong>3.2 Informasi Akurat:</strong> Anda setuju untuk memberikan informasi yang 
                akurat, terkini, dan lengkap saat membuat akun.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                <strong>3.3 Keamanan:</strong> Anda bertanggung jawab penuh atas semua aktivitas 
                yang terjadi di bawah akun Anda.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Pemesanan dan Pembayaran</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                <strong>4.1 Pemesanan:</strong> Dengan melakukan pemesanan, Anda menawarkan untuk 
                membeli produk yang dipilih dengan harga yang tercantum.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                <strong>4.2 Konfirmasi:</strong> Pesanan dianggap dikonfirmasi setelah Anda menerima 
                email konfirmasi dari kami.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                <strong>4.3 Pembayaran:</strong> Pembayaran harus dilakukan dalam waktu 24 jam setelah 
                pemesanan. Kami berhak membatalkan pesanan jika pembayaran tidak diterima tepat waktu.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                <strong>4.4 Harga:</strong> Semua harga yang tercantum sudah termasuk pajak. Biaya 
                pengiriman akan ditambahkan saat checkout.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Pengiriman</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                <strong>5.1 Waktu Pengiriman:</strong> Estimasi waktu pengiriman adalah 2-7 hari kerja 
                tergantung lokasi.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                <strong>5.2 Risiko:</strong> Risiko kehilangan atau kerusakan produk beralih kepada 
                Anda setelah produk diserahkan kepada jasa pengiriman.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                <strong>5.3 Pengiriman Gagal:</strong> Jika pengiriman gagal karena informasi alamat 
                yang salah, biaya pengiriman ulang ditanggung oleh pembeli.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Pengembalian dan Penukaran</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                <strong>6.1 Periode:</strong> Produk dapat dikembalikan dalam waktu 7 hari sejak 
                diterima.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                <strong>6.2 Kondisi:</strong> Produk harus dalam kondisi baru, tidak terpakai, dan 
                dalam kemasan asli.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                <strong>6.3 Biaya:</strong> Biaya pengiriman pengembalian ditanggung oleh pembeli, 
                kecuali produk cacat atau salah kirim.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                <strong>6.4 Pengembalian Dana:</strong> Pengembalian dana diproses dalam 7-14 hari 
                kerja setelah produk diterima dan diverifikasi.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Hak Kekayaan Intelektual</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Semua konten di situs web ini, termasuk teks, grafik, logo, dan gambar, adalah milik 
                TokoKu dan dilindungi oleh hukum hak cipta Indonesia. Penggunaan tanpa izin dilarang.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Batasan Tanggung Jawab</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                TokoKu tidak bertanggung jawab atas kerugian tidak langsung, insidental, atau 
                konsekuensial yang timbul dari penggunaan layanan kami. Tanggung jawab kami dibatasi 
                hingga nilai produk yang dibeli.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Privasi</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Penggunaan informasi pribadi Anda diatur oleh{' '}
                <Link href="/privacy" className="text-blue-600 hover:underline">
                  Kebijakan Privasi
                </Link>{' '}
                kami. Dengan menggunakan layanan kami, Anda menyetujui pengumpulan dan penggunaan 
                informasi sesuai dengan kebijakan tersebut.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Perubahan Ketentuan</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Kami berhak mengubah syarat dan ketentuan ini kapan saja. Perubahan akan diposting di 
                halaman ini dengan tanggal pembaruan. Penggunaan berkelanjutan layanan kami setelah 
                perubahan berarti Anda menerima ketentuan yang diperbarui.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Hukum yang Berlaku</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Syarat dan ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum Republik 
                Indonesia. Setiap perselisihan akan diselesaikan di pengadilan Jakarta Pusat.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Kontak</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Jika Anda memiliki pertanyaan tentang Syarat & Ketentuan ini, silakan hubungi kami:
              </p>
              <ul className="list-none text-gray-600 mb-6 space-y-2">
                <li>Email: legal@tokoku.com</li>
                <li>Telepon: +62 21 1234 5678</li>
                <li>Alamat: Jl. Sudirman No. 123, Jakarta Pusat 10220</li>
              </ul>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 text-center">
                Dengan menggunakan layanan TokoKu, Anda menyatakan bahwa Anda telah membaca, 
                memahami, dan menyetujui Syarat & Ketentuan ini.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
