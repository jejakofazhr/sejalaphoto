import { Package } from '@/types';

export const packages: Package[] = [
  // ===== WISUDA =====
  {
    id: 'wisuda-basic',
    name: 'Basic',
    category: 'wisuda',
    price: 299000,
    priceLabel: 'Rp299.000',
    isPopular: false,
    features: [
      '1 sesi 60 menit',
      '1 lokasi',
      '10 foto edit',
      'Google Drive 3 hari',
    ],
  },
  {
    id: 'wisuda-silver',
    name: 'Silver',
    category: 'wisuda',
    price: 499000,
    priceLabel: 'Rp499.000',
    isPopular: true,
    features: [
      '1 sesi 90 menit',
      '2 lokasi',
      '25 foto edit',
      '1 cetak 10R',
      'Google Drive 2 hari',
    ],
  },
  {
    id: 'wisuda-gold',
    name: 'Gold',
    category: 'wisuda',
    price: 799000,
    priceLabel: 'Rp799.000',
    isPopular: false,
    features: [
      '1 sesi 120 menit',
      '3 lokasi',
      '50 foto edit',
      '3 cetak 10R + frame',
      'Video slideshow 2 menit',
      'Google Drive 1 hari',
    ],
  },
  // ===== PREWEDDING =====
  {
    id: 'prewedding-romantic',
    name: 'Romantic',
    category: 'prewedding',
    price: 699000,
    priceLabel: 'Rp699.000',
    isPopular: false,
    features: [
      '2 jam sesi',
      '1 lokasi outdoor',
      '30 foto edit',
    ],
  },
  {
    id: 'prewedding-dream',
    name: 'Dream',
    category: 'prewedding',
    price: 1199000,
    priceLabel: 'Rp1.199.000',
    isPopular: true,
    features: [
      '3 jam sesi',
      '2 lokasi',
      '60 foto edit',
      'Album 20 halaman',
    ],
  },
  {
    id: 'prewedding-cinematic',
    name: 'Cinematic',
    category: 'prewedding',
    price: 1999000,
    priceLabel: 'Rp1.999.000',
    isPopular: false,
    features: [
      '6 jam sesi',
      '3 lokasi',
      '100 foto edit',
      'Video cinematic 3-5 menit',
      'Album premium 40 halaman',
    ],
  },
  // ===== EVENT =====
  {
    id: 'event-dokumentasi',
    name: 'Dokumentasi',
    category: 'event',
    price: 499000,
    priceLabel: 'Rp499.000',
    isPopular: false,
    features: [
      '3 jam',
      '1 fotografer',
      '50 foto edit',
    ],
  },
  {
    id: 'event-liputan-full',
    name: 'Liputan Full',
    category: 'event',
    price: 899000,
    priceLabel: 'Rp899.000',
    isPopular: true,
    features: [
      '6 jam',
      '2 fotografer',
      '100 foto edit + candid',
    ],
  },
  {
    id: 'event-premium',
    name: 'Premium Event',
    category: 'event',
    price: 1499000,
    priceLabel: 'Rp1.499.000',
    isPopular: false,
    features: [
      'Full day',
      '2 fotografer + 1 videografer',
      'Unlimited foto',
      'Video highlight 3 menit',
    ],
  },
];

export const layananOptions = [
  'Wisuda',
  'Prewedding',
  'Ulang Tahun',
  'Keluarga',
  'Produk',
  'Event',
];
