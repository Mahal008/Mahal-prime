// =============================================================================
// MAHAL PRIME — DATA SERVICE & DEMO REPOSITORY
// Realistic accommodation data for Medan, North Sumatra, Indonesia
// =============================================================================

export interface UniversityItem {
  id: string;
  shortName: string;
  name: string;
  slug: string;
  campusCount: number;
  latitude: number;
  longitude: number;
  address: string;
  image: string;
}

export interface RoomItem {
  id: string;
  propertyId: string;
  name: string;
  roomNumber: string;
  sizeSqm: number;
  bedType: string;
  bathroomType: 'dalam' | 'luar';
  isFurnished: boolean;
  isAvailable: boolean;
  priceMonthly: number;
  depositAmount: number;
  facilities: string[];
  images: string[];
}

export interface PropertyItem {
  id: string;
  name: string;
  slug: string;
  type: 'kost' | 'apartemen' | 'kontrakan' | 'rumah';
  description: string;
  address: string;
  neighborhood: string;
  city: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  genderPolicy: 'putra' | 'putri' | 'campur';
  status: 'published' | 'draft' | 'pending_review';
  isFeatured: boolean;
  isVerified: boolean;
  minPriceMonthly: number;
  electricityIncluded: boolean;
  waterIncluded: boolean;
  minimumStayMonths: number;
  houseRules: string[];
  coverImage: string;
  images: string[];
  nearestCampus: {
    campusId: string;
    univId: string;
    shortName: string;
    fullName: string;
    distanceMeters: number;
    walkingMins: number;
  };
  owner: {
    id: string;
    name: string;
    phone: string;
    isVerified: boolean;
    isPhonePublic: boolean;
  };
  rooms: RoomItem[];
  facilities: string[];
}

export const UNIVERSITIES: UniversityItem[] = [
  {
    id: 'umsu',
    shortName: 'UMSU',
    name: 'Universitas Muhammadiyah Sumatera Utara',
    slug: 'umsu',
    campusCount: 2,
    latitude: 3.6125,
    longitude: 98.6791,
    address: 'Jl. Kapten Mukhtar Basri No. 3, Medan Timur',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'usu',
    shortName: 'USU',
    name: 'Universitas Sumatera Utara',
    slug: 'usu',
    campusCount: 1,
    latitude: 3.5651,
    longitude: 98.6568,
    address: 'Jl. Dr. T. Mansur No. 9, Padang Bulan, Medan Baru',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'unimed',
    shortName: 'UNIMED',
    name: 'Universitas Negeri Medan',
    slug: 'unimed',
    campusCount: 1,
    latitude: 3.6041,
    longitude: 98.7101,
    address: 'Jl. Willem Iskandar Pasar V, Medan Estate',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'uma',
    shortName: 'UMA',
    name: 'Universitas Medan Area',
    slug: 'uma',
    campusCount: 2,
    latitude: 3.6022,
    longitude: 98.7138,
    address: 'Jl. Kolam No. 1, Medan Estate',
    image: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'uin-su',
    shortName: 'UIN SU',
    name: 'Universitas Islam Negeri Sumatera Utara',
    slug: 'uin-su',
    campusCount: 2,
    latitude: 3.6078,
    longitude: 98.7125,
    address: 'Jl. Williem Iskandar Pasar V, Medan Estate',
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'unpri',
    shortName: 'UNPRI',
    name: 'Universitas Prima Indonesia',
    slug: 'unpri',
    campusCount: 1,
    latitude: 3.5936,
    longitude: 98.6631,
    address: 'Jl. Belanga No. 1, Sei Putih Tengah, Medan Petisah',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'uhn',
    shortName: 'UHN',
    name: 'Universitas HKBP Nommensen',
    slug: 'uhn',
    campusCount: 1,
    latitude: 3.5982,
    longitude: 98.6827,
    address: 'Jl. Perintis Kemerdekaan No. 23, Medan Timur',
    image: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'polmed',
    shortName: 'POLMED',
    name: 'Politeknik Negeri Medan',
    slug: 'polmed',
    campusCount: 1,
    latitude: 3.5639,
    longitude: 98.6539,
    address: 'Kompleks Kampus USU, Jl. Almamater No. 1, Medan Baru',
    image: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80',
  },
];

export const DEMO_PROPERTIES: PropertyItem[] = [
  {
    id: 'prop-1',
    name: 'Kost Putri Melati Asri UMSU [DATA DEMO]',
    slug: 'kost-putri-melati-asri-umsu-demo',
    type: 'kost',
    description:
      '[DATA DEMO] Kost khusus mahasiswi berlokasi sangat strategis hanya 380 meter dari gerbang utama Kampus UMSU Mukhtar Basri. Suasana aman, tenang, dan bersih dengan penjagaan ibu kost. Dekat fotokopi, mini market, dan berbagai warung makan mahasiswa.',
    address: 'Jl. Alfalah No. 24, Glugur Darat II',
    neighborhood: 'Glugur Darat II, Medan Timur',
    city: 'Medan',
    postalCode: '20238',
    latitude: 3.6152,
    longitude: 98.6811,
    genderPolicy: 'putri',
    status: 'published',
    isFeatured: true,
    isVerified: true,
    minPriceMonthly: 850000,
    electricityIncluded: false,
    waterIncluded: true,
    minimumStayMonths: 3,
    houseRules: [
      'Khusus mahasiswi / wanita baik-baik',
      'Gerbang ditutup pukul 22:30 WIB',
      'Tamu pria dilarang masuk ke kamar (hanya di ruang tamu)',
      'Dilarang merokok dan membawa hewan peliharaan',
      'Menjaga kebersihan dan ketertiban bersama',
    ],
    coverImage:
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    ],
    nearestCampus: {
      campusId: 'umsu-utama',
      univId: 'umsu',
      shortName: 'UMSU',
      fullName: 'Universitas Muhammadiyah Sumatera Utara',
      distanceMeters: 380,
      walkingMins: 5,
    },
    owner: {
      id: 'owner-1',
      name: 'Hj. Siti Aisyah Lubis',
      phone: '+6281375443322',
      isVerified: true,
      isPhonePublic: false,
    },
    facilities: ['WiFi Cepat', 'Parkir Motor', 'Dapur Bersama', 'CCTV 24 Jam', 'Ruang Tamu'],
    rooms: [
      {
        id: 'room-101',
        propertyId: 'prop-1',
        name: 'Kamar Standard Kipas',
        roomNumber: '101',
        sizeSqm: 12,
        bedType: 'Single Bed (100x200)',
        bathroomType: 'luar',
        isFurnished: true,
        isAvailable: true,
        priceMonthly: 850000,
        depositAmount: 400000,
        facilities: ['Kipas Angin', 'Kasur Busa Tebal', 'Lemari 2 Pintu', 'Meja Belajar'],
        images: ['https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80'],
      },
      {
        id: 'room-102',
        propertyId: 'prop-1',
        name: 'Kamar AC Mandi Luar',
        roomNumber: '102',
        sizeSqm: 14,
        bedType: 'Single Bed (120x200)',
        bathroomType: 'luar',
        isFurnished: true,
        isAvailable: true,
        priceMonthly: 1100000,
        depositAmount: 500000,
        facilities: ['AC Dingin', 'Kasur Springbed', 'Lemari Pakaian', 'Meja & Kursi Belajar'],
        images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80'],
      },
      {
        id: 'room-201',
        propertyId: 'prop-1',
        name: 'Kamar VIP AC Mandi Dalam',
        roomNumber: '201',
        sizeSqm: 16,
        bedType: 'Single Bed (120x200)',
        bathroomType: 'dalam',
        isFurnished: true,
        isAvailable: false,
        priceMonthly: 1350000,
        depositAmount: 600000,
        facilities: ['Kamar Mandi Dalam', 'AC', 'Springbed', 'Balkon Mini'],
        images: ['https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'],
      },
    ],
  },
  {
    id: 'prop-2',
    name: 'Kost Putra Sejahtera USU Padang Bulan [DATA DEMO]',
    slug: 'kost-putra-sejahtera-usu-demo',
    type: 'kost',
    description:
      '[DATA DEMO] Hunian kost khusus putra dekat gerbang 4 USU dan Politeknik Negeri Medan. Akses jalan lebar, parkir motor berkanopi, dekat pusat fotokopi dan kuliner murah Padang Bulan.',
    address: 'Jl. Dr. Mansyur Gg. Keluarga No. 12',
    neighborhood: 'Padang Bulan, Medan Baru',
    city: 'Medan',
    postalCode: '20155',
    latitude: 3.5672,
    longitude: 98.6534,
    genderPolicy: 'putra',
    status: 'published',
    isFeatured: true,
    isVerified: true,
    minPriceMonthly: 750000,
    electricityIncluded: true,
    waterIncluded: true,
    minimumStayMonths: 1,
    houseRules: [
      'Khusus mahasiswa / pria baik-baik',
      'Bebas jam malam dengan kunci gerbang masing-masing',
      'Dilarang membawa minuman keras atau narkoba',
      'Menjaga ketenangan saat jam istirahat malam',
    ],
    coverImage:
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7ede433c4ef4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    ],
    nearestCampus: {
      campusId: 'usu-padang-bulan',
      univId: 'usu',
      shortName: 'USU',
      fullName: 'Universitas Sumatera Utara',
      distanceMeters: 450,
      walkingMins: 6,
    },
    owner: {
      id: 'owner-2',
      name: 'H. Rahmat Hidayat',
      phone: '+6281260112233',
      isVerified: true,
      isPhonePublic: true,
    },
    facilities: ['Listrik Termasuk', 'Air Bersih', 'WiFi Bebas', 'Parkir Motor Luas', 'Dapur'],
    rooms: [
      {
        id: 'room-201',
        propertyId: 'prop-2',
        name: 'Kamar Reguler 1 Orang',
        roomNumber: 'A-01',
        sizeSqm: 12,
        bedType: 'Single Bed (100x200)',
        bathroomType: 'luar',
        isFurnished: true,
        isAvailable: true,
        priceMonthly: 750000,
        depositAmount: 300000,
        facilities: ['Kasur Springbed', 'Meja Belajar', 'Lemari', 'Kipas Angin'],
        images: ['https://images.unsplash.com/photo-1540518614846-7ede433c4ef4?auto=format&fit=crop&w=800&q=80'],
      },
      {
        id: 'room-202',
        propertyId: 'prop-2',
        name: 'Kamar Reguler 2 Orang (Sharing)',
        roomNumber: 'A-05',
        sizeSqm: 18,
        bedType: 'Twin Bed (2x 90x200)',
        bathroomType: 'luar',
        isFurnished: true,
        isAvailable: true,
        priceMonthly: 1100000,
        depositAmount: 400000,
        facilities: ['2 Kasur Single', '2 Meja Belajar', '2 Lemari', 'Kipas Angin Gantung'],
        images: ['https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'],
      },
    ],
  },
  {
    id: 'prop-3',
    name: 'Harmoni Executive Residence UNIMED [DATA DEMO]',
    slug: 'harmoni-executive-residence-unimed-demo',
    type: 'kost',
    description:
      '[DATA DEMO] Kost campur eksklusif modern dengan sistem kartu akses dan CCTV 24 jam. Sangat dekat dengan UNIMED dan UIN SU Kampus 2. Bangunan baru berlantai 3 dengan ventilasi udara segar dan area belajar bersama.',
    address: 'Jl. Willem Iskandar Gg. RS Haji No. 88',
    neighborhood: 'Medan Estate, Percut Sei Tuan',
    city: 'Medan',
    postalCode: '20371',
    latitude: 3.6062,
    longitude: 98.7118,
    genderPolicy: 'campur',
    status: 'published',
    isFeatured: true,
    isVerified: true,
    minPriceMonthly: 1350000,
    electricityIncluded: false,
    waterIncluded: true,
    minimumStayMonths: 1,
    houseRules: [
      'Gedung dan koridor putra dan putri terpisah',
      'Akses pintu menggunakan fingerprint / smart card',
      'Dilarang merokok di dalam kamar ber-AC',
      'Pemberitahuan kepada satpam jika ada tamu menginap',
    ],
    coverImage:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=80',
    ],
    nearestCampus: {
      campusId: 'unimed-utama',
      univId: 'unimed',
      shortName: 'UNIMED',
      fullName: 'Universitas Negeri Medan',
      distanceMeters: 320,
      walkingMins: 4,
    },
    owner: {
      id: 'owner-2',
      name: 'H. Rahmat Hidayat',
      phone: '+6281260112233',
      isVerified: true,
      isPhonePublic: true,
    },
    facilities: ['AC Daikin', 'Kamar Mandi Dalam', 'Smart Card Access', 'Parkir Mobil & Motor', 'WiFi 100Mbps'],
    rooms: [
      {
        id: 'room-301',
        propertyId: 'prop-3',
        name: 'Studio Deluxe AC',
        roomNumber: 'B-12',
        sizeSqm: 16,
        bedType: 'Queen Bed (160x200)',
        bathroomType: 'dalam',
        isFurnished: true,
        isAvailable: true,
        priceMonthly: 1350000,
        depositAmount: 500000,
        facilities: ['AC', 'Kamar Mandi Dalam', 'Water Heater', 'Smart TV'],
        images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'],
      },
      {
        id: 'room-302',
        propertyId: 'prop-3',
        name: 'Executive Suite Balcony',
        roomNumber: 'B-24',
        sizeSqm: 20,
        bedType: 'Queen Bed (160x200)',
        bathroomType: 'dalam',
        isFurnished: true,
        isAvailable: true,
        priceMonthly: 1650000,
        depositAmount: 600000,
        facilities: ['Balkon Pribadi', 'Kulkas Mini', 'Meja Kerja Ergonomis', 'AC'],
        images: ['https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=800&q=80'],
      },
    ],
  },
  {
    id: 'prop-4',
    name: 'Kost Putri Sakura Indah UMA [DATA DEMO]',
    slug: 'kost-putri-sakura-indah-uma-demo',
    type: 'kost',
    description:
      '[DATA DEMO] Kost mahasiswi nyaman dan ramah di kantong hanya 280 meter (4 menit jalan kaki) ke Kampus 1 UMA Jl. Kolam. Suasana asri dan tenang.',
    address: 'Jl. Kolam Psr. V Gg. Murai No. 15',
    neighborhood: 'Medan Estate',
    city: 'Medan',
    postalCode: '20371',
    latitude: 3.6035,
    longitude: 98.7145,
    genderPolicy: 'putri',
    status: 'published',
    isFeatured: false,
    isVerified: false,
    minPriceMonthly: 650000,
    electricityIncluded: true,
    waterIncluded: true,
    minimumStayMonths: 1,
    houseRules: ['Khusus mahasiswi UMA / UNIMED', 'Pukul 22:00 gerbang dikunci demi keamanan'],
    coverImage:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    ],
    nearestCampus: {
      campusId: 'uma-kampus-1',
      univId: 'uma',
      shortName: 'UMA',
      fullName: 'Universitas Medan Area',
      distanceMeters: 280,
      walkingMins: 4,
    },
    owner: {
      id: 'owner-3',
      name: 'Ibu Ratna Dewi',
      phone: '+6281399887766',
      isVerified: false,
      isPhonePublic: true,
    },
    facilities: ['Listrik & Air Gratis', 'WiFi', 'Dapur Bersama', 'Jemuran Luas'],
    rooms: [
      {
        id: 'room-401',
        propertyId: 'prop-4',
        name: 'Kamar Melati Mandi Luar',
        roomNumber: '03',
        sizeSqm: 10.5,
        bedType: 'Single Bed (90x200)',
        bathroomType: 'luar',
        isFurnished: true,
        isAvailable: true,
        priceMonthly: 650000,
        depositAmount: 200000,
        facilities: ['Ranjang Kayu', 'Kasur Busa', 'Lemari', 'Kipas'],
        images: ['https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'],
      },
    ],
  },
  {
    id: 'prop-5',
    name: 'Mandiri Premium Kost USU Baru [DATA DEMO]',
    slug: 'mandiri-premium-kost-usu-baru-demo',
    type: 'kost',
    description:
      '[DATA DEMO] Kost putra eksklusif full furnished modern minimalis. Dilengkapi AC Daikin, water heater Ariston, meja kerja, dan kasur springbed queen size. Lokasi tenang di Medan Baru dekat RS USU.',
    address: 'Jl. Universitas Gg. Sahabat No. 7',
    neighborhood: 'Padang Bulan, Medan Baru',
    city: 'Medan',
    postalCode: '20153',
    latitude: 3.5641,
    longitude: 98.6601,
    genderPolicy: 'putra',
    status: 'published',
    isFeatured: true,
    isVerified: true,
    minPriceMonthly: 1600000,
    electricityIncluded: false,
    waterIncluded: true,
    minimumStayMonths: 1,
    houseRules: ['Khusus mahasiswa kedokteran & profesional muda', 'Ketertiban dan kebersihan terjaga'],
    coverImage:
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
    ],
    nearestCampus: {
      campusId: 'usu-padang-bulan',
      univId: 'usu',
      shortName: 'USU',
      fullName: 'Universitas Sumatera Utara',
      distanceMeters: 510,
      walkingMins: 7,
    },
    owner: {
      id: 'owner-4',
      name: 'Budi Santoso, S.T.',
      phone: '+6282165889900',
      isVerified: true,
      isPhonePublic: true,
    },
    facilities: ['AC Inverter', 'Water Heater', 'Kamar Mandi Dalam', 'Parkir Mobil', 'WiFi High Speed'],
    rooms: [
      {
        id: 'room-501',
        propertyId: 'prop-5',
        name: 'Prime Single Room',
        roomNumber: '302',
        sizeSqm: 15,
        bedType: 'Queen Bed (160x200)',
        bathroomType: 'dalam',
        isFurnished: true,
        isAvailable: true,
        priceMonthly: 1600000,
        depositAmount: 600000,
        facilities: ['AC', 'Water Heater', 'Meja Kerja Ergonomis', 'Kulkas'],
        images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'],
      },
    ],
  },
  {
    id: 'prop-6',
    name: 'Graha Nusantara Residence UIN SU [DATA DEMO]',
    slug: 'graha-nusantara-residence-uin-su-demo',
    type: 'kost',
    description:
      '[DATA DEMO] Kost syariah tertib dan asri untuk mahasiswa dan mahasiswi (gedung terpisah putra dan putri). Musholla dalam kompleks dan akses mudah ke UNIMED & UIN SU.',
    address: 'Jl. IAIN No. 45, Perintis Kemerdekaan',
    neighborhood: 'Medan Timur',
    city: 'Medan',
    postalCode: '20235',
    latitude: 3.6011,
    longitude: 98.6885,
    genderPolicy: 'campur',
    status: 'published',
    isFeatured: false,
    isVerified: true,
    minPriceMonthly: 700000,
    electricityIncluded: true,
    waterIncluded: true,
    minimumStayMonths: 1,
    houseRules: ['Aturan bernuansa Islami', 'Pintu pagar ditutup pukul 22:00 WIB'],
    coverImage:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'],
    nearestCampus: {
      campusId: 'uin-su-kampus-2',
      univId: 'uin-su',
      shortName: 'UIN SU',
      fullName: 'UIN Sumatera Utara',
      distanceMeters: 850,
      walkingMins: 11,
    },
    owner: {
      id: 'owner-2',
      name: 'H. Rahmat Hidayat',
      phone: '+6281260112233',
      isVerified: true,
      isPhonePublic: true,
    },
    facilities: ['Musholla', 'Parkir Motor Luas', 'WiFi', 'Dapur Bersama'],
    rooms: [
      {
        id: 'room-601',
        propertyId: 'prop-6',
        name: 'Kamar Syariah Standard',
        roomNumber: '12',
        sizeSqm: 11,
        bedType: 'Single Bed (100x200)',
        bathroomType: 'luar',
        isFurnished: true,
        isAvailable: true,
        priceMonthly: 700000,
        depositAmount: 300000,
        facilities: ['Kasur', 'Lemari', 'Meja', 'Kipas'],
        images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'],
      },
    ],
  },
  {
    id: 'prop-7',
    name: 'Anggrek Executive Kost UNPRI Petisah [DATA DEMO]',
    slug: 'anggrek-executive-kost-unpri-petisah-demo',
    type: 'kost',
    description:
      '[DATA DEMO] Kost mahasiswi & pekerja wanita modern di tengah kota Medan. Jalan kaki hanya 3 menit ke Kampus UNPRI Belanga dan Plaza Medan Fair.',
    address: 'Jl. Belanga No. 18, Ayahanda',
    neighborhood: 'Sei Putih Tengah, Medan Petisah',
    city: 'Medan',
    postalCode: '20118',
    latitude: 3.5945,
    longitude: 98.6642,
    genderPolicy: 'putri',
    status: 'published',
    isFeatured: true,
    isVerified: true,
    minPriceMonthly: 1850000,
    electricityIncluded: false,
    waterIncluded: true,
    minimumStayMonths: 1,
    houseRules: ['Khusus wanita', 'Akses kartu lift & kamar 24 jam'],
    coverImage:
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
    images: ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80'],
    nearestCampus: {
      campusId: 'unpri-utama',
      univId: 'unpri',
      shortName: 'UNPRI',
      fullName: 'Universitas Prima Indonesia',
      distanceMeters: 240,
      walkingMins: 3,
    },
    owner: {
      id: 'owner-1',
      name: 'Hj. Siti Aisyah Lubis',
      phone: '+6281375443322',
      isVerified: true,
      isPhonePublic: false,
    },
    facilities: ['Kamar Mandi Dalam', 'AC', 'Water Heater', 'Lift', 'Security 24 Jam', 'Parkir Mobil'],
    rooms: [
      {
        id: 'room-701',
        propertyId: 'prop-7',
        name: 'Luxury Princess Room',
        roomNumber: '501',
        sizeSqm: 22,
        bedType: 'Queen Bed (160x200)',
        bathroomType: 'dalam',
        isFurnished: true,
        isAvailable: true,
        priceMonthly: 1850000,
        depositAmount: 750000,
        facilities: ['AC Inverter', 'Water Heater', 'Lemari 3 Pintu', 'Meja Rias'],
        images: ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80'],
      },
    ],
  },
  {
    id: 'prop-8',
    name: 'Garuda Kost Hemat POLMED [DATA DEMO]',
    slug: 'garuda-kost-hemat-polmed-demo',
    type: 'kost',
    description:
      '[DATA DEMO] Kost hemat dan bersih untuk mahasiswa POLMED & USU. Suasana akrab, tersedia parkir sepeda motor aman, wifi 24 jam.',
    address: 'Jl. Harmonika Baru No. 29, Padang Bulan',
    neighborhood: 'Padang Bulan Selayang II, Medan Selayang',
    city: 'Medan',
    postalCode: '20131',
    latitude: 3.5589,
    longitude: 98.6487,
    genderPolicy: 'putra',
    status: 'published',
    isFeatured: false,
    isVerified: false,
    minPriceMonthly: 550000,
    electricityIncluded: true,
    waterIncluded: true,
    minimumStayMonths: 1,
    houseRules: ['Khusus mahasiswa putra', 'Saling menjaga kebersihan kamar mandi dan dapur'],
    coverImage:
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
    images: ['https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80'],
    nearestCampus: {
      campusId: 'polmed-utama',
      univId: 'polmed',
      shortName: 'POLMED',
      fullName: 'Politeknik Negeri Medan',
      distanceMeters: 610,
      walkingMins: 8,
    },
    owner: {
      id: 'owner-4',
      name: 'Budi Santoso, S.T.',
      phone: '+6282165889900',
      isVerified: true,
      isPhonePublic: true,
    },
    facilities: ['Listrik Gratis', 'WiFi', 'Parkir Motor Luas', 'Dapur Bersama'],
    rooms: [
      {
        id: 'room-801',
        propertyId: 'prop-8',
        name: 'Kamar Mahasiswa Hemat',
        roomNumber: '02',
        sizeSqm: 10,
        bedType: 'Single Bed (90x200)',
        bathroomType: 'luar',
        isFurnished: true,
        isAvailable: true,
        priceMonthly: 550000,
        depositAmount: 200000,
        facilities: ['Kasur', 'Lemari', 'Meja', 'Kipas'],
        images: ['https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80'],
      },
    ],
  },
];

// Helper functions for discovery & distance filtering
export function getProperties(params?: {
  univId?: string;
  query?: string;
  genderPolicy?: string;
  minPrice?: number;
  maxPrice?: number;
  bathroomType?: string;
  hasAC?: boolean;
  hasWiFi?: boolean;
  sortBy?: 'price_asc' | 'price_desc' | 'distance' | 'newest';
}): PropertyItem[] {
  let list = [...DEMO_PROPERTIES];

  if (params?.univId) {
    list = list.filter((p) => p.nearestCampus.univId === params.univId);
  }

  if (params?.query) {
    const q = params.query.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.neighborhood.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q)
    );
  }

  if (params?.genderPolicy && params.genderPolicy !== 'all') {
    list = list.filter((p) => p.genderPolicy === params.genderPolicy);
  }

  if (params?.minPrice && params.minPrice > 0) {
    list = list.filter((p) => p.minPriceMonthly >= params.minPrice!);
  }

  if (params?.maxPrice && params.maxPrice > 0) {
    list = list.filter((p) => p.minPriceMonthly <= params.maxPrice!);
  }

  if (params?.hasAC) {
    list = list.filter((p) => p.facilities.some((f) => f.includes('AC')));
  }

  if (params?.hasWiFi) {
    list = list.filter((p) => p.facilities.some((f) => f.includes('WiFi')));
  }

  if (params?.sortBy === 'price_asc') {
    list.sort((a, b) => a.minPriceMonthly - b.minPriceMonthly);
  } else if (params?.sortBy === 'price_desc') {
    list.sort((a, b) => b.minPriceMonthly - a.minPriceMonthly);
  } else if (params?.sortBy === 'distance') {
    list.sort((a, b) => a.nearestCampus.distanceMeters - b.nearestCampus.distanceMeters);
  }

  return list;
}

export function getPropertyBySlug(slug: string): PropertyItem | undefined {
  return DEMO_PROPERTIES.find((p) => p.slug === slug);
}
