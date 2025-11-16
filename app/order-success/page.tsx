import Link from 'next/link';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';

export default function OrderSuccessPage() {
  const orderNumber = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-8 md:p-12 text-center">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 rounded-full p-4">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
          </div>

          {/* Success Message */}
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Pesanan Berhasil Dibuat!
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Terima kasih telah berbelanja di TokoKu. Pesanan Anda sedang diproses.
          </p>

          {/* Order Number */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <p className="text-sm text-gray-600 mb-2">Nomor Pesanan Anda:</p>
            <p className="text-2xl font-bold text-blue-600">{orderNumber}</p>
            <p className="text-sm text-gray-500 mt-2">
              Simpan nomor ini untuk melacak pesanan Anda
            </p>
          </div>

          {/* Next Steps */}
          <div className="text-left mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 text-center">
              Langkah Selanjutnya
            </h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                    1
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    Konfirmasi Email
                  </h3>
                  <p className="text-gray-600">
                    Kami telah mengirim email konfirmasi beserta detail pesanan ke alamat email Anda.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                    2
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    Proses Pesanan
                  </h3>
                  <p className="text-gray-600">
                    Tim kami akan segera memproses pesanan Anda dalam 1-2 jam kerja.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                    3
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    Pengiriman
                  </h3>
                  <p className="text-gray-600">
                    Setelah diproses, pesanan akan dikirim dan Anda akan menerima nomor resi.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Info */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <Package className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">
              Estimasi Pengiriman
            </h3>
            <p className="text-gray-600">
              Pesanan Anda akan tiba dalam 2-4 hari kerja
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Kembali ke Beranda
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-semibold"
            >
              Hubungi Customer Service
            </Link>
          </div>

          {/* Help Text */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Ada pertanyaan? Hubungi kami di{' '}
              <a href="mailto:support@tokoku.com" className="text-blue-600 hover:underline">
                support@tokoku.com
              </a>{' '}
              atau WhatsApp{' '}
              <a href="https://wa.me/628123456789" className="text-blue-600 hover:underline">
                +62 812 3456 7890
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
