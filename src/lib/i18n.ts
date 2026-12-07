// =============================================================================
// MAHAL PRIME — BILINGUAL TRANSLATION DICTIONARY (BAHASA INDONESIA & ENGLISH)
// =============================================================================

export type Language = 'id' | 'en';

export const translations = {
  id: {
    // Role Gate (Initial Welcome Screen)
    gateBadge: 'SELAMAT DATANG DI MAHAL PRIME',
    gateTitle: 'Pilih Tujuan Anda di Mahal Prime',
    gateSubtitle:
      'Marketplace akomodasi mahasiswa & kost berstandar dunia di Medan, Sumatera Utara. Silakan pilih peran Anda untuk memulai:',
    gateRenterTitle: 'Saya Mencari Kost',
    gateRenterDesc:
      'Untuk mahasiswa, perantau, dan pekerja yang ingin mencari kamar nyaman dekat kampus UMSU, USU, UNIMED, dan area Medan lainnya.',
    gateRenterBtn: 'Mulai Cari Kost Sekarang',
    gateOwnerTitle: 'Saya Pemilik Kost',
    gateOwnerDesc:
      'Untuk pemilik dan pengelola properti yang ingin memasang iklan kost, mengelola ketersediaan kamar, dan menerima penyewa.',
    gateOwnerBtn: 'Masuk ke Portal Pemilik Kost',
    gateFooterNote: 'Anda dapat mengubah pilihan peran atau bahasa kapan saja melalui menu di bagian atas halaman.',

    // Header & Navigation
    navHome: 'Beranda',
    navSearch: 'Cari Kost',
    navCampus: 'Dekat Kampus',
    navHowItWorks: 'Cara Kerja',
    navAbout: 'Tentang Kami',
    navHelp: 'Bantuan',
    btnLogin: 'Masuk',
    btnRegister: 'Daftar',
    btnPostAd: 'Pasang Iklan Kost',
    switchJourney: 'Ganti Mode Peran',
    searchingLogoText: 'Mahal Prime sedang mencari kost terbaik untuk Anda...',
    searchingSubText: 'Memverifikasi jarak kampus, harga, dan ketersediaan kamar...',

    // Hero Section
    heroBadge: 'Find Your Place. Feel at Home. — Medan, Sumatera Utara',
    heroTitle1: 'Temukan Kost Idealmu di',
    heroTitleHighlight: 'Medan',
    heroSubtitle:
      'Cari kamar nyaman dekat kampus, bandingkan fasilitas, lihat harga transparan, dan pesan tempat tinggalmu dengan lebih mudah.',
    journeyRenterBtn: 'Saya Mencari Kost (Mahasiswa / Perantau)',
    journeyOwnerBtn: 'Saya Pemilik Kost (Pasang Iklan)',
    highlightTransparent: 'Harga Transparan',
    highlightCampuses: 'Kampus Medan Terdaftar',
    highlightGps: 'Jarak Akurat GPS',
    highlightStudents: 'Khusus Mahasiswa & Perantau',

    // Search Bar
    searchUnivLabel: 'Pilih Universitas',
    searchAllUniv: 'Semua Area / Kampus',
    searchLocLabel: 'Lokasi / Area Medan',
    searchLocPlaceholder: 'Contoh: Padang Bulan, Glugur...',
    searchPriceLabel: 'Rentang Harga / Bln',
    searchBtn: 'Cari Kost',
    quickCampusLabel: 'Akses Cepat Kampus:',
    nearPrefix: 'Dekat',
    viewAllCampus: 'Lihat Semua Kampus',
    priceAll: 'Semua Harga',
    priceUnder750: '< Rp 750 Ribu',
    price750to1200: 'Rp 750 Ribu - 1,2 Juta',
    price1200to2000: 'Rp 1,2 Juta - 2 Juta',
    priceAbove2000: '> Rp 2 Juta',

    // Campus Section
    campusBadge: 'Eksplorasi Area Kampus',
    campusTitle: 'Kost Paling Strategis Dekat Kampusmu',
    campusSubtitle:
      'Tinggal lebih dekat, hemat ongkos transportasi, dan tidak perlu takut terlambat kuliah. Jelajahi pilihan akomodasi terverifikasi di sekitar universitas terkemuka di Kota Medan.',
    campusViewAll: 'Semua Kampus & Peta',
    campusLocationsCount: 'Lokasi Kampus',
    campusCardCta: 'Lihat Kost Dekat Sini',

    // Featured Section
    featuredBadge: 'Rekomendasi Terpopuler',
    featuredTitle: 'Pilihan Kost Nyaman di Kota Medan',
    featuredSubtitle:
      'Daftar kost dan kamar sewa dengan fasilitas lengkap, harga transparan tanpa markup, dan lokasi dekat jalan utama atau kampus.',
    tabAll: 'Semua Kost',
    tabPutri: 'Kost Putri',
    tabPutra: 'Kost Putra',
    tabCampur: 'Kost Campur',
    viewAllPropertiesPrefix: 'Jelajahi Semua',
    viewAllPropertiesSuffix: 'Kost di Medan',

    // Property Card
    badgePutri: 'Kost Putri',
    badgePutra: 'Kost Putra',
    badgeCampur: 'Kost Campur',
    badgeAvailable: 'Tersedia',
    badgeFull: 'Kamar Penuh',
    badgeVerified: 'Terverifikasi',
    toCampusPrefix: 'ke',
    moreFacilities: 'lainnya',
    startingFrom: 'Mulai dari',
    perMonth: '/ bulan',
    viewDetails: 'Lihat Detail',

    // How It Works
    howBadge: 'Panduan Sederhana',
    howTitle: 'Bagaimana Mahal Prime Bekerja?',
    howSubtitle:
      'Proses transparan dan mudah bagi mahasiswa perantau yang mencari hunian nyaman, serta pemilik kost yang ingin mengelola properti secara profesional.',
    howTabRenter: 'Untuk Pencari Kost (Mahasiswa)',
    howTabOwner: 'Untuk Pemilik Kost (Owner)',
    step1Label: 'Langkah 1',
    step2Label: 'Langkah 2',
    step3Label: 'Langkah 3',
    renterStep1Title: '1. Cari Sesuai Kampus',
    renterStep1Desc:
      'Pilih universitasmu (UMSU, USU, UNIMED, dll.), atur batas anggaran bulanan, dan filter fasilitas penting seperti AC, WiFi, atau kamar mandi dalam.',
    renterStep2Title: '2. Bandingkan & Kontak',
    renterStep2Desc:
      'Periksa foto ruangan asli, aturan kost, jarak jalan kaki, dan rincian biaya. Kamu bisa mengirim pesan langsung ke pemilik kost jika ingin bertanya.',
    renterStep3Title: '3. Ajukan Reservasi',
    renterStep3Desc:
      'Pilih tanggal masuk dan durasi sewa, tinjau ringkasan biaya, dan amankan kamarmu. Bukti booking dan tanda terima tersimpan di akun pribadimu.',
    ownerStep1Title: '1. Daftar Sebagai Pemilik',
    ownerStep1Desc:
      'Buat akun pemilik kost gratis, isi profil bisnis, dan tentukan apakah nomor kontakmu dapat dihubungi langsung oleh calon penyewa.',
    ownerStep2Title: '2. Pasang Iklan Kost & Kamar',
    ownerStep2Desc:
      'Unggah 5+ foto berkualitas, tentukan kampus terdekat, masukkan tipe kamar, harga bulanan, deposit, fasilitas, serta tata tertib kost Anda.',
    ownerStep3Title: '3. Kelola Permintaan & Okupansi',
    ownerStep3Desc:
      'Terima atau tolak pengajuan sewa dari dashboard pemilik, balas pertanyaan mahasiswa via chat, dan pantau status ketersediaan kamar secara real-time.',

    // Trust Section
    trustBadge: 'Kepercayaan & Keamanan',
    trustTitle: 'Standar Transparansi untuk Ketenangan Hatimu',
    trustSubtitle:
      'Kami membangun Mahal Prime atas dasar kejujuran data dan perlindungan kepentingan kedua belah pihak — baik perantau baru maupun pemilik kost lokal.',

    // Owner CTA Section
    ownerCtaBadge: 'Kemitraan Pemilik Kost Medan',
    ownerCtaTitle1: 'Punya Kost di Medan?',
    ownerCtaTitle2: 'Temukan Penyewa yang Tepat.',
    ownerCtaDesc:
      'Promosikan properti Anda, tampilkan foto dan fasilitas kamar, serta kelola permintaan penyewa melalui Mahal Prime. Hubungkan properti Anda langsung dengan ribuan mahasiswa baru.',
    ownerCtaBtn1: 'Pasang Iklan Kost Sekarang',
    ownerCtaBtn2: 'Masuk ke Dashboard Pemilik',

    // Footer
    footerDesc:
      'Platform marketplace akomodasi mahasiswa dan kamar kost terpercaya di Medan, Sumatera Utara. Menghubungkan pencari kost dengan pemilik properti secara transparan dan aman.',
    footerNavTitle: 'Navigasi Utama',
    footerCampusTitle: 'Cari Berdasarkan Kampus',
    footerHelpTitle: 'Bantuan & Kebijakan',
    footerRights: 'Hak cipta dilindungi undang-undang.',
  },
  en: {
    // Role Gate (Initial Welcome Screen)
    gateBadge: 'WELCOME TO MAHAL PRIME',
    gateTitle: 'Choose Your Journey on Mahal Prime',
    gateSubtitle:
      'The world-class student accommodation and boarding house (kost) marketplace in Medan, North Sumatra. Please select how you would like to continue:',
    gateRenterTitle: 'I Am Looking for a Kost',
    gateRenterDesc:
      'For university students, newcomers, and professionals looking for comfortable rooms near UMSU, USU, UNIMED, and across Medan.',
    gateRenterBtn: 'Start Finding a Kost Now',
    gateOwnerTitle: 'I Am a Kost Owner',
    gateOwnerDesc:
      'For property owners and managers who want to advertise their boarding house, manage room availability, and welcome verified tenants.',
    gateOwnerBtn: 'Enter Property Owner Portal',
    gateFooterNote: 'You can switch your role or language (ID / EN) at any time from the top navigation bar.',

    // Header & Navigation
    navHome: 'Home',
    navSearch: 'Find a Kost',
    navCampus: 'Near Campus',
    navHowItWorks: 'How It Works',
    navAbout: 'About Us',
    navHelp: 'Help Center',
    btnLogin: 'Sign In',
    btnRegister: 'Register',
    btnPostAd: 'List Your Property',
    switchJourney: 'Switch Role Mode',
    searchingLogoText: 'Mahal Prime is searching the best accommodations for you...',
    searchingSubText: 'Verifying campus proximity, transparent pricing, and room availability...',

    // Hero Section
    heroBadge: 'Find Your Place. Feel at Home. — Medan, North Sumatra',
    heroTitle1: 'Find Your Ideal Student Accommodation in',
    heroTitleHighlight: 'Medan',
    heroSubtitle:
      'Discover comfortable rooms near your campus, compare facilities, view transparent prices, and book your next home with confidence.',
    journeyRenterBtn: 'I Am Looking for a Kost (Student / Renter)',
    journeyOwnerBtn: 'I Am a Kost Owner (List Property)',
    highlightTransparent: 'Transparent Pricing',
    highlightCampuses: 'Medan Campuses Listed',
    highlightGps: 'Verified GPS Distance',
    highlightStudents: 'Built for Students & Renters',

    // Search Bar
    searchUnivLabel: 'Select University',
    searchAllUniv: 'All Areas / Campuses',
    searchLocLabel: 'Location / Medan Area',
    searchLocPlaceholder: 'e.g., Padang Bulan, Glugur...',
    searchPriceLabel: 'Monthly Budget',
    searchBtn: 'Search Kost',
    quickCampusLabel: 'Quick Campus Access:',
    nearPrefix: 'Near',
    viewAllCampus: 'View All Campuses',
    priceAll: 'All Prices',
    priceUnder750: '< Rp 750k',
    price750to1200: 'Rp 750k - 1.2M',
    price1200to2000: 'Rp 1.2M - 2M',
    priceAbove2000: '> Rp 2M',

    // Campus Section
    campusBadge: 'Explore Campus Areas',
    campusTitle: 'Strategic Accommodations Near Your Campus',
    campusSubtitle:
      'Live closer to lectures, save on daily transport, and never worry about traffic. Explore verified boarding houses around top universities in Medan.',
    campusViewAll: 'All Campuses & Map',
    campusLocationsCount: 'Campus Locations',
    campusCardCta: 'View Kost Near Here',

    // Featured Section
    featuredBadge: 'Featured Recommendations',
    featuredTitle: 'Top-Rated Student Accommodations in Medan',
    featuredSubtitle:
      'Curated boarding houses and private rooms with complete amenities, transparent pricing without hidden markups, and prime campus access.',
    tabAll: 'All Properties',
    tabPutri: 'Female Only (Putri)',
    tabPutra: 'Male Only (Putra)',
    tabCampur: 'Mixed (Campur)',
    viewAllPropertiesPrefix: 'Explore All',
    viewAllPropertiesSuffix: 'Properties in Medan',

    // Property Card
    badgePutri: 'Female Kost',
    badgePutra: 'Male Kost',
    badgeCampur: 'Mixed Kost',
    badgeAvailable: 'Available',
    badgeFull: 'Fully Booked',
    badgeVerified: 'Verified',
    toCampusPrefix: 'to',
    moreFacilities: 'more',
    startingFrom: 'Starting from',
    perMonth: '/ month',
    viewDetails: 'View Details',

    // How It Works
    howBadge: 'Simple Process',
    howTitle: 'How Does Mahal Prime Work?',
    howSubtitle:
      'A transparent, seamless experience for students seeking a comfortable home and property owners managing their rooms professionally.',
    howTabRenter: 'For Renters (Students)',
    howTabOwner: 'For Property Owners',
    step1Label: 'Step 1',
    step2Label: 'Step 2',
    step3Label: 'Step 3',
    renterStep1Title: '1. Search by Campus',
    renterStep1Desc:
      'Select your university (UMSU, USU, UNIMED, etc.), set your monthly budget, and filter key amenities like AC, high-speed WiFi, or private bathroom.',
    renterStep2Title: '2. Compare & Contact',
    renterStep2Desc:
      'Inspect real room photos, house rules, walking distances, and fee breakdowns. Chat directly with the property owner to ask questions.',
    renterStep3Title: '3. Submit Reservation',
    renterStep3Desc:
      'Pick your move-in date and stay duration, review the full price summary, and secure your room with an official booking reference.',
    ownerStep1Title: '1. Register as an Owner',
    ownerStep1Desc:
      'Create a free owner account, complete your profile, and choose whether your phone number is public or private via in-app chat.',
    ownerStep2Title: '2. List Your Property & Rooms',
    ownerStep2Desc:
      'Upload 5+ photos, link nearby Medan campuses, add room types, monthly rent, deposit terms, amenities, and house rules.',
    ownerStep3Title: '3. Manage Requests & Occupancy',
    ownerStep3Desc:
      'Accept or decline booking requests from your dashboard, reply to student inquiries, and track room occupancy in real time.',

    // Trust Section
    trustBadge: 'Trust & Safety',
    trustTitle: 'Transparency Standards for Your Peace of Mind',
    trustSubtitle:
      'Mahal Prime is built on accurate geographic data and clear policies that protect both relocating students and local property owners.',

    // Owner CTA Section
    ownerCtaBadge: 'Medan Property Owner Partnership',
    ownerCtaTitle1: 'Own a Kost in Medan?',
    ownerCtaTitle2: 'Find the Right Tenants.',
    ownerCtaDesc:
      'Promote your property, showcase room photos and facilities, and manage tenant reservations seamlessly through Mahal Prime.',
    ownerCtaBtn1: 'List Your Property Now',
    ownerCtaBtn2: 'Open Owner Dashboard',

    // Footer
    footerDesc:
      'The trusted student accommodation and room-booking marketplace in Medan, North Sumatra. Connecting renters and property owners with transparency and confidence.',
    footerNavTitle: 'Main Navigation',
    footerCampusTitle: 'Browse by Campus',
    footerHelpTitle: 'Support & Policies',
    footerRights: 'All rights reserved.',
  },
} as const;
