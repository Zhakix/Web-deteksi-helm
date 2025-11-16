import { Store, Award, Users, TrendingUp } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Tentang Kami</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Menyediakan produk berkualitas untuk kehidupan yang lebih baik
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Cerita Kami</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  TokoKu didirikan pada tahun 2020 dengan visi untuk menyediakan platform 
                  e-commerce yang memudahkan masyarakat Indonesia dalam berbelanja online.
                </p>
                <p>
                  Kami berkomitmen untuk menyediakan produk-produk berkualitas tinggi dengan 
                  harga yang kompetitif, didukung oleh layanan pelanggan yang responsif dan 
                  pengiriman yang cepat.
                </p>
                <p>
                  Hingga saat ini, kami telah melayani lebih dari 100,000 pelanggan di seluruh 
                  Indonesia dengan tingkat kepuasan yang tinggi.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg h-96 flex items-center justify-center">
              <Store className="w-32 h-32 text-blue-600" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Users className="w-12 h-12 text-blue-600" />
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">100K+</p>
              <p className="text-gray-600">Pelanggan Setia</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Store className="w-12 h-12 text-blue-600" />
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">5000+</p>
              <p className="text-gray-600">Produk Tersedia</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Award className="w-12 h-12 text-blue-600" />
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">4.8/5</p>
              <p className="text-gray-600">Rating Pelanggan</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <TrendingUp className="w-12 h-12 text-blue-600" />
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">50+</p>
              <p className="text-gray-600">Kota Terlayani</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Nilai-Nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Kualitas Terjamin</h3>
              <p className="text-gray-600 leading-relaxed">
                Setiap produk yang kami jual telah melalui proses seleksi ketat untuk 
                memastikan kualitas terbaik bagi pelanggan kami.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Harga Kompetitif</h3>
              <p className="text-gray-600 leading-relaxed">
                Kami menawarkan harga yang bersaing tanpa mengorbankan kualitas produk 
                dan layanan kepada pelanggan.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Layanan Prima</h3>
              <p className="text-gray-600 leading-relaxed">
                Tim customer service kami siap membantu Anda 24/7 untuk memastikan 
                pengalaman berbelanja yang menyenangkan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Tim Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { name: 'Budi Santoso', role: 'CEO & Founder' },
              { name: 'Siti Rahayu', role: 'COO' },
              { name: 'Ahmad Wijaya', role: 'CTO' },
              { name: 'Dewi Lestari', role: 'Head of Marketing' },
            ].map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
