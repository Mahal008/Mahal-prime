'use client';

import * as React from 'react';
import Link from 'next/link';
import { Building2, Check, ArrowRight, ShieldCheck, Users, Banknote } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { BrandLogo } from '@/components/ui/brand-logo';

export function OwnerCtaSection() {
  const { language } = useAppStore();
  const t = translations[language];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-navy-950 via-navy-900 to-slate-900 text-white relative overflow-hidden font-serif">
      {/* Subtle Logo Watermark in Background */}
      <div className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 opacity-[0.06]">
        <BrandLogo size="watermark" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/15 border border-gold-400/30 text-gold-300 text-xs font-bold tracking-wide">
            <Building2 className="h-4 w-4" />
            <span>{t.ownerCtaBadge}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            {t.ownerCtaTitle1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500">
              {t.ownerCtaTitle2}
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
            {t.ownerCtaDesc}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="/owner/tambah"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 hover:from-gold-600 hover:to-gold-500 text-navy-950 font-bold shadow-xl shadow-gold-500/25 hover:scale-105 transition-all text-base"
            >
              <span>{t.ownerCtaBtn1}</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/owner"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold transition-all"
            >
              <span>{t.ownerCtaBtn2}</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-slate-800/80 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-gold-500/30 shadow-2xl space-y-6 flex flex-col items-center text-center">
            <BrandLogo size="lg" showBrandText lightText />
            <div className="space-y-3 text-left w-full pt-2">
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-700/50 flex items-start gap-3">
                <Users className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">
                    {language === 'id' ? 'Penyewa Mahasiswa Terverifikasi' : 'Verified Student Renters'}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {language === 'id'
                      ? 'Terhubung langsung dengan mahasiswa UMSU, USU, UNIMED, UMA, dan kampus lainnya.'
                      : 'Connect directly with students from UMSU, USU, UNIMED, UMA, and other Medan campuses.'}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-700/50 flex items-start gap-3">
                <Banknote className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">
                    {language === 'id' ? 'Pencatatan Pembayaran Otomatis' : 'Automated Payment Records'}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {language === 'id'
                      ? 'Semua riwayat tagihan, deposit, dan konfirmasi reservasi tercatat rapi.'
                      : 'All rent invoices, security deposits, and reservation confirmations are neatly recorded.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
