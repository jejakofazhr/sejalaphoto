import { createClient } from '@/lib/supabase/server';
import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { nama, whatsapp, email, layanan, paket, tanggal_sesi, keterangan } =
      body;

    // Basic server-side validation
    if (!nama || !whatsapp || !email || !layanan || !paket || !tanggal_sesi) {
      return Response.json(
        { error: 'Semua field wajib diisi' },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    const { error } = await supabase.from('bookings').insert({
      nama: nama.trim(),
      whatsapp: whatsapp.trim(),
      email: email.trim(),
      layanan,
      paket,
      tanggal_sesi,
      keterangan: keterangan?.trim() || null,
      status: 'pending',
    });

    if (error) {
      console.error('Supabase insert error:', error);
      return Response.json(
        { error: 'Gagal menyimpan booking. Coba lagi.' },
        { status: 500 }
      );
    }

    return Response.json({ success: true });
  } catch (err) {
    console.error('Booking API error:', err);
    return Response.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}
