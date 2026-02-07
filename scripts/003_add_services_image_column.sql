-- Add image_url column to services table
ALTER TABLE services ADD COLUMN image_url TEXT;

-- Add some sample image URLs for existing services (optional)
UPDATE services SET image_url = '/placeholder.svg?height=200&width=300' WHERE image_url IS NULL;
