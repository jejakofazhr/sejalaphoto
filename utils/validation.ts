import { BookingFormData, BookingFormErrors } from '@/types';

export function validateBookingForm(data: BookingFormData): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (!data.nama.trim()) {
    errors.nama = 'Nama lengkap wajib diisi';
  } else if (data.nama.trim().length < 3) {
    errors.nama = 'Nama minimal 3 karakter';
  }

  if (!data.whatsapp.trim()) {
    errors.whatsapp = 'Nomor WhatsApp wajib diisi';
  } else if (!/^(08|628)\d{8,12}$/.test(data.whatsapp.replace(/[\s-]/g, ''))) {
    errors.whatsapp = 'Format: 08xx atau 628xx (10-15 digit)';
  }

  if (!data.email.trim()) {
    errors.email = 'Email wajib diisi';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Format email tidak valid';
  }

  if (!data.layanan) {
    errors.layanan = 'Pilih jenis layanan';
  }

  if (!data.paket) {
    errors.paket = 'Pilih paket';
  }

  if (!data.tanggal_sesi) {
    errors.tanggal_sesi = 'Pilih tanggal sesi';
  } else {
    const selectedDate = new Date(data.tanggal_sesi);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      errors.tanggal_sesi = 'Tanggal tidak boleh di masa lalu';
    }
  }

  return errors;
}

export function formatWhatsApp(phone: string): string {
  const cleaned = phone.replace(/[\s-]/g, '');
  if (cleaned.startsWith('08')) {
    return '62' + cleaned.slice(1);
  }
  if (cleaned.startsWith('+62')) {
    return cleaned.slice(1);
  }
  return cleaned;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getTodayString(): string {
  const today = new Date();
  return today.toISOString().split('T')[0];
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatDateTime(dateString: string): string {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
