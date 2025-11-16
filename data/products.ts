import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Laptop Premium Pro',
    description: 'Laptop gaming dan profesional dengan processor Intel Core i7, RAM 16GB, SSD 512GB, dan layar 15.6 inch Full HD.',
    price: 15000000,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop',
    category: 'Elektronik',
    stock: 15,
    rating: 4.8,
    reviews: 124
  },
  {
    id: '2',
    name: 'Smartphone X Pro',
    description: 'Smartphone flagship dengan kamera 108MP, layar AMOLED 6.7 inch, chipset Snapdragon 8 Gen 2, dan baterai 5000mAh.',
    price: 8500000,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop',
    category: 'Elektronik',
    stock: 25,
    rating: 4.7,
    reviews: 89
  },
  {
    id: '3',
    name: 'Wireless Headphones Elite',
    description: 'Headphone wireless dengan noise cancelling premium, audio berkualitas tinggi, dan baterai tahan hingga 30 jam.',
    price: 2500000,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    category: 'Elektronik',
    stock: 40,
    rating: 4.6,
    reviews: 256
  },
  {
    id: '4',
    name: 'Smartwatch Fitness Pro',
    description: 'Smartwatch dengan monitoring kesehatan lengkap, GPS, waterproof, dan baterai 7 hari.',
    price: 3200000,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    category: 'Elektronik',
    stock: 30,
    rating: 4.5,
    reviews: 178
  },
  {
    id: '5',
    name: 'Kamera DSLR Professional',
    description: 'Kamera DSLR 24MP dengan lensa kit 18-55mm, video 4K, dan fitur autofocus canggih untuk fotografi profesional.',
    price: 12000000,
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&h=500&fit=crop',
    category: 'Elektronik',
    stock: 12,
    rating: 4.9,
    reviews: 67
  },
  {
    id: '6',
    name: 'Gaming Mouse RGB',
    description: 'Mouse gaming dengan sensor presisi tinggi, DPI hingga 16000, dan lampu RGB yang dapat dikustomisasi.',
    price: 850000,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop',
    category: 'Elektronik',
    stock: 50,
    rating: 4.4,
    reviews: 312
  },
  {
    id: '7',
    name: 'Mechanical Keyboard RGB',
    description: 'Keyboard mechanical gaming dengan switch blue, lampu RGB per-key, dan build quality premium.',
    price: 1800000,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&h=500&fit=crop',
    category: 'Elektronik',
    stock: 35,
    rating: 4.7,
    reviews: 198
  },
  {
    id: '8',
    name: 'Tas Ransel Premium',
    description: 'Tas ransel multifungsi dengan kompartemen laptop, anti air, dan desain ergonomis untuk perjalanan.',
    price: 650000,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
    category: 'Fashion',
    stock: 60,
    rating: 4.3,
    reviews: 145
  },
  {
    id: '9',
    name: 'Sepatu Sneakers Sport',
    description: 'Sepatu sneakers casual dengan desain modern, bahan berkualitas, dan nyaman untuk aktivitas sehari-hari.',
    price: 950000,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
    category: 'Fashion',
    stock: 45,
    rating: 4.5,
    reviews: 223
  },
  {
    id: '10',
    name: 'Jaket Hoodie Premium',
    description: 'Jaket hoodie dengan bahan cotton premium, desain minimalis, dan nyaman dipakai untuk segala cuaca.',
    price: 450000,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop',
    category: 'Fashion',
    stock: 55,
    rating: 4.6,
    reviews: 187
  },
  {
    id: '11',
    name: 'Coffee Maker Automatic',
    description: 'Mesin pembuat kopi otomatis dengan grinder built-in, kontrol suhu presisi, dan kapasitas 12 cups.',
    price: 3500000,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop',
    category: 'Rumah Tangga',
    stock: 20,
    rating: 4.7,
    reviews: 92
  },
  {
    id: '12',
    name: 'Blender Multi-Function',
    description: 'Blender multifungsi dengan motor 1000W, 7 kecepatan, dan berbagai aksesoris untuk memasak.',
    price: 1200000,
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=500&h=500&fit=crop',
    category: 'Rumah Tangga',
    stock: 38,
    rating: 4.4,
    reviews: 156
  }
];

export const categories = [
  'Semua',
  'Elektronik',
  'Fashion',
  'Rumah Tangga'
];
