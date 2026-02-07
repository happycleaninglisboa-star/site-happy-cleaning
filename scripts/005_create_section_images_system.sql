-- Create storage bucket for section images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('section-images', 'section-images', true)
ON CONFLICT (id) DO NOTHING;

-- Create section_images table
CREATE TABLE IF NOT EXISTS section_images (
  id BIGSERIAL PRIMARY KEY,
  section_name TEXT NOT NULL UNIQUE,
  image_url TEXT,
  alt_text TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert initial section image records
INSERT INTO section_images (section_name, image_url, alt_text) VALUES
('hero', '/modern-clean-bright-living-room-interior-with-whit.jpg', 'Modern clean living room interior'),
('differentiators', '/professional-woman-in-cleaning-uniform-working-in-.jpg', 'Professional woman in cleaning uniform working'),
('contact', 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&h=800&fit=crop', 'Professional cleaning service contact background')
ON CONFLICT (section_name) DO NOTHING;

-- Create RLS policies
ALTER TABLE section_images ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read access on section_images" ON section_images
  FOR SELECT USING (true);

-- Allow authenticated users to manage section images
CREATE POLICY "Allow authenticated users to manage section_images" ON section_images
  FOR ALL USING (auth.role() = 'authenticated');

-- Create storage policies for section-images bucket
CREATE POLICY "Allow public read access on section images" ON storage.objects
  FOR SELECT USING (bucket_id = 'section-images');

CREATE POLICY "Allow authenticated users to upload section images" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'section-images' AND auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to update section images" ON storage.objects
  FOR UPDATE USING (bucket_id = 'section-images' AND auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to delete section images" ON storage.objects
  FOR DELETE USING (bucket_id = 'section-images' AND auth.role() = 'authenticated');
