/*
# Everest Auto Empire - showroom schema

1. Purpose
Single-tenant website for a second-hand car showroom in Rajkot. No end-user sign up;
the public browses cars/services and submits enquiries. The owner signs in with
Supabase auth to manage content through the admin panel.

2. New Tables
- `cars`: inventory listings (title, brand, model, year, price, km driven, fuel,
  transmission, owner count, description, image URLs, status, featured flag).
- `services`: other services offered (exchange, finance, insurance, RTO, etc.)
  with icon name, description and sort order.
- `enquiries`: customer enquiries from the website (name, phone, email, message,
  optional car reference, status: new/contacted/closed).
- `testimonials`: customer reviews (name, city, rating, comment, published flag).
- `site_settings`: single-row key/value store for phone, whatsapp, address,
  timings, instagram link, hero headline.

3. Security
- RLS enabled on all tables.
- Public (anon + authenticated): SELECT on cars/services/testimonials where
  published/active; INSERT on enquiries (contact form).
- Authenticated (admin): full CRUD on all tables; enquiries not readable by anon.
- Grants match the policies above for anon, authenticated and service_role.
*/

CREATE TABLE IF NOT EXISTS cars (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  brand text NOT NULL DEFAULT '',
  model text NOT NULL DEFAULT '',
  year int NOT NULL DEFAULT 2020,
  price numeric NOT NULL DEFAULT 0,
  km_driven int NOT NULL DEFAULT 0,
  fuel text NOT NULL DEFAULT 'Petrol',
  transmission text NOT NULL DEFAULT 'Manual',
  owners int NOT NULL DEFAULT 1,
  color text NOT NULL DEFAULT '',
  registration text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  image_urls text[] NOT NULL DEFAULT '{}',
  status text NOT NULL DEFAULT 'available' CHECK (status IN ('available','sold','reserved')),
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  icon text NOT NULL DEFAULT 'Wrench',
  sort_order int NOT NULL DEFAULT 0,
  active boolean NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  car_id uuid REFERENCES cars(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','closed')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  city text NOT NULL DEFAULT '',
  rating int NOT NULL DEFAULT 5,
  comment text NOT NULL DEFAULT '',
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS site_settings (
  key text PRIMARY KEY,
  value text NOT NULL DEFAULT ''
);

ALTER TABLE cars ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON cars TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON services TO authenticated;
GRANT SELECT ON services TO anon;
GRANT INSERT ON enquiries TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON enquiries TO authenticated;
GRANT SELECT ON testimonials TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON testimonials TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON site_settings TO authenticated;
GRANT SELECT ON site_settings TO anon, authenticated;

-- Public can see available cars only
DROP POLICY IF EXISTS "Public can view available cars" ON cars;
CREATE POLICY "Public can view available cars" ON cars
FOR SELECT TO anon, authenticated
USING (status = 'available' OR status = 'reserved');

-- Admin full control on cars
DROP POLICY IF EXISTS "Admin manages cars" ON cars;
CREATE POLICY "Admin manages cars" ON cars
FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "Admin insert cars" ON cars;
CREATE POLICY "Admin insert cars" ON cars
FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "Admin update cars" ON cars;
CREATE POLICY "Admin update cars" ON cars
FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin delete cars" ON cars;
CREATE POLICY "Admin delete cars" ON cars
FOR DELETE TO authenticated USING (true);

-- Services: public read of active, admin full
DROP POLICY IF EXISTS "Public can view active services" ON services;
CREATE POLICY "Public can view active services" ON services
FOR SELECT TO anon, authenticated USING (active = true);
DROP POLICY IF EXISTS "Admin manages services" ON services;
CREATE POLICY "Admin manages services" ON services
FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "Admin insert services" ON services;
CREATE POLICY "Admin insert services" ON services
FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "Admin update services" ON services;
CREATE POLICY "Admin update services" ON services
FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin delete services" ON services;
CREATE POLICY "Admin delete services" ON services
FOR DELETE TO authenticated USING (true);

-- Enquiries: anyone can submit, only admin reads/manages
DROP POLICY IF EXISTS "Anyone can submit enquiry" ON enquiries;
CREATE POLICY "Anyone can submit enquiry" ON enquiries
FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "Admin manages enquiries" ON enquiries;
CREATE POLICY "Admin manages enquiries" ON enquiries
FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "Admin update enquiries" ON enquiries;
CREATE POLICY "Admin update enquiries" ON enquiries
FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin delete enquiries" ON enquiries;
CREATE POLICY "Admin delete enquiries" ON enquiries
FOR DELETE TO authenticated USING (true);

-- Testimonials: public read of published, admin full
DROP POLICY IF EXISTS "Public can view published testimonials" ON testimonials;
CREATE POLICY "Public can view published testimonials" ON testimonials
FOR SELECT TO anon, authenticated USING (published = true);
DROP POLICY IF EXISTS "Admin manages testimonials" ON testimonials;
CREATE POLICY "Admin manages testimonials" ON testimonials
FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "Admin insert testimonials" ON testimonials;
CREATE POLICY "Admin insert testimonials" ON testimonials
FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "Admin update testimonials" ON testimonials;
CREATE POLICY "Admin update testimonials" ON testimonials
FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin delete testimonials" ON testimonials;
CREATE POLICY "Admin delete testimonials" ON testimonials
FOR DELETE TO authenticated USING (true);

-- Site settings readable by all, writable by admin
DROP POLICY IF EXISTS "Anyone can read settings" ON site_settings;
CREATE POLICY "Anyone can read settings" ON site_settings
FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "Admin manages settings" ON site_settings;
CREATE POLICY "Admin manages settings" ON site_settings
FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "Admin insert settings" ON site_settings;
CREATE POLICY "Admin insert settings" ON site_settings
FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "Admin update settings" ON site_settings;
CREATE POLICY "Admin update settings" ON site_settings
FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Admin delete settings" ON site_settings;
CREATE POLICY "Admin delete settings" ON site_settings
FOR DELETE TO authenticated USING (true);