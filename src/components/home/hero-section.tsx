'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SearchBar } from '@/components/layout/search-bar';
import { Building2, Search, Sparkles, ShieldCheck } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { BrandLogo } from '@/components/ui/brand-logo';

export function HeroSection() {
  const { language, triggerSearchWithLogo } = useAppStore();
  const t = translations[language];

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center pt-16 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-navy-950 font-serif">
      {/* Background Graphic & Atmosphere */}
      <div className="absolute inset-0 z-0 opacity-35">
        <Image
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2000&q=80"
          alt="Medan Campus Background"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/90 to-navy-950" />
      </div>

      {/* Large Subtle Official Logo Watermark in Hero Background */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.07] z-0">
        <BrandLogo size="watermark" />
      </div>

      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
        {/* Prominent Centered Official Logo Showcase */}
        <div className="flex flex-col items-center justify-center">
          <BrandLogo size="xl" />
        </div>

        {/* Official Tagline Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-gold-400/30 text-gold-300 text-xs sm:text-sm font-bold tracking-wider">
          <Sparkles className="h-4 w-4 text-gold-400" />
          <span>{t.heroBadge}</span>
        </div>

        {/* Main Headline */}
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            {t.heroTitle1}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500">
              {t.heroTitleHighlight}
            </span>
            .
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-xl text-slate-200 font-normal leading-relaxed">
            {t.heroSubtitle}
          </p>
        </div>

        {/* Search Panel */}
        <div className="pt-2">
          <SearchBar />
        </div>

        {/* Two Clear Primary User Journeys */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm font-bold">
          <Link
            href="/cari"
            onClick={() => triggerSearchWithLogo()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border-2 border-gold-400/40 text-white backdrop-blur-md transition-all hover:scale-105 active:scale-95"
          >
            <Search className="h-4 w-4 text-gold-400" />
            <span>{t.journeyRenterBtn}</span>
          </Link>
          <Link
            href="/owner/tambah"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 hover:from-gold-600 hover:to-gold-500 text-navy-950 shadow-lg shadow-gold-500/25 transition-all hover:scale-105 active:scale-95"
          >
            <Building2 className="h-4 w-4 stroke-[2.5]" />
            <span>{t.journeyOwnerBtn}</span>
          </Link>
        </div>

        {/* Quick Highlights */}
        <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-slate-300 text-xs sm:text-sm border-t border-white/10 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>{t.highlightTransparent}</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="font-bold text-gold-400">8+</span>
            <span>{t.highlightCampuses}</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{t.highlightGps}</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="font-bold text-gold-400">100%</span>
            <span>{t.highlightStudents}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
