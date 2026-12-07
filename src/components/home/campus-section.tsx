'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { UNIVERSITIES } from '@/lib/data';
import { GraduationCap, ArrowRight, MapPin } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';

export function CampusSection() {
  const router = useRouter();
  const { language, triggerSearchWithLogo } = useAppStore();
  const t = translations[language];

  const handleCampusClick = (e: React.MouseEvent, univId: string) => {
    e.preventDefault();
    triggerSearchWithLogo(() => {
      router.push(`/cari?univ=${univId}`);
    });
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-b border-slate-200/60 font-serif">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-700 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
              <GraduationCap className="h-4 w-4" />
              <span>{t.campusBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              {t.campusTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl">
              {t.campusSubtitle}
            </p>
          </div>

          <Link
            href="/kampus"
            className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-gold-600 group transition-colors shrink-0"
          >
            <span>{t.campusViewAll}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Universities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {UNIVERSITIES.map((univ) => (
            <a
              key={univ.id}
              href={`/cari?univ=${univ.id}`}
              onClick={(e) => handleCampusClick(e, univ.id)}
              className="group relative flex flex-col rounded-3xl bg-white border border-slate-100 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden cursor-pointer"
            >
              {/* Campus Photo */}
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-100 mb-4">
                <Image
                  src={univ.image}
                  alt={univ.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <span className="text-xs font-bold uppercase tracking-wider bg-gold-500/90 text-navy-950 px-2.5 py-0.5 rounded-md">
                    {univ.shortName}
                  </span>
                  <span className="text-[11px] font-medium text-slate-200">
                    {univ.campusCount} {t.campusLocationsCount}
                  </span>
                </div>
              </div>

              {/* Title & Details */}
              <h3 className="font-bold text-navy-900 text-base group-hover:text-gold-600 transition-colors line-clamp-1">
                {univ.name}
              </h3>
              <p className="mt-1 flex items-start gap-1.5 text-xs text-slate-500 line-clamp-2">
                <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>{univ.address}</span>
              </p>

              {/* Footer CTA */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-navy-900 group-hover:text-gold-600">
                <span>{t.campusCardCta}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
