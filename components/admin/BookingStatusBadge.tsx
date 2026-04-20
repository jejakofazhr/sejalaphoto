import { BookingStatus } from '@/types';

const statusConfig: Record<
  BookingStatus,
  { label: string; bg: string; text: string }
> = {
  pending: { label: 'Pending', bg: 'bg-yellow-100', text: 'text-yellow-700' },
  confirmed: {
    label: 'Confirmed',
    bg: 'bg-blue-100',
    text: 'text-blue-700',
  },
  done: { label: 'Done', bg: 'bg-green-100', text: 'text-green-700' },
  cancelled: { label: 'Cancelled', bg: 'bg-red-100', text: 'text-red-700' },
};

interface Props {
  status: BookingStatus;
}

export default function BookingStatusBadge({ status }: Props) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}
    >
      {config.label}
    </span>
  );
}
