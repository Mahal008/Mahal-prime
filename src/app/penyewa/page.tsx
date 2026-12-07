'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MainLayout } from '@/components/layout/main-layout';
import { useAppStore } from '@/lib/store';
import { DEMO_PROPERTIES } from '@/lib/data';
import { formatRupiah } from '@/lib/utils';
import {
  Heart,
  Calendar,
  CreditCard,
  MessageSquare,
  ShieldCheck,
  GraduationCap,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export default function PenyewaDashboardPage() {
  const { currentUser, favorites, toggleFavorite, bookings } = useAppStore();

  const myBookings = bookings.filter((b) => b.renterId === currentUser?.id);
  const myFavorites = DEMO_PROPERTIES.filter((p) => favorites.includes(p.id));

  return (
    <MainLayout>
      <div className="bg-slate-50 min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* User Profile Card */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 rounded-2xl overflow-hidden border-2 border-gold-400 shrink-0">
                <Image
                  src={
                    currentUser?.avatarUrl ||
                    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
                  }
                  alt={currentUser?.name || 'Penyewa'}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-navy-900">{currentUser?.name}</h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-brand-blue border border-blue-200">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Mahasiswa Terdaftar
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {currentUser?.email} • {currentUser?.phone}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/cari"
                className="px-5 py-2.5 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors shadow-sm"
              >
                Cari Kost Baru
              </Link>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
                <span>Kost Tersimpan</span>
                <Heart className="h-5 w-5 text-rose-500" />
              </div>
              <div className="text-3xl font-black text-navy-900">{myFavorites.length}</div>
              <div className="text-[11px] text-slate-500">Properti favorit Anda</div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
                <span>Pengajuan Aktif</span>
                <Clock className="h-5 w-5 text-amber-500" />
              </div>
              <div className="text-3xl font-black text-navy-900">
                {myBookings.filter((b) => b.status === 'pending_owner' || b.status === 'awaiting_payment').length}
              </div>
              <div className="text-[11px] text-amber-600 font-semibold">Menunggu konfirmasi/bayar</div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
              <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
                <span>Reservasi Dikonfirmasi</span>
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              </div>
              <div className="text-3xl font-black text-navy-900">
                {myBookings.filter((b) => b.status === 'confirmed').length}
              </div>
              <div className="text-[11px] text-emerald-600 font-semibold">Siap huni / aktif</div>
            </div>
          </div>

          {/* Active Bookings Section */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-navy-900">Riwayat Reservasi & Tagihan</h2>
                <p className="text-xs text-slate-500">
                  Pantau status persetujuan pemilik dan selesaikan pembayaran kamar.
                </p>
              </div>
              <Link
                href="/penyewa/reservasi"
                className="text-xs font-bold text-navy-900 hover:text-gold-600 flex items-center gap-1"
              >
                <span>Lihat Detail Pembayaran</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            {myBookings.length > 0 ? (
              <div className="space-y-4">
                {myBookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-gold-700 bg-gold-100 px-2 py-0.5 rounded">
                          {b.bookingRef}
                        </span>
                        <h3 className="font-bold text-navy-900 text-sm">
                          {b.propertyName.replace(' [DATA DEMO]', '')}
                        </h3>
                      </div>
                      <div className="text-xs text-slate-600">
                        Kamar: <strong>{b.room.name}</strong> • Mulai: {b.checkInDate} • Durasi:{' '}
                        {b.durationMonths} Bulan
                      </div>
                      <div className="text-xs text-slate-500">
                        Tagihan: <strong className="text-gold-600">{formatRupiah(b.totalDueNow)}</strong>{' '}
                        (Termasuk deposit)
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          b.status === 'confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : b.status === 'pending_owner'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {b.status === 'confirmed'
                          ? 'Dikonfirmasi (Lunas)'
                          : b.status === 'pending_owner'
                          ? 'Menunggu Pemilik'
                          : 'Siap Dibayar'}
                      </span>
                      <Link
                        href="/penyewa/reservasi"
                        className="px-4 py-2 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors"
                      >
                        Kelola
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                Anda belum memiliki pengajuan reservasi. Jelajahi kost dekat kampus Anda dan ajukan sewa!
              </div>
            )}
          </div>

          {/* Saved Properties */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-6">
            <h2 className="text-lg font-extrabold text-navy-900">
              Kost Tersimpan ({myFavorites.length})
            </h2>

            {myFavorites.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myFavorites.map((prop) => (
                  <div
                    key={prop.id}
                    className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <h3 className="font-bold text-navy-900 text-sm line-clamp-1">
                        {prop.name.replace(' [DATA DEMO]', '')}
                      </h3>
                      <p className="text-xs text-slate-500">{prop.neighborhood}</p>
                      <div className="text-sm font-extrabold text-gold-600 mt-2">
                        {formatRupiah(prop.minPriceMonthly)} / bln
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        href={`/kost/${prop.slug}`}
                        className="flex-1 text-center py-2 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors"
                      >
                        Lihat Detail
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(prop.id)}
                        className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                Belum ada kost tersimpan di favorit Anda.
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
