// ==========================================
// Service Types
// ==========================================
import type { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

// ==========================================
// Package Types
// ==========================================
export type PackageCategory = 'wisuda' | 'prewedding' | 'event';

export interface PackageFeature {
  text: string;
}

export interface Package {
  id: string;
  name: string;
  category: PackageCategory;
  price: number;
  priceLabel: string;
  features: string[];
  isPopular: boolean;
}

// ==========================================
// Booking Types
// ==========================================
export type BookingStatus = 'pending' | 'confirmed' | 'done' | 'cancelled';

export interface Booking {
  id: string;
  created_at: string;
  nama: string;
  whatsapp: string;
  email: string;
  layanan: string;
  paket: string;
  tanggal_sesi: string;
  keterangan: string | null;
  status: BookingStatus;
}

export interface BookingFormData {
  nama: string;
  whatsapp: string;
  email: string;
  layanan: string;
  paket: string;
  tanggal_sesi: string;
  keterangan: string;
}

export interface BookingFormErrors {
  nama?: string;
  whatsapp?: string;
  email?: string;
  layanan?: string;
  paket?: string;
  tanggal_sesi?: string;
}

// ==========================================
// Portfolio Types
// ==========================================
export type PortfolioCategory = 'wisuda' | 'prewedding' | 'event';

export interface PortfolioItem {
  id: string;
  created_at: string;
  client_name: string;
  institution: string;
  category: PortfolioCategory;
  description: string;
  image_url: string;
  image_path: string;
}

export type PortfolioFilter = 'semua' | PortfolioCategory;
