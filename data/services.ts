import { GraduationCap, Heart, ShoppingBag, CalendarDays } from 'lucide-react';
import { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'wisuda',
    icon: GraduationCap,
    title: 'Foto Wisuda',
    description:
      'Abadikan momen kelulusan Anda dengan foto wisuda yang elegan dan berkesan. Tersedia paket indoor dan outdoor.',
  },
  {
    id: 'prewedding',
    icon: Heart,
    title: 'Foto Prewedding',
    description:
      'Ceritakan kisah cinta Anda melalui foto prewedding yang romantis dan cinematic di lokasi impian Anda.',
  },
  {
    id: 'produk',
    icon: ShoppingBag,
    title: 'Foto Produk & Komersial',
    description:
      'Tingkatkan branding bisnis Anda dengan foto produk dan komersial berkualitas tinggi yang profesional.',
  },
  {
    id: 'event',
    icon: CalendarDays,
    title: 'Foto Event & Acara',
    description:
      'Dokumentasi lengkap untuk seminar, konferensi, gathering, dan berbagai acara formal maupun informal.',
  },
];
