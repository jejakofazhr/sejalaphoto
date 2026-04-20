'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { usePackages } from '@/hooks/usePackages';
import { PackageCategory } from '@/types';
import { Check, Star } from 'lucide-react';

const tabs: { key: PackageCategory; label: string }[] = [
  { key: 'wisuda', label: 'Wisuda' },
  { key: 'prewedding', label: 'Prewedding' },
  { key: 'event', label: 'Event' },
];

export default function PackagesSection() {
  const { activeCategory, setActiveCategory, activePackages } = usePackages();

  const handleSelectPackage = (layanan: string, paket: string) => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });

      // Dispatch custom event to prefill booking form
      setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent('prefill-booking', {
            detail: { layanan, paket },
          })
        );
      }, 500);
    }
  };

  return (
    <section id="paket" className="py-20 sm:py-28 bg-brand-white">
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
            Paket & Harga
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark mb-4">
            Pilih Paket Terbaik
          </h2>
          <p className="text-brand-muted text-lg max-w-2xl mx-auto">
            Harga terjangkau dengan kualitas profesional untuk setiap kebutuhan
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-brand-bg rounded-full p-1.5">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveCategory(tab.key)}
                className={`relative px-6 sm:px-8 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === tab.key
                    ? 'text-white'
                    : 'text-brand-muted hover:text-brand-dark'
                }`}
              >
                {activeCategory === tab.key && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-brand-blue rounded-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Package Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          >
            {activePackages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className={`relative bg-brand-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                  pkg.isPopular
                    ? 'ring-2 ring-brand-blue shadow-xl shadow-brand-blue/10'
                    : 'border border-gray-100 shadow-sm hover:shadow-lg'
                }`}
              >
                {/* Popular Badge */}
                {pkg.isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <div className="flex items-center gap-1 px-4 py-1.5 bg-brand-blue text-white text-xs font-bold rounded-full">
                      <Star size={12} fill="currentColor" />
                      POPULER
                    </div>
                  </div>
                )}

                {/* Package Name */}
                <h3 className="font-heading text-xl font-bold text-brand-dark mb-2 mt-2">
                  {pkg.name}
                </h3>

                {/* Price */}
                <div className="mb-6">
                  <span className="font-heading text-3xl font-bold text-brand-blue">
                    {pkg.priceLabel}
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-brand-muted"
                    >
                      <Check
                        size={16}
                        className="text-brand-blue mt-0.5 shrink-0"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => {
                    const categoryMap: Record<string, string> = {
                      wisuda: 'Wisuda',
                      prewedding: 'Prewedding',
                      event: 'Event',
                    };
                    handleSelectPackage(
                      categoryMap[pkg.category],
                      pkg.name
                    );
                  }}
                  className={`w-full py-3.5 rounded-full font-semibold text-sm transition-all duration-300 cursor-pointer ${
                    pkg.isPopular
                      ? 'bg-brand-blue text-white hover:bg-brand-blue-dark shadow-lg shadow-brand-blue/25'
                      : 'bg-brand-bg text-brand-dark hover:bg-brand-blue hover:text-white'
                  }`}
                >
                  Pilih Paket
                </button>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
