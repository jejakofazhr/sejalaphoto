import AdminNavbar from '@/components/admin/AdminNavbar';
import PackageTable from '@/components/admin/PackageTable';

export default function AdminPackagesPage() {
  return (
    <>
      <AdminNavbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-heading text-2xl font-bold text-brand-dark mb-6">
          Kelola Paket
        </h1>
        <PackageTable />
      </div>
    </>
  );
}
