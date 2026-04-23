'use client';

import { useAdminBookings } from '@/hooks/useAdminBookings';
import BookingStatusBadge from './BookingStatusBadge';
import { BookingStatus } from '@/types';
import { formatDateTime, formatDate, formatWhatsApp } from '@/utils/validation';
import { Loader2, ExternalLink } from 'lucide-react';

const statusFilters: { key: BookingStatus | 'all'; label: string }[] = [
  { key: 'all', label: 'Semua' },
  { key: 'pending', label: 'Pending' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'done', label: 'Done' },
  { key: 'cancelled', label: 'Cancelled' },
];

const statusTransitions: Record<BookingStatus, BookingStatus[]> = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['done'],
  done: [],
  cancelled: [],
};

export default function BookingTable() {
  const {
    bookings,
    allBookings,
    isLoading,
    statusFilter,
    setStatusFilter,
    updateStatus,
  } = useAdminBookings();

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="w-8 h-8 text-brand-blue animate-spin" />
      </div>
    );
  }

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          {
            label: 'Total',
            value: allBookings.length,
            color: 'bg-gray-100 text-gray-700',
          },
          {
            label: 'Pending',
            value: allBookings.filter((b) => b.status === 'pending').length,
            color: 'bg-yellow-50 text-yellow-700',
          },
          {
            label: 'Confirmed',
            value: allBookings.filter((b) => b.status === 'confirmed').length,
            color: 'bg-blue-50 text-blue-700',
          },
          {
            label: 'Done',
            value: allBookings.filter((b) => b.status === 'done').length,
            color: 'bg-green-50 text-green-700',
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`rounded-xl p-4 ${stat.color}`}
          >
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-sm opacity-70">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {statusFilters.map((filter) => (
          <button
            type="button"
            key={filter.key}
            onClick={() => setStatusFilter(filter.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              statusFilter === filter.key
                ? 'bg-brand-blue text-white'
                : 'bg-gray-100 text-brand-muted hover:bg-gray-200'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Mobile Card Layout (Hidden on Desktop) */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {bookings.length === 0 ? (
          <div className="text-center py-12 bg-brand-white rounded-xl shadow-sm border border-gray-100">
            <p className="text-brand-muted text-sm">Belum ada booking.</p>
          </div>
        ) : (
          bookings.map((booking) => (
            <div key={booking.id} className="bg-brand-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <div className="flex justify-between items-start gap-4 border-b border-gray-50 pb-3">
                <div>
                  <div className="font-bold text-brand-dark text-lg">{booking.nama}</div>
                  <div className="text-xs text-brand-muted mt-0.5">Masuk: {formatDateTime(booking.created_at)}</div>
                </div>
                <div className="shrink-0">
                  <BookingStatusBadge status={booking.status} />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
                <div>
                  <span className="text-xs text-brand-muted block mb-1">Layanan</span>
                  <span className="font-medium text-brand-dark">{booking.layanan}</span>
                </div>
                <div>
                  <span className="text-xs text-brand-muted block mb-1">Paket</span>
                  <span className="font-medium text-brand-dark">{booking.paket}</span>
                </div>
                <div>
                  <span className="text-xs text-brand-muted block mb-1">Tgl Sesi</span>
                  <span className="font-medium text-brand-dark">{formatDate(booking.tanggal_sesi)}</span>
                </div>
                <div>
                  <span className="text-xs text-brand-muted block mb-1">WhatsApp</span>
                  <a
                    href={`https://wa.me/${formatWhatsApp(booking.whatsapp)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-brand-blue hover:underline font-medium"
                  >
                    {booking.whatsapp}
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              {statusTransitions[booking.status].length > 0 && (
                <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-sm font-medium text-brand-dark">Ubah Status:</span>
                  <select
                    value=""
                    onChange={(e) => {
                      if (e.target.value) {
                        updateStatus(booking.id, e.target.value as BookingStatus);
                      }
                    }}
                    className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus:ring-brand-blue"
                  >
                    <option value="">Pilih status...</option>
                    {statusTransitions[booking.status].map((s) => (
                      <option key={s} value={s}>
                        → {s.charAt(0).toUpperCase() + s.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Desktop Table Layout (Hidden on Mobile) */}
      <div className="hidden md:block bg-brand-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-4 py-3 font-semibold text-brand-muted">
                  Tanggal Masuk
                </th>
                <th className="text-left px-4 py-3 font-semibold text-brand-muted">
                  Nama
                </th>
                <th className="text-left px-4 py-3 font-semibold text-brand-muted">
                  WhatsApp
                </th>
                <th className="text-left px-4 py-3 font-semibold text-brand-muted">
                  Layanan
                </th>
                <th className="text-left px-4 py-3 font-semibold text-brand-muted">
                  Paket
                </th>
                <th className="text-left px-4 py-3 font-semibold text-brand-muted">
                  Tgl Sesi
                </th>
                <th className="text-left px-4 py-3 font-semibold text-brand-muted">
                  Status
                </th>
                <th className="text-left px-4 py-3 font-semibold text-brand-muted">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-brand-muted">
                    Belum ada booking.
                  </td>
                </tr>
              ) : (
                bookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-4 py-3 text-brand-muted whitespace-nowrap">
                      {formatDateTime(booking.created_at)}
                    </td>
                    <td className="px-4 py-3 font-medium text-brand-dark">
                      {booking.nama}
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={`https://wa.me/${formatWhatsApp(booking.whatsapp)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-brand-blue hover:underline"
                      >
                        {booking.whatsapp}
                        <ExternalLink size={12} />
                      </a>
                    </td>
                    <td className="px-4 py-3 text-brand-muted">
                      {booking.layanan}
                    </td>
                    <td className="px-4 py-3 text-brand-muted">
                      {booking.paket}
                    </td>
                    <td className="px-4 py-3 text-brand-muted whitespace-nowrap">
                      {formatDate(booking.tanggal_sesi)}
                    </td>
                    <td className="px-4 py-3">
                      <BookingStatusBadge status={booking.status} />
                    </td>
                    <td className="px-4 py-3">
                      {statusTransitions[booking.status].length > 0 ? (
                        <select
                          value=""
                          onChange={(e) => {
                            if (e.target.value) {
                              updateStatus(
                                booking.id,
                                e.target.value as BookingStatus
                              );
                            }
                          }}
                          className="px-2 py-1 text-xs border border-gray-200 rounded-lg bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus:ring-brand-blue"
                        >
                          <option value="">Ubah</option>
                          {statusTransitions[booking.status].map((s) => (
                            <option key={s} value={s}>
                              → {s.charAt(0).toUpperCase() + s.slice(1)}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="text-xs text-brand-muted">—</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
