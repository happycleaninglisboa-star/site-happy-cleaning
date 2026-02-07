-- Add "quem-somos" entry to section_images table
INSERT INTO section_images (section_name, image_url, alt_text)
VALUES (
  'quem-somos',
  '/placeholder.svg?height=400&width=600',
  'Equipa da Happy Cleaning'
)
ON CONFLICT (section_name) DO NOTHING;
