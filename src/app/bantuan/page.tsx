'use client';

import * as React from 'react';
import { MainLayout } from '@/components/layout/main-layout';
import { HelpCircle, ChevronDown, MessageSquare, ShieldAlert, CreditCard, RefreshCw } from 'lucide-react';

export default function BantuanPage() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  const faqs = [
    {
      q: 'Bagaimana cara melakukan pemesanan kost di Mahal Prime?',
      a: 'Pilih kost yang Anda inginkan, tentukan tipe kamar yang masih tersedia, pilih tanggal mulai tinggal dan durasi sewa, lalu klik "Ajukan Reservasi Kamar". Pemilik kost akan meninjau dan mengonfirmasi ketersediaan kamar sebelum Anda melanjutkan ke pembayaran.',
    },
    {
      q: 'Apakah harga yang tertera di website sudah termasuk biaya listrik dan air?',
      a: 'Tiap properti memiliki ketentuan masing-masing yang ditampilkan secara jelas pada bagian rincian properti. Sebagian kost menyertakan listrik & air ke dalam sewa bulanan, sementara lainnya menggunakan sistem meteran atau token listrik mandiri.',
    },
    {
      q: 'Bagaimana sistem pembayaran di Mahal Prime?',
      a: 'Mahal Prime dirancang untuk terintegrasi dengan Payment Gateway berlisensi Bank Indonesia (Midtrans/Xendit) dengan metode Virtual Account (BCA, Mandiri, BRI, BNI), QRIS, serta e-Wallet. Selama dalam masa uji coba (Sandbox Mode), simulasi pembayaran dapat dilakukan tanpa memotong saldo nyata Anda.',
    },
    {
      q: 'Apakah uang jaminan (deposit) dapat dikembalikan?',
      a: 'Ya, uang jaminan (security deposit) dikembalikan oleh pemilik kost di akhir masa sewa, setelah dilakukan pengecekan kondisi kamar dan penyelesaian seluruh tagihan listrik/fasilitas sesuai perjanjian sewa.',
    },
    {
      q: 'Bagaimana jika saya menemukan iklan kost yang mencurigakan atau tidak sesuai?',
      a: 'Setiap halaman detail properti dilengkapi tombol "Laporkan Iklan Ini". Tim moderasi Mahal Prime akan menindaklanjuti laporan Anda dan menonaktifkan properti jika terbukti melanggar ketentuan.',
    },
    {
      q: 'Apakah pemilik kost bisa membatalkan reservasi?',
      a: 'Pemilik kost berhak menolak atau menyetujui permintaan reservasi baru. Apabila pengajuan ditolak, status booking akan berubah menjadi "Ditolak" dan pengguna dapat memilih opsi kost lainnya.',
    },
  ];

  return (
    <MainLayout>
      <div className="bg-slate-50 min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gold-100 text-gold-800 border border-gold-300">
              <HelpCircle className="h-4 w-4" />
              <span>Pusat Bantuan & FAQ</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              Pertanyaan yang Sering Diajukan
            </h1>
            <p className="text-slate-600 text-sm sm:text-base">
              Temukan jawaban seputar pencarian kost, pengajuan reservasi, pembayaran, dan ketentuan sewa di Medan.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-navy-900 text-sm sm:text-base hover:text-gold-600"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-gold-500' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Contact Support Box */}
          <div className="bg-gradient-to-r from-navy-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center sm:text-left">
              <h3 className="font-extrabold text-lg text-white">Butuh Bantuan Lebih Lanjut?</h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Tim layanan bantuan Mahal Prime Medan siap mendampingi mahasiswa dan pemilik kost.
              </p>
            </div>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs sm:text-sm shrink-0 transition-all shadow-md"
            >
              Hubungi WhatsApp Bantuan
            </a>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
