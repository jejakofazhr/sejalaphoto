'use client';

import { useState } from 'react';
import { Upload, Loader2, X } from 'lucide-react';
import Image from 'next/image';

interface Props {
  isUploading: boolean;
  uploadError: string;
  onUpload: (data: {
    client_name: string;
    institution: string;
    category: string;
    description: string;
    file: File;
  }) => Promise<boolean>;
}

export default function PortfolioUploadForm({
  isUploading,
  uploadError,
  onUpload,
}: Props) {
  const [clientName, setClientName] = useState('');
  const [institution, setInstitution] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const [preview, setPreview] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Validate type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(selectedFile.type)) {
      setFileError('Hanya JPEG, PNG, atau WebP');
      return;
    }

    // Validate size (5MB)
    if (selectedFile.size > 5 * 1024 * 1024) {
      setFileError('Ukuran maksimal 5MB');
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !clientName || !institution || !category || !description)
      return;

    const success = await onUpload({
      client_name: clientName,
      institution,
      category,
      description,
      file,
    });

    if (success) {
      setClientName('');
      setInstitution('');
      setCategory('');
      setDescription('');
      setFile(null);
      setPreview('');
    }
  };

  const clearFile = () => {
    setFile(null);
    setPreview('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-brand-white rounded-xl shadow-sm p-6"
    >
      <h3 className="font-heading text-lg font-bold text-brand-dark mb-5">
        Upload Portofolio Baru
      </h3>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-brand-dark mb-1">
              Nama Klien *
            </label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              required
              placeholder="Nama klien"
              className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus:ring-brand-blue/30"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-dark mb-1">
              Institusi / Universitas *
            </label>
            <input
              type="text"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              required
              placeholder="Nama institusi"
              className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus:ring-brand-blue/30"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-brand-dark mb-1">
              Kategori *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus:ring-brand-blue/30 appearance-none cursor-pointer"
            >
              <option value="">Pilih kategori</option>
              <option value="wisuda">Wisuda</option>
              <option value="prewedding">Prewedding</option>
              <option value="event">Event</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-dark mb-1">
              Upload Foto *
            </label>
            {preview ? (
              <div className="relative inline-block">
                <Image
                  src={preview}
                  alt="Preview"
                  width={64}
                  height={40}
                  className="h-10 w-16 object-cover rounded-lg"
                  unoptimized
                />
                <button
                  type="button"
                  onClick={clearFile}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center cursor-pointer"
                >
                  <X size={12} />
                </button>
              </div>
            ) : (
              <>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  required
                  className="w-full text-sm text-brand-muted file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-brand-blue/10 file:text-brand-blue file:cursor-pointer cursor-pointer"
                />
                {fileError && (
                  <p className="text-brand-danger text-xs mt-1">{fileError}</p>
                )}
              </>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1">
            Deskripsi *
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={2}
            placeholder="Deskripsi singkat tentang sesi foto"
            className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus:ring-brand-blue/30 resize-none"
          />
        </div>

        {uploadError && (
          <div className="px-3 py-2 rounded-lg bg-red-50 text-brand-danger text-sm">
            {uploadError}
          </div>
        )}

        <button
          type="submit"
          disabled={isUploading || !file}
          className="px-6 py-2.5 rounded-lg bg-brand-blue text-white font-medium text-sm hover:bg-brand-blue-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
        >
          {isUploading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Uploading…
            </>
          ) : (
            <>
              <Upload size={16} />
              Upload Portofolio
            </>
          )}
        </button>
      </div>
    </form>
  );
}
