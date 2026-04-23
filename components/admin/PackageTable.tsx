'use client';

import { useState } from 'react';
import { useAdminPackages } from '@/hooks/useAdminPackages';
import {
  Plus,
  Pencil,
  Trash2,
  Loader2,
  X,
  Save,
  Star,
  AlertCircle,
} from 'lucide-react';

const CATEGORY_OPTIONS = [
  { value: 'wisuda', label: 'Wisuda' },
  { value: 'prewedding', label: 'Prewedding' },
  { value: 'event', label: 'Event' },
];

const categoryLabels: Record<string, string> = {
  wisuda: 'Wisuda',
  prewedding: 'Prewedding',
  event: 'Event',
};

function formatPriceLabel(price: number): string {
  if (!price || isNaN(price)) return '';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price).replace('IDR', 'Rp').trim();
}

interface FormState {
  name: string;
  category: string;
  price: string;
  features: string;
  is_popular: boolean;
}

const emptyForm: FormState = {
  name: '',
  category: 'wisuda',
  price: '',
  features: '',
  is_popular: false,
};

export default function PackageTable() {
  const {
    packages,
    isLoading,
    error,
    isSaving,
    createPackage,
    updatePackage,
    deletePackage,
  } = useAdminPackages();

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const openCreate = () => {
    setEditId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (pkg: {
    id: string;
    name: string;
    category: string;
    price: number;
    features: string[];
    is_popular: boolean;
  }) => {
    setEditId(pkg.id);
    setForm({
      name: pkg.name,
      category: pkg.category,
      price: String(pkg.price),
      features: pkg.features.join('\n'),
      is_popular: pkg.is_popular,
    });
    setShowModal(true);
  };

  const handlePriceChange = (value: string) => {
    // Strip non-digit characters
    const digitsOnly = value.replace(/\D/g, '');
    setForm((prev) => ({ ...prev, price: digitsOnly }));
  };

  const handleSubmit = async () => {
    const priceNum = Number(form.price);
    const payload = {
      name: form.name,
      category: form.category,
      price: priceNum,
      price_label: formatPriceLabel(priceNum),
      features: form.features
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
      is_popular: form.is_popular,
    };

    const result = editId
      ? await updatePackage(editId, payload)
      : await createPackage(payload);

    if (result.success) {
      setShowModal(false);
      setEditId(null);
      setForm(emptyForm);
    }
  };

  const handleDelete = async (id: string) => {
    await deletePackage(id);
    setDeleteConfirm(null);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="w-8 h-8 text-brand-blue animate-spin" />
      </div>
    );
  }

  return (
    <div>
      {/* Error Alert */}
      {error && (
        <div className="flex items-center gap-2 p-4 mb-6 bg-red-50 border border-red-200 rounded-xl text-brand-danger text-sm">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {/* Header Bar */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-brand-muted text-sm">
          {packages.length} paket tersedia
        </p>
        <button
          type="button"
          onClick={openCreate}
          className="flex items-center gap-2 px-5 py-2.5 bg-brand-blue text-white rounded-xl text-sm font-semibold hover:bg-brand-blue-dark transition-colors cursor-pointer"
        >
          <Plus size={16} />
          Tambah Paket
        </button>
      </div>

      {/* Mobile Card Layout (Hidden on Desktop) */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {packages.map((pkg) => (
          <div key={pkg.id} className="bg-brand-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            {/* Header: Name + Category + Popular */}
            <div className="flex justify-between items-start gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-bold text-brand-dark text-lg leading-tight">{pkg.name}</span>
                  {pkg.is_popular && <Star size={14} className="text-brand-blue fill-brand-blue shrink-0" />}
                </div>
                <span className="px-2.5 py-1 bg-brand-blue/10 text-brand-blue text-[10px] font-bold rounded-full uppercase tracking-wider">
                  {categoryLabels[pkg.category] ?? pkg.category}
                </span>
              </div>
              <div className="text-right shrink-0">
                <div className="font-bold text-brand-dark bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                  {formatPrice(pkg.price)}
                </div>
              </div>
            </div>
            
            {/* Features preview */}
            <div>
              <div className="flex flex-wrap gap-1.5">
                {pkg.features.slice(0, 3).map((f, i) => (
                  <span key={i} className="px-2.5 py-1 bg-gray-50 border border-gray-100 text-brand-muted text-xs rounded-lg font-medium">
                    {f}
                  </span>
                ))}
                {pkg.features.length > 3 && (
                  <span className="px-2.5 py-1 bg-gray-50 border border-gray-100 text-brand-muted text-xs rounded-lg font-medium">
                    +{pkg.features.length - 3} lainnya
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 pt-4 border-t border-gray-50">
              {deleteConfirm === pkg.id ? (
                <div className="flex items-center gap-2 w-full">
                  <button
                    type="button"
                    onClick={() => handleDelete(pkg.id)}
                    className="flex-1 py-2.5 bg-brand-danger text-white text-sm font-semibold rounded-xl transition-colors hover:bg-red-700"
                  >
                    Hapus
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteConfirm(null)}
                    className="flex-1 py-2.5 bg-gray-100 text-brand-muted text-sm font-semibold rounded-xl transition-colors hover:bg-gray-200"
                  >
                    Batal
                  </button>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => openEdit(pkg)}
                    className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-brand-blue/10 text-brand-blue hover:bg-brand-blue/20 text-sm font-semibold rounded-xl flex-1 transition-colors"
                  >
                    <Pencil size={16} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteConfirm(pkg.id)}
                    className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-red-50 text-brand-danger hover:bg-red-100 text-sm font-semibold rounded-xl flex-1 transition-colors"
                  >
                    <Trash2 size={16} /> Hapus
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
        {packages.length === 0 && (
          <div className="text-center py-12 bg-brand-white rounded-2xl border border-gray-100">
            <p className="text-brand-muted text-sm">Belum ada paket.</p>
          </div>
        )}
      </div>

      {/* Desktop Table Layout (Hidden on Mobile) */}
      <div className="hidden md:block bg-brand-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-semibold text-brand-muted uppercase tracking-wider">
                  Nama Paket
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-brand-muted uppercase tracking-wider">
                  Kategori
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-brand-muted uppercase tracking-wider">
                  Harga
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-brand-muted uppercase tracking-wider">
                  Fitur
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-brand-muted uppercase tracking-wider text-right">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {packages.map((pkg) => (
                <tr
                  key={pkg.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-brand-dark text-sm">
                        {pkg.name}
                      </span>
                      {pkg.is_popular && (
                        <Star
                          size={14}
                          className="text-brand-blue fill-brand-blue"
                        />
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-brand-blue/10 text-brand-blue text-xs font-semibold rounded-full">
                      {categoryLabels[pkg.category] ?? pkg.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-brand-dark font-medium">
                    {formatPrice(pkg.price)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1.5">
                      {pkg.features.slice(0, 3).map((f, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 bg-gray-100 text-brand-muted text-xs rounded-md"
                        >
                          {f}
                        </span>
                      ))}
                      {pkg.features.length > 3 && (
                        <span className="px-2 py-0.5 bg-gray-100 text-brand-muted text-xs rounded-md">
                          +{pkg.features.length - 3}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(pkg)}
                        className="p-2 rounded-lg hover:bg-brand-blue/10 text-brand-muted hover:text-brand-blue transition-colors cursor-pointer"
                        aria-label={`Edit ${pkg.name}`}
                      >
                        <Pencil size={16} />
                      </button>
                      {deleteConfirm === pkg.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleDelete(pkg.id)}
                            className="px-3 py-1.5 bg-brand-danger text-white text-xs font-semibold rounded-lg cursor-pointer hover:bg-red-700 transition-colors"
                          >
                            Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteConfirm(null)}
                            className="px-3 py-1.5 bg-gray-100 text-brand-muted text-xs font-semibold rounded-lg cursor-pointer hover:bg-gray-200 transition-colors"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setDeleteConfirm(pkg.id)}
                          className="p-2 rounded-lg hover:bg-red-50 text-brand-muted hover:text-brand-danger transition-colors cursor-pointer"
                          aria-label={`Delete ${pkg.name}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {packages.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-16 text-center text-brand-muted"
                  >
                    Belum ada paket. Klik &quot;Tambah Paket&quot; untuk membuat paket baru.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <h3 className="font-heading text-lg font-bold text-brand-dark">
                {editId ? 'Edit Paket' : 'Tambah Paket Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-2 rounded-lg hover:bg-gray-100 text-brand-muted transition-colors cursor-pointer"
                aria-label="Tutup modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-5 space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="pkg-name"
                  className="block text-sm font-semibold text-brand-dark mb-2"
                >
                  Nama Paket *
                </label>
                <input
                  id="pkg-name"
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Contoh: Silver"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-brand-white text-brand-dark placeholder:text-brand-muted/50 focus-visible:outline-none focus-visible:ring-2 focus:ring-brand-blue/30 transition"
                />
              </div>

              {/* Category */}
              <div>
                <label
                  htmlFor="pkg-category"
                  className="block text-sm font-semibold text-brand-dark mb-2"
                >
                  Kategori *
                </label>
                <select
                  id="pkg-category"
                  value={form.category}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, category: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-brand-white text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus:ring-brand-blue/30 transition appearance-none cursor-pointer"
                >
                  {CATEGORY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Harga */}
              <div>
                <label
                  htmlFor="pkg-price"
                  className="block text-sm font-semibold text-brand-dark mb-2"
                >
                  Harga *
                </label>
                <input
                  id="pkg-price"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={form.price}
                  onChange={(e) => handlePriceChange(e.target.value)}
                  onKeyDown={(e) => {
                    // Allow: backspace, delete, tab, escape, enter, arrows
                    const allowed = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
                    if (allowed.includes(e.key)) return;
                    // Allow Ctrl/Cmd + A, C, V, X
                    if ((e.ctrlKey || e.metaKey) && ['a', 'c', 'v', 'x'].includes(e.key.toLowerCase())) return;
                    // Block non-digit keys
                    if (!/^[0-9]$/.test(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  placeholder="499000"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-brand-white text-brand-dark placeholder:text-brand-muted/50 focus-visible:outline-none focus-visible:ring-2 focus:ring-brand-blue/30 transition"
                />
                {form.price && (
                  <p className="text-brand-blue text-sm mt-1.5 font-medium">
                    {formatPriceLabel(Number(form.price))}
                  </p>
                )}
              </div>

              {/* Features */}
              <div>
                <label
                  htmlFor="pkg-features"
                  className="block text-sm font-semibold text-brand-dark mb-2"
                >
                  Fitur / Layanan (satu per baris) *
                </label>
                <textarea
                  id="pkg-features"
                  value={form.features}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, features: e.target.value }))
                  }
                  placeholder={"1 sesi 60 menit\n1 lokasi\n10 foto edit"}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-brand-white text-brand-dark placeholder:text-brand-muted/50 focus-visible:outline-none focus-visible:ring-2 focus:ring-brand-blue/30 transition resize-none font-mono text-sm"
                />
              </div>

              {/* Popular Toggle */}
              <label
                htmlFor="pkg-popular"
                className="flex items-center gap-3 cursor-pointer"
              >
                <input
                  id="pkg-popular"
                  type="checkbox"
                  checked={form.is_popular}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      is_popular: e.target.checked,
                    }))
                  }
                  className="w-5 h-5 rounded border-gray-300 text-brand-blue focus:ring-brand-blue/30"
                />
                <span className="text-sm font-medium text-brand-dark">
                  Tandai sebagai paket populer
                </span>
              </label>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 px-6 py-5 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-brand-muted hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSaving || !form.name || !form.price || !form.features}
                className="flex items-center gap-2 px-5 py-2.5 bg-brand-blue text-white rounded-xl text-sm font-semibold hover:bg-brand-blue-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSaving ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Menyimpan…
                  </>
                ) : (
                  <>
                    <Save size={16} />
                    {editId ? 'Simpan Perubahan' : 'Tambah Paket'}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
