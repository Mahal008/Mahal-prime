'use client';

import * as React from 'react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/main-layout';
import { useAppStore, BookingRecord } from '@/lib/store';
import { formatRupiah } from '@/lib/utils';
import {
  CreditCard,
  QrCode,
  Building,
  CheckCircle2,
  Clock,
  Printer,
  ShieldCheck,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';

export default function ReservasiPembayaranPage() {
  const { currentUser, bookings, processPayment } = useAppStore();

  const myBookings = bookings.filter((b) => b.renterId === currentUser?.id);
  const [selectedBookingId, setSelectedBookingId] = React.useState<string>(
    myBookings[0]?.id || ''
  );
  const [selectedPaymentMethod, setSelectedPaymentMethod] = React.useState<string>('BCA Virtual Account');
  const [isProcessing, setIsProcessing] = React.useState<boolean>(false);
  const [showReceiptModal, setShowReceiptModal] = React.useState<boolean>(false);

  const selectedBooking = myBookings.find((b) => b.id === selectedBookingId) || myBookings[0];

  const handleSimulatePayment = () => {
    if (!selectedBooking) return;
    setIsProcessing(true);

    setTimeout(() => {
      processPayment(selectedBooking.id, selectedPaymentMethod);
      setIsProcessing(false);
      setShowReceiptModal(true);
    }, 1200);
  };

  return (
    <MainLayout>
      <div className="bg-slate-50 min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Gerbang Pembayaran & Reservasi
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight">
              Status Reservasi & Pembayaran Online
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Lingkungan uji coba (Sandbox Mode) siap integrasi gateway pembayaran lokal Indonesia (Midtrans / Xendit).
            </p>
          </div>

          {/* Sandbox Notice Banner */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <strong className="font-bold">Mode Pengujian Pembayaran (Sandbox Test Mode):</strong>
              <p className="text-amber-800 text-xs leading-relaxed">
                Platform ini sedang berjalan dalam mode demonstrasi. Simulasi pembayaran di bawah ini tidak akan memotong saldo nyata dan berfungsi untuk memverifikasi alur otomatis perubahan status booking, proteksi ketersediaan kamar, dan penerbitan tanda terima resmi.
              </p>
            </div>
          </div>

          {myBookings.length > 0 && selectedBooking ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Bookings Selector & Detail */}
              <div className="lg:col-span-7 space-y-6">
                {/* Select Booking if multiple */}
                {myBookings.length > 1 && (
                  <div className="space-y-1.5 bg-white p-4 rounded-2xl border border-slate-200/80">
                    <label className="text-xs font-bold uppercase text-slate-500">
                      Pilih Reservasi yang Ingin Dikelola:
                    </label>
                    <select
                      value={selectedBooking.id}
                      onChange={(e) => setSelectedBookingId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-navy-900 cursor-pointer"
                    >
                      {myBookings.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.bookingRef} — {b.propertyName.replace(' [DATA DEMO]', '')} (Status:{' '}
                          {b.status})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Booking Status Card */}
                <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-slate-200/80 space-y-5">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <div>
                      <span className="text-[11px] font-semibold text-slate-400">Nomor Referensi</span>
                      <div className="font-mono text-base font-extrabold text-navy-900">
                        {selectedBooking.bookingRef}
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        selectedBooking.status === 'confirmed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : selectedBooking.status === 'pending_owner'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {selectedBooking.status === 'confirmed'
                        ? 'LUNAS & DIKONFIRMASI'
                        : selectedBooking.status === 'pending_owner'
                        ? 'MENUNGGU PERSETUJUAN PEMILIK'
                        : 'MENUNGGU PEMBAYARAN'}
                    </span>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm">
                    <div className="font-bold text-navy-900 text-base">
                      {selectedBooking.propertyName}
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs text-slate-600 bg-slate-50 p-4 rounded-2xl">
                      <div>
                        <span className="text-slate-400 block">Kamar:</span>
                        <strong className="text-navy-900">{selectedBooking.room.name}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Mulai Tinggal:</span>
                        <strong className="text-navy-900">{selectedBooking.checkInDate}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Durasi Sewa:</span>
                        <strong className="text-navy-900">{selectedBooking.durationMonths} Bulan</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Metode Pembayaran:</span>
                        <strong className="text-navy-900">
                          {selectedBooking.paymentMethod || 'Belum dipilih'}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Actions for Confirmed Booking */}
                  {selectedBooking.status === 'confirmed' && (
                    <div className="pt-2 flex gap-3">
                      <button
                        type="button"
                        onClick={() => setShowReceiptModal(true)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors shadow-sm"
                      >
                        <Printer className="h-4 w-4" />
                        <span>Cetak Tanda Terima (Kwitansi)</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Payment Methods & Checkout */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-slate-200/80 space-y-6">
                  <h3 className="font-extrabold text-navy-900 text-base flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-gold-500" />
                    <span>Rincian Pembayaran Awal</span>
                  </h3>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Sewa Kamar (Bulan ke-1):</span>
                      <strong className="text-navy-900">
                        {formatRupiah(selectedBooking.monthlyPrice)}
                      </strong>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Uang Jaminan (Deposit):</span>
                      <strong className="text-navy-900">
                        {formatRupiah(selectedBooking.depositAmount)}
                      </strong>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Biaya Platform Mahal Prime:</span>
                      <strong className="text-navy-900">
                        {formatRupiah(selectedBooking.platformFee)}
                      </strong>
                    </div>
                    <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                      <span className="font-bold text-navy-900 text-sm">Total Tagihan Awal:</span>
                      <span className="font-black text-gold-600 text-xl">
                        {formatRupiah(selectedBooking.totalDueNow)}
                      </span>
                    </div>
                  </div>

                  {selectedBooking.status !== 'confirmed' ? (
                    <div className="space-y-4 pt-3 border-t border-slate-100">
                      <label className="text-xs font-bold uppercase text-slate-500 block">
                        Pilih Metode Pembayaran
                      </label>
                      <div className="space-y-2 text-xs">
                        {[
                          { id: 'BCA Virtual Account', icon: Building, desc: 'Verifikasi instan otomatis' },
                          { id: 'Mandiri Virtual Account', icon: Building, desc: 'Verifikasi instan otomatis' },
                          { id: 'QRIS (GoPay/ShopeePay/Dana)', icon: QrCode, desc: 'Scan barcode semua e-wallet' },
                          { id: 'BRI Virtual Account (BRIVA)', icon: Building, desc: 'Melalui ATM / BRImo' },
                        ].map((m) => (
                          <label
                            key={m.id}
                            className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                              selectedPaymentMethod === m.id
                                ? 'bg-gold-50/50 border-gold-500 shadow-sm'
                                : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <input
                              type="radio"
                              name="paymentMethod"
                              checked={selectedPaymentMethod === m.id}
                              onChange={() => setSelectedPaymentMethod(m.id)}
                              className="accent-gold-500"
                            />
                            <div className="flex-1">
                              <div className="font-bold text-navy-900">{m.id}</div>
                              <div className="text-[10px] text-slate-400">{m.desc}</div>
                            </div>
                          </label>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={handleSimulatePayment}
                        disabled={isProcessing}
                        className="w-full py-4 rounded-2xl bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 hover:from-gold-600 hover:to-gold-500 text-navy-950 font-black shadow-lg shadow-gold-500/25 transition-all text-sm flex items-center justify-center gap-2"
                      >
                        {isProcessing ? (
                          <span>Memproses Pembayaran Sandbox...</span>
                        ) : (
                          <>
                            <span>Simulasi Bayar ({selectedPaymentMethod})</span>
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-emerald-50 text-emerald-800 text-xs text-center space-y-1">
                      <div className="font-bold text-sm">Pembayaran Berhasil Diverifikasi</div>
                      <p>Kamar telah dikunci atas nama Anda. Tanda terima resmi telah diterbitkan.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl text-center border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-navy-900">Belum Ada Pengajuan Reservasi</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Silakan cari kost dan ajukan sewa kamar untuk melihat rincian pembayaran di halaman ini.
              </p>
              <Link
                href="/cari"
                className="inline-block px-6 py-2.5 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors"
              >
                Cari Kost Sekarang
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* PRINTABLE RECEIPT MODAL */}
      {showReceiptModal && selectedBooking && (
        <div className="fixed inset-0 z-50 bg-navy-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6">
            <div className="flex justify-between items-start border-b border-slate-200 pb-4">
              <div>
                <span className="text-[10px] font-bold tracking-widest uppercase text-gold-600">
                  Tanda Terima Resmi • Mahal Prime
                </span>
                <h3 className="text-lg font-black text-navy-900">Bukti Pembayaran Kost</h3>
              </div>
              <button
                onClick={() => setShowReceiptModal(false)}
                className="text-xs font-bold text-slate-400 hover:text-slate-600"
              >
                ✕ Tutup
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-700">
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-slate-50">
                <div>
                  <span className="text-slate-400 block text-[10px]">Nomor Referensi:</span>
                  <strong className="font-mono text-navy-900">{selectedBooking.bookingRef}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Tanggal Transaksi:</span>
                  <strong className="text-navy-900">{new Date().toLocaleDateString('id-ID')}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Nama Penyewa:</span>
                  <strong className="text-navy-900">{selectedBooking.renterName}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Metode:</span>
                  <strong className="text-navy-900">{selectedBooking.paymentMethod}</strong>
                </div>
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-3">
                <div className="flex justify-between">
                  <span>Properti:</span>
                  <strong className="text-navy-900">{selectedBooking.propertyName}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Kamar:</span>
                  <strong className="text-navy-900">{selectedBooking.room.name}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Sewa Bulan Pertama:</span>
                  <span>{formatRupiah(selectedBooking.monthlyPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Uang Jaminan (Deposit):</span>
                  <span>{formatRupiah(selectedBooking.depositAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Biaya Layanan Platform:</span>
                  <span>{formatRupiah(selectedBooking.platformFee)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-extrabold text-navy-900">
                  <span>Total yang Dibayar:</span>
                  <span className="text-gold-600">{formatRupiah(selectedBooking.totalDueNow)}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-[11px] text-center font-medium">
                Status: TERBAYAR (LUNAS) • Transaksi Resmi Tercatat di Sistem Mahal Prime
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                <Printer className="h-4 w-4" />
                <span>Cetak PDF</span>
              </button>
              <button
                type="button"
                onClick={() => setShowReceiptModal(false)}
                className="px-6 py-2 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors"
              >
                Selesai
              </button>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
