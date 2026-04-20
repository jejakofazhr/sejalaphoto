'use client';

import { useState, useMemo } from 'react';
import { packages } from '@/data/packages';
import { PackageCategory, Package } from '@/types';

export function usePackages() {
  const [activeCategory, setActiveCategory] = useState<PackageCategory>('wisuda');

  const activePackages: Package[] = useMemo(() => {
    return packages.filter((pkg) => pkg.category === activeCategory);
  }, [activeCategory]);

  return {
    activeCategory,
    setActiveCategory,
    activePackages,
  };
}
