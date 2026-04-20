-- ==========================================
-- SEJALAPHOTO SUPABASE SQL SCHEMA
-- ==========================================

-- 1. Create Bookings Table
CREATE TABLE public.bookings (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    nama TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    email TEXT NOT NULL,
    layanan TEXT NOT NULL,
    paket TEXT NOT NULL,
    tanggal_sesi DATE NOT NULL,
    keterangan TEXT,
    status TEXT DEFAULT 'pending'::text NOT NULL,
    CONSTRAINT bookings_status_check CHECK (status = ANY (ARRAY['pending'::text, 'confirmed'::text, 'done'::text, 'cancelled'::text]))
);

-- 2. Create Portfolio Table
CREATE TABLE public.portfolio (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    client_name TEXT NOT NULL,
    institution TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT,
    image_url TEXT NOT NULL,
    image_path TEXT NOT NULL
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- RLS POLICIES FOR BOOKINGS
-- ==========================================

-- Public can insert new bookings (via the frontend form)
CREATE POLICY "Public can insert bookings" 
ON public.bookings 
FOR INSERT 
TO public 
WITH CHECK (true);

-- Only authenticated admins can view all bookings
CREATE POLICY "Admins can view bookings" 
ON public.bookings 
FOR SELECT 
TO authenticated 
USING (true);

-- Only authenticated admins can update bookings (status changes)
CREATE POLICY "Admins can update bookings" 
ON public.bookings 
FOR UPDATE 
TO authenticated 
USING (true);

-- Only authenticated admins can delete bookings
CREATE POLICY "Admins can delete bookings" 
ON public.bookings 
FOR DELETE 
TO authenticated 
USING (true);


-- ==========================================
-- RLS POLICIES FOR PORTFOLIO
-- ==========================================

-- Public can view portfolio items
CREATE POLICY "Public can view portfolio" 
ON public.portfolio 
FOR SELECT 
TO public 
USING (true);

-- Only authenticated admins can insert portfolio items
CREATE POLICY "Admins can insert portfolio" 
ON public.portfolio 
FOR INSERT 
TO authenticated 
WITH CHECK (true);

-- Only authenticated admins can update portfolio items
CREATE POLICY "Admins can update portfolio" 
ON public.portfolio 
FOR UPDATE 
TO authenticated 
USING (true);

-- Only authenticated admins can delete portfolio items
CREATE POLICY "Admins can delete portfolio" 
ON public.portfolio 
FOR DELETE 
TO authenticated 
USING (true);


-- ==========================================
-- STORAGE SETUP (Run this via Dashboard UI if this fails)
-- ==========================================
-- Create bucket if it doesn't exist
INSERT INTO storage.buckets (id, name, public) 
VALUES ('portfolio-images', 'portfolio-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies
-- Public can view images
CREATE POLICY "Public can view portfolio images"
ON storage.objects FOR SELECT
TO public
USING ( bucket_id = 'portfolio-images' );

-- Admins can insert images
CREATE POLICY "Admins can insert portfolio images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK ( bucket_id = 'portfolio-images' );

-- Admins can update images
CREATE POLICY "Admins can update portfolio images"
ON storage.objects FOR UPDATE
TO authenticated
USING ( bucket_id = 'portfolio-images' );

-- Admins can delete images
CREATE POLICY "Admins can delete portfolio images"
ON storage.objects FOR DELETE
TO authenticated
USING ( bucket_id = 'portfolio-images' );
