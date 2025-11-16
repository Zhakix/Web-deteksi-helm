export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Kebijakan Privasi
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
                TokoKu ("kami", "kita") menghormati privasi Anda dan berkomitmen untuk melindungi 
                data pribadi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, 
                menggunakan, dan melindungi informasi Anda saat Anda menggunakan layanan kami.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Informasi yang Kami Kumpulkan</h2>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">2.1 Informasi yang Anda Berikan</h3>
              <ul className="list-disc pl-6 text-gray-600 mb-4 space-y-2">
                <li>Nama lengkap</li>
                <li>Alamat email</li>
                <li>Nomor telepon</li>
                <li>Alamat pengiriman dan penagihan</li>
                <li>Informasi pembayaran (diproses melalui gateway pembayaran pihak ketiga yang aman)</li>
                <li>Riwayat pembelian dan preferensi</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">2.2 Informasi yang Dikumpulkan Otomatis</h3>
              <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
                <li>Alamat IP</li>
                <li>Jenis browser dan perangkat</li>
                <li>Halaman yang dikunjungi di situs kami</li>
                <li>Waktu dan tanggal kunjungan</li>
                <li>Cookie dan teknologi pelacakan serupa</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Cara Kami Menggunakan Informasi Anda</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Kami menggunakan informasi yang dikumpulkan untuk:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
                <li>Memproses dan mengirim pesanan Anda</li>
                <li>Mengirim konfirmasi pesanan dan pembaruan pengiriman</li>
                <li>Merespons pertanyaan dan permintaan dukungan pelanggan</li>
                <li>Meningkatkan pengalaman pengguna di situs web kami</li>
                <li>Mengirim email promosi dan penawaran khusus (dengan persetujuan Anda)</li>
                <li>Mencegah penipuan dan meningkatkan keamanan</li>
                <li>Mematuhi kewajiban hukum</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Berbagi Informasi</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Kami tidak menjual atau menyewakan informasi pribadi Anda kepada pihak ketiga. 
                Kami hanya membagikan informasi Anda dengan:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
                <li><strong>Penyedia Layanan:</strong> Perusahaan yang membantu kami mengoperasikan 
                bisnis (pengiriman, pembayaran, hosting)</li>
                <li><strong>Mitra Bisnis:</strong> Hanya jika Anda memberikan izin eksplisit</li>
                <li><strong>Otoritas Hukum:</strong> Jika diwajibkan oleh hukum atau untuk melindungi 
                hak kami</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Keamanan Data</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Kami menerapkan langkah-langkah keamanan teknis dan organisasi yang sesuai untuk 
                melindungi data pribadi Anda dari akses tidak sah, kehilangan, atau penyalahgunaan. 
                Ini termasuk enkripsi SSL, firewall, dan akses terbatas ke data pribadi.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Cookie dan Teknologi Pelacakan</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Kami menggunakan cookie dan teknologi serupa untuk:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-4 space-y-2">
                <li>Mengingat preferensi dan pengaturan Anda</li>
                <li>Memahami bagaimana Anda menggunakan situs kami</li>
                <li>Meningkatkan kinerja dan pengalaman pengguna</li>
                <li>Menyediakan iklan yang relevan</li>
              </ul>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Anda dapat mengatur browser Anda untuk menolak cookie, namun ini mungkin membatasi 
                fungsionalitas situs.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Hak Anda</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Anda memiliki hak untuk:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
                <li><strong>Akses:</strong> Meminta salinan data pribadi yang kami miliki tentang Anda</li>
                <li><strong>Koreksi:</strong> Memperbarui atau memperbaiki informasi yang tidak akurat</li>
                <li><strong>Penghapusan:</strong> Meminta penghapusan data pribadi Anda</li>
                <li><strong>Pembatasan:</strong> Membatasi pemrosesan data Anda dalam keadaan tertentu</li>
                <li><strong>Portabilitas:</strong> Menerima data Anda dalam format yang dapat dibaca mesin</li>
                <li><strong>Keberatan:</strong> Menolak pemrosesan data untuk tujuan tertentu</li>
                <li><strong>Opt-out:</strong> Berhenti berlangganan email pemasaran kapan saja</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Penyimpanan Data</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Kami menyimpan data pribadi Anda selama diperlukan untuk memenuhi tujuan yang 
                dijelaskan dalam kebijakan ini, kecuali periode penyimpanan yang lebih lama 
                diwajibkan atau diizinkan oleh hukum.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Privasi Anak-anak</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Layanan kami tidak ditujukan untuk anak-anak di bawah usia 13 tahun. Kami tidak 
                secara sengaja mengumpulkan informasi pribadi dari anak-anak. Jika Anda adalah 
                orang tua dan mengetahui bahwa anak Anda telah memberikan informasi pribadi kepada 
                kami, silakan hubungi kami.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Tautan ke Situs Pihak Ketiga</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Situs kami mungkin berisi tautan ke situs web pihak ketiga. Kami tidak bertanggung 
                jawab atas praktik privasi situs-situs tersebut. Kami mendorong Anda untuk membaca 
                kebijakan privasi setiap situs yang Anda kunjungi.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Perubahan Kebijakan Privasi</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan akan 
                diposting di halaman ini dengan tanggal "Terakhir diperbarui" yang baru. Kami 
                mendorong Anda untuk meninjau kebijakan ini secara berkala.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Hubungi Kami</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau ingin menggunakan 
                hak Anda, silakan hubungi kami:
              </p>
              <ul className="list-none text-gray-600 mb-6 space-y-2">
                <li>Email: privacy@tokoku.com</li>
                <li>Telepon: +62 21 1234 5678</li>
                <li>Alamat: Jl. Sudirman No. 123, Jakarta Pusat 10220</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Persetujuan</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Dengan menggunakan situs web kami, Anda menyetujui Kebijakan Privasi ini dan 
                pemrosesan informasi pribadi Anda sebagaimana dijelaskan di sini.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 text-center">
                Kami berkomitmen untuk melindungi privasi Anda dan menangani data pribadi Anda 
                dengan tanggung jawab penuh.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
