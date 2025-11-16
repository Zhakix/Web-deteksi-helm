'use client';

import { useState } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data/products';
import { Tag, TrendingUp } from 'lucide-react';

export default function CategoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Calculate category stats
  const categoryStats = categories
    .filter(cat => cat !== 'Semua')
    .map(category => {
      const categoryProducts = products.filter(p => p.category === category);
      const totalProducts = categoryProducts.length;
      const avgRating = categoryProducts.reduce((sum, p) => sum + p.rating, 0) / totalProducts;
      
      return {
        name: category,
        count: totalProducts,
        avgRating: avgRating.toFixed(1),
        products: categoryProducts,
      };
    });

  const displayedProducts = selectedCategory
    ? products.filter(p => p.category === selectedCategory)
    : [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Tag className="w-16 h-16 mx-auto mb-4" />
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Kategori Produk</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Jelajahi berbagai kategori produk pilihan kami
            </p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!selectedCategory ? (
            <>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Semua Kategori</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryStats.map((category) => (
                  <div
                    key={category.name}
                    onClick={() => setSelectedCategory(category.name)}
                    className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer overflow-hidden group"
                  >
                    <div className="relative h-48 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                      <Tag className="w-20 h-20 text-white opacity-80 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                        {category.name}
                      </h3>
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                        <span className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          {category.count} Produk
                        </span>
                        <span className="font-semibold">
                          ⭐ {category.avgRating}
                        </span>
                      </div>
                      <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                        Lihat Produk
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Popular Products */}
              <div className="mt-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Produk Populer</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products
                    .sort((a, b) => b.rating - a.rating)
                    .slice(0, 4)
                    .map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Category Header */}
              <div className="mb-8">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="text-blue-600 hover:text-blue-700 font-medium mb-4 inline-flex items-center gap-2"
                >
                  ← Kembali ke Kategori
                </button>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {selectedCategory}
                </h2>
                <p className="text-gray-600">
                  {displayedProducts.length} produk tersedia
                </p>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      {!selectedCategory && (
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Tidak Menemukan yang Anda Cari?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Hubungi customer service kami untuk bantuan lebih lanjut
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg"
            >
              Hubungi Kami
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
