-- =============================================
-- SEED DATA - AutoBazaar
-- Run: psql -U postgres -d car_selling_db -f backend/config/seed.sql
-- =============================================

-- Seed Users (sellers)
INSERT INTO users (name, email, password, phone, city) VALUES
('Ali Raza',      'ali@test.com',    '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '03001234567', 'Lahore'),
('Sara Khan',     'sara@test.com',   '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '03111234567', 'Karachi'),
('Usman Ahmed',   'usman@test.com',  '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '03211234567', 'Islamabad'),
('Fatima Malik',  'fatima@test.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '03311234567', 'Rawalpindi'),
('Bilal Sheikh',  'bilal@test.com',  '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '03411234567', 'Faisalabad');
-- All test passwords are: password

-- =============================================
-- TOYOTA (5 listings)
-- =============================================
INSERT INTO cars (user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition) VALUES
(1, 'Toyota Corolla GLi 2021 - Low Mileage',       'Toyota', 'Corolla',   2021, 3800000, 28000,  'Petrol', 'Automatic', 'Sedan',     'White',  'Lahore',    'Single owner, all genuine parts, no accident history. Full documentation available.', 'used'),
(2, 'Toyota Yaris ATIV 2022 - Excellent Condition','Toyota', 'Yaris',     2022, 3200000, 15000,  'Petrol', 'Automatic', 'Sedan',     'Silver', 'Karachi',   'Bank leased cleared, new tyres, original paint. Ready for transfer.', 'used'),
(3, 'Toyota Fortuner Sigma 4 2020',                'Toyota', 'Fortuner',  2020, 9500000, 45000,  'Diesel', 'Automatic', 'SUV',       'Black',  'Islamabad', 'Full option, sunroof, leather seats, 7 seater. Excellent condition.', 'used'),
(4, 'Toyota Hilux Revo 2019 - Double Cabin',       'Toyota', 'Hilux',     2019, 8200000, 62000,  'Diesel', 'Manual',    'Pickup',    'Grey',   'Peshawar',  'Heavy duty, 4x4, bull bar fitted. Used for business, well maintained.', 'used'),
(5, 'Toyota Prius 2018 Hybrid - Fuel Efficient',   'Toyota', 'Prius',     2018, 5500000, 80000,  'Hybrid', 'Automatic', 'Sedan',     'Blue',   'Lahore',    'Japanese imported, hybrid battery healthy, average 22km/liter.', 'used');

-- =============================================
-- HONDA (5 listings)
-- =============================================
INSERT INTO cars (user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition) VALUES
(1, 'Honda Civic Oriel 2022 - Turbo',              'Honda', 'Civic',     2022, 5200000, 18000,  'Petrol', 'Automatic', 'Sedan',     'Red',    'Lahore',    '1.5 Turbo, sunroof, push start, lane assist. Like brand new condition.', 'used'),
(2, 'Honda City Aspire 2021 - First Owner',        'Honda', 'City',      2021, 3100000, 32000,  'Petrol', 'Automatic', 'Sedan',     'White',  'Karachi',   'Original factory paint, all services done from Honda dealership.', 'used'),
(3, 'Honda BR-V 2019 - 7 Seater',                 'Honda', 'BR-V',      2019, 3800000, 55000,  'Petrol', 'Automatic', 'SUV',       'Silver', 'Islamabad', 'Family car, 7 seats, spacious boot, excellent fuel average.', 'used'),
(4, 'Honda HR-V 2020 - Imported',                 'Honda', 'HR-V',      2020, 6500000, 40000,  'Petrol', 'Automatic', 'SUV',       'Black',  'Karachi',   'Japanese import, RS variant, all features intact, customs cleared.', 'used'),
(5, 'Honda Fit Hybrid 2017 - Japan Import',       'Honda', 'Fit',       2017, 2800000, 70000,  'Hybrid', 'Automatic', 'Hatchback', 'Blue',   'Faisalabad','GP5 model, hybrid battery replaced, excellent city mileage.', 'used');

-- =============================================
-- SUZUKI (5 listings)
-- =============================================
INSERT INTO cars (user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition) VALUES
(1, 'Suzuki Alto VXR 2023 - Brand New Shape',      'Suzuki', 'Alto',     2023, 1950000, 8000,   'Petrol', 'Automatic', 'Hatchback', 'White',  'Lahore',    'New model, AGS automatic, fuel average 20km/liter. Perfect city car.', 'used'),
(2, 'Suzuki Swift GLX 2022 - Sporty Look',         'Suzuki', 'Swift',    2022, 2600000, 22000,  'Petrol', 'Automatic', 'Hatchback', 'Red',    'Karachi',   'Alloy rims, fog lights, reverse camera. Very sporty and fun to drive.', 'used'),
(3, 'Suzuki Cultus VXL 2021',                      'Suzuki', 'Cultus',   2021, 2200000, 35000,  'Petrol', 'Automatic', 'Hatchback', 'Silver', 'Multan',    'AGS transmission, keyless entry, USB charging. Well maintained.', 'used'),
(4, 'Suzuki Wagon R VXL 2020 - Family Car',        'Suzuki', 'Wagon R',  2020, 1800000, 48000,  'Petrol', 'Manual',    'Hatchback', 'Grey',   'Rawalpindi','Spacious interior, good for family use. All documents clear.', 'used'),
(5, 'Suzuki Jimny 2019 - Off Road Beast',          'Suzuki', 'Jimny',    2019, 4200000, 30000,  'Petrol', 'Manual',    'SUV',       'Green',  'Islamabad', 'Japan import, 4x4, lifted suspension, off-road tyres. Adventure ready.', 'used');

-- =============================================
-- HYUNDAI (5 listings)
-- =============================================
INSERT INTO cars (user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition) VALUES
(1, 'Hyundai Tucson AWD 2022 - Full Option',       'Hyundai', 'Tucson',   2022, 7800000, 20000,  'Petrol', 'Automatic', 'SUV',       'White',  'Lahore',    'AWD, panoramic sunroof, heated seats, blind spot monitoring. Top spec.', 'used'),
(2, 'Hyundai Elantra 2021 - Sporty Sedan',         'Hyundai', 'Elantra',  2021, 5500000, 28000,  'Petrol', 'Automatic', 'Sedan',     'Black',  'Karachi',   'New shape, 1.6L engine, wireless charging, 10.25 inch display.', 'used'),
(3, 'Hyundai Sonata 2020 - Executive Class',       'Hyundai', 'Sonata',   2020, 6200000, 42000,  'Petrol', 'Automatic', 'Sedan',     'Silver', 'Islamabad', 'Luxury sedan, ventilated seats, Bose sound system, lane keep assist.', 'used'),
(4, 'Hyundai Grand i10 2019 - City Car',           'Hyundai', 'Grand i10',2019, 1900000, 55000,  'Petrol', 'Manual',    'Hatchback', 'Red',    'Faisalabad','Economical, easy to park, great for daily commute. Low maintenance.', 'used'),
(5, 'Hyundai Staria 2022 - Luxury Van',            'Hyundai', 'Staria',   2022, 12000000,15000,  'Diesel', 'Automatic', 'Minivan',   'Grey',   'Karachi',   'Premium MPV, 9 seater, captain seats, ambient lighting. Imported.', 'used');

-- =============================================
-- KIA (5 listings)
-- =============================================
INSERT INTO cars (user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition) VALUES
(1, 'KIA Sportage Alpha 2023 - Latest Model',      'KIA', 'Sportage',  2023, 8500000, 10000,  'Petrol', 'Automatic', 'SUV',       'White',  'Lahore',    'New shape, 1.6 turbo, panoramic roof, 360 camera. Showroom condition.', 'used'),
(2, 'KIA Stonic 2022 - Compact SUV',               'KIA', 'Stonic',    2022, 5200000, 18000,  'Petrol', 'Automatic', 'SUV',       'Orange', 'Karachi',   'Turbocharged, sporty design, wireless Android Auto. Like new.', 'used'),
(3, 'KIA Picanto 2021 - Perfect City Car',         'KIA', 'Picanto',   2021, 2400000, 30000,  'Petrol', 'Automatic', 'Hatchback', 'Blue',   'Islamabad', 'Automatic, push start, reverse camera. Ideal for city driving.', 'used'),
(4, 'KIA Sorento 2020 - 7 Seater SUV',             'KIA', 'Sorento',   2020, 9200000, 48000,  'Diesel', 'Automatic', 'SUV',       'Black',  'Rawalpindi','3rd row seating, diesel engine, tow package. Family SUV.', 'used'),
(5, 'KIA Carnival 2022 - Premium MPV',             'KIA', 'Carnival',  2022, 13500000,12000,  'Petrol', 'Automatic', 'Minivan',   'Silver', 'Karachi',   '8 seater, VIP seats, dual sunroof, premium audio. Luxury family van.', 'used');

-- =============================================
-- BMW (5 listings)
-- =============================================
INSERT INTO cars (user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition) VALUES
(1, 'BMW 3 Series 320i 2021 - M Sport',            'BMW', '3 Series',  2021, 14500000, 25000, 'Petrol', 'Automatic', 'Sedan',     'Black',  'Lahore',    'M Sport package, 19 inch rims, harman kardon sound, heads up display.', 'used'),
(2, 'BMW X5 xDrive 2020 - Full Option',            'BMW', 'X5',        2020, 22000000, 38000, 'Petrol', 'Automatic', 'SUV',       'White',  'Karachi',   'xDrive40i, panoramic roof, massage seats, 360 camera. Fully loaded.', 'used'),
(3, 'BMW 5 Series 530i 2019 - Executive',          'BMW', '5 Series',  2019, 16000000, 52000, 'Petrol', 'Automatic', 'Sedan',     'Silver', 'Islamabad', 'Business class comfort, gesture control, ambient lighting, soft close doors.', 'used'),
(4, 'BMW X3 2022 - Compact Luxury SUV',            'BMW', 'X3',        2022, 18500000, 15000, 'Petrol', 'Automatic', 'SUV',       'Blue',   'Lahore',    'xDrive30i, M Sport, live cockpit professional, wireless charging.', 'used'),
(5, 'BMW 7 Series 740Li 2018 - Flagship',          'BMW', '7 Series',  2018, 19000000, 65000, 'Petrol', 'Automatic', 'Sedan',     'Black',  'Karachi',   'Long wheelbase, executive lounge, rear entertainment, night vision.', 'used');

-- =============================================
-- MERCEDES (5 listings)
-- =============================================
INSERT INTO cars (user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition) VALUES
(1, 'Mercedes C200 AMG Line 2022',                 'Mercedes', 'C200',   2022, 17000000, 18000, 'Petrol', 'Automatic', 'Sedan',     'White',  'Lahore',    'AMG Line, MBUX infotainment, 64 color ambient lighting, burmester sound.', 'used'),
(2, 'Mercedes GLC 300 2021 - Luxury SUV',          'Mercedes', 'GLC',    2021, 21000000, 28000, 'Petrol', 'Automatic', 'SUV',       'Black',  'Karachi',   'Panoramic sunroof, airmatic suspension, 360 camera, head up display.', 'used'),
(3, 'Mercedes E200 2020 - Business Class',         'Mercedes', 'E200',   2020, 18500000, 42000, 'Petrol', 'Automatic', 'Sedan',     'Silver', 'Islamabad', 'Widescreen cockpit, multibeam LED, active brake assist. Pristine condition.', 'used'),
(4, 'Mercedes A200 2021 - Compact Luxury',         'Mercedes', 'A200',   2021, 12000000, 22000, 'Petrol', 'Automatic', 'Hatchback', 'Red',    'Lahore',    'MBUX with augmented reality, AMG styling, sport seats. Fun to drive.', 'used'),
(5, 'Mercedes GLE 450 2019 - Premium SUV',         'Mercedes', 'GLE',    2019, 28000000, 55000, 'Petrol', 'Automatic', 'SUV',       'Grey',   'Karachi',   'E-Active body control, Burmester 3D, 7 seats, airmatic. Top of the line.', 'used');

-- =============================================
-- AUDI (5 listings)
-- =============================================
INSERT INTO cars (user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition) VALUES
(1, 'Audi A4 35 TFSI 2022 - S Line',               'Audi', 'A4',        2022, 15500000, 20000, 'Petrol', 'Automatic', 'Sedan',     'White',  'Lahore',    'S Line exterior, virtual cockpit, matrix LED, Bang & Olufsen sound.', 'used'),
(2, 'Audi Q5 45 TFSI 2021 - Quattro',              'Audi', 'Q5',        2021, 20000000, 30000, 'Petrol', 'Automatic', 'SUV',       'Black',  'Karachi',   'Quattro AWD, panoramic sunroof, MMI navigation plus, sport seats.', 'used'),
(3, 'Audi A6 40 TFSI 2020 - Executive',            'Audi', 'A6',        2020, 18000000, 45000, 'Petrol', 'Automatic', 'Sedan',     'Silver', 'Islamabad', 'Virtual cockpit plus, air suspension, 360 camera, wireless charging.', 'used'),
(4, 'Audi Q3 35 TFSI 2022 - Compact SUV',          'Audi', 'Q3',        2022, 13500000, 15000, 'Petrol', 'Automatic', 'SUV',       'Blue',   'Rawalpindi','S Line, digital dash, ambient lighting, rear view camera. Like new.', 'used'),
(5, 'Audi A3 Sedan 2019 - Sporty',                 'Audi', 'A3',        2019, 9500000,  58000, 'Petrol', 'Automatic', 'Sedan',     'Red',    'Lahore',    'Sport seats, MMI radio plus, LED headlights. Well maintained, no issues.', 'used');

-- =============================================
-- FORD (5 listings)
-- =============================================
INSERT INTO cars (user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition) VALUES
(1, 'Ford Ranger Wildtrak 2021 - 4x4',             'Ford', 'Ranger',    2021, 9800000,  35000, 'Diesel', 'Automatic', 'Pickup',    'Grey',   'Lahore',    'Bi-turbo diesel, 4x4, roll bar, leather seats, sync 3 infotainment.', 'used'),
(2, 'Ford Explorer 2020 - 7 Seater',               'Ford', 'Explorer',  2020, 14000000, 42000, 'Petrol', 'Automatic', 'SUV',       'White',  'Karachi',   'ST Line, 7 seats, panoramic roof, BLIS blind spot, co-pilot 360.', 'used'),
(3, 'Ford Mustang GT 2019 - V8 Sports',            'Ford', 'Mustang',   2019, 16500000, 30000, 'Petrol', 'Automatic', 'Coupe',     'Red',    'Islamabad', '5.0 V8, 450hp, Brembo brakes, MagneRide suspension. Pure muscle.', 'used'),
(4, 'Ford Everest Titanium 2021',                  'Ford', 'Everest',   2021, 11500000, 28000, 'Diesel', 'Automatic', 'SUV',       'Black',  'Peshawar',  'Bi-turbo diesel, 7 seats, terrain management, 360 camera. Off-road ready.', 'used'),
(5, 'Ford EcoSport Titanium 2020',                 'Ford', 'EcoSport',  2020, 4500000,  48000, 'Petrol', 'Automatic', 'SUV',       'Blue',   'Faisalabad','Compact SUV, SYNC 3, reverse camera, cruise control. Great city car.', 'used');

-- =============================================
-- NISSAN (5 listings)
-- =============================================
INSERT INTO cars (user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition) VALUES
(1, 'Nissan Patrol V8 2020 - Full Option',         'Nissan', 'Patrol',   2020, 28000000, 40000, 'Petrol', 'Automatic', 'SUV',       'White',  'Lahore',    'V8 5.6L, 7 seats, hydraulic body motion control, 360 camera. Beast.', 'used'),
(2, 'Nissan X-Trail 2019 - AWD',                   'Nissan', 'X-Trail',  2019, 7500000,  52000, 'Petrol', 'Automatic', 'SUV',       'Silver', 'Karachi',   'AWD, 7 seater, panoramic roof, around view monitor. Family SUV.', 'used'),
(3, 'Nissan Dayz 2018 - Japan Import',             'Nissan', 'Dayz',     2018, 2200000,  45000, 'Petrol', 'Automatic', 'Hatchback', 'White',  'Islamabad', 'Kei car, low fuel consumption, easy to park. Perfect for city.', 'used'),
(4, 'Nissan Navara 2021 - Double Cab',             'Nissan', 'Navara',   2021, 8900000,  30000, 'Diesel', 'Automatic', 'Pickup',    'Black',  'Quetta',    'Pro-4X, 4x4, intelligent around view monitor, leather seats.', 'used'),
(5, 'Nissan Sunny 2017 - Reliable Sedan',          'Nissan', 'Sunny',    2017, 2800000,  75000, 'Petrol', 'Manual',    'Sedan',     'Grey',   'Multan',    'Well maintained, new battery, AC works perfectly. Good daily driver.', 'used');

-- =============================================
-- MITSUBISHI (5 listings)
-- =============================================
INSERT INTO cars (user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition) VALUES
(1, 'Mitsubishi Pajero 2020 - 4x4 SUV',            'Mitsubishi', 'Pajero',    2020, 13500000, 38000, 'Diesel', 'Automatic', 'SUV',       'Black',  'Lahore',    'Super Select 4WD, 7 seats, multi-terrain select, rear diff lock.', 'used'),
(2, 'Mitsubishi Outlander PHEV 2021',              'Mitsubishi', 'Outlander', 2021, 11000000, 25000, 'Hybrid', 'Automatic', 'SUV',       'White',  'Karachi',   'Plug-in hybrid, AWD, 7 seats, electric range 50km. Eco-friendly.', 'used'),
(3, 'Mitsubishi Eclipse Cross 2022',               'Mitsubishi', 'Eclipse',   2022, 9500000,  18000, 'Petrol', 'Automatic', 'SUV',       'Red',    'Islamabad', 'Turbocharged, AWD, 8 inch display, smartphone link. Sporty SUV.', 'used'),
(4, 'Mitsubishi L200 Triton 2019 - Pickup',        'Mitsubishi', 'L200',      2019, 7800000,  55000, 'Diesel', 'Manual',    'Pickup',    'Silver', 'Peshawar',  '4x4, double cab, heavy duty. Used for construction, well maintained.', 'used'),
(5, 'Mitsubishi ASX 2018 - Compact SUV',           'Mitsubishi', 'ASX',       2018, 5200000,  62000, 'Petrol', 'Automatic', 'SUV',       'Blue',   'Faisalabad','Japan import, clean interior, all features working. Good condition.', 'used');

-- =============================================
-- DAIHATSU (5 listings)
-- =============================================
INSERT INTO cars (user_id, title, make, model, year, price, mileage, fuel_type, transmission, body_type, color, city, description, condition) VALUES
(1, 'Daihatsu Mira ES 2019 - Japan Import',        'Daihatsu', 'Mira',    2019, 2100000, 38000, 'Petrol', 'Automatic', 'Hatchback', 'White',  'Lahore',    'ES grade, push start, smart key, idling stop. Excellent fuel average.', 'used'),
(2, 'Daihatsu Move Custom 2018',                   'Daihatsu', 'Move',    2018, 2400000, 45000, 'Petrol', 'Automatic', 'Hatchback', 'Black',  'Karachi',   'Custom RS turbo, LED headlights, stylish interior. Japan spec.', 'used'),
(3, 'Daihatsu Rocky 2021 - Compact SUV',           'Daihatsu', 'Rocky',   2021, 5800000, 20000, 'Petrol', 'Automatic', 'SUV',       'Silver', 'Islamabad', 'Turbocharged, 9 inch display, adaptive cruise, lane departure warning.', 'used'),
(4, 'Daihatsu Tanto 2017 - Spacious Kei',          'Daihatsu', 'Tanto',   2017, 1900000, 55000, 'Petrol', 'Automatic', 'Hatchback', 'Blue',   'Rawalpindi','Tall boy design, sliding rear door, very spacious for a kei car.', 'used'),
(5, 'Daihatsu Hijet Cargo 2018 - Van',             'Daihatsu', 'Hijet',   2018, 1600000, 60000, 'Petrol', 'Manual',    'Van',       'White',  'Multan',    'Cargo van, good for small business delivery. Reliable and economical.', 'used');

-- =============================================
-- Car Images (placeholder images for all 60 cars)
-- =============================================
INSERT INTO car_images (car_id, image_url, is_primary)
SELECT id,
  CASE make
    WHEN 'Toyota'     THEN 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800'
    WHEN 'Honda'      THEN 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800'
    WHEN 'Suzuki'     THEN 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800'
    WHEN 'Hyundai'    THEN 'https://images.unsplash.com/photo-1629897048514-3dd7414fe72a?w=800'
    WHEN 'KIA'        THEN 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800'
    WHEN 'BMW'        THEN 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800'
    WHEN 'Mercedes'   THEN 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800'
    WHEN 'Audi'       THEN 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=800'
    WHEN 'Ford'       THEN 'https://images.unsplash.com/photo-1612825173281-9a193378527e?w=800'
    WHEN 'Nissan'     THEN 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800'
    WHEN 'Mitsubishi' THEN 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800'
    WHEN 'Daihatsu'   THEN 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800'
    ELSE 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800'
  END,
  TRUE
FROM cars;
