'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '@/hooks/usePortfolio';
import { PortfolioFilter } from '@/types';
import Image from 'next/image';
import { Loader2 } from 'lucide-react';

const filters: { key: PortfolioFilter; label: string }[] = [
  { key: 'semua', label: 'Semua' },
  { key: 'wisuda', label: 'Wisuda' },
  { key: 'prewedding', label: 'Prewedding' },
  { key: 'event', label: 'Event' },
];

const categoryLabels: Record<string, string> = {
  wisuda: 'Wisuda',
  prewedding: 'Prewedding',
  event: 'Event',
};

function PortfolioImage({ item }: { item: { image_url: string; client_name: string; institution: string; category: string } }) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative w-full aspect-[16/10] overflow-hidden bg-gray-100">
      <Image
        src={item.image_url}
        alt={`${item.client_name} - ${item.institution}`}
        fill
        className={`object-cover transition-all duration-700 ease-in-out group-hover:scale-105 ${isLoading ? 'scale-110 blur-xl grayscale' : 'scale-100 blur-0 grayscale-0'
          }`}
        onLoad={() => setIsLoading(false)}
        sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw"
      />
      {/* Category Badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-brand-blue text-xs font-bold rounded-full uppercase shadow-sm">
          {categoryLabels[item.category] || item.category}
        </span>
      </div>
    </div>
  );
}

export default function PortfolioSection() {
  const { filteredItems, activeFilter, setActiveFilter, isLoading } =
    usePortfolio();

  return (
    <section id="portofolio" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark mb-4">
            Karya Kami
          </h2>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-brand-white rounded-full p-1.5 shadow-sm">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`relative px-5 sm:px-6 py-2 rounded-full text-sm font-medium transition duration-300 ${activeFilter === filter.key
                  ? 'text-white'
                  : 'text-brand-muted hover:text-brand-dark'
                  }`}
              >
                {activeFilter === filter.key && (
                  <motion.div
                    layoutId="portfolioFilter"
                    className="absolute inset-0 bg-brand-blue rounded-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-brand-blue animate-spin" />
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-brand-muted text-lg">
              Belum ada portofolio untuk kategori ini.
            </p>
          </motion.div>
        )}

        {/* Portfolio - Carousel on mobile, Grid on desktop */}
        {!isLoading && filteredItems.length > 0 && (
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 scrollbar-hide sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 sm:overflow-visible sm:pb-0">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="w-[80vw] shrink-0 snap-start sm:w-auto sm:shrink group flex flex-col bg-white rounded-[24px] overflow-hidden cursor-default shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300"
                >
                  {/* Top Image Part */}
                  <PortfolioImage item={item} />

                  {/* Bottom Text Part */}
                  <div className="p-6 bg-white flex flex-col relative">
                    <h3 className="text-brand-dark font-heading text-lg font-bold mb-1.5 line-clamp-1 group-hover:text-brand-blue transition-colors duration-300">
                      {item.client_name}
                    </h3>
                    <div className="h-1.5 w-12 bg-brand-blue/20 rounded-full mb-3" />
                    <p className="text-brand-muted text-sm line-clamp-1">
                      {item.institution}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
