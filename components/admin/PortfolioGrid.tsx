'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PortfolioItem } from '@/types';
import { Trash2, Loader2, AlertTriangle } from 'lucide-react';

interface Props {
  items: PortfolioItem[];
  isLoading: boolean;
  onDelete: (id: string, imagePath: string) => Promise<void>;
}

const categoryLabels: Record<string, string> = {
  wisuda: 'Wisuda',
  prewedding: 'Prewedding',
  event: 'Event',
};

export default function PortfolioGrid({ items, isLoading, onDelete }: Props) {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const handleDelete = async (id: string, imagePath: string) => {
    setDeletingId(id);
    await onDelete(id, imagePath);
    setDeletingId(null);
    setConfirmId(null);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-8 h-8 text-brand-blue animate-spin" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-brand-white rounded-xl shadow-sm p-12 text-center">
        <p className="text-brand-muted">
          Belum ada foto portofolio. Upload yang pertama!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="relative bg-brand-white rounded-xl shadow-sm overflow-hidden group"
        >
          {/* Image */}
          <div className="relative aspect-[4/3]">
            <Image
              src={item.image_url}
              alt={item.client_name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {/* Category badge */}
            <div className="absolute top-3 left-3">
              <span className="px-2 py-0.5 bg-brand-blue text-white text-xs font-bold rounded-full uppercase">
                {categoryLabels[item.category] || item.category}
              </span>
            </div>
          </div>

          {/* Info */}
          <div className="p-4">
            <h4 className="font-semibold text-brand-dark text-sm">
              {item.client_name}
            </h4>
            <p className="text-brand-muted text-xs mt-0.5">
              {item.institution}
            </p>
          </div>

          {/* Delete button */}
          <div className="absolute top-3 right-3">
            {confirmId === item.id ? (
              <div className="flex items-center gap-1 bg-white rounded-lg shadow-md p-1">
                <button
                  onClick={() => handleDelete(item.id, item.image_path)}
                  disabled={deletingId === item.id}
                  className="px-2 py-1 text-xs bg-red-500 text-white rounded font-medium hover:bg-red-600 cursor-pointer disabled:opacity-50"
                >
                  {deletingId === item.id ? (
                    <Loader2 size={12} className="animate-spin" />
                  ) : (
                    'Hapus'
                  )}
                </button>
                <button
                  onClick={() => setConfirmId(null)}
                  className="px-2 py-1 text-xs bg-gray-200 text-brand-dark rounded font-medium hover:bg-gray-300 cursor-pointer"
                >
                  Batal
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmId(item.id)}
                className="w-8 h-8 bg-white/90 hover:bg-red-50 rounded-lg flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <Trash2 size={14} className="text-red-500" />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
