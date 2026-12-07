'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { MainLayout } from '@/components/layout/main-layout';
import { useAppStore } from '@/lib/store';
import { UNIVERSITIES, PropertyItem, RoomItem } from '@/lib/data';
import { formatRupiah, generateSlug } from '@/lib/utils';
import {
  Building2,
  Check,
  ChevronRight,
  ChevronLeft,
  Upload,
  Plus,
  Trash2,
  Sparkles,
  ShieldCheck,
  MapPin,
  GraduationCap,
  Image as ImageIcon,
  Bed,
  Bath,
  FileText,
} from 'lucide-react';

export default function TambahKostPage() {
  const router = useRouter();
  const { addProperty, currentUser } = useAppStore();

  const [step, setStep] = React.useState<number>(1);
  const totalSteps = 7;

  // Form State across 7 steps
  // Step 1: Basic Information
  const [propertyName, setPropertyName] = React.useState('');
  const [propertyType, setPropertyType] = React.useState<'kost' | 'apartemen' | 'kontrakan'>('kost');
  const [description, setDescription] = React.useState('');
  const [address, setAddress] = React.useState('');
  const [neighborhood, setNeighborhood] = React.useState('');
  const [postalCode, setPostalCode] = React.useState('');

  // Step 2: Campus Proximity
  const [nearestUnivId, setNearestUnivId] = React.useState('umsu');
  const [distanceMeters, setDistanceMeters] = React.useState(350);

  // Step 3: Photographs (At least 5)
  const [images, setImages] = React.useState<string[]>([
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
  ]);
  const [newImageUrl, setNewImageUrl] = React.useState('');

  // Step 4: Rooms
  const [rooms, setRooms] = React.useState<
    Array<{
      name: string;
      priceMonthly: number;
      depositAmount: number;
      sizeSqm: number;
      bathroomType: 'dalam' | 'luar';
      bedType: string;
    }>
  >([
    {
      name: 'Kamar Standard AC',
      priceMonthly: 900000,
      depositAmount: 400000,
      sizeSqm: 12,
      bathroomType: 'dalam',
      bedType: 'Single Bed (120x200)',
    },
  ]);

  // Step 5: Facilities & Utilities
  const [selectedFacilities, setSelectedFacilities] = React.useState<string[]>([
    'WiFi Cepat',
    'AC (Air Conditioner)',
    'Kamar Mandi Dalam',
    'Kasur Springbed',
    'Lemari Pakaian',
    'Meja Belajar',
    'Parkir Motor',
  ]);
  const [electricityIncluded, setElectricityIncluded] = React.useState(false);
  const [waterIncluded, setWaterIncluded] = React.useState(true);

  // Step 6: Rules & Conditions
  const [genderPolicy, setGenderPolicy] = React.useState<'putra' | 'putri' | 'campur'>('putri');
  const [minimumStayMonths, setMinimumStayMonths] = React.useState(1);
  const [curfew, setCurfew] = React.useState('22:30 WIB');
  const [houseRules, setHouseRules] = React.useState<string[]>([
    'Menjaga ketenangan dan kebersihan bersama',
    'Dilarang merokok di dalam kamar ber-AC',
    'Tamu lawan jenis hanya diperkenankan di ruang tamu',
  ]);

  // Step 7: Contact & Publishing
  const [ownerDisplayName, setOwnerDisplayName] = React.useState(
    currentUser?.name || 'Hj. Siti Aisyah Lubis'
  );
  const [contactPhone, setContactPhone] = React.useState(
    currentUser?.phone || '+6281375443322'
  );
  const [isPhonePublic, setIsPhonePublic] = React.useState(true);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const nearestUniv = UNIVERSITIES.find((u) => u.id === nearestUnivId) || UNIVERSITIES[0];

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleAddRoom = () => {
    setRooms([
      ...rooms,
      {
        name: `Kamar Tipe ${rooms.length + 1}`,
        priceMonthly: 800000,
        depositAmount: 300000,
        sizeSqm: 12,
        bathroomType: 'luar',
        bedType: 'Single Bed (100x200)',
      },
    ]);
  };

  const handleRemoveRoom = (idx: number) => {
    if (rooms.length > 1) {
      setRooms(rooms.filter((_, i) => i !== idx));
    }
  };

  const handleAddPhoto = () => {
    if (newImageUrl.trim()) {
      setImages([...images, newImageUrl.trim()]);
      setNewImageUrl('');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (typeof ev.target?.result === 'string') {
          setImages((prev) => [ev.target!.result as string, ...prev]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handlePublish = () => {
    setIsSubmitting(true);

    const slug = generateSlug(propertyName || 'Kost Baru Medan') + '-' + Date.now();
    const minPrice = Math.min(...rooms.map((r) => r.priceMonthly));

    const newProperty: PropertyItem = {
      id: 'custom-prop-' + Date.now(),
      name: propertyName || 'Kost Baru Medan [DATA DEMO]',
      slug,
      type: propertyType,
      description: description || 'Properti kost baru terdaftar di Mahal Prime Medan.',
      address: address || 'Jl. Kapten Mukhtar Basri No. 10',
      neighborhood: neighborhood || 'Medan Timur',
      city: 'Medan',
      postalCode: postalCode || '20238',
      latitude: nearestUniv.latitude + 0.002,
      longitude: nearestUniv.longitude + 0.002,
      genderPolicy,
      status: 'published',
      isFeatured: false,
      isVerified: true,
      minPriceMonthly: minPrice,
      electricityIncluded,
      waterIncluded,
      minimumStayMonths,
      houseRules,
      coverImage: images[0] || 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
      images,
      nearestCampus: {
        campusId: nearestUniv.slug + '-kampus',
        univId: nearestUniv.id,
        shortName: nearestUniv.shortName,
        fullName: nearestUniv.name,
        distanceMeters: Number(distanceMeters),
        walkingMins: Math.round(Number(distanceMeters) / 80),
      },
      owner: {
        id: currentUser?.id || 'owner-custom',
        name: ownerDisplayName,
        phone: contactPhone,
        isVerified: true,
        isPhonePublic,
      },
      facilities: selectedFacilities,
      rooms: rooms.map((r, i) => ({
        id: `room-${Date.now()}-${i}`,
        propertyId: 'custom-prop-' + Date.now(),
        name: r.name,
        roomNumber: String(101 + i),
        sizeSqm: r.sizeSqm,
        bedType: r.bedType,
        bathroomType: r.bathroomType,
        isFurnished: true,
        isAvailable: true,
        priceMonthly: r.priceMonthly,
        depositAmount: r.depositAmount,
        facilities: ['Kasur', 'Lemari', 'Meja'],
        images: [images[0]],
      })),
    };

    addProperty(newProperty);
    setTimeout(() => {
      setIsSubmitting(false);
      router.push('/cari');
    }, 600);
  };

  return (
    <MainLayout>
      <div className="bg-slate-50 min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-600 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
              Formulir 7 Langkah Pemilik Kost
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight">
              Pasang Iklan Kost Baru di Medan
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Isi data akomodasi Anda secara bertahap. Informasi yang akurat membantu calon mahasiswa menemukan kost Anda lebih cepat.
            </p>
          </div>

          {/* Progress Stepper Bar */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="flex items-center justify-between mb-3 text-xs font-bold text-navy-900">
              <span>Langkah {step} dari {totalSteps}</span>
              <span className="text-gold-600">
                {step === 1 && '1. Informasi Dasar'}
                {step === 2 && '2. Kedekatan Kampus'}
                {step === 3 && '3. Foto Properti'}
                {step === 4 && '4. Tipe Kamar & Tarif'}
                {step === 5 && '5. Fasilitas & Utilitas'}
                {step === 6 && '6. Tata Tertib & Kebijakan'}
                {step === 7 && '7. Kontak & Publikasi'}
              </span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gold-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          {/* Step Form Box */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-6">
            {/* STEP 1: Basic Info */}
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-navy-900">Informasi Dasar Properti</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500">Nama Kost / Properti</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Kost Putri Melati Asri UMSU"
                      value={propertyName}
                      onChange={(e) => setPropertyName(e.target.value)}
                      className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase text-slate-500">Tipe Properti</label>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value as typeof propertyType)}
                        className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm cursor-pointer"
                      >
                        <option value="kost">Kost (Kamar Sewa)</option>
                        <option value="apartemen">Apartemen</option>
                        <option value="kontrakan">Rumah Kontrakan</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase text-slate-500">Kelurahan / Area di Medan</label>
                      <input
                        type="text"
                        placeholder="Contoh: Glugur Darat II, Padang Bulan"
                        value={neighborhood}
                        onChange={(e) => setNeighborhood(e.target.value)}
                        className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500">Alamat Lengkap</label>
                    <input
                      type="text"
                      placeholder="Jl. Alfalah No. 24, Medan Timur"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500">Deskripsi Properti</label>
                    <textarea
                      rows={3}
                      placeholder="Ceritakan keunggulan lingkungan kost, ketenangan, akses jalan, dan kebersihan..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full mt-1 p-3 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Campus Proximity */}
            {step === 2 && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-navy-900">Kedekatan dengan Kampus di Medan</h2>
                <p className="text-xs text-slate-500">
                  Mahal Prime menggunakan koordinat GPS nyata untuk memastikan akurasi jarak bagi mahasiswa.
                </p>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500">Pilih Universitas Terdekat</label>
                    <select
                      value={nearestUnivId}
                      onChange={(e) => setNearestUnivId(e.target.value)}
                      className="w-full mt-1 px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-navy-900 cursor-pointer"
                    >
                      {UNIVERSITIES.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.shortName} — {u.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold uppercase text-slate-500">
                        Perkiraan Jarak ke Gerbang Kampus (Meter)
                      </label>
                      <span className="text-xs font-extrabold text-gold-600">
                        {distanceMeters} Meter ({Math.round(distanceMeters / 80)} Menit Jalan Kaki)
                      </span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="3000"
                      step="50"
                      value={distanceMeters}
                      onChange={(e) => setDistanceMeters(Number(e.target.value))}
                      className="w-full mt-2 accent-gold-500 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Photographs */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-lg font-bold text-navy-900">Foto Properti & Kamar (Minimal 3–5 Foto)</h2>
                  <p className="text-xs text-slate-500">
                    Unggah minimal 3 foto asli kost Anda dari komputer/HP atau masukkan tautan gambar.
                  </p>
                </div>

                <label className="cursor-pointer flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed border-gold-500 bg-gold-50/40 hover:bg-gold-50 transition text-center">
                  <Upload className="h-8 w-8 text-gold-600 mb-2" />
                  <span className="text-sm font-bold text-navy-900">Klik untuk Unggah Foto Kost dari Perangkat (Minimal 3 Foto)</span>
                  <span className="text-xs text-slate-500 mt-1">Mendukung JPG, PNG, WEBP (Bisa pilih beberapa foto sekaligus)</span>
                  <input type="file" accept="image/*" multiple onChange={handleFileUpload} className="hidden" />
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {images.map((img, idx) => (
                    <div key={idx} className="relative aspect-[4/3] rounded-2xl overflow-hidden border bg-slate-100 group">
                      <Image src={img} alt={`Foto ${idx + 1}`} fill className="object-cover" />
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/60 text-white text-[10px] font-bold">
                        {idx === 0 ? 'Foto Utama' : `Foto #${idx + 1}`}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 pt-2">
                  <input
                    type="url"
                    placeholder="Masukkan URL foto tambahan (jpg/png)..."
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddPhoto}
                    className="px-4 py-2.5 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors shrink-0"
                  >
                    Tambah Foto
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Rooms */}
            {step === 4 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-navy-900">Tipe Kamar & Tarif Sewa</h2>
                  <button
                    type="button"
                    onClick={handleAddRoom}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gold-50 text-gold-700 border border-gold-200 text-xs font-bold hover:bg-gold-100"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah Tipe Kamar</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {rooms.map((rm, idx) => (
                    <div key={idx} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-navy-900 uppercase">Kamar #{idx + 1}</span>
                        {rooms.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveRoom(idx)}
                            className="text-xs text-rose-600 hover:underline flex items-center gap-1"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Hapus</span>
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="text-[11px] font-bold text-slate-500">Nama Tipe Kamar</label>
                          <input
                            type="text"
                            value={rm.name}
                            onChange={(e) => {
                              const updated = [...rooms];
                              updated[idx].name = e.target.value;
                              setRooms(updated);
                            }}
                            className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-slate-500">Sewa / Bulan (IDR)</label>
                          <input
                            type="number"
                            value={rm.priceMonthly}
                            onChange={(e) => {
                              const updated = [...rooms];
                              updated[idx].priceMonthly = Number(e.target.value);
                              setRooms(updated);
                            }}
                            className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-gold-600"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-slate-500">Uang Jaminan (Deposit)</label>
                          <input
                            type="number"
                            value={rm.depositAmount}
                            onChange={(e) => {
                              const updated = [...rooms];
                              updated[idx].depositAmount = Number(e.target.value);
                              setRooms(updated);
                            }}
                            className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 5: Facilities & Utilities */}
            {step === 5 && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-navy-900">Fasilitas & Pengaturan Utilitas</h2>

                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase text-slate-500">Fasilitas Tersedia</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                    {[
                      'WiFi Cepat',
                      'AC (Air Conditioner)',
                      'Kamar Mandi Dalam',
                      'Kasur Springbed',
                      'Lemari Pakaian',
                      'Meja Belajar',
                      'Parkir Motor',
                      'Parkir Mobil',
                      'Dapur Bersama',
                      'CCTV 24 Jam',
                      'Penjaga Kost / Satpam',
                      'Mesin Cuci Bersama',
                    ].map((f, i) => {
                      const isChecked = selectedFacilities.includes(f);
                      return (
                        <label
                          key={i}
                          className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer transition-all ${
                            isChecked
                              ? 'bg-gold-50 border-gold-400 font-semibold text-navy-900'
                              : 'bg-white border-slate-200 text-slate-600'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedFacilities([...selectedFacilities, f]);
                              } else {
                                setSelectedFacilities(selectedFacilities.filter((item) => item !== f));
                              }
                            }}
                            className="accent-gold-500"
                          />
                          <span>{f}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <label className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-navy-900">Listrik Termasuk Sewa?</div>
                      <div className="text-[11px] text-slate-500">Jika mati, penyewa membeli token sendiri</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={electricityIncluded}
                      onChange={(e) => setElectricityIncluded(e.target.checked)}
                      className="h-5 w-5 accent-gold-500"
                    />
                  </label>

                  <label className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-navy-900">Air Bersih Termasuk Sewa?</div>
                      <div className="text-[11px] text-slate-500">PDAM / sumur bor gratis</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={waterIncluded}
                      onChange={(e) => setWaterIncluded(e.target.checked)}
                      className="h-5 w-5 accent-gold-500"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* STEP 6: Rules & Conditions */}
            {step === 6 && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-navy-900">Tata Tertib & Kebijakan Kost</h2>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500">Kebijakan Penghuni</label>
                    <div className="grid grid-cols-3 gap-3 mt-1">
                      {[
                        { id: 'putri', label: 'Khusus Putri' },
                        { id: 'putra', label: 'Khusus Putra' },
                        { id: 'campur', label: 'Campur' },
                      ].map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setGenderPolicy(g.id as typeof genderPolicy)}
                          className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                            genderPolicy === g.id
                              ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                              : 'bg-white border-slate-200 text-slate-700'
                          }`}
                        >
                          {g.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase text-slate-500">Minimal Durasi Sewa</label>
                      <select
                        value={minimumStayMonths}
                        onChange={(e) => setMinimumStayMonths(Number(e.target.value))}
                        className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                      >
                        <option value={1}>1 Bulan</option>
                        <option value={3}>3 Bulan</option>
                        <option value={6}>6 Bulan</option>
                        <option value={12}>1 Tahun</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase text-slate-500">Ketentuan Jam Malam</label>
                      <input
                        type="text"
                        value={curfew}
                        onChange={(e) => setCurfew(e.target.value)}
                        placeholder="Contoh: 22:30 WIB atau Bebas Jam Malam"
                        className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 7: Contact & Publishing */}
            {step === 7 && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-navy-900">Kontak Pengelola & Konfirmasi Publikasi</h2>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500">Nama Tampilan Pemilik</label>
                    <input
                      type="text"
                      value={ownerDisplayName}
                      onChange={(e) => setOwnerDisplayName(e.target.value)}
                      className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-slate-500">Nomor WhatsApp (+62)</label>
                    <input
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>

                  <label className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-navy-900">Tampilkan Nomor HP ke Calon Penyewa?</div>
                      <div className="text-[11px] text-slate-500">
                        Jika dinonaktifkan, penyewa hanya dapat menghubungi Anda lewat pesan aplikasi Mahal Prime.
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={isPhonePublic}
                      onChange={(e) => setIsPhonePublic(e.target.checked)}
                      className="h-5 w-5 accent-gold-500"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-6 border-t border-slate-100">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Kembali</span>
                </button>
              ) : (
                <div />
              )}

              {step < totalSteps ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors shadow-sm"
                >
                  <span>Lanjutkan</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePublish}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-2xl bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 hover:from-gold-600 hover:to-gold-500 text-navy-950 text-sm font-black shadow-lg shadow-gold-500/25 transition-all hover:scale-105"
                >
                  <Check className="h-4 w-4 stroke-[3]" />
                  <span>{isSubmitting ? 'Menerbitkan...' : 'Terbitkan Iklan Kost'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
