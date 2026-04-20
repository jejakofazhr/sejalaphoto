'use client';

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
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 text-brand-blue text-sm font-medium mb-4">
            Portofolio
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark mb-4">
            Karya Terbaru Kami
          </h2>
          <p className="text-brand-muted text-lg max-w-2xl mx-auto">
            Lihat hasil dokumentasi terbaik dari berbagai momen klien kami
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-brand-white rounded-full p-1.5 shadow-sm">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`relative px-5 sm:px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter.key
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

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-default"
              >
                {/* Image */}
                <Image
                  src={item.image_url}
                  alt={`${item.client_name} - ${item.institution}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />

                {/* Category Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 bg-brand-blue text-white text-xs font-bold rounded-full uppercase">
                    {categoryLabels[item.category] || item.category}
                  </span>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/90 via-brand-blue/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white font-heading text-xl font-bold mb-1">
                    {item.client_name}
                  </h3>
                  <p className="text-white/80 text-sm mb-2">
                    {item.institution}
                  </p>
                  <p className="text-white/70 text-xs line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
