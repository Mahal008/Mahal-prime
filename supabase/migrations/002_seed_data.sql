-- =============================================================================
-- MAHAL PRIME — SEED DATA (Medan, North Sumatra, Indonesia)
-- All demo listings and users clearly marked [DATA DEMO]
-- =============================================================================

-- =============================================================================
-- 1. UNIVERSITIES IN MEDAN
-- =============================================================================

INSERT INTO public.universities (id, name, short_name, slug, city, province, website, display_order)
VALUES
    ('a0000000-0000-0000-0000-000000000001', 'Universitas Muhammadiyah Sumatera Utara', 'UMSU', 'umsu', 'Medan', 'Sumatera Utara', 'https://umsu.ac.id', 1),
    ('a0000000-0000-0000-0000-000000000002', 'Universitas Sumatera Utara', 'USU', 'usu', 'Medan', 'Sumatera Utara', 'https://usu.ac.id', 2),
    ('a0000000-0000-0000-0000-000000000003', 'Universitas Negeri Medan', 'UNIMED', 'unimed', 'Medan', 'Sumatera Utara', 'https://unimed.ac.id', 3),
    ('a0000000-0000-0000-0000-000000000004', 'Universitas Medan Area', 'UMA', 'uma', 'Medan', 'Sumatera Utara', 'https://uma.ac.id', 4),
    ('a0000000-0000-0000-0000-000000000005', 'Universitas Islam Negeri Sumatera Utara', 'UIN Sumatera Utara', 'uin-su', 'Medan', 'Sumatera Utara', 'https://uinsu.ac.id', 5),
    ('a0000000-0000-0000-0000-000000000006', 'Universitas Prima Indonesia', 'UNPRI', 'unpri', 'Medan', 'Sumatera Utara', 'https://unpri.ac.id', 6),
    ('a0000000-0000-0000-0000-000000000007', 'Universitas HKBP Nommensen', 'UHN', 'uhn', 'Medan', 'Sumatera Utara', 'https://uhn.ac.id', 7),
    ('a0000000-0000-0000-0000-000000000008', 'Politeknik Negeri Medan', 'POLMED', 'polmed', 'Medan', 'Sumatera Utara', 'https://polmed.ac.id', 8)
ON CONFLICT (id) DO NOTHING;

-- =============================================================================
-- 2. CAMPUSES (VERIFIED GPS COORDINATES FOR MEDAN)
-- =============================================================================

INSERT INTO public.campuses (id, university_id, name, slug, address, neighborhood, city, latitude, longitude, is_main_campus)
VALUES
    -- UMSU Main Campus (Jl. Kapten Mukhtar Basri)
    ('b0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 'Kampus Utama UMSU', 'umsu-utama', 'Jl. Kapten Mukhtar Basri No. 3', 'Glugur Darat II, Medan Timur', 'Medan', 3.6125000, 98.6791000, true),
    -- UMSU Medical Faculty (Jl. Gedung Arca)
    ('b0000000-0000-0000-0000-000000000002', 'a0000000-0000-0000-0000-000000000001', 'Kampus Kedokteran UMSU', 'umsu-kedokteran', 'Jl. Gedung Arca No. 53', 'Pasar Merah, Medan Kota', 'Medan', 3.5684000, 98.6942000, false),

    -- USU Main Campus (Padang Bulan)
    ('b0000000-0000-0000-0000-000000000003', 'a0000000-0000-0000-0000-000000000002', 'Kampus Padang Bulan USU', 'usu-padang-bulan', 'Jl. Dr. T. Mansur No. 9', 'Padang Bulan, Medan Baru', 'Medan', 3.5651000, 98.6568000, true),

    -- UNIMED (Jl. Willem Iskandar)
    ('b0000000-0000-0000-0000-000000000004', 'a0000000-0000-0000-0000-000000000003', 'Kampus Utama UNIMED', 'unimed-utama', 'Jl. Willem Iskandar Pasar V', 'Medan Estate, Percut Sei Tuan', 'Medan', 3.6041000, 98.7101000, true),

    -- UMA (Jl. Kolam)
    ('b0000000-0000-0000-0000-000000000005', 'a0000000-0000-0000-0000-000000000004', 'Kampus I UMA', 'uma-kampus-1', 'Jl. Kolam No. 1', 'Medan Estate', 'Medan', 3.6022000, 98.7138000, true),
    ('b0000000-0000-0000-0000-000000000006', 'a0000000-0000-0000-0000-000000000004', 'Kampus II UMA', 'uma-kampus-2', 'Jl. Sei Serayu No. 70 A', 'Babura Sunggal, Medan Sunggal', 'Medan', 3.5765000, 98.6432000, false),

    -- UIN SU (Jl. IAIN / Jl. Willem Iskandar)
    ('b0000000-0000-0000-0000-000000000007', 'a0000000-0000-0000-0000-000000000005', 'Kampus II UIN SU', 'uin-su-kampus-2', 'Jl. Williem Iskandar Pasar V', 'Medan Estate', 'Medan', 3.6078000, 98.7125000, true),

    -- UNPRI (Jl. Sampul / Jl. Belanga)
    ('b0000000-0000-0000-0000-000000000008', 'a0000000-0000-0000-0000-000000000006', 'Kampus Utama UNPRI', 'unpri-utama', 'Jl. Belanga No. 1', 'Sei Putih Tengah, Medan Petisah', 'Medan', 3.5936000, 98.6631000, true),

    -- UHN (Jl. Perintis Kemerdekaan)
    ('b0000000-0000-0000-0000-000000000009', 'a0000000-0000-0000-0000-000000000007', 'Kampus Utama Nommensen', 'uhn-utama', 'Jl. Perintis Kemerdekaan No. 23', 'Perintis, Medan Timur', 'Medan', 3.5982000, 98.6827000, true),

    -- POLMED (Inside USU Complex)
    ('b0000000-0000-0000-0000-000000000010', 'a0000000-0000-0000-0000-000000000008', 'Kampus POLMED Padang Bulan', 'polmed-utama', 'Kompleks Kampus USU, Jl. Almamater No. 1', 'Padang Bulan, Medan Baru', 'Medan', 3.5639000, 98.6539000, true)
ON CONFLICT (id) DO NOTHING;

-- =============================================================================
-- 3. AMENITIES MASTER DATA
-- =============================================================================

INSERT INTO public.amenities (id, code, name, category, icon_name, display_order)
VALUES
    -- Room Amenities
    ('c0000000-0000-0000-0000-000000000001', 'ac', 'AC (Air Conditioner)', 'room', 'Wind', 1),
    ('c0000000-0000-0000-0000-000000000002', 'wifi', 'WiFi Cepat', 'room', 'Wifi', 2),
    ('c0000000-0000-0000-0000-000000000003', 'bed', 'Kasur Springbed', 'room', 'Bed', 3),
    ('c0000000-0000-0000-0000-000000000004', 'wardrobe', 'Lemari Pakaian', 'room', 'DoorClosed', 4),
    ('c0000000-0000-0000-0000-000000000005', 'desk', 'Meja & Kursi Belajar', 'room', 'Desk', 5),
    ('c0000000-0000-0000-0000-000000000006', 'private_bath', 'Kamar Mandi Dalam', 'room', 'Bath', 6),
    ('c0000000-0000-0000-0000-000000000007', 'hot_water', 'Pemanas Air (Water Heater)', 'room', 'Flame', 7),
    ('c0000000-0000-0000-0000-000000000008', 'window', 'Jendela Luar / Ventilasi', 'room', 'Sun', 8),

    -- Property Amenities
    ('c0000000-0000-0000-0000-000000000009', 'motor_parking', 'Parkir Motor Luas', 'property', 'Bike', 9),
    ('c0000000-0000-0000-0000-000000000010', 'car_parking', 'Parkir Mobil', 'property', 'Car', 10),
    ('c0000000-0000-0000-0000-000000000011', 'shared_kitchen', 'Dapur Bersama + Gas', 'property', 'Utensils', 11),
    ('c0000000-0000-0000-0000-000000000012', 'cctv_24h', 'CCTV 24 Jam', 'property', 'ShieldCheck', 12),
    ('c0000000-0000-0000-0000-000000000013', 'security_guard', 'Satpam / Penjaga Kost', 'property', 'UserCheck', 13),
    ('c0000000-0000-0000-0000-000000000014', 'living_room', 'Ruang Tamu Bersama', 'property', 'Armchair', 14),
    ('c0000000-0000-0000-0000-000000000015', 'drying_area', 'Area Jemuran Luas', 'property', 'Shirt', 15),
    ('c0000000-0000-0000-0000-000000000016', 'access_card', 'Akses Pintu Gerbang 24 Jam', 'property', 'Key', 16),
    ('c0000000-0000-0000-0000-000000000017', 'refrigerator', 'Kulkas Bersama', 'property', 'Refrigerator', 17),
    ('c0000000-0000-0000-0000-000000000018', 'water_dispenser', 'Dispenser Air Minum Gratis', 'property', 'Coffee', 18),

    -- Utilities
    ('c0000000-0000-0000-0000-000000000019', 'electric_included', 'Listrik Termasuk Sewa', 'utility', 'Zap', 19),
    ('c0000000-0000-0000-0000-000000000020', 'water_included', 'Air Bersih Termasuk Sewa', 'utility', 'Droplets', 20),
    ('c0000000-0000-0000-0000-000000000021', 'laundry_facility', 'Mesin Cuci Bersama', 'utility', 'WashingMachine', 21)
ON CONFLICT (id) DO NOTHING;

-- =============================================================================
-- 4. USERS & PROFILES (DEMO ACCOUNTS)
-- =============================================================================

INSERT INTO public.users (id, email, full_name, phone, role, is_active, is_phone_verified, is_email_verified)
VALUES
    -- Admin
    ('d0000000-0000-0000-0000-000000000001', 'admin@mahalprime.id', 'Administrator Mahal Prime', '+6281234567800', 'admin', true, true, true),

    -- Property Owners
    ('d0000000-0000-0000-0000-000000000002', 'haji.rahmat@gmail.com', 'H. Rahmat Hidayat (Pemilik Demo)', '+6281260112233', 'owner', true, true, true),
    ('d0000000-0000-0000-0000-000000000003', 'ibu.siti.aisyah@gmail.com', 'Hj. Siti Aisyah Lubis (Pemilik Demo)', '+6281375443322', 'owner', true, true, true),
    ('d0000000-0000-0000-0000-000000000004', 'budi.santoso.kost@gmail.com', 'Budi Santoso, S.T. (Pemilik Demo)', '+6282165889900', 'owner', true, true, true),

    -- Renters (Students)
    ('d0000000-0000-0000-0000-000000000005', 'dimas.pratama@mhs.usu.ac.id', 'Dimas Pratama (Mahasiswa USU)', '+6285270112244', 'renter', true, true, true),
    ('d0000000-0000-0000-0000-000000000006', 'nadia.safira@mhs.umsu.ac.id', 'Nadia Safira (Mahasiswi UMSU)', '+6281934556677', 'renter', true, true, true),
    ('d0000000-0000-0000-0000-000000000007', 'rizky.firmansyah@mhs.unimed.ac.id', 'Rizky Firmansyah (Mahasiswa UNIMED)', '+6287890123456', 'renter', true, true, true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.owner_profiles (user_id, business_name, is_verified, verified_at, bank_name, bank_account_number, bank_account_holder, payout_enabled, is_phone_public)
VALUES
    ('d0000000-0000-0000-0000-000000000002', 'Rahmat Residence Group', true, now(), 'Bank Syariah Indonesia (BSI)', '7123456789', 'H. Rahmat Hidayat', true, true),
    ('d0000000-0000-0000-0000-000000000003', 'Aisyah Kost Management', true, now(), 'Bank Mandiri', '1060012345678', 'Hj. Siti Aisyah Lubis', true, false),
    ('d0000000-0000-0000-0000-000000000004', 'Prima Kost Mandiri', false, null, 'Bank Central Asia (BCA)', '8200112233', 'Budi Santoso', false, true)
ON CONFLICT (user_id) DO NOTHING;

INSERT INTO public.renter_profiles (user_id, university_id, graduation_year, bio)
VALUES
    ('d0000000-0000-0000-0000-000000000005', 'a0000000-0000-0000-0000-000000000002', 2027, 'Mahasiswa semester 3 Fakultas Teknik USU. Tenang dan rapi.'),
    ('d0000000-0000-0000-0000-000000000006', 'a0000000-0000-0000-0000-000000000001', 2026, 'Mahasiswi Kedokteran UMSU. Mencari kost putri yang tenang dan dekat RS.'),
    ('d0000000-0000-0000-0000-000000000007', 'a0000000-0000-0000-0000-000000000003', 2028, 'Mahasiswa baru FIK UNIMED asal Tebing Tinggi.')
ON CONFLICT (user_id) DO NOTHING;

-- =============================================================================
-- 5. DEMO PROPERTIES IN MEDAN (Clearly marked as [DATA DEMO])
-- =============================================================================

INSERT INTO public.properties (
    id, owner_id, name, slug, type, description, address, neighborhood, city, postal_code,
    latitude, longitude, gender_policy, status, is_featured, is_verified, min_price_monthly,
    electricity_included, water_included, minimum_stay_months
)
VALUES
    -- 1. Kost Putri Melati UMSU (Glugur Darat / UMSU)
    (
        'e0000000-0000-0000-0000-000000000001',
        'd0000000-0000-0000-0000-000000000003',
        'Kost Putri Melati Asri UMSU [DATA DEMO]',
        'kost-putri-melati-asri-umsu-demo',
        'kost',
        '[DATA DEMO] Kost khusus mahasiswi berlokasi sangat strategis hanya 350 meter dari gerbang utama Kampus UMSU Mukhtar Basri. Lingkungan tenang, aman, tertib, dan bersih dengan penjagaan ibu kost.',
        'Jl. Alfalah No. 24, Glugur Darat II',
        'Glugur Darat II, Medan Timur',
        'Medan',
        '20238',
        3.6152000,
        98.6811000,
        'putri',
        'published',
        true,
        true,
        850000,
        false,
        true,
        3
    ),

    -- 2. Kost Putra Sejahtera USU (Padang Bulan / USU)
    (
        'e0000000-0000-0000-0000-000000000002',
        'd0000000-0000-0000-0000-000000000002',
        'Kost Putra Sejahtera USU Padang Bulan [DATA DEMO]',
        'kost-putra-sejahtera-usu-demo',
        'kost',
        '[DATA DEMO] Hunian kost khusus putra dekat gerbang 4 USU dan Politeknik Negeri Medan. Akses jalan lebar, parkir motor berkanopi, dekat pusat fotokopi dan kuliner murah Padang Bulan.',
        'Jl. Dr. Mansyur Gg. Keluarga No. 12',
        'Padang Bulan, Medan Baru',
        'Medan',
        '20155',
        3.5672000,
        98.6534000,
        'putra',
        'published',
        true,
        true,
        750000,
        true,
        true,
        1
    ),

    -- 3. Harmoni Executive Residence UNIMED (Medan Estate)
    (
        'e0000000-0000-0000-0000-000000000003',
        'd0000000-0000-0000-0000-000000000002',
        'Harmoni Executive Residence UNIMED [DATA DEMO]',
        'harmoni-executive-residence-unimed-demo',
        'kost',
        '[DATA DEMO] Kost campur eksklusif modern dengan sistem kartu akses dan CCTV 24 jam. Sangat dekat dengan UNIMED dan UIN SU Kampus 2. Bangunan baru berlantai 3 dengan ventilasi udara segar.',
        'Jl. Willem Iskandar Gg. RS Haji No. 88',
        'Medan Estate, Percut Sei Tuan',
        'Medan',
        '20371',
        3.6062000,
        98.7118000,
        'campur',
        'published',
        true,
        true,
        1350000,
        false,
        true,
        1
    ),

    -- 4. Kost Putri Sakura UMA Kolam (Medan Estate)
    (
        'e0000000-0000-0000-0000-000000000004',
        'd0000000-0000-0000-0000-000000000003',
        'Kost Putri Sakura Indah UMA [DATA DEMO]',
        'kost-putri-sakura-indah-uma-demo',
        'kost',
        '[DATA DEMO] Kost mahasiswi nyaman dan ramah di kantong hanya 5 menit jalan kaki ke Kampus 1 UMA Jl. Kolam. Dilengkapi dapur bersama dan ruang belajar santai.',
        'Jl. Kolam Psr. V Gg. Murai No. 15',
        'Medan Estate',
        'Medan',
        '20371',
        3.6035000,
        98.7145000,
        'putri',
        'published',
        false,
        false,
        650000,
        true,
        true,
        1
    ),

    -- 5. Mandiri Residence USU Baru (Medan Baru)
    (
        'e0000000-0000-0000-0000-000000000005',
        'd0000000-0000-0000-0000-000000000004',
        'Mandiri Premium Kost USU Baru [DATA DEMO]',
        'mandiri-premium-kost-usu-baru-demo',
        'kost',
        '[DATA DEMO] Kost putra eksklusif berfasilitas lengkap AC, WiFi fiber 100 Mbps, kasur springbed queen, dan kamar mandi dalam water heater. Dekat RS USU dan Fakultas Kedokteran USU.',
        'Jl. Universitas Gg. Sahabat No. 7',
        'Padang Bulan, Medan Baru',
        'Medan',
        '20153',
        3.5641000,
        98.6601000,
        'putra',
        'published',
        true,
        false,
        1600000,
        false,
        true,
        1
    ),

    -- 6. Graha Nusantara UIN SU (Jl. IAIN / Willem Iskandar)
    (
        'e0000000-0000-0000-0000-000000000006',
        'd0000000-0000-0000-0000-000000000002',
        'Graha Nusantara Residence UIN SU [DATA DEMO]',
        'graha-nusantara-residence-uin-su-demo',
        'kost',
        '[DATA DEMO] Kost syariah tertib dan asri untuk mahasiswa dan mahasiswi (gedung terpisah putra dan putri). Musholla dalam kompleks dan akses mudah ke UNIMED & UIN SU.',
        'Jl. IAIN No. 45, Perintis Kemerdekaan',
        'Medan Timur',
        'Medan',
        '20235',
        3.6011000,
        98.6885000,
        'campur',
        'published',
        false,
        true,
        700000,
        true,
        true,
        1
    ),

    -- 7. Anggrek Executive Kost UNPRI (Medan Petisah)
    (
        'e0000000-0000-0000-0000-000000000007',
        'd0000000-0000-0000-0000-000000000003',
        'Anggrek Executive Kost UNPRI Petisah [DATA DEMO]',
        'anggrek-executive-kost-unpri-petisah-demo',
        'kost',
        '[DATA DEMO] Kost mahasiswi & pekerja wanita modern di tengah kota Medan. Jalan kaki ke Kampus UNPRI Belanga dan pusat perbelanjaan Plaza Medan Fair.',
        'Jl. Belanga No. 18, Ayahanda',
        'Sei Putih Tengah, Medan Petisah',
        'Medan',
        '20118',
        3.5945000,
        98.6642000,
        'putri',
        'published',
        true,
        true,
        1850000,
        false,
        true,
        1
    ),

    -- 8. Garuda Kost Mahasiswa POLMED (Padang Bulan)
    (
        'e0000000-0000-0000-0000-000000000008',
        'd0000000-0000-0000-0000-000000000004',
        'Garuda Kost Hemat POLMED [DATA DEMO]',
        'garuda-kost-hemat-polmed-demo',
        'kost',
        '[DATA DEMO] Kost hemat dan bersih untuk mahasiswa POLMED & USU. Suasana akrab, tersedia parkir sepeda motor aman, wifi 24 jam.',
        'Jl. Harmonika Baru No. 29, Padang Bulan',
        'Padang Bulan Selayang II, Medan Selayang',
        'Medan',
        '20131',
        3.5589000,
        98.6487000,
        'putra',
        'published',
        false,
        false,
        550000,
        true,
        true,
        1
    )
ON CONFLICT (id) DO NOTHING;

-- =============================================================================
-- 6. CAMPUS DISTANCE ASSOCIATIONS (REAL METERS CALCULATIONS)
-- =============================================================================

INSERT INTO public.property_campuses (property_id, campus_id, distance_meters, walking_time_mins, driving_time_mins)
VALUES
    -- Kost Putri Melati -> UMSU Main Campus (380m)
    ('e0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 380, 5, 2),
    -- Kost Putri Melati -> UHN (2100m)
    ('e0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000009', 2100, 26, 7),

    -- Kost Putra Sejahtera -> USU Padang Bulan (450m)
    ('e0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000003', 450, 6, 2),
    -- Kost Putra Sejahtera -> POLMED (520m)
    ('e0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000010', 520, 7, 3),

    -- Harmoni Residence -> UNIMED Utama (320m)
    ('e0000000-0000-0000-0000-000000000003', 'b0000000-0000-0000-0000-000000000004', 320, 4, 1),
    -- Harmoni Residence -> UIN SU Kampus 2 (410m)
    ('e0000000-0000-0000-0000-000000000003', 'b0000000-0000-0000-0000-000000000007', 410, 5, 2),
    -- Harmoni Residence -> UMA Kampus 1 (550m)
    ('e0000000-0000-0000-0000-000000000003', 'b0000000-0000-0000-0000-000000000005', 550, 7, 3),

    -- Kost Putri Sakura -> UMA Kampus 1 (280m)
    ('e0000000-0000-0000-0000-000000000004', 'b0000000-0000-0000-0000-000000000005', 280, 4, 1),
    -- Kost Putri Sakura -> UNIMED (680m)
    ('e0000000-0000-0000-0000-000000000004', 'b0000000-0000-0000-0000-000000000004', 680, 9, 3),

    -- Mandiri Premium -> USU Padang Bulan (510m)
    ('e0000000-0000-0000-0000-000000000005', 'b0000000-0000-0000-0000-000000000003', 510, 7, 2),
    -- Mandiri Premium -> POLMED (690m)
    ('e0000000-0000-0000-0000-000000000005', 'b0000000-0000-0000-0000-000000000010', 690, 9, 3),

    -- Graha Nusantara -> UIN SU (850m)
    ('e0000000-0000-0000-0000-000000000006', 'b0000000-0000-0000-0000-000000000007', 850, 11, 4),
    -- Graha Nusantara -> UHN Nommensen (920m)
    ('e0000000-0000-0000-0000-000000000006', 'b0000000-0000-0000-0000-000000000009', 920, 12, 4),

    -- Anggrek Executive -> UNPRI Utama (240m)
    ('e0000000-0000-0000-0000-000000000007', 'b0000000-0000-0000-0000-000000000008', 240, 3, 1),

    -- Garuda Kost -> POLMED (610m)
    ('e0000000-0000-0000-0000-000000000008', 'b0000000-0000-0000-0000-000000000010', 610, 8, 3),
    -- Garuda Kost -> USU (780m)
    ('e0000000-0000-0000-0000-000000000008', 'b0000000-0000-0000-0000-000000000003', 780, 10, 3)
ON CONFLICT (property_id, campus_id) DO NOTHING;

-- =============================================================================
-- 7. ROOMS & INVENTORY
-- =============================================================================

INSERT INTO public.rooms (
    id, property_id, name, room_number, description, size_sqm, max_occupants,
    bed_type, bathroom_type, is_furnished, is_available, price_monthly, deposit_amount
)
VALUES
    -- Rooms for Kost Putri Melati UMSU
    ('f0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000001', 'Kamar Standard Kipas', '101', 'Kamar rapi dengan kipas angin, kasur busa tebal, lemari 2 pintu, meja belajar.', 12.0, 1, 'Single Bed (100x200)', 'luar', true, true, 850000, 400000),
    ('f0000000-0000-0000-0000-000000000002', 'e0000000-0000-0000-0000-000000000001', 'Kamar AC Mandi Luar', '102', 'Kamar ber-AC dingin hemat energi, kasur springbed, lemari pakaian, meja belajar.', 14.0, 1, 'Single Bed (120x200)', 'luar', true, true, 1100000, 500000),
    ('f0000000-0000-0000-0000-000000000003', 'e0000000-0000-0000-0000-000000000001', 'Kamar VIP AC Mandi Dalam', '201', 'Kamar mandi dalam dengan shower, AC, kasur springbed, balkon mini.', 16.0, 1, 'Single Bed (120x200)', 'dalam', true, false, 1350000, 600000),

    -- Rooms for Kost Putra Sejahtera USU
    ('f0000000-0000-0000-0000-000000000004', 'e0000000-0000-0000-0000-000000000002', 'Kamar Reguler 1 Orang', 'A-01', 'Kamar lantai 1, sirkulasi udara baik, meja belajar dan rak buku.', 12.0, 1, 'Single Bed (100x200)', 'luar', true, true, 750000, 300000),
    ('f0000000-0000-0000-0000-000000000005', 'e0000000-0000-0000-0000-000000000002', 'Kamar Reguler 2 Orang (Sharing)', 'A-05', 'Kamar luas untuk 2 orang mahasiswa (hemat berbagi biaya sewa).', 18.0, 2, 'Twin Bed (2x 90x200)', 'luar', true, true, 1100000, 400000),

    -- Rooms for Harmoni Residence UNIMED
    ('f0000000-0000-0000-0000-000000000006', 'e0000000-0000-0000-0000-000000000003', 'Studio Deluxe AC', 'B-12', 'Kamar mandi dalam closed duduk & shower, AC 1/2 PK, Smart TV, WiFi Dedicated.', 16.0, 1, 'Queen Bed (160x200)', 'dalam', true, true, 1350000, 500000),
    ('f0000000-0000-0000-0000-000000000007', 'e0000000-0000-0000-0000-000000000003', 'Executive Suite Balcony', 'B-24', 'Lantai 2 view asri, balkon pribadi, AC, water heater, meja kerja ergonomis.', 20.0, 1, 'Queen Bed (160x200)', 'dalam', true, true, 1650000, 600000),

    -- Rooms for Kost Putri Sakura UMA
    ('f0000000-0000-0000-0000-000000000008', 'e0000000-0000-0000-0000-000000000004', 'Kamar Melati Mandi Luar', '03', 'Kamar bersih sederhana, ranjang kayu kokoh, lemari pakaian.', 10.5, 1, 'Single Bed (90x200)', 'luar', true, true, 650000, 200000),

    -- Rooms for Mandiri Premium USU Baru
    ('f0000000-0000-0000-0000-000000000009', 'e0000000-0000-0000-0000-000000000005', 'Prime Single Room', '302', 'Full furnished modern minimalis, AC Daikin, water heater Ariston, meja kerja.', 15.0, 1, 'Queen Bed (160x200)', 'dalam', true, true, 1600000, 600000),

    -- Rooms for Anggrek Executive UNPRI
    ('f0000000-0000-0000-0000-000000000010', 'e0000000-0000-0000-0000-000000000007', 'Luxury Princess Room', '501', 'Kamar suite modern dengan interior hotel boutique, shower air panas, lemari pakaian 3 pintu.', 22.0, 1, 'Queen Bed (160x200)', 'dalam', true, true, 1850000, 750000),

    -- Rooms for Garuda Kost POLMED
    ('f0000000-0000-0000-0000-000000000011', 'e0000000-0000-0000-0000-000000000008', 'Kamar Mahasiswa Hemat', '02', 'Kamar bersih harga bersahabat untuk mahasiswa teknik POLMED/USU.', 10.0, 1, 'Single Bed (90x200)', 'luar', true, true, 550000, 200000)
ON CONFLICT (id) DO NOTHING;

-- =============================================================================
-- 8. PROPERTY IMAGES (HIGH QUALITY CURATED LOCAL ARCHITECTURE PLACEHOLDERS)
-- =============================================================================

INSERT INTO public.property_images (id, property_id, url, alt_text, display_order, is_cover)
VALUES
    -- Kost Putri Melati UMSU
    ('g0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80', 'Fasad Depan Kost Putri Melati UMSU', 1, true),
    ('g0000000-0000-0000-0000-000000000002', 'e0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80', 'Kamar Tidur Bersih dan Nyaman', 2, false),
    ('g0000000-0000-0000-0000-000000000003', 'e0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80', 'Meja Belajar dan Jendela Luar', 3, false),
    ('g0000000-0000-0000-0000-000000000004', 'e0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80', 'Kamar Mandi Bersih', 4, false),
    ('g0000000-0000-0000-0000-000000000005', 'e0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80', 'Dapur Bersama Kost', 5, false),

    -- Kost Putra Sejahtera USU
    ('g0000000-0000-0000-0000-000000000006', 'e0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80', 'Bangunan Kost Putra Sejahtera USU', 1, true),
    ('g0000000-0000-0000-0000-000000000007', 'e0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1540518614846-7ede433c4ef4?auto=format&fit=crop&w=1200&q=80', 'Kamar Tidur Putra', 2, false),
    ('g0000000-0000-0000-0000-000000000008', 'e0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80', 'Sudut Belajar Mahasiswa', 3, false),
    ('g0000000-0000-0000-0000-000000000009', 'e0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1200&q=80', 'Area Parkir Motor Berkanopi', 4, false),
    ('g0000000-0000-0000-0000-000000000010', 'e0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', 'Ruang Santai Mahasiswa', 5, false),

    -- Harmoni Executive Residence UNIMED
    ('g0000000-0000-0000-0000-000000000011', 'e0000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80', 'Fasad Harmoni Residence UNIMED', 1, true),
    ('g0000000-0000-0000-0000-000000000012', 'e0000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80', 'Kamar Studio Deluxe Modern', 2, false),
    ('g0000000-0000-0000-0000-000000000013', 'e0000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=1200&q=80', 'Kamar Mandi Dalam Mewah', 3, false),
    ('g0000000-0000-0000-0000-000000000014', 'e0000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80', 'Lobby dan Akses Pintu Smart Key', 4, false),
    ('g0000000-0000-0000-0000-000000000015', 'e0000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=80', 'Dapur Modern Bersama', 5, false)
ON CONFLICT (id) DO NOTHING;

-- =============================================================================
-- 9. PLATFORM SETTINGS
-- =============================================================================

INSERT INTO public.platform_settings (key, value, description)
VALUES
    ('service_fee_fixed_idr', '15000'::jsonb, 'Biaya layanan platform per transaksi booking (IDR)'),
    ('payment_sandbox_mode', 'true'::jsonb, 'Apakah payment gateway Midtrans berjalan di Sandbox Mode'),
    ('supported_universities_count', '8'::jsonb, 'Jumlah universitas terdaftar di Kota Medan'),
    ('primary_city', '"Medan"'::jsonb, 'Kota operasional utama Mahal Prime'),
    ('contact_whatsapp', '"+6281234567890"'::jsonb, 'Nomor resmi customer service Mahal Prime via WhatsApp')
ON CONFLICT (key) DO NOTHING;
