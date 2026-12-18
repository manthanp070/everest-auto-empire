/*
# Seed Everest Auto Empire content

1. Seed data
- 8 second-hand cars typical of a Rajkot showroom (Swift, Baleno, i20, Creta, Aura, Ertiga, Thar, Amaze).
- 6 services (exchange, finance, insurance, RTO, RC transfer, inspection).
- 4 published testimonials.
- Site settings single row keys (phone, whatsapp, address, timings, instagram, hero).

2. Notes
- All inserts reference stable values (titles) so re-runs are safe.
- Prices in INR.
*/

INSERT INTO cars (title, brand, model, year, price, km_driven, fuel, transmission, owners, color, registration, description, image_urls, status, featured)
SELECT * FROM (VALUES
  ('Maruti Suzuki Swift VXi', 'Maruti Suzuki', 'Swift', 2021, 549000, 32000, 'Petrol', 'Manual', 1, 'Pearl White', 'GJ-03', 'Well maintained single owner Swift VXi with company service history. Smooth engine, fresh tyres, non-accidental. Perfect first car for city drives in Rajkot.', ARRAY[ARRAY['https://images.pexels.com/photos/11501948/pexels-photo-11501948.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/31138744/pexels-photo-31138744.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/15194849/pexels-photo-15194849.jpeg?auto=compress&cs=tinysrgb&h=650&w=940']::text[]], 'available', true),
  ('Hyundai Baleno Zeta', 'Hyundai', 'Baleno', 2020, 625000, 41000, 'Petrol', 'Automatic', 1, 'Nexa Blue', 'GJ-03', 'Top model Baleno Zeta automatic with apple carplay, alloy wheels and complete service records. Showroom condition.', ARRAY[ARRAY['https://images.pexels.com/photos/34562588/pexels-photo-34562588.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/11193451/pexels-photo-11193451.jpeg?auto=compress&cs=tinysrgb&h=650&w=940']::text[]], 'available', true),
  ('Hyundai i20 Asta', 'Hyundai', 'i20', 2022, 849000, 18500, 'Petrol', 'Manual', 1, 'Titan Grey', 'GJ-01', 'Almost new i20 Asta with sunroof and full insurance validity. Single owner, all documents ready, bank financed options available.', ARRAY[ARRAY['https://images.pexels.com/photos/18845577/pexels-photo-18845577.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/21821470/pexels-photo-21821470.jpeg?auto=compress&cs=tinysrgb&h=650&w=940']::text[]], 'available', true),
  ('Hyundai Creta SX', 'Hyundai', 'Creta', 2019, 1149000, 58000, 'Diesel', 'Automatic', 1, 'Phantom Black', 'GJ-03', 'Diesel Creta SX automatic, diamond cut alloys, panoramic sunroof. Family owned, showroom kept, complete RC and insurance papers.', ARRAY[ARRAY['https://images.pexels.com/photos/27497571/pexels-photo-27497571.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/36353276/pexels-photo-36353276.png?auto=compress&cs=tinysrgb&h=650&w=940']::text[]], 'available', true),
  ('Maruti Suzuki Ertiga ZXi', 'Maruti Suzuki', 'Ertiga', 2020, 899000, 47000, 'CNG', 'Manual', 2, 'Pearl Silver', 'GJ-03', '7 seater Ertiga with company fitted CNG kit, excellent mileage. Ideal family car, newly serviced with fresh brake pads and tyres.', ARRAY[ARRAY['https://images.pexels.com/photos/23319098/pexels-photo-23319098.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/29566906/pexels-photo-29566906.jpeg?auto=compress&cs=tinysrgb&h=650&w=940']::text[]], 'available', false),
  ('Mahindra Thar LX 4x4', 'Mahindra', 'Thar', 2021, 1399000, 26000, 'Diesel', 'Manual', 1, 'Rocky Beige', 'GJ-03', 'Hard top Thar LX 4x4 in showroom condition. Touchscreen, cruise control, brand new tyres.True off-roader, no off-roading abuse.', ARRAY[ARRAY['https://images.pexels.com/photos/14850138/pexels-photo-14850138.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/2920064/pexels-photo-2920064.jpeg?auto=compress&cs=tinysrgb&h=650&w=940']::text[]], 'available', true),
  ('Honda Amaze VX', 'Honda', 'Amaze', 2021, 619000, 35000, 'Petrol', 'Manual', 1, 'Radiant Red', 'GJ-03', 'Compact sedan Amaze VX with dual airbags, all four disc brakes. Non-accidental, paint fresh as new, single hand driven.', ARRAY[ARRAY['https://images.pexels.com/photos/11193451/pexels-photo-11193451.jpeg?auto=compress&cs=tinysrgb&h=650&w=940']::text[]], 'available', false),
  ('Hyundai Aura S', 'Hyundai', 'Aura', 2023, 729000, 12000, 'Petrol', 'Manual', 1, 'Typhoon Silver', 'GJ-03', 'Nearly brand new Aura S under company warranty. Showroom condition with full insurance and zero-dep policy till next year.', ARRAY[ARRAY['https://images.pexels.com/photos/15194849/pexels-photo-15194849.jpeg?auto=compress&cs=tinysrgb&h=650&w=940']::text[]], 'available', false)
) AS v(title, brand, model, year, price, km_driven, fuel, transmission, owners, color, registration, description, image_urls, status, featured)
WHERE NOT EXISTS (SELECT 1 FROM cars WHERE title = v.title);

INSERT INTO services (title, description, icon, sort_order, active)
SELECT * FROM (VALUES
  ('Car Exchange', 'Get the best value for your old car with instant valuation and exchange against any car in our stock.', 'RefreshCw', 1, true),
  ('Car Finance', 'Tie-ups with all major banks and NBFCs. Lowest interest rates, quick approval and minimal paperwork.', 'IndianRupee', 2, true),
  ('Insurance', 'Comprehensive and third-party insurance for your car with instant policy issuance and claim support.', 'ShieldCheck', 3, true),
  ('RTO & RC Transfer', 'Complete RTO documentation, NOC, name transfer and ownership change handled end to end by our team.', 'FileText', 4, true),
  ('Pre-purchase Inspection', '170-point quality check on every car we sell — engine, suspension, electricals, accident history and papers.', 'ClipboardCheck', 5, true),
  ('Buy Your Car', 'We buy used cars directly at fair market price with immediate payment and full documentation.', 'CarFront', 6, true)
) AS v(title, description, icon, sort_order, active)
WHERE NOT EXISTS (SELECT 1 FROM services WHERE title = v.title);

INSERT INTO testimonials (name, city, rating, comment, published)
SELECT * FROM (VALUES
  ('Rajesh Patel', 'Rajkot', 5, 'Very genuine dealing. Bought a Creta for my son and every detail about the car was told honestly. Best second hand car showroom in Rajkot.', true),
  ('Priya Shah', 'Rajkot', 5, 'Smooth experience from selection to RC transfer. Finance was arranged within two days. Highly recommended.', true),
  ('Kiran Bhatt', 'Jamnagar', 4, 'Came from Jamnagar after seeing the car on Instagram. The car was exactly as shown. Paperwork was quick and clear.', true),
  ('Manish Solanki', 'Gondal', 5, 'Good collection of well-maintained cars at fair prices. Owner personally checks every car before selling.', true)
) AS v(name, city, rating, comment, published)
WHERE NOT EXISTS (SELECT 1 FROM testimonials WHERE name = v.name);

INSERT INTO site_settings (key, value) VALUES
  ('phone', '+91 98765 43210'),
  ('whatsapp', '919876543210'),
  ('address', 'Kalawad Road, Rajkot, Gujarat 360005'),
  ('timings', 'Mon - Sun: 9:00 AM - 8:30 PM'),
  ('instagram', 'https://www.instagram.com/everest_auto_empire'),
  ('hero_title', 'Rajkot''s Most Trusted Second Hand Car Showroom'),
  ('hero_subtitle', 'Hand-picked, quality-checked used cars with complete documentation. Exchange, finance and insurance under one roof.'),
  ('about_text', 'Everest Auto Empire is one of Gujarat''s most famous names for genuine second hand cars. From our showroom in Rajkot we have served thousands of happy families across Gujarat — every car passes our 170-point quality check and comes with complete RC, insurance and finance support. Our promise is simple: a car you can trust, at a price you can afford.')
ON CONFLICT (key) DO NOTHING;