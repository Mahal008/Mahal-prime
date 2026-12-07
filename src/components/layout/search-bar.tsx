'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, GraduationCap, DollarSign, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';

export const UNIVERSITIES = [
  { id: 'umsu', shortName: 'UMSU', name: 'Universitas Muhammadiyah Sumatera Utara' },
  { id: 'usu', shortName: 'USU', name: 'Universitas Sumatera Utara' },
  { id: 'unimed', shortName: 'UNIMED', name: 'Universitas Negeri Medan' },
  { id: 'uma', shortName: 'UMA', name: 'Universitas Medan Area' },
  { id: 'uin-su', shortName: 'UIN SU', name: 'UIN Sumatera Utara' },
  { id: 'unpri', shortName: 'UNPRI', name: 'Universitas Prima Indonesia' },
  { id: 'uhn', shortName: 'UHN', name: 'Universitas HKBP Nommensen' },
  { id: 'polmed', shortName: 'POLMED', name: 'Politeknik Negeri Medan' },
];

export function SearchBar() {
  const router = useRouter();
  const { language, triggerSearchWithLogo } = useAppStore();
  const t = translations[language];

  const [selectedUniversity, setSelectedUniversity] = React.useState('');
  const [location, setLocation] = React.useState('');
  const [priceIndex, setPriceIndex] = React.useState('0');

  const priceRanges = [
    { label: t.priceAll, min: 0, max: 0 },
    { label: t.priceUnder750, min: 0, max: 750000 },
    { label: t.price750to1200, min: 750000, max: 1200000 },
    { label: t.price1200to2000, min: 1200000, max: 2000000 },
    { label: t.priceAbove2000, min: 2000000, max: 0 },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedUniversity) params.set('univ', selectedUniversity);
    if (location.trim()) params.set('q', location.trim());
    const range = priceRanges[Number(priceIndex)];
    if (range && range.min > 0) params.set('minPrice', range.min.toString());
    if (range && range.max > 0) params.set('maxPrice', range.max.toString());

    triggerSearchWithLogo(() => {
      router.push(`/cari?${params.toString()}`);
    });
  };

  const handleQuickCampus = (univId: string) => {
    triggerSearchWithLogo(() => {
      router.push(`/cari?univ=${univId}`);
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto font-serif">
      {/* Main Glass Search Card */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-4 sm:p-6 shadow-2xl border-2 border-gold-300/60 ring-1 ring-slate-900/5">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          {/* University Picker */}
          <div className="space-y-1.5 p-2 rounded-2xl hover:bg-slate-50 transition-colors text-left">
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <GraduationCap className="h-4 w-4 text-gold-500" />
              {t.searchUnivLabel}
            </label>
            <select
              value={selectedUniversity}
              onChange={(e) => setSelectedUniversity(e.target.value)}
              className="w-full bg-transparent font-bold text-navy-900 text-sm focus:outline-none cursor-pointer"
            >
              <option value="">{t.searchAllUniv}</option>
              {UNIVERSITIES.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.shortName} — {u.name}
                </option>
              ))}
            </select>
          </div>

          {/* Location / Area */}
          <div className="space-y-1.5 p-2 rounded-2xl hover:bg-slate-50 transition-colors md:border-l md:border-slate-200 md:pl-4 text-left">
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <MapPin className="h-4 w-4 text-brand-blue" />
              {t.searchLocLabel}
            </label>
            <input
              type="text"
              placeholder={t.searchLocPlaceholder}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-transparent font-bold text-navy-900 text-sm placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          {/* Price Range */}
          <div className="space-y-1.5 p-2 rounded-2xl hover:bg-slate-50 transition-colors md:border-l md:border-slate-200 md:pl-4 text-left">
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <DollarSign className="h-4 w-4 text-emerald-500" />
              {t.searchPriceLabel}
            </label>
            <select
              value={priceIndex}
              onChange={(e) => setPriceIndex(e.target.value)}
              className="w-full bg-transparent font-bold text-navy-900 text-sm focus:outline-none cursor-pointer"
            >
              {priceRanges.map((r, idx) => (
                <option key={idx} value={idx}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          {/* Search Button */}
          <div className="p-1">
            <Button
              type="submit"
              className="w-full h-13 rounded-2xl bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 text-navy-950 font-black shadow-lg shadow-gold-500/25 hover:shadow-xl hover:shadow-gold-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-base"
            >
              <Search className="h-5 w-5 stroke-[2.5]" />
              {t.searchBtn}
            </Button>
          </div>
        </form>

        {/* Quick Access Campus Chips */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-slate-500 mr-1">{t.quickCampusLabel}</span>
          {UNIVERSITIES.slice(0, 5).map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => handleQuickCampus(u.id)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100/90 text-navy-800 font-bold hover:bg-gold-50 hover:text-gold-700 hover:border-gold-300 border border-transparent transition-all"
            >
              {t.nearPrefix} {u.shortName}
            </button>
          ))}
          <button
            type="button"
            onClick={() => router.push('/kampus')}
            className="inline-flex items-center gap-0.5 text-brand-blue font-bold hover:underline ml-1"
          >
            {t.viewAllCampus}
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
