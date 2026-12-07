'use client';

import * as React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/main-layout';
import { PropertyCard } from '@/components/layout/property-card';
import { DEMO_PROPERTIES, PropertyItem, RoomItem } from '@/lib/data';
import { useAppStore } from '@/lib/store';
import { formatRupiah, formatDistance } from '@/lib/utils';
import {
  MapPin,
  GraduationCap,
  Heart,
  Share2,
  ShieldCheck,
  Zap,
  Droplets,
  Calendar,
  Clock,
  User,
  Phone,
  MessageSquare,
  AlertTriangle,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Bed,
  Bath,
  Maximize,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export default function PropertyDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const { isFavorite, toggleFavorite, currentUser, startConversation, createBooking, customProperties } =
    useAppStore();

  // Find property from custom properties or demo properties
  const property = React.useMemo(() => {
    return (
      customProperties.find((p) => p.slug === slug) ||
      DEMO_PROPERTIES.find((p) => p.slug === slug) ||
      DEMO_PROPERTIES[0]
    );
  }, [slug, customProperties]);

  // Gallery state
  const [selectedPhotoIndex, setSelectedPhotoIndex] = React.useState<number>(0);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = React.useState<boolean>(false);

  // Booking widget state
  const [selectedRoomId, setSelectedRoomId] = React.useState<string>(
    property.rooms.find((r) => r.isAvailable)?.id || property.rooms[0]?.id || ''
  );
  const [moveInDate, setMoveInDate] = React.useState<string>('2026-11-01');
  const [durationMonths, setDurationMonths] = React.useState<number>(property.minimumStayMonths || 1);

  // Chat & Report modal states
  const [isChatModalOpen, setIsChatModalOpen] = React.useState<boolean>(false);
  const [chatMessage, setChatMessage] = React.useState<string>('');
  const [isReportModalOpen, setIsReportModalOpen] = React.useState<boolean>(false);
  const [reportReason, setReportReason] = React.useState<string>('');
  const [reportSuccess, setReportSuccess] = React.useState<boolean>(false);

  // Booking confirmation modal
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState<boolean>(false);
  const [bookingSuccessRef, setBookingSuccessRef] = React.useState<string | null>(null);

  const selectedRoom = property.rooms.find((r) => r.id === selectedRoomId) || property.rooms[0];
  const isSelectedRoomAvailable = selectedRoom?.isAvailable ?? false;

  // Price calculations
  const platformFee = 15000;
  const deposit = selectedRoom?.depositAmount || 0;
  const monthlyRent = selectedRoom?.priceMonthly || 0;
  const totalDueNow = monthlyRent + deposit + platformFee;
  const totalStayAmount = monthlyRent * durationMonths + deposit + platformFee;

  // Similar properties
  const similarProperties = React.useMemo(() => {
    return DEMO_PROPERTIES.filter(
      (p) => p.id !== property.id && p.nearestCampus.univId === property.nearestCampus.univId
    ).slice(0, 3);
  }, [property]);

  const handleStartChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    const convId = startConversation(property, chatMessage);
    setIsChatModalOpen(false);
    setChatMessage('');
    router.push(`/pesan?id=${convId}`);
  };

  const handleConfirmBooking = () => {
    if (!selectedRoom || !selectedRoom.isAvailable) return;

    const newBooking = createBooking({
      propertyId: property.id,
      propertyName: property.name,
      room: selectedRoom,
      renterId: currentUser?.id || 'guest-user',
      renterName: currentUser?.name || 'Penyewa Mahasiswa',
      ownerId: property.owner.id,
      checkInDate: moveInDate,
      durationMonths,
      monthlyPrice: monthlyRent,
      depositAmount: deposit,
      platformFee,
      totalDueNow,
      totalStayAmount,
      status: 'pending_owner',
      paymentStatus: 'pending',
    });

    setBookingSuccessRef(newBooking.bookingRef);
  };

  return (
    <MainLayout>
      <div className="bg-slate-50 min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Breadcrumb & Action bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium">
              <Link href="/" className="hover:text-gold-600">
                Beranda
              </Link>
              <span>/</span>
              <Link href="/cari" className="hover:text-gold-600">
                Cari Kost Medan
              </Link>
              <span>/</span>
              <span className="text-navy-900 font-bold truncate max-w-xs">{property.name}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleFavorite(property.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-sm transition-all"
              >
                <Heart
                  className={`h-4 w-4 ${
                    isFavorite(property.id) ? 'fill-rose-500 text-rose-500' : 'text-slate-500'
                  }`}
                />
                <span>{isFavorite(property.id) ? 'Tersimpan' : 'Simpan'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: property.name, url: window.location.href });
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Tautan properti disalin ke clipboard!');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-sm transition-all"
              >
                <Share2 className="h-4 w-4 text-slate-500" />
                <span>Bagikan</span>
              </button>
            </div>
          </div>

          {/* Title Header */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-navy-900 text-white uppercase tracking-wider">
                {property.genderPolicy === 'putri'
                  ? 'Kost Putri'
                  : property.genderPolicy === 'putra'
                  ? 'Kost Putra'
                  : 'Kost Campur'}
              </span>
              {property.isVerified && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Terverifikasi Tim Mahal Prime
                </span>
              )}
              {property.isFeatured && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-gold-50 text-gold-700 border border-gold-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  Pilihan Unggulan
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              {property.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600 font-medium pt-1">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4 text-slate-400" />
                <span>
                  {property.address}, {property.neighborhood}, {property.city}
                </span>
              </div>
              <div className="flex items-center gap-1 text-gold-700 font-bold bg-gold-50 px-2.5 py-1 rounded-lg">
                <GraduationCap className="h-4 w-4 text-gold-600" />
                <span>
                  {formatDistance(property.nearestCampus.distanceMeters)} ke{' '}
                  {property.nearestCampus.fullName} ({property.nearestCampus.shortName})
                </span>
              </div>
            </div>
          </div>

          {/* Photo Gallery (5+ photos with thumbnails and modal) */}
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 rounded-3xl overflow-hidden bg-slate-200 p-2 shadow-sm">
              {/* Big Featured Photo */}
              <div
                className="md:col-span-3 relative aspect-[16/10] rounded-2xl overflow-hidden cursor-pointer group bg-slate-900"
                onClick={() => setIsPhotoModalOpen(true)}
              >
                <Image
                  src={property.images[selectedPhotoIndex] || property.coverImage}
                  alt={property.name}
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  type="button"
                  className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-950/80 backdrop-blur-md text-white text-xs font-bold hover:bg-navy-950 transition-all"
                >
                  <Maximize2 className="h-4 w-4" />
                  <span>Lihat Semua ({property.images.length}) Foto</span>
                </button>
              </div>

              {/* Thumbnails Column */}
              <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto">
                {property.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedPhotoIndex(idx)}
                    className={`relative flex-1 min-w-[100px] md:min-w-0 aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all ${
                      selectedPhotoIndex === idx
                        ? 'border-gold-500 ring-2 ring-gold-500/30'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image src={img} alt={`Foto ${idx + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main 2-Column Grid: Details Left, Booking Widget Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Property Details, Rooms, House Rules, Facilities */}
            <div className="lg:col-span-8 space-y-8">
              {/* Description */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-4">
                <h2 className="text-xl font-extrabold text-navy-900">Tentang Properti Ini</h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                  {property.description}
                </p>

                {/* Utilities Arrangement */}
                <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <Zap className="h-5 w-5 text-amber-500" />
                    <div className="text-xs">
                      <div className="font-bold text-navy-900">Ketentuan Listrik:</div>
                      <div className="text-slate-600">
                        {property.electricityIncluded ? 'Termasuk biaya bulanan' : 'Token listrik mandiri per kamar'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <Droplets className="h-5 w-5 text-blue-500" />
                    <div className="text-xs">
                      <div className="font-bold text-navy-900">Ketentuan Air:</div>
                      <div className="text-slate-600">
                        {property.waterIncluded ? 'Air bersih gratis / termasuk' : 'Beban air terpisah'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Room Types & Availability Selection */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-extrabold text-navy-900">
                    Pilihan Tipe Kamar ({property.rooms.length})
                  </h2>
                  <span className="text-xs font-semibold text-slate-500">
                    Pilih kamar untuk reservasi
                  </span>
                </div>

                <div className="space-y-4">
                  {property.rooms.map((room) => {
                    const isSelected = room.id === selectedRoomId;
                    return (
                      <div
                        key={room.id}
                        onClick={() => setSelectedRoomId(room.id)}
                        className={`p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-gold-500 bg-gold-50/20 shadow-md ring-2 ring-gold-500/20'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <h3 className="font-bold text-navy-900 text-base">{room.name}</h3>
                              <span
                                className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                                  room.isAvailable
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {room.isAvailable ? 'Tersedia' : 'Penuh'}
                              </span>
                            </div>

                            {/* Room Specs */}
                            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                              <div className="flex items-center gap-1">
                                <Maximize className="h-3.5 w-3.5 text-slate-400" />
                                <span>{room.sizeSqm} m²</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Bed className="h-3.5 w-3.5 text-slate-400" />
                                <span>{room.bedType}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Bath className="h-3.5 w-3.5 text-slate-400" />
                                <span>
                                  {room.bathroomType === 'dalam'
                                    ? 'Kamar Mandi Dalam'
                                    : 'Kamar Mandi Luar'}
                                </span>
                              </div>
                            </div>

                            {/* Room Facilities */}
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {room.facilities.map((rf, rfi) => (
                                <span
                                  key={rfi}
                                  className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px]"
                                >
                                  {rf}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Price & Selection Indicator */}
                          <div className="text-right shrink-0">
                            <div className="text-lg font-black text-gold-600">
                              {formatRupiah(room.priceMonthly)}
                            </div>
                            <div className="text-[11px] text-slate-400">per bulan</div>
                            <div className="text-[11px] text-slate-500 mt-1 font-medium">
                              Deposit: {formatRupiah(room.depositAmount)}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Facilities Overview */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-6">
                <h2 className="text-xl font-extrabold text-navy-900">Fasilitas Properti</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {property.facilities.map((fac, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm font-semibold text-slate-800"
                    >
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>{fac}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* House Rules */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-4">
                <h2 className="text-xl font-extrabold text-navy-900">Tata Tertib & Kebijakan Kost</h2>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                  {property.houseRules.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700 text-xs font-bold mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Owner Profile & In-platform Contact */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-6">
                <h2 className="text-xl font-extrabold text-navy-900">Tentang Pengelola Kost</h2>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-white font-bold text-xl">
                      {property.owner.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-navy-900 text-base">{property.owner.name}</h3>
                        {property.owner.isVerified && (
                          <span
                            className="text-emerald-600"
                            title="Pemilik Terverifikasi"
                          >
                            <ShieldCheck className="h-4 w-4" />
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">Pemilik & Pengelola Kost Resmi</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsChatModalOpen(true)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors shadow-sm"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Chat Pemilik</span>
                    </button>
                    {property.owner.isPhonePublic ? (
                      <a
                        href={`https://wa.me/${property.owner.phone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow-sm"
                      >
                        <Phone className="h-4 w-4" />
                        <span>WhatsApp</span>
                      </a>
                    ) : null}
                  </div>
                </div>

                {/* Report Listing Button */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setIsReportModalOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-600 font-semibold transition-colors"
                  >
                    <AlertTriangle className="h-3.5 w-3.5" />
                    <span>Laporkan Iklan Ini Jika Tidak Akurat</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Sticky Booking Card & Price Breakdown */}
            <div className="lg:col-span-4 sticky top-28 space-y-4">
              <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-xl border border-slate-200/80 space-y-6">
                <div>
                  <span className="text-xs font-semibold text-slate-400">Harga Sewa Kamar</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-2xl sm:text-3xl font-black text-gold-600">
                      {formatRupiah(monthlyRent)}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">/ bulan</span>
                  </div>
                </div>

                {/* Move-in Date & Duration */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-gold-500" />
                      Tanggal Mulai Tinggal
                    </label>
                    <input
                      type="date"
                      value={moveInDate}
                      onChange={(e) => setMoveInDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-brand-blue" />
                      Durasi Sewa
                    </label>
                    <select
                      value={durationMonths}
                      onChange={(e) => setDurationMonths(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500 cursor-pointer"
                    >
                      {[1, 2, 3, 6, 12].map((m) => (
                        <option key={m} value={m}>
                          {m} Bulan {m >= 6 ? '(Disarankan)' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Detailed Authoritative Price Breakdown */}
                <div className="space-y-2.5 pt-4 border-t border-slate-100 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Sewa Bulan Pertama:</span>
                    <span className="font-semibold text-navy-900">{formatRupiah(monthlyRent)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span className="flex items-center gap-1">
                      <span>Uang Jaminan (Deposit):</span>
                      <span className="text-[10px] text-emerald-600 font-bold">(Dapat Dikembalikan)</span>
                    </span>
                    <span className="font-semibold text-navy-900">{formatRupiah(deposit)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Biaya Layanan Platform:</span>
                    <span className="font-semibold text-navy-900">{formatRupiah(platformFee)}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
                    <span className="text-sm font-bold text-navy-900">Total Dibayar Sekarang:</span>
                    <span className="text-lg font-black text-gold-600">{formatRupiah(totalDueNow)}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 text-right">
                    Total Keseluruhan ({durationMonths} Bulan): {formatRupiah(totalStayAmount)}
                  </div>
                </div>

                {/* CTA Button */}
                <div className="pt-2">
                  {isSelectedRoomAvailable ? (
                    <button
                      type="button"
                      onClick={() => setIsBookingModalOpen(true)}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 hover:from-gold-600 hover:to-gold-500 text-navy-950 font-black shadow-lg shadow-gold-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all text-sm flex items-center justify-center gap-2"
                    >
                      <span>Ajukan Reservasi Kamar</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full py-4 rounded-2xl bg-slate-200 text-slate-400 font-bold text-sm cursor-not-allowed"
                    >
                      Kamar Ini Sedang Penuh
                    </button>
                  )}
                  <p className="text-[11px] text-slate-400 text-center mt-2.5">
                    Reservasi Anda akan dikonfirmasi pemilik kost sebelum proses pembayaran dimulai.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Similar Properties Recommendation */}
          {similarProperties.length > 0 && (
            <div className="pt-12 space-y-6">
              <h2 className="text-2xl font-extrabold text-navy-900">
                Kost Serupa Dekat {property.nearestCampus.shortName}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {similarProperties.map((simProp) => (
                  <PropertyCard
                    key={simProp.id}
                    id={simProp.id}
                    name={simProp.name}
                    slug={simProp.slug}
                    type={simProp.type}
                    coverImage={simProp.coverImage}
                    neighborhood={simProp.neighborhood}
                    city={simProp.city}
                    nearestCampus={{
                      shortName: simProp.nearestCampus.shortName,
                      distanceMeters: simProp.nearestCampus.distanceMeters,
                    }}
                    minPriceMonthly={simProp.minPriceMonthly}
                    genderPolicy={simProp.genderPolicy}
                    isAvailable={simProp.rooms.some((r) => r.isAvailable)}
                    isVerified={simProp.isVerified}
                    isFeatured={simProp.isFeatured}
                    facilities={simProp.facilities}
                    initialFavorited={isFavorite(simProp.id)}
                    onToggleFavorite={() => toggleFavorite(simProp.id)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* FULLSCREEN PHOTO MODAL */}
      {isPhotoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-6 animate-in fade-in">
          <div className="flex items-center justify-between text-white">
            <span className="text-sm font-semibold">
              Foto {selectedPhotoIndex + 1} dari {property.images.length}
            </span>
            <button
              onClick={() => setIsPhotoModalOpen(false)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="relative flex-1 max-h-[80vh] flex items-center justify-center my-4">
            <Image
              src={property.images[selectedPhotoIndex]}
              alt={`Foto Fullscreen ${selectedPhotoIndex + 1}`}
              fill
              className="object-contain"
            />
            {/* Prev / Next buttons */}
            <button
              onClick={() =>
                setSelectedPhotoIndex((prev) => (prev > 0 ? prev - 1 : property.images.length - 1))
              }
              className="absolute left-2 p-3 rounded-full bg-black/60 text-white hover:bg-black/90"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={() =>
                setSelectedPhotoIndex((prev) => (prev < property.images.length - 1 ? prev + 1 : 0))
              }
              className="absolute right-2 p-3 rounded-full bg-black/60 text-white hover:bg-black/90"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Bottom Thumbnails */}
          <div className="flex gap-2 justify-center overflow-x-auto pb-2">
            {property.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedPhotoIndex(idx)}
                className={`relative h-14 w-20 rounded-lg overflow-hidden border-2 ${
                  selectedPhotoIndex === idx ? 'border-gold-500' : 'border-transparent opacity-60'
                }`}
              >
                <Image src={img} alt="thumb" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* CHAT WITH OWNER MODAL */}
      {isChatModalOpen && (
        <div className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-navy-900">
                Kirim Pesan ke {property.owner.name}
              </h3>
              <button onClick={() => setIsChatModalOpen(false)}>
                <X className="h-5 w-5 text-slate-400 hover:text-slate-600" />
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Tanyakan ketersediaan kamar, jadwal survei, atau informasi detail lainnya.
            </p>

            <form onSubmit={handleStartChat} className="space-y-4">
              <textarea
                rows={4}
                required
                placeholder="Contoh: Halo Bu Siti, saya mahasiswa baru UMSU. Apakah kamar masih bisa disurvei besok sore?"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                className="w-full p-3.5 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsChatModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors"
                >
                  Kirim Pesan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REPORT LISTING MODAL */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-navy-900">Laporkan Iklan Ini</h3>
              <button onClick={() => setIsReportModalOpen(false)}>
                <X className="h-5 w-5 text-slate-400 hover:text-slate-600" />
              </button>
            </div>
            {reportSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 text-xs text-center space-y-2">
                <div className="font-bold text-sm">Laporan Telah Diterima</div>
                <p>Terima kasih. Tim moderasi Mahal Prime akan segera memeriksa listing ini.</p>
                <button
                  onClick={() => {
                    setIsReportModalOpen(false);
                    setReportSuccess(false);
                  }}
                  className="mt-2 px-4 py-1.5 rounded-xl bg-emerald-600 text-white font-bold"
                >
                  Tutup
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-slate-500">
                  Pilih alasan mengapa listing ini melanggar pedoman transparansi atau keamanan:
                </p>
                <div className="space-y-2 text-xs">
                  {[
                    'Foto tidak sesuai dengan kondisi aslinya',
                    'Alamat atau lokasi GPS tidak akurat',
                    'Harga yang diminta berbeda dari yang tertera',
                    'Pemilik meminta transfer ke rekening pribadi di luar aplikasi',
                    'Iklan ganda atau penipuan',
                  ].map((r, i) => (
                    <label key={i} className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-slate-50">
                      <input
                        type="radio"
                        name="reportReason"
                        checked={reportReason === r}
                        onChange={() => setReportReason(r)}
                        className="accent-gold-500"
                      />
                      <span>{r}</span>
                    </label>
                  ))}
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsReportModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    disabled={!reportReason}
                    onClick={() => setReportSuccess(true)}
                    className="px-6 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 disabled:opacity-50"
                  >
                    Kirim Laporan
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* BOOKING CONFIRMATION MODAL */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-navy-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-navy-900">Konfirmasi Pengajuan Sewa</h3>
              {!bookingSuccessRef && (
                <button onClick={() => setIsBookingModalOpen(false)}>
                  <X className="h-5 w-5 text-slate-400 hover:text-slate-600" />
                </button>
              )}
            </div>

            {bookingSuccessRef ? (
              <div className="text-center space-y-4 py-2">
                <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Check className="h-8 w-8 stroke-[3]" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xl font-extrabold text-navy-900">
                    Pengajuan Reservasi Berhasil!
                  </h4>
                  <p className="text-xs text-slate-500">
                    Nomor Referensi Booking Resmi Anda:
                  </p>
                  <div className="inline-block px-4 py-1.5 rounded-xl bg-gold-100 font-mono font-black text-navy-950 text-base">
                    {bookingSuccessRef}
                  </div>
                </div>
                <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                  Permintaan telah dikirim ke pemilik kost (<strong>{property.owner.name}</strong>). Anda dapat memantau status persetujuan dan riwayat pembayaran di dashboard penyewa.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    href="/penyewa/reservasi"
                    className="px-6 py-3 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors"
                  >
                    Lihat Reservasi Saya
                  </Link>
                  <button
                    onClick={() => setIsBookingModalOpen(false)}
                    className="px-6 py-3 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 text-xs">
                  <div className="font-bold text-navy-900 text-sm">{property.name}</div>
                  <div className="flex justify-between text-slate-600">
                    <span>Kamar yang dipilih:</span>
                    <strong className="text-navy-900">{selectedRoom.name}</strong>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Mulai Tinggal:</span>
                    <strong className="text-navy-900">{moveInDate}</strong>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Durasi:</span>
                    <strong className="text-navy-900">{durationMonths} Bulan</strong>
                  </div>
                  <div className="flex justify-between text-slate-600 pt-2 border-t border-slate-200">
                    <span>Total Tagihan Awal:</span>
                    <strong className="text-gold-600 text-sm font-extrabold">
                      {formatRupiah(totalDueNow)}
                    </strong>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-gold-50 text-gold-900 text-xs">
                  <strong>Pemberitahuan:</strong> Status reservasi akan menjadi{' '}
                  <em>&quot;Menunggu Persetujuan Pemilik&quot;</em>. Pembayaran hanya akan diproses setelah pemilik menyetujui pengajuan Anda.
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsBookingModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmBooking}
                    className="px-6 py-2.5 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors"
                  >
                    Ajukan Sekarang
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </MainLayout>
  );
}
