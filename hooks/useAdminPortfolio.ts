'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { PortfolioItem } from '@/types';

export function useAdminPortfolio() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const fetchItems = useCallback(async () => {
    setIsLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('portfolio')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setItems(data || []);
    } catch (err) {
      console.error('Error loading portfolio:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchItems();
  }, [fetchItems]);

  const handleUpload = useCallback(
    async (formData: {
      client_name: string;
      institution: string;
      category: string;
      description: string;
      file: File;
    }) => {
      setIsUploading(true);
      setUploadError('');

      try {
        const supabase = createClient();
        const fileExt = formData.file.name.split('.').pop();
        const fileName = `portfolio/${crypto.randomUUID()}.${fileExt}`;

        // 1. Upload file to storage
        const { error: storageError } = await supabase.storage
          .from('portfolio-images')
          .upload(fileName, formData.file, {
            cacheControl: '3600',
            upsert: false,
          });

        if (storageError) throw storageError;

        // 2. Get public URL
        const {
          data: { publicUrl },
        } = supabase.storage.from('portfolio-images').getPublicUrl(fileName);

        // 3. Insert row
        const { error: insertError } = await supabase.from('portfolio').insert({
          client_name: formData.client_name,
          institution: formData.institution,
          category: formData.category,
          description: formData.description,
          image_url: publicUrl,
          image_path: fileName,
        });

        if (insertError) throw insertError;

        // 4. Refetch
        await fetchItems();
        return true;
      } catch (err) {
        console.error('Upload error:', err);
        setUploadError(
          err instanceof Error ? err.message : 'Gagal mengupload'
        );
        return false;
      } finally {
        setIsUploading(false);
      }
    },
    [fetchItems]
  );

  const handleDelete = useCallback(
    async (id: string, imagePath: string) => {
      try {
        const supabase = createClient();

        // 1. Delete from storage
        const { error: storageError } = await supabase.storage
          .from('portfolio-images')
          .remove([imagePath]);

        if (storageError) console.warn('Storage delete error:', storageError);

        // 2. Delete from table
        const { error: dbError } = await supabase
          .from('portfolio')
          .delete()
          .eq('id', id);

        if (dbError) throw dbError;

        // 3. Refetch
        await fetchItems();
      } catch (err) {
        console.error('Delete error:', err);
      }
    },
    [fetchItems]
  );

  return {
    items,
    isLoading,
    isUploading,
    uploadError,
    handleUpload,
    handleDelete,
    refetch: fetchItems,
  };
}
