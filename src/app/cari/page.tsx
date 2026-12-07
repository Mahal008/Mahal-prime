'use client';

export const dynamic = 'force-dynamic';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { MainLayout } from '@/components/layout/main-layout';
import { PropertyCard } from '@/components/layout/property-card';
import { BrandLogo } from '@/components/ui/brand-logo';
import { DEMO_PROPERTIES, UNIVERSITIES } from '@/lib/data';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import {
  Search,
  SlidersHorizontal,
  X,
  MapPin,
  GraduationCap,
  RotateCcw,
  LayoutGrid,
  Map as MapIcon,
  ChevronDown,
} from 'lucide-react';
import { formatRupiah } from '@/lib/utils';

function SearchContent() {
  const searchParams = useSearchParams();

  // Search & Filter State
  const [selectedUniv, setSelectedUniv] = React.useState<string>(searchParams.get('univ') || '');
  const [searchQuery, setSearchQuery] = React.useState<string>(searchParams.get('q') || '');
  const [genderPolicy, setGenderPolicy] = React.useState<string>('all');
  const [minPrice, setMinPrice] = React.useState<number>(
    Number(searchParams.get('minPrice')) || 0
  );
  const [maxPrice, setMaxPrice] = React.useState<number>(
    Number(searchParams.get('maxPrice')) || 3000000
  );
  const [requireAC, setRequireAC] = React.useState<boolean>(false);
  const [requireWiFi, setRequireWiFi] = React.useState<boolean>(false);
  const [requireBathInside, setRequireBathInside] = React.useState<boolean>(false);
  const [sortBy, setSortBy] = React.useState<'relevant' | 'price_asc' | 'price_desc' | 'distance'>(
    'relevant'
  );
  const [viewMode, setViewMode] = React.useState<'grid' | 'map'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = React.useState<boolean>(false);

  const { isFavorite, toggleFavorite, customProperties, language, triggerSearchWithLogo } = useAppStore();
  const t = translations[language];

  // Combine demo properties and any owner-submitted custom properties
  const allProperties = React.useMemo(() => {
    return [...customProperties, ...DEMO_PROPERTIES];
  }, [customProperties]);

  // Filter & Sort Logic
  const filteredProperties = React.useMemo(() => {
    let result = [...allProperties];

    // Filter by university
    if (selectedUniv) {
      result = result.filter((p) => p.nearestCampus.univId === selectedUniv);
    }

    // Filter by text query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.neighborhood.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q)
      );
    }

    // Filter by gender policy
    if (genderPolicy !== 'all') {
      result = result.filter((p) => p.genderPolicy === genderPolicy);
    }

    // Filter by price range
    result = result.filter(
      (p) => p.minPriceMonthly >= minPrice && p.minPriceMonthly <= maxPrice
    );

    // Filter by facilities
    if (requireAC) {
      result = result.filter((p) => p.facilities.some((f) => f.toLowerCase().includes('ac')));
    }
    if (requireWiFi) {
      result = result.filter((p) => p.facilities.some((f) => f.toLowerCase().includes('wifi')));
    }
    if (requireBathInside) {
      result = result.filter(
        (p) =>
          p.rooms.some((r) => r.bathroomType === 'dalam') ||
          p.facilities.some((f) => f.toLowerCase().includes('mandi dalam'))
      );
    }

    // Sorting
    if (sortBy === 'price_asc') {
      result.sort((a, b) => a.minPriceMonthly - b.minPriceMonthly);
    } else if (sortBy === 'price_desc') {
      result.sort((a, b) => b.minPriceMonthly - a.minPriceMonthly);
    } else if (sortBy === 'distance') {
      result.sort((a, b) => a.nearestCampus.distanceMeters - b.nearestCampus.distanceMeters);
    }

    return result;
  }, [
    allProperties,
    selectedUniv,
    searchQuery,
    genderPolicy,
    minPrice,
    maxPrice,
    requireAC,
    requireWiFi,
    requireBathInside,
    sortBy,
  ]);

  const handleUniversityChange = (univId: string) => {
    triggerSearchWithLogo(() => {
      setSelectedUniv(univId);
    }, 950);
  };

  const handleGenderChange = (policy: string) => {
    triggerSearchWithLogo(() => {
      setGenderPolicy(policy);
    }, 850);
  };

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerSearchWithLogo(undefined, 950);
  };

  const handleResetFilters = () => {
    triggerSearchWithLogo(() => {
      setSelectedUniv('');
      setSearchQuery('');
      setGenderPolicy('all');
      setMinPrice(0);
      setMaxPrice(3000000);
      setRequireAC(false);
      setRequireWiFi(false);
      setRequireBathInside(false);
      setSortBy('relevant');
    }, 850);
  };

  const selectedUnivData = UNIVERSITIES.find((u) => u.id === selectedUniv);

  return (
    <MainLayout>
      <div className="relative bg-slate-50 min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Subtle Background Logo Watermark */}
        <div className="pointer-events-none fixed inset-0 flex items-center justify-center opacity-[0.03] z-0">
          <BrandLogo size="watermark" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-6">
          {/* Top Search Bar & Proximity Context Banner */}
          <form
            onSubmit={handleSearchFormSubmit}
            className="bg-white rounded-3xl p-4 sm:p-6 shadow-sm border border-slate-200/80 space-y-4"
          >
            <div className="flex flex-col md:flex-row items-center gap-3">
              {/* Search text input */}
              <div className="relative flex-1 w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  placeholder={
                    language === 'id'
                      ? 'Cari nama kost, kelurahan, atau jalan di Medan...'
                      : 'Search kost name, neighborhood, or street in Medan...'
                  }
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* University Selector */}
              <div className="relative w-full md:w-72">
                <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gold-500" />
                <select
                  value={selectedUniv}
                  onChange={(e) => handleUniversityChange(e.target.value)}
                  className="w-full pl-12 pr-10 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-semibold text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/50 appearance-none cursor-pointer"
                >
                  <option value="">{t.hero.allAreas}</option>
                  {UNIVERSITIES.map((u) => (
                    <option key={u.id} value={u.id}>
                      {t.hero.nearChip} {u.shortName} ({u.name})
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              </div>

              {/* Search Submit Button with Logo Trigger */}
              <button
                type="submit"
                className="w-full md:w-auto px-6 py-3 rounded-2xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Search className="h-4 w-4" />
                <span>{t.hero.searchBtn}</span>
              </button>

              {/* Mobile Filter Toggle Button */}
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
                className="w-full md:hidden flex items-center justify-center gap-2 py-3 rounded-2xl bg-navy-900 text-white font-bold text-sm"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>{language === 'id' ? 'Filter Pencarian' : 'Search Filters'}</span>
              </button>
            </div>

            {/* University Selection Context Notice */}
            {selectedUnivData && (
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-gold-50 border border-gold-200 text-xs sm:text-sm text-navy-900">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-500 text-navy-950 font-bold text-xs">
                    ✓
                  </span>
                  <span>
                    {language === 'id' ? (
                      <>
                        Menampilkan kost yang dihitung berdasarkan <strong>jarak GPS nyata</strong> ke{' '}
                        <strong>
                          {selectedUnivData.name} ({selectedUnivData.shortName})
                        </strong>
                        .
                      </>
                    ) : (
                      <>
                        Showing kost properties calculated using <strong>real GPS distance</strong> to{' '}
                        <strong>
                          {selectedUnivData.name} ({selectedUnivData.shortName})
                        </strong>
                        .
                      </>
                    )}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleUniversityChange('')}
                  className="text-gold-700 hover:underline font-bold text-xs shrink-0 ml-2"
                >
                  {language === 'id' ? 'Tampilkan Semua Kampus' : 'Show All Campuses'}
                </button>
              </div>
            )}
          </form>

          {/* Main Layout: Filters Column + Listings Column */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            {/* Desktop Filters Sidebar */}
            <div className="hidden lg:block bg-white rounded-3xl p-6 shadow-sm border border-slate-200/80 space-y-6 sticky top-28">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2 font-extrabold text-navy-900 text-base">
                  <SlidersHorizontal className="h-4 w-4 text-gold-500" />
                  <span>{language === 'id' ? 'Filter Kost' : 'Filter Kost'}</span>
                </div>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-gold-600 transition-colors"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Gender Policy */}
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {language === 'id' ? 'Tipe Penghuni' : 'Occupant Type'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'all', label: language === 'id' ? 'Semua' : 'All' },
                    { id: 'putri', label: t.featured.tabPutri },
                    { id: 'putra', label: t.featured.tabPutra },
                    { id: 'campur', label: t.featured.tabCampur },
                  ].map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => handleGenderChange(g.id)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all text-center border ${
                        genderPolicy === g.id
                          ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Slider & Inputs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {language === 'id' ? 'Maks. Harga Sewa' : 'Max Monthly Rent'}
                  </label>
                  <span className="text-xs font-extrabold text-gold-600">
                    {formatRupiah(maxPrice)} {t.common.perMonth}
                  </span>
                </div>
                <input
                  type="range"
                  min="400000"
                  max="3000000"
                  step="50000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-gold-500 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                  <span>Rp 400.000</span>
                  <span>Rp 3.000.000+</span>
                </div>
              </div>

              {/* Facilities Checklist */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {language === 'id' ? 'Fasilitas Populer' : 'Popular Facilities'}
                </label>
                <div className="space-y-2.5">
                  <label className="flex items-center gap-3 cursor-pointer text-sm text-slate-700 select-none">
                    <input
                      type="checkbox"
                      checked={requireAC}
                      onChange={(e) =>
                        triggerSearchWithLogo(() => setRequireAC(e.target.checked), 750)
                      }
                      className="h-4 w-4 rounded accent-gold-500"
                    />
                    <span>{language === 'id' ? 'Ber-AC (Air Conditioner)' : 'Air Conditioning (AC)'}</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer text-sm text-slate-700 select-none">
                    <input
                      type="checkbox"
                      checked={requireWiFi}
                      onChange={(e) =>
                        triggerSearchWithLogo(() => setRequireWiFi(e.target.checked), 750)
                      }
                      className="h-4 w-4 rounded accent-gold-500"
                    />
                    <span>{language === 'id' ? 'WiFi Cepat' : 'High-Speed WiFi'}</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer text-sm text-slate-700 select-none">
                    <input
                      type="checkbox"
                      checked={requireBathInside}
                      onChange={(e) =>
                        triggerSearchWithLogo(() => setRequireBathInside(e.target.checked), 750)
                      }
                      className="h-4 w-4 rounded accent-gold-500"
                    />
                    <span>{language === 'id' ? 'Kamar Mandi Dalam' : 'Private En-Suite Bathroom'}</span>
                  </label>
                </div>
              </div>

              {/* Trust Badge Reminder */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-500 space-y-1">
                <div className="font-bold text-navy-900">
                  {language === 'id' ? 'Jaminan Transparansi' : 'Transparency Guarantee'}
                </div>
                <p>
                  {language === 'id'
                    ? 'Seluruh jarak dihitung berdasarkan titik koordinat kampus terdaftar di Kota Medan.'
                    : 'All distances are calculated from verified campus GPS coordinates in Medan.'}
                </p>
              </div>
            </div>

            {/* Listings Results Column */}
            <div className="lg:col-span-3 space-y-6">
              {/* Results Bar with Sort & View Toggle */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
                <div className="text-sm text-slate-600 font-medium">
                  {language === 'id' ? 'Menampilkan ' : 'Showing '}
                  <strong className="text-navy-900 font-extrabold">
                    {filteredProperties.length}
                  </strong>{' '}
                  {language === 'id' ? 'kost di Medan' : 'kost properties in Medan'}
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  {/* Sort By Dropdown */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-semibold shrink-0">
                      {language === 'id' ? 'Urutkan:' : 'Sort by:'}
                    </span>
                    <select
                      value={sortBy}
                      onChange={(e) =>
                        triggerSearchWithLogo(
                          () => setSortBy(e.target.value as typeof sortBy),
                          750
                        )
                      }
                      className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-navy-900 focus:outline-none focus:ring-1 focus:ring-gold-500 cursor-pointer"
                    >
                      <option value="relevant">
                        {language === 'id' ? 'Paling Sesuai' : 'Most Relevant'}
                      </option>
                      <option value="distance">
                        {language === 'id' ? 'Jarak Terdekat' : 'Nearest Distance'}
                      </option>
                      <option value="price_asc">
                        {language === 'id' ? 'Harga Terendah' : 'Lowest Price'}
                      </option>
                      <option value="price_desc">
                        {language === 'id' ? 'Harga Tertinggi' : 'Highest Price'}
                      </option>
                    </select>
                  </div>

                  {/* View Mode Toggle */}
                  <div className="flex items-center bg-slate-100 p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid View"
                      className={`p-1.5 rounded-lg transition-all ${
                        viewMode === 'grid'
                          ? 'bg-white text-navy-900 shadow-sm'
                          : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <LayoutGrid className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('map')}
                      aria-label="Map View"
                      className={`p-1.5 rounded-lg transition-all ${
                        viewMode === 'map'
                          ? 'bg-white text-navy-900 shadow-sm'
                          : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <MapIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* View Mode: Map View Placeholder or Grid */}
              {viewMode === 'map' ? (
                <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
                  <div className="relative aspect-[16/9] w-full rounded-2xl bg-slate-900 overflow-hidden flex flex-col items-center justify-center p-6 text-center text-white">
                    <div className="h-16 w-16 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center mb-3">
                      <MapPin className="h-8 w-8" />
                    </div>
                    <h3 className="font-extrabold text-lg text-white">
                      {language === 'id'
                        ? 'Peta Interaktif Lokasi Kost Medan'
                        : 'Interactive Medan Kost Map'}
                    </h3>
                    <p className="text-xs text-slate-300 max-w-md mt-1">
                      {language === 'id'
                        ? `Menampilkan titik koordinat GPS terverifikasi untuk ${filteredProperties.length} kost di sekitar kampus Kota Medan.`
                        : `Showing verified GPS coordinates for ${filteredProperties.length} kost properties around Medan campuses.`}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 justify-center max-w-xl">
                      {filteredProperties.slice(0, 5).map((p) => (
                        <div
                          key={p.id}
                          className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md text-xs font-semibold border border-white/20 flex items-center gap-1.5"
                        >
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                          <span>{p.name.replace(' [DATA DEMO]', '')}</span>
                          <span className="text-gold-300">({formatRupiah(p.minPriceMonthly)})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Properties Grid */}
              {filteredProperties.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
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
              ) : (
                /* Empty State */
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm space-y-4">
                  <div className="h-16 w-16 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <Search className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-navy-900">
                    {language === 'id'
                      ? 'Tidak ada kost yang cocok dengan kriteria filter'
                      : 'No kost properties match your filter criteria'}
                  </h3>
                  <p className="text-sm text-slate-500 max-w-md mx-auto">
                    {language === 'id'
                      ? 'Coba sesuaikan rentang harga, hapus pilihan filter fasilitas, atau pilih universitas lain di Kota Medan.'
                      : 'Try adjusting the price range, unchecking facility filters, or selecting another university in Medan.'}
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{language === 'id' ? 'Reset Semua Filter' : 'Reset All Filters'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default function SearchPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm font-bold text-navy-900">
          Memuat pencarian kost...
        </div>
      }
    >
      <SearchContent />
    </React.Suspense>
  );
}
