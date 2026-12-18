/*
# Car image storage bucket

1. Storage
- Creates public bucket `car-images` for car photos uploaded from the admin panel.
- Public read access so photos display on the website.
- Only authenticated (admin) users can upload or delete files.

2. Security
- RLS-style storage policies: public SELECT, admin-only INSERT/DELETE.
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('car-images', 'car-images', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read car images" ON storage.objects;
CREATE POLICY "Public read car images" ON storage.objects
FOR SELECT TO anon, authenticated
USING (bucket_id = 'car-images');

DROP POLICY IF EXISTS "Admin upload car images" ON storage.objects;
CREATE POLICY "Admin upload car images" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'car-images');

DROP POLICY IF EXISTS "Admin delete car images" ON storage.objects;
CREATE POLICY "Admin delete car images" ON storage.objects
FOR DELETE TO authenticated
USING (bucket_id = 'car-images');