-- Create the antes_depois storage bucket for gallery images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'antes_depois',
  'antes_depois',
  true,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Create storage policy to allow public read access
CREATE POLICY "Public read access for antes_depois"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'antes_depois');

-- Create storage policy to allow authenticated users to upload
CREATE POLICY "Authenticated users can upload to antes_depois"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'antes_depois');

-- Create storage policy to allow authenticated users to update
CREATE POLICY "Authenticated users can update antes_depois"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'antes_depois');

-- Create storage policy to allow authenticated users to delete
CREATE POLICY "Authenticated users can delete from antes_depois"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'antes_depois');
