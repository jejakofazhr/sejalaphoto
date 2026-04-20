import SetupAdminForm from '@/components/admin/SetupAdminForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Setup Admin – SejalaPhoto',
  description: 'Halaman setup akun admin SejalaPhoto (hanya digunakan sekali)',
};

export default function SetupAdminPage() {
  return <SetupAdminForm />;
}
