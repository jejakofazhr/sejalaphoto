'use client';

import { useState, useMemo, useCallback } from 'react';
import { BookingFormData, BookingFormErrors } from '@/types';
import { packages, layananOptions } from '@/data/packages';
import { validateBookingForm } from '@/utils/validation';

const initialFormData: BookingFormData = {
  nama: '',
  whatsapp: '',
  email: '',
  layanan: '',
  paket: '',
  tanggal_sesi: '',
  keterangan: '',
};

export function useBookingForm() {
  const [formData, setFormData] = useState<BookingFormData>(initialFormData);
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  const availablePackages = useMemo(() => {
    if (!formData.layanan) return [];

    const categoryMap: Record<string, string> = {
      Wisuda: 'wisuda',
      Prewedding: 'prewedding',
      Event: 'event',
    };

    const category = categoryMap[formData.layanan];
    if (!category) return [];

    return packages.filter((pkg) => pkg.category === category);
  }, [formData.layanan]);

  const updateField = useCallback(
    (field: keyof BookingFormData, value: string) => {
      setFormData((prev) => {
        const updated = { ...prev, [field]: value };
        // Reset paket when layanan changes
        if (field === 'layanan') {
          updated.paket = '';
        }
        return updated;
      });
      // Clear error for this field
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field as keyof BookingFormErrors];
        return updated;
      });
    },
    []
  );

  const prefillPackage = useCallback(
    (layanan: string, paket: string) => {
      setFormData((prev) => ({ ...prev, layanan, paket }));
      setErrors({});
    },
    []
  );

  const handleSubmit = useCallback(async () => {
    const validationErrors = validateBookingForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || 'Gagal mengirim booking');
      }

      setSubmittedName(formData.nama);
      setIsSuccess(true);
    } catch (err) {
      console.error('Booking error:', err);
      setErrors({
        nama: err instanceof Error ? err.message : 'Terjadi kesalahan',
      });
    } finally {
      setIsSubmitting(false);
    }
  }, [formData]);

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setErrors({});
    setIsSuccess(false);
    setSubmittedName('');
  }, []);

  return {
    formData,
    errors,
    isSubmitting,
    isSuccess,
    submittedName,
    availablePackages,
    layananOptions,
    updateField,
    prefillPackage,
    handleSubmit,
    resetForm,
  };
}
