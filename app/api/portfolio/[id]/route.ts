import { createClient } from '@/lib/supabase/server';

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await createClient();

    // Verify auth
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get portfolio item to find image_path
    const { data: item, error: fetchError } = await supabase
      .from('portfolio')
      .select('image_path')
      .eq('id', id)
      .single();

    if (fetchError || !item) {
      return Response.json({ error: 'Item tidak ditemukan' }, { status: 404 });
    }

    // Delete from storage
    if (item.image_path) {
      await supabase.storage
        .from('portfolio-images')
        .remove([item.image_path]);
    }

    // Delete from database
    const { error: deleteError } = await supabase
      .from('portfolio')
      .delete()
      .eq('id', id);

    if (deleteError) {
      return Response.json({ error: deleteError.message }, { status: 500 });
    }

    return Response.json({ success: true });
  } catch (err) {
    console.error('Portfolio DELETE error:', err);
    return Response.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}
