'use client';

import AdminNavbar from '@/components/admin/AdminNavbar';
import PortfolioGrid from '@/components/admin/PortfolioGrid';
import PortfolioUploadForm from '@/components/admin/PortfolioUploadForm';
import { useAdminPortfolio } from '@/hooks/useAdminPortfolio';

export default function AdminPortfolioPage() {
  const { items, isLoading, isUploading, uploadError, handleUpload, handleDelete } =
    useAdminPortfolio();

  return (
    <>
      <AdminNavbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-heading text-2xl font-bold text-brand-dark mb-6">
          Kelola Portofolio
        </h1>

        <div className="space-y-8">
          <PortfolioUploadForm
            isUploading={isUploading}
            uploadError={uploadError}
            onUpload={handleUpload}
          />
          <PortfolioGrid
            items={items}
            isLoading={isLoading}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </>
  );
}
