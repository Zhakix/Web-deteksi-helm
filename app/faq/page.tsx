'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  {
    category: 'Pemesanan',
    question: 'Bagaimana cara melakukan pemesanan?',
    answer: 'Anda dapat melakukan pemesanan dengan cara: 1) Browse produk di halaman utama, 2) Klik produk untuk melihat detail, 3) Klik "Tambah ke Keranjang", 4) Buka keranjang belanja, 5) Klik "Lanjut ke Pembayaran" dan lengkapi form checkout.',
  },
  {
    category: 'Pemesanan',
    question: 'Apakah bisa membatalkan pesanan?',
    answer: 'Ya, Anda dapat membatalkan pesanan selama pesanan belum diproses (status masih "Pending"). Hubungi customer service kami untuk melakukan pembatalan.',
  },
  {
    category: 'Pemesanan',
    question: 'Bagaimana cara mengubah pesanan?',
    answer: 'Untuk mengubah pesanan, silakan hubungi customer service kami melalui WhatsApp atau email. Perubahan hanya dapat dilakukan jika pesanan belum diproses.',
  },
  {
    category: 'Pembayaran',
    question: 'Metode pembayaran apa saja yang tersedia?',
    answer: 'Kami menerima berbagai metode pembayaran: Kartu Kredit/Debit, Transfer Bank (BCA, Mandiri, BNI, BRI), dan Bayar di Tempat (COD) untuk area tertentu.',
  },
  {
    category: 'Pembayaran',
    question: 'Apakah transaksi di TokoKu aman?',
    answer: 'Ya, sangat aman. Kami menggunakan sistem enkripsi SSL untuk melindungi data pribadi dan transaksi Anda. Semua data pembayaran diproses melalui gateway pembayaran yang tersertifikasi.',
  },
  {
    category: 'Pembayaran',
    question: 'Berapa lama batas waktu pembayaran?',
    answer: 'Batas waktu pembayaran adalah 24 jam setelah pesanan dibuat. Jika dalam 24 jam tidak ada konfirmasi pembayaran, pesanan akan otomatis dibatalkan.',
  },
  {
    category: 'Pengiriman',
    question: 'Berapa biaya pengiriman?',
    answer: 'Biaya pengiriman bervariasi tergantung lokasi dan berat barang. Biaya akan otomatis terhitung saat checkout. Kami menawarkan gratis ongkir untuk pembelian di atas Rp 500.000.',
  },
  {
    category: 'Pengiriman',
    question: 'Berapa lama waktu pengiriman?',
    answer: 'Waktu pengiriman bervariasi: Jakarta & sekitarnya: 1-2 hari kerja, Jawa & Bali: 2-4 hari kerja, Luar Jawa: 3-7 hari kerja. Waktu dapat berbeda saat peak season.',
  },
  {
    category: 'Pengiriman',
    question: 'Bagaimana cara melacak pesanan?',
    answer: 'Setelah pesanan dikirim, Anda akan menerima nomor resi melalui email dan SMS. Gunakan nomor resi tersebut untuk melacak paket di website ekspedisi yang bersangkutan.',
  },
  {
    category: 'Pengembalian',
    question: 'Apakah bisa retur atau tukar barang?',
    answer: 'Ya, kami menerima retur/tukar barang dalam waktu 7 hari sejak barang diterima. Syarat: barang masih dalam kondisi baru, tidak rusak, dan kemasan masih utuh dengan label terpasang.',
  },
  {
    category: 'Pengembalian',
    question: 'Bagaimana proses pengembalian uang?',
    answer: 'Pengembalian uang akan diproses dalam 7-14 hari kerja setelah barang retur kami terima dan diverifikasi. Dana akan dikembalikan ke rekening yang Anda daftarkan.',
  },
  {
    category: 'Pengembalian',
    question: 'Apa yang harus dilakukan jika barang rusak/cacat?',
    answer: 'Jika menerima barang rusak/cacat, segera hubungi customer service dengan melampirkan foto barang dan kemasan. Kami akan mengirim barang pengganti atau melakukan refund penuh.',
  },
  {
    category: 'Akun',
    question: 'Apakah harus mendaftar untuk berbelanja?',
    answer: 'Tidak harus. Anda dapat berbelanja sebagai guest. Namun kami menyarankan untuk mendaftar agar dapat melacak pesanan dengan mudah dan mendapat promo eksklusif.',
  },
  {
    category: 'Akun',
    question: 'Bagaimana cara mengganti password?',
    answer: 'Login ke akun Anda, masuk ke menu Profile/Settings, pilih "Ubah Password", masukkan password lama dan password baru, lalu klik "Simpan".',
  },
  {
    category: 'Promo',
    question: 'Bagaimana cara menggunakan kode voucher?',
    answer: 'Masukkan kode voucher pada kolom "Kode Promo" di halaman checkout sebelum melakukan pembayaran. Diskon akan otomatis terpotong dari total belanja.',
  },
  {
    category: 'Promo',
    question: 'Apakah bisa menggabungkan beberapa promo?',
    answer: 'Kebijakan penggabungan promo bervariasi tergantung jenis promo. Umumnya 1 transaksi hanya bisa menggunakan 1 kode voucher, namun bisa dikombinasi dengan promo gratis ongkir.',
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  const categories = ['Semua', ...Array.from(new Set(faqs.map(faq => faq.category)))];

  const filteredFaqs = selectedCategory === 'Semua' 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <HelpCircle className="w-16 h-16 mx-auto mb-4" />
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Temukan jawaban untuk pertanyaan yang sering diajukan
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-1">
                    <span className="text-xs font-semibold text-blue-600 mb-1 block">
                      {faq.category}
                    </span>
                    <h3 className="font-semibold text-gray-900 text-lg">
                      {faq.question}
                    </h3>
                  </div>
                  <div className="ml-4">
                    {openIndex === index ? (
                      <ChevronUp className="w-6 h-6 text-blue-600" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">
              Tidak Menemukan Jawaban?
            </h2>
            <p className="text-blue-100 mb-6">
              Tim customer service kami siap membantu Anda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-semibold"
              >
                Hubungi Kami
              </a>
              <a
                href="https://wa.me/628123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-400 transition-colors font-semibold"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
