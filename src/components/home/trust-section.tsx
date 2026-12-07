'use client';

import * as React from 'react';
import { Shield, Eye, MessageSquare, AlertCircle, Award, Lock } from 'lucide-react';

export function TrustSection() {
  const trustPoints = [
    {
      icon: Eye,
      title: 'Harga Transparan & Tanpa Mark-up',
      desc: 'Semua harga sewa, uang jaminan (deposit), serta ketentuan listrik/air dicantumkan secara gamblang tanpa biaya tersembunyi.',
    },
    {
      icon: Shield,
      title: 'Verifikasi Fisik & Identitas Properti',
      desc: 'Tim kurasi Mahal Prime meninjau keabsahan lokasi dan identitas pengelola sebelum menyematkan label terverifikasi resmi.',
    },
    {
      icon: MessageSquare,
      title: 'Komunikasi Langsung dengan Pemilik',
      desc: 'Fitur perpesanan internal memungkinkan tanya-jawab dan janjian survei sebelum mengambil keputusan final.',
    },
    {
      icon: Lock,
      title: 'Sistem Pembayaran Aman (Sandbox Ready)',
      desc: 'Dirancang untuk terintegrasi dengan Payment Gateway berlisensi Bank Indonesia (Virtual Account, QRIS, E-Wallet).',
    },
    {
      icon: AlertCircle,
      title: 'Pelaporan Iklan Mencurigakan',
      desc: 'Pengguna dapat dengan mudah melaporkan informasi tidak akurat atau indikasi penipuan langsung ke tim moderasi kami.',
    },
    {
      icon: Award,
      title: 'Ulasan Khusus Penghuni Nyata',
      desc: 'Hanya penyewa yang menyelesaikan masa tinggal terkonfirmasi yang diizinkan mempublikasikan ulasan dan rating objektif.',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Kepercayaan & Keamanan
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
            Standar Transparansi untuk Ketenangan Hatimu
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Kami membangun Mahal Prime atas dasar kejujuran data dan perlindungan kepentingan kedua belah pihak — baik perantau baru maupun pemilik kost lokal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {trustPoints.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-4 p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-gold-300 hover:bg-gold-50/20 transition-all group"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-navy-900 shadow-sm border border-slate-200 group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors">
                  <Icon className="h-6 w-6 stroke-[2]" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-bold text-navy-900 text-base group-hover:text-gold-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
