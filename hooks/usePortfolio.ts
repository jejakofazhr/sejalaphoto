'use client';

import { useState, useEffect, useMemo } from 'react';
import { createClient } from '@/lib/supabase/client';
import { PortfolioItem, PortfolioFilter } from '@/types';

export function usePortfolio() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('semua');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchPortfolio() {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from('portfolio')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setItems(data || []);
      } catch (err) {
        console.error('Error loading portfolio:', err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPortfolio();
  }, []);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'semua') return items;
    return items.filter((item) => item.category === activeFilter);
  }, [items, activeFilter]);

  return {
    items,
    filteredItems,
    activeFilter,
    setActiveFilter,
    isLoading,
  };
}
