'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PortfolioItem } from '@/types';
import { Trash2, Loader2 } from 'lucide-react';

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

function PortfolioImage({ item }: { item: PortfolioItem }) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative w-full aspect-[16/10] bg-gray-100 overflow-hidden">
      <Image
        src={item.image_url}
        alt={item.client_name}
        fill
        className={`object-cover transition-all duration-700 ease-in-out ${
          isLoading ? 'scale-110 blur-xl grayscale' : 'scale-100 blur-0 grayscale-0'
        }`}
        onLoad={() => setIsLoading(false)}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
      {/* Category badge */}
      <div className="absolute top-3 left-3">
        <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md text-brand-blue text-[10px] font-bold rounded-full uppercase shadow-sm">
          {categoryLabels[item.category] || item.category}
        </span>
      </div>
    </div>
  );
}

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
          className="relative bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow duration-300 overflow-hidden group flex flex-col"
        >
          {/* Top Image Part */}
          <PortfolioImage item={item} />

          {/* Bottom Info Part */}
          <div className="p-5 bg-white flex flex-col flex-1">
            <h4 className="font-heading font-bold text-brand-dark text-[15px] mb-1.5 line-clamp-1">
              {item.client_name}
            </h4>
            <div className="h-1 w-8 bg-brand-blue/20 rounded-full mb-2" />
            <p className="text-brand-muted text-xs line-clamp-1">
              {item.institution}
            </p>
          </div>

          {/* Delete button */}
          <div className="absolute top-3 right-3">
            {confirmId === item.id ? (
              <div className="flex items-center gap-1 bg-white rounded-lg shadow-md p-1">
                <button
                  type="button"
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
                  type="button"
                  onClick={() => setConfirmId(null)}
                  className="px-2 py-1 text-xs bg-gray-200 text-brand-dark rounded font-medium hover:bg-gray-300 cursor-pointer"
                >
                  Batal
                </button>
              </div>
            ) : (
              <button
                type="button"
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
