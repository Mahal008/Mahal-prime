'use client';

import * as React from 'react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/main-layout';
import { useAppStore } from '@/lib/store';
import { DEMO_PROPERTIES, UNIVERSITIES } from '@/lib/data';
import { formatRupiah } from '@/lib/utils';
import {
  ShieldAlert,
  Users,
  Building,
  GraduationCap,
  Banknote,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Settings,
  ShieldCheck,
  Search,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { currentUser, customProperties, bookings } = useAppStore();

  const [activeTab, setActiveTab] = React.useState<'properties' | 'users' | 'campuses' | 'bookings'>('properties');
  const [filterQuery, setFilterQuery] = React.useState('');

  const allProps = [...customProperties, ...DEMO_PROPERTIES];

  return (
    <MainLayout>
      <div className="bg-slate-50 min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-navy-900 text-white">
                  Admin Panel
                </span>
                <h1 className="text-xl font-extrabold text-navy-900">
                  Moderasi & Manajemen Mahal Prime
                </h1>
              </div>
              <p className="text-xs text-slate-500">
                Pengawasan listing, integritas verifikasi, kampus Medan, dan data transaksi.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Sistem Aktif (Medan Region)
              </span>
            </div>
          </div>

          {/* Admin KPI Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 space-y-1">
              <div className="text-slate-400 text-xs font-bold uppercase">Total Listing Kost</div>
              <div className="text-2xl font-black text-navy-900">{allProps.length}</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 space-y-1">
              <div className="text-slate-400 text-xs font-bold uppercase">Kampus Terdaftar</div>
              <div className="text-2xl font-black text-navy-900">{UNIVERSITIES.length}</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 space-y-1">
              <div className="text-slate-400 text-xs font-bold uppercase">Total Reservasi</div>
              <div className="text-2xl font-black text-navy-900">{bookings.length}</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 space-y-1">
              <div className="text-slate-400 text-xs font-bold uppercase">Laporan Pengguna</div>
              <div className="text-2xl font-black text-emerald-600">0 Aktif</div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-2 border-b border-slate-200 pb-2">
            {[
              { id: 'properties', label: 'Moderasi Properti' },
              { id: 'campuses', label: 'Kampus & Koordinat GPS' },
              { id: 'bookings', label: 'Reservasi & Pembayaran' },
              { id: 'users', label: 'Manajemen Akun' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab === t.id
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/60'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* TAB 1: PROPERTIES MODERATION */}
          {activeTab === 'properties' && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-5">
              <h2 className="text-base font-extrabold text-navy-900">
                Daftar Properti Kost untuk Peninjauan
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                    <tr>
                      <th className="p-3">Nama Kost</th>
                      <th className="p-3">Lokasi</th>
                      <th className="p-3">Kampus Terdekat</th>
                      <th className="p-3">Tarif Min.</th>
                      <th className="p-3">Status Verifikasi</th>
                      <th className="p-3">Tindakan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {allProps.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-navy-900">
                          {p.name.replace(' [DATA DEMO]', '')}
                        </td>
                        <td className="p-3 text-slate-600">{p.neighborhood}</td>
                        <td className="p-3 font-semibold text-gold-700">
                          {p.nearestCampus.shortName} ({p.nearestCampus.distanceMeters}m)
                        </td>
                        <td className="p-3 font-bold text-navy-900">
                          {formatRupiah(p.minPriceMonthly)}
                        </td>
                        <td className="p-3">
                          {p.isVerified ? (
                            <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                              Terverifikasi
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold text-[10px]">
                              Perlu Tinjauan
                            </span>
                          )}
                        </td>
                        <td className="p-3">
                          <Link
                            href={`/kost/${p.slug}`}
                            className="text-navy-900 hover:text-gold-600 font-bold hover:underline"
                          >
                            Periksa
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: CAMPUSES & GPS COORDINATES */}
          {activeTab === 'campuses' && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-5">
              <h2 className="text-base font-extrabold text-navy-900">
                Pusat Koordinat GPS Kampus di Kota Medan
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                    <tr>
                      <th className="p-3">Kode</th>
                      <th className="p-3">Nama Universitas</th>
                      <th className="p-3">Alamat Kampus Utama</th>
                      <th className="p-3">Latitude (GPS)</th>
                      <th className="p-3">Longitude (GPS)</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {UNIVERSITIES.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50">
                        <td className="p-3 font-black text-navy-900">{u.shortName}</td>
                        <td className="p-3 font-semibold text-slate-800">{u.name}</td>
                        <td className="p-3 text-slate-600">{u.address}</td>
                        <td className="p-3 font-mono text-slate-500">{u.latitude}</td>
                        <td className="p-3 font-mono text-slate-500">{u.longitude}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                            Terkoordinat
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: BOOKINGS & AUDIT */}
          {activeTab === 'bookings' && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-5">
              <h2 className="text-base font-extrabold text-navy-900">
                Log Transaksi & Reservasi Platform
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                    <tr>
                      <th className="p-3">Ref. Booking</th>
                      <th className="p-3">Penyewa</th>
                      <th className="p-3">Properti</th>
                      <th className="p-3">Nilai Tagihan</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Metode Bayar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bookings.map((b) => (
                      <tr key={b.id} className="hover:bg-slate-50">
                        <td className="p-3 font-mono font-bold text-navy-900">{b.bookingRef}</td>
                        <td className="p-3 text-slate-700">{b.renterName}</td>
                        <td className="p-3 text-slate-700">{b.propertyName.replace(' [DATA DEMO]', '')}</td>
                        <td className="p-3 font-black text-gold-600">{formatRupiah(b.totalDueNow)}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold text-[10px]">
                            {b.status}
                          </span>
                        </td>
                        <td className="p-3 text-slate-500">{b.paymentMethod || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: USERS */}
          {activeTab === 'users' && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-4">
              <h2 className="text-base font-extrabold text-navy-900">Akun Pengguna Terdaftar</h2>
              <p className="text-xs text-slate-500">
                Peran Renter, Owner, dan Admin dipisahkan dengan kontrol hak akses ketat.
              </p>
              <div className="p-4 rounded-2xl bg-slate-50 text-xs text-slate-600 space-y-1">
                <div>• Akun Demo Penyewa: Dimas Pratama (dimas.pratama@mhs.usu.ac.id)</div>
                <div>• Akun Demo Pemilik Kost: Hj. Siti Aisyah Lubis (ibu.siti.aisyah@gmail.com)</div>
                <div>• Akun Demo Administrator: Administrator Mahal Prime (admin@mahalprime.id)</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
