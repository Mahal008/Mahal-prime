'use client';

import * as React from 'react';
import Link from 'next/link';
import { PropertyCard } from '@/components/layout/property-card';
import { DEMO_PROPERTIES } from '@/lib/data';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { BrandLogo } from '@/components/ui/brand-logo';
import { Sparkles, ArrowRight } from 'lucide-react';

export function FeaturedSection() {
  const [filter, setFilter] = React.useState<'all' | 'putri' | 'putra' | 'campur' | 'umsu' | 'usu'>('all');
  const { toggleFavorite, isFavorite, language, triggerSearchWithLogo, customProperties } = useAppStore();
  const t = translations[language];

  const allProperties = React.useMemo(() => {
    return [...customProperties, ...DEMO_PROPERTIES];
  }, [customProperties]);

  const filteredProperties = React.useMemo(() => {
    if (filter === 'all') return allProperties.slice(0, 9);
    if (filter === 'putri') return allProperties.filter((p) => p.genderPolicy === 'putri');
    if (filter === 'putra') return allProperties.filter((p) => p.genderPolicy === 'putra');
    if (filter === 'campur') return allProperties.filter((p) => p.genderPolicy === 'campur');
    if (filter === 'umsu') return allProperties.filter((p) => p.nearestCampus.univId === 'umsu');
    if (filter === 'usu') return allProperties.filter((p) => p.nearestCampus.univId === 'usu');
    return allProperties.slice(0, 9);
  }, [filter, allProperties]);

  const handleFilterChange = (nextFilter: typeof filter) => {
    triggerSearchWithLogo(() => {
      setFilter(nextFilter);
    });
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden font-serif">
      {/* Subtle Background Logo Watermark */}
      <div className="pointer-events-none absolute -left-32 top-1/2 -translate-y-1/2 opacity-[0.035]">
        <BrandLogo size="watermark" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-10">
        {/* Header & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-700 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
              <Sparkles className="h-4 w-4" />
              <span>{t.featuredBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              {t.featuredTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl">
              {t.featuredSubtitle}
            </p>
          </div>

          {/* Quick Filter Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            {[
              { id: 'all', label: t.tabAll },
              { id: 'putri', label: t.tabPutri },
              { id: 'putra', label: t.tabPutra },
              { id: 'campur', label: t.tabCampur },
              { id: 'umsu', label: `${t.nearPrefix} UMSU` },
              { id: 'usu', label: `${t.nearPrefix} USU` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterChange(tab.id as typeof filter)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  filter === tab.id
                    ? 'bg-navy-900 text-gold-400 shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProperties.map((prop) => (
            <PropertyCard
              key={prop.id}
              id={prop.id}
              name={prop.name}
              slug={prop.slug}
              type={prop.type}
              coverImage={prop.coverImage}
              neighborhood={prop.neighborhood}
              city={prop.city}
              nearestCampus={{
                shortName: prop.nearestCampus.shortName,
                distanceMeters: prop.nearestCampus.distanceMeters,
              }}
              minPriceMonthly={prop.minPriceMonthly}
              genderPolicy={prop.genderPolicy}
              isAvailable={prop.rooms.some((r) => r.isAvailable)}
              isVerified={prop.isVerified}
              isFeatured={prop.isFeatured}
              facilities={prop.facilities}
              initialFavorited={isFavorite(prop.id)}
              onToggleFavorite={() => toggleFavorite(prop.id)}
            />
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center pt-6">
          <Link
            href="/cari"
            onClick={() => triggerSearchWithLogo()}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-navy-900 text-white text-sm font-bold shadow-lg hover:bg-gold-500 hover:text-navy-950 transition-all hover:scale-105 active:scale-95"
          >
            <span>
              {t.viewAllPropertiesPrefix} {DEMO_PROPERTIES.length} {t.viewAllPropertiesSuffix}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
