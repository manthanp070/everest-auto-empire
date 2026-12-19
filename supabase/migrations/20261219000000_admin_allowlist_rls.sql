/*
  Phase 1 — Admin allowlist and RLS hardening

  This migration intentionally does not create an admin account or store any
  credential. After applying it, add each approved auth.users UUID to
  public.admin_users from the Supabase SQL Editor (see delivery notes).

  Security model:
  - anon users may read only published/public data and submit enquiries.
  - authenticated users get no privileged access by default.
  - only public.is_admin() users may perform CMS CRUD and write Storage objects.
*/

BEGIN;

CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Keep the allowlist private. The SECURITY DEFINER helper below is the only
-- capability exposed to browser roles, and it returns a boolean only.
REVOKE ALL ON TABLE public.admin_users FROM anon, authenticated;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = (SELECT auth.uid())
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- Cars
DROP POLICY IF EXISTS "Public can view available cars" ON public.cars;
DROP POLICY IF EXISTS "Admin manages cars" ON public.cars;
DROP POLICY IF EXISTS "Admin insert cars" ON public.cars;
DROP POLICY IF EXISTS "Admin update cars" ON public.cars;
DROP POLICY IF EXISTS "Admin delete cars" ON public.cars;

CREATE POLICY "Public can view listed cars"
ON public.cars FOR SELECT
TO anon, authenticated
USING (status IN ('available', 'reserved'));

CREATE POLICY "Approved admins can manage cars"
ON public.cars FOR ALL
TO authenticated
USING ((SELECT public.is_admin()))
WITH CHECK ((SELECT public.is_admin()));

-- Services
DROP POLICY IF EXISTS "Public can view active services" ON public.services;
DROP POLICY IF EXISTS "Admin manages services" ON public.services;
DROP POLICY IF EXISTS "Admin insert services" ON public.services;
DROP POLICY IF EXISTS "Admin update services" ON public.services;
DROP POLICY IF EXISTS "Admin delete services" ON public.services;

CREATE POLICY "Public can view active services"
ON public.services FOR SELECT
TO anon, authenticated
USING (active = true);

CREATE POLICY "Approved admins can manage services"
ON public.services FOR ALL
TO authenticated
USING ((SELECT public.is_admin()))
WITH CHECK ((SELECT public.is_admin()));

-- Enquiries: visitors can submit, but only approved admins can access or change them.
DROP POLICY IF EXISTS "Anyone can submit enquiry" ON public.enquiries;
DROP POLICY IF EXISTS "Admin manages enquiries" ON public.enquiries;
DROP POLICY IF EXISTS "Admin update enquiries" ON public.enquiries;
DROP POLICY IF EXISTS "Admin delete enquiries" ON public.enquiries;

CREATE POLICY "Visitors can submit enquiries"
ON public.enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Approved admins can manage enquiries"
ON public.enquiries FOR ALL
TO authenticated
USING ((SELECT public.is_admin()))
WITH CHECK ((SELECT public.is_admin()));

-- Testimonials
DROP POLICY IF EXISTS "Public can view published testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Admin manages testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Admin insert testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Admin update testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Admin delete testimonials" ON public.testimonials;

CREATE POLICY "Public can view published testimonials"
ON public.testimonials FOR SELECT
TO anon, authenticated
USING (published = true);

CREATE POLICY "Approved admins can manage testimonials"
ON public.testimonials FOR ALL
TO authenticated
USING ((SELECT public.is_admin()))
WITH CHECK ((SELECT public.is_admin()));

-- Site settings
DROP POLICY IF EXISTS "Anyone can read settings" ON public.site_settings;
DROP POLICY IF EXISTS "Admin manages settings" ON public.site_settings;
DROP POLICY IF EXISTS "Admin insert settings" ON public.site_settings;
DROP POLICY IF EXISTS "Admin update settings" ON public.site_settings;
DROP POLICY IF EXISTS "Admin delete settings" ON public.site_settings;

CREATE POLICY "Public can read site settings"
ON public.site_settings FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Approved admins can manage site settings"
ON public.site_settings FOR ALL
TO authenticated
USING ((SELECT public.is_admin()))
WITH CHECK ((SELECT public.is_admin()));

-- Public car photos remain readable, but only allowlisted admins can mutate them.
DROP POLICY IF EXISTS "Public read car images" ON storage.objects;
DROP POLICY IF EXISTS "Admin upload car images" ON storage.objects;
DROP POLICY IF EXISTS "Admin delete car images" ON storage.objects;

CREATE POLICY "Public read car images"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'car-images');

CREATE POLICY "Approved admins can upload car images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'car-images'
  AND (SELECT public.is_admin())
);

CREATE POLICY "Approved admins can update car images"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'car-images'
  AND (SELECT public.is_admin())
)
WITH CHECK (
  bucket_id = 'car-images'
  AND (SELECT public.is_admin())
);

CREATE POLICY "Approved admins can delete car images"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'car-images'
  AND (SELECT public.is_admin())
);

COMMIT;
