'use client';

import * as React from 'react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/main-layout';
import { useAppStore } from '@/lib/store';
import { DEMO_PROPERTIES } from '@/lib/data';
import { formatRupiah } from '@/lib/utils';
import {
  Building2,
  Plus,
  Users,
  CheckCircle2,
  Clock,
  Banknote,
  Eye,
  Settings,
  MessageSquare,
  ShieldCheck,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

export default function OwnerDashboardPage() {
  const { currentUser, switchRole, customProperties, bookings, updateBookingStatus } = useAppStore();

  // If not owner, offer one-click switch
  const isOwner = currentUser?.role === 'owner';

  // Combine properties owned by this owner
  const myProperties = React.useMemo(() => {
    return [...customProperties, DEMO_PROPERTIES[0], DEMO_PROPERTIES[1]];
  }, [customProperties]);

  const myBookings = bookings.filter((b) => b.ownerId === 'owner-1' || b.ownerId === 'owner-2');
  const pendingRequests = myBookings.filter((b) => b.status === 'pending_owner');
  const confirmedReservations = myBookings.filter((b) => b.status === 'confirmed');

  // Authoritative revenue calculation
  const totalRevenue = confirmedReservations.reduce(
    (acc, b) => acc + (b.monthlyPrice * b.durationMonths),
    0
  );

  return (
    <MainLayout>
      <div className="bg-slate-50 min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Top Bar with Owner Info & Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500 text-navy-950 font-black text-2xl shadow-sm">
                {currentUser?.name.charAt(0) || 'P'}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-navy-900">{currentUser?.name}</h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Pemilik Terverifikasi
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Panel Manajemen Properti Kost & Reservasi — Medan
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/owner/tambah"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-600 hover:to-gold-500 text-navy-950 font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-105"
              >
                <Plus className="h-4 w-4 stroke-[3]" />
                <span>Tambah Kost Baru</span>
              </Link>
            </div>
          </div>

          {/* Metrics Overview Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
                <span>Total Properti</span>
                <Building2 className="h-5 w-5 text-navy-900" />
              </div>
              <div className="text-3xl font-black text-navy-900">{myProperties.length}</div>
              <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                <span>Semua terdaftar aktif</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
                <span>Permintaan Booking</span>
                <Clock className="h-5 w-5 text-amber-500" />
              </div>
              <div className="text-3xl font-black text-navy-900">{pendingRequests.length}</div>
              <div className="text-[11px] text-amber-600 font-semibold">
                Memerlukan persetujuan Anda
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
                <span>Reservasi Dikonfirmasi</span>
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              </div>
              <div className="text-3xl font-black text-navy-900">{confirmedReservations.length}</div>
              <div className="text-[11px] text-slate-500 font-semibold">Penyewa aktif & terjadwal</div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
                <span>Pendapatan Tercatat</span>
                <Banknote className="h-5 w-5 text-gold-500" />
              </div>
              <div className="text-2xl font-black text-gold-600">{formatRupiah(totalRevenue)}</div>
              <div className="text-[11px] text-slate-400">Total nilai sewa kontrak aktif</div>
            </div>
          </div>

          {/* Pending Booking Requests Action Center */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-navy-900">
                  Permintaan Booking yang Masuk ({pendingRequests.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Calon penyewa yang menunggu persetujuan ketersediaan kamar dari Anda.
                </p>
              </div>
            </div>

            {pendingRequests.length > 0 ? (
              <div className="space-y-4">
                {pendingRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-gold-700 bg-gold-100 px-2 py-0.5 rounded">
                          {req.bookingRef}
                        </span>
                        <h3 className="font-bold text-navy-900 text-sm">{req.renterName}</h3>
                        <span className="text-xs text-slate-400">• Mahasiswa</span>
                      </div>
                      <div className="text-xs text-slate-600">
                        Memesan <strong>{req.room.name}</strong> di{' '}
                        <strong>{req.propertyName.replace(' [DATA DEMO]', '')}</strong>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span>Mulai: {req.checkInDate}</span>
                        <span>Durasi: {req.durationMonths} Bulan</span>
                        <span className="font-bold text-gold-600">
                          Total Awal: {formatRupiah(req.totalDueNow)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateBookingStatus(req.id, 'approved')}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-sm"
                      >
                        Setujui Permintaan
                      </button>
                      <button
                        type="button"
                        onClick={() => updateBookingStatus(req.id, 'rejected')}
                        className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
                      >
                        Tolak
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500 rounded-2xl bg-slate-50 border border-dashed border-slate-200">
                Tidak ada permintaan booking yang tertunda saat ini.
              </div>
            )}
          </div>

          {/* Properties Management List */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-navy-900">
                  Daftar Properti Kost Anda ({myProperties.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Kelola deskripsi, foto, harga kamar, dan status ketersediaan.
                </p>
              </div>
              <Link
                href="/owner/tambah"
                className="text-xs font-bold text-navy-900 hover:text-gold-600 flex items-center gap-1"
              >
                <span>+ Tambah Properti</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myProperties.map((prop) => (
                <div
                  key={prop.id}
                  className="rounded-2xl border border-slate-200/80 p-4 space-y-3 hover:shadow-md transition-shadow bg-slate-50/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-navy-900 text-white">
                        {prop.genderPolicy}
                      </span>
                      <h3 className="font-bold text-navy-900 text-sm mt-1 line-clamp-1">
                        {prop.name.replace(' [DATA DEMO]', '')}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-1">{prop.neighborhood}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800 shrink-0">
                      Aktif
                    </span>
                  </div>

                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Jumlah Kamar:</span>
                    <strong className="text-navy-900">{prop.rooms.length} Kamar</strong>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Mulai Dari:</span>
                    <strong className="text-gold-600 font-extrabold">
                      {formatRupiah(prop.minPriceMonthly)}/bln
                    </strong>
                  </div>

                  <div className="pt-2 flex items-center gap-2">
                    <Link
                      href={`/kost/${prop.slug}`}
                      className="flex-1 text-center py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-navy-900 hover:bg-slate-100 transition-colors"
                    >
                      Lihat Iklan
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
