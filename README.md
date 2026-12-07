# Mahal Prime — World-Class Student Accommodation Marketplace
> **"Find Your Place. Feel at Home."**
> Market Peluncuran: Kota Medan, Sumatera Utara, Indonesia.

Mahal Prime adalah marketplace modern dan premium yang menghubungkan mahasiswa dan pencari kost di Medan dengan para pemilik kost secara transparan, akurat, dan terpercaya.

---

## 🌟 Fitur Utama

### 1. Pencari Kost (Mahasiswa & Perantau)
- **Pencarian Berdasarkan Kampus:** Koordinat GPS nyata untuk 8 universitas terkemuka di Kota Medan:
  - UMSU (Universitas Muhammadiyah Sumatera Utara)
  - USU (Universitas Sumatera Utara)
  - UNIMED (Universitas Negeri Medan)
  - UMA (Universitas Medan Area)
  - UIN Sumatera Utara
  - UNPRI (Universitas Prima Indonesia)
  - UHN (Universitas HKBP Nommensen)
  - POLMED (Politeknik Negeri Medan)
- **Kalkulasi Jarak Realistis:** Jarak jalan kaki dan berkendara dihitung presisi ke gerbang kampus.
- **Filter Multi-Kriteria:** Rentang harga (IDR), tipe penghuni (Putra, Putri, Campur), fasilitas (AC, WiFi, Kamar Mandi Dalam), ketersediaan kamar.
- **Galeri Foto 5+:** Foto resolusi tinggi dengan thumbnail dan penampil layar penuh.
- **Rincian Biaya Transparan:** Harga sewa bulanan, uang jaminan (deposit refundable), biaya listrik/air, dan biaya platform.
- **Reservasi Kamar Online:** Alur pengajuan reservasi terstruktur dengan nomor referensi unik (`MP-XXXXXX`).
- **Simulasi Pembayaran (Sandbox Ready):** Virtual Account (BCA, Mandiri, BRI), QRIS, e-Wallet, dan penerbitan kwitansi/tanda terima resmi.
- **Pesan Langsung:** Chat internal platform dengan konteks properti terkait.

### 2. Pemilik Kost (Property Owner)
- **Dashboard Ringkasan:** Statistik properti, jumlah kamar tersedia, permohonan booking baru, dan total nilai sewa kontrak.
- **Formulir 7 Langkah Pasang Iklan:**
  1. Informasi Dasar Properti
  2. Kedekatan Kampus di Medan
  3. Unggah 5+ Foto Properti
  4. Manajemen Tipe Kamar & Tarif
  5. Pengaturan Fasilitas & Utilitas (Listrik/Air)
  6. Tata Tertib & Kebijakan Jam Malam
  7. Kontak Pemilik & Publikasi
- **Manajemen Permintaan Booking:** Setujui atau tolak pengajuan sewa dari calon mahasiswa.

### 3. Administrator
- **Moderasi Properti:** Tinjau status listing dan verifikasi properti.
- **Master Data Kampus & GPS:** Koordinat latitude/longitude gerbang kampus di Kota Medan.
- **Log Reservasi & Audit Transaksi:** Pengawasan menyeluruh transaksi sewa.

---

## 🚀 Panduan Menjalankan Proyek

### Prasyarat
- Node.js LTS (v20+ disarankan)
- NPM

### Instalasi & Menjalankan Lokal
```bash
# 1. Masuk ke direktori
cd "MAHAL PRIME"

# 2. Jalankan server pengembangan
npm run dev
```

Buka peramban di [http://localhost:3000](http://localhost:3000).

---

## 📁 Struktur Basis Data (Supabase / PostgreSQL)

Migrasi SQL tersedia di `supabase/migrations/`:
- `001_initial_schema.sql`: 27 tabel relasional, enum, index performa, trigger update otomatis, dan fungsi kalkulasi jarak Haversine.
- `002_seed_data.sql`: Data realistis kampus Medan, fasilitas, akun demo, dan listing kost percontohan bertanda `[DATA DEMO]`.

---

## 💳 Kesiapan Integrasi Pembayaran (Midtrans / Xendit)

Aplikasi dirancang dengan arsitektur checkout dua arah:
1. **Mode Sandbox (Default):** Memungkinkan evaluasi alur pemesanan dan kwitansi tanpa memotong saldo perbankan nyata.
2. **Mode Produksi:** Cukup pasang Server Key dan Client Key pada file `.env.local`:
```env
MIDTRANS_SERVER_KEY=SB-Mid-server-xxxxxxxxxxxx
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-xxxxxxxxxxxx
MIDTRANS_IS_PRODUCTION=false
```

---

## 🛡️ Hak Cipta & Merek
Logo resmi Mahal Prime dilindungi hak cipta. Seluruh identitas visual, warna emas (*gold*), *deep navy*, dan aksen zamrud (*emerald*) dirancang selaras dengan lambang resmi Mahal Prime.
