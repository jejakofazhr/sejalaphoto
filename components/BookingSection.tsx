'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBookingForm } from '@/hooks/useBookingForm';
import { getTodayString } from '@/utils/validation';
import { Send, CheckCircle, RotateCcw, Loader2 } from 'lucide-react';

export default function BookingSection() {
  const {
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
  } = useBookingForm();

  // Listen for prefill events from PackagesSection
  useEffect(() => {
    const handler = (e: CustomEvent) => {
      const { layanan, paket } = e.detail;
      prefillPackage(layanan, paket);
    };

    window.addEventListener('prefill-booking', handler as EventListener);
    return () =>
      window.removeEventListener('prefill-booking', handler as EventListener);
  }, [prefillPackage]);

  return (
    <section id="booking" className="py-20 sm:py-28 bg-brand-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 text-brand-blue text-sm font-medium mb-4">
            Booking
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark mb-4">
            Booking Sesi Foto
          </h2>
          <p className="text-brand-muted text-lg">
            Isi formulir di bawah dan kami akan menghubungi Anda via WhatsApp
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {isSuccess ? (
            /* Success Card */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-brand-bg rounded-2xl p-8 sm:p-12 text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-success/10 mb-6">
                <CheckCircle className="w-8 h-8 text-brand-success" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-brand-dark mb-3">
                Terima kasih, {submittedName}!
              </h3>
              <p className="text-brand-muted mb-8 leading-relaxed">
                Kami akan menghubungi kamu via WhatsApp dalam 1×24 jam. 🎉
              </p>
              <button
                onClick={resetForm}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-blue text-white font-semibold text-sm hover:bg-brand-blue-dark transition-colors cursor-pointer"
              >
                <RotateCcw size={16} />
                Buat Booking Lain
              </button>
            </motion.div>
          ) : (
            /* Booking Form */
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-brand-bg rounded-2xl p-6 sm:p-10"
            >
              <div className="space-y-5">
                {/* Nama */}
                <div>
                  <label
                    htmlFor="booking-nama"
                    className="block text-sm font-semibold text-brand-dark mb-2"
                  >
                    Nama Lengkap *
                  </label>
                  <input
                    id="booking-nama"
                    type="text"
                    value={formData.nama}
                    onChange={(e) => updateField('nama', e.target.value)}
                    placeholder="Masukkan nama lengkap"
                    className={`w-full px-4 py-3 rounded-xl border bg-brand-white text-brand-dark placeholder:text-brand-muted/50 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 transition-all ${
                      errors.nama ? 'border-brand-danger' : 'border-gray-200'
                    }`}
                  />
                  {errors.nama && (
                    <p className="text-brand-danger text-xs mt-1.5">
                      {errors.nama}
                    </p>
                  )}
                </div>

                {/* WhatsApp & Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-whatsapp"
                      className="block text-sm font-semibold text-brand-dark mb-2"
                    >
                      Nomor WhatsApp *
                    </label>
                    <input
                      id="booking-whatsapp"
                      type="tel"
                      value={formData.whatsapp}
                      onChange={(e) => updateField('whatsapp', e.target.value)}
                      placeholder="08xxxxxxxxxx"
                      className={`w-full px-4 py-3 rounded-xl border bg-brand-white text-brand-dark placeholder:text-brand-muted/50 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 transition-all ${
                        errors.whatsapp
                          ? 'border-brand-danger'
                          : 'border-gray-200'
                      }`}
                    />
                    {errors.whatsapp && (
                      <p className="text-brand-danger text-xs mt-1.5">
                        {errors.whatsapp}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-sm font-semibold text-brand-dark mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="email@contoh.com"
                      className={`w-full px-4 py-3 rounded-xl border bg-brand-white text-brand-dark placeholder:text-brand-muted/50 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 transition-all ${
                        errors.email
                          ? 'border-brand-danger'
                          : 'border-gray-200'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-brand-danger text-xs mt-1.5">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Layanan & Paket row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-layanan"
                      className="block text-sm font-semibold text-brand-dark mb-2"
                    >
                      Jenis Layanan *
                    </label>
                    <select
                      id="booking-layanan"
                      value={formData.layanan}
                      onChange={(e) => updateField('layanan', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border bg-brand-white text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-blue/30 transition-all appearance-none cursor-pointer ${
                        errors.layanan
                          ? 'border-brand-danger'
                          : 'border-gray-200'
                      }`}
                    >
                      <option value="">Pilih layanan</option>
                      {layananOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.layanan && (
                      <p className="text-brand-danger text-xs mt-1.5">
                        {errors.layanan}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-paket"
                      className="block text-sm font-semibold text-brand-dark mb-2"
                    >
                      Paket yang Dipilih *
                    </label>
                    <select
                      id="booking-paket"
                      value={formData.paket}
                      onChange={(e) => updateField('paket', e.target.value)}
                      disabled={availablePackages.length === 0 && !formData.paket}
                      className={`w-full px-4 py-3 rounded-xl border bg-brand-white text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-blue/30 transition-all appearance-none cursor-pointer disabled:opacity-50 ${
                        errors.paket
                          ? 'border-brand-danger'
                          : 'border-gray-200'
                      }`}
                    >
                      <option value="">
                        {availablePackages.length === 0
                          ? 'Pilih layanan dulu'
                          : 'Pilih paket'}
                      </option>
                      {availablePackages.map((pkg) => (
                        <option key={pkg.id} value={pkg.name}>
                          {pkg.name} — {pkg.priceLabel}
                        </option>
                      ))}
                      {/* Allow custom input for non-matching categories */}
                      {formData.layanan &&
                        availablePackages.length === 0 && (
                          <option value="Custom">Custom / Konsultasi</option>
                        )}
                    </select>
                    {errors.paket && (
                      <p className="text-brand-danger text-xs mt-1.5">
                        {errors.paket}
                      </p>
                    )}
                  </div>
                </div>

                {/* Tanggal */}
                <div>
                  <label
                    htmlFor="booking-tanggal"
                    className="block text-sm font-semibold text-brand-dark mb-2"
                  >
                    Tanggal Sesi *
                  </label>
                  <input
                    id="booking-tanggal"
                    type="date"
                    value={formData.tanggal_sesi}
                    min={getTodayString()}
                    onChange={(e) =>
                      updateField('tanggal_sesi', e.target.value)
                    }
                    className={`w-full px-4 py-3 rounded-xl border bg-brand-white text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-blue/30 transition-all ${
                      errors.tanggal_sesi
                        ? 'border-brand-danger'
                        : 'border-gray-200'
                    }`}
                  />
                  {errors.tanggal_sesi && (
                    <p className="text-brand-danger text-xs mt-1.5">
                      {errors.tanggal_sesi}
                    </p>
                  )}
                </div>

                {/* Keterangan */}
                <div>
                  <label
                    htmlFor="booking-keterangan"
                    className="block text-sm font-semibold text-brand-dark mb-2"
                  >
                    Keterangan Tambahan
                  </label>
                  <textarea
                    id="booking-keterangan"
                    value={formData.keterangan}
                    onChange={(e) => updateField('keterangan', e.target.value)}
                    placeholder="Lokasi, tema, atau permintaan khusus..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-brand-white text-brand-dark placeholder:text-brand-muted/50 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  id="booking-submit"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-brand-blue text-white font-semibold text-base hover:bg-brand-blue-dark transition-all duration-300 shadow-lg shadow-brand-blue/25 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Kirim Permintaan Booking
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
