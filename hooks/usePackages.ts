'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { packages as staticPackages } from '@/data/packages';
import { PackageCategory, Package } from '@/types';

export function usePackages() {
  const [activeCategory, setActiveCategory] = useState<PackageCategory>('wisuda');
  const [packages, setPackages] = useState<Package[]>(staticPackages);

  const fetchPackages = useCallback(async () => {
    try {
      const res = await fetch('/api/packages');
      const result = await res.json();
      if (res.ok && result.data && result.data.length > 0) {
        // Map Supabase columns (snake_case) to our Package type (camelCase)
        const mapped: Package[] = result.data.map((row: {
          id: string;
          name: string;
          category: PackageCategory;
          price: number;
          price_label: string;
          features: string[];
          is_popular: boolean;
        }) => ({
          id: row.id,
          name: row.name,
          category: row.category,
          price: row.price,
          priceLabel: row.price_label,
          features: row.features,
          isPopular: row.is_popular,
        }));
        setPackages(mapped);
      }
      // If API returns empty or fails, keep static fallback
    } catch {
      // Keep static fallback on error
    }
  }, []);

  useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

  const activePackages: Package[] = useMemo(() => {
    return packages.filter((pkg) => pkg.category === activeCategory);
  }, [activeCategory, packages]);

  return {
    activeCategory,
    setActiveCategory,
    activePackages,
    allPackages: packages,
  };
}
