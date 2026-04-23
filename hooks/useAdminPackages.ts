'use client';

import { useState, useEffect, useCallback } from 'react';

interface PackageRow {
  id: string;
  name: string;
  category: string;
  price: number;
  price_label: string;
  features: string[];
  is_popular: boolean;
}

interface PackageFormData {
  name: string;
  category: string;
  price: number;
  price_label: string;
  features: string[];
  is_popular: boolean;
}

export function useAdminPackages() {
  const [packages, setPackages] = useState<PackageRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const fetchPackages = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/packages');
      const result = await res.json();
      if (!res.ok) throw new Error(result.error);
      setPackages(result.data ?? []);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal memuat paket';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

  const createPackage = useCallback(async (formData: PackageFormData) => {
    setIsSaving(true);
    setError(null);
    try {
      const res = await fetch('/api/packages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error);
      await fetchPackages();
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menambah paket';
      setError(message);
      return { success: false, error: message };
    } finally {
      setIsSaving(false);
    }
  }, [fetchPackages]);

  const updatePackage = useCallback(async (id: string, formData: PackageFormData) => {
    setIsSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/packages/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error);
      await fetchPackages();
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal mengupdate paket';
      setError(message);
      return { success: false, error: message };
    } finally {
      setIsSaving(false);
    }
  }, [fetchPackages]);

  const deletePackage = useCallback(async (id: string) => {
    setError(null);
    try {
      const res = await fetch(`/api/packages/${id}`, { method: 'DELETE' });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error);
      await fetchPackages();
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menghapus paket';
      setError(message);
      return { success: false, error: message };
    }
  }, [fetchPackages]);

  return {
    packages,
    isLoading,
    error,
    isSaving,
    createPackage,
    updatePackage,
    deletePackage,
    refetch: fetchPackages,
  };
}
