import { createClient } from '@/lib/supabase/server';
import { NextRequest } from 'next/server';

function formatPriceLabel(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price).replace('IDR', 'Rp').trim();
}

// PUT /api/packages/[id] — admin only, update a package
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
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
      .update({
        name: name.trim(),
        category,
        price: numericPrice,
        price_label: formatPriceLabel(numericPrice),
        features,
        is_popular: is_popular ?? false,
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Supabase update package error:', error);
      return Response.json(
        { error: 'Gagal mengupdate paket' },
        { status: 500 }
      );
    }

    return Response.json({ data });
  } catch (err) {
    console.error('Packages API PUT error:', err);
    return Response.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}

// DELETE /api/packages/[id] — admin only, delete a package
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await createClient();

    // Check auth
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { error } = await supabase
      .from('packages')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Supabase delete package error:', error);
      return Response.json(
        { error: 'Gagal menghapus paket' },
        { status: 500 }
      );
    }

    return Response.json({ success: true });
  } catch (err) {
    console.error('Packages API DELETE error:', err);
    return Response.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}
