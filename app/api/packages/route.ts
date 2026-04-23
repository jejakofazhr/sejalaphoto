import { createClient } from '@/lib/supabase/server';
import { NextRequest } from 'next/server';

function formatPriceLabel(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price).replace('IDR', 'Rp').trim();
}

// GET /api/packages — public, fetch all packages
export async function GET() {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from('packages')
      .select('*')
      .order('category')
      .order('price');

    if (error) {
      console.error('Supabase fetch packages error:', error);
      return Response.json(
        { error: 'Gagal mengambil data paket' },
        { status: 500 }
      );
    }

    return Response.json({ data });
  } catch (err) {
    console.error('Packages API GET error:', err);
    return Response.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}

// POST /api/packages — admin only, create a new package
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Check auth
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, category, price, features, is_popular } = body;

    if (!name || !category || price === undefined || !features) {
      return Response.json(
        { error: 'Semua field wajib diisi' },
        { status: 400 }
      );
    }

    const numericPrice = Number(price);

    const { data, error } = await supabase
      .from('packages')
      .insert({
        name: name.trim(),
        category,
        price: numericPrice,
        price_label: formatPriceLabel(numericPrice),
        features,
        is_popular: is_popular ?? false,
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase insert package error:', error);
      return Response.json(
        { error: 'Gagal menambahkan paket' },
        { status: 500 }
      );
    }

    return Response.json({ data }, { status: 201 });
  } catch (err) {
    console.error('Packages API POST error:', err);
    return Response.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}
