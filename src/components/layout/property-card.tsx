'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, MapPin, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';
import { formatRupiah, formatDistance } from '@/lib/utils';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';

export interface PropertyCardProps {
  id: string;
  name: string;
  slug: string;
  type: string;
  coverImage: string;
  neighborhood: string;
  city: string;
  nearestCampus?: {
    shortName: string;
    distanceMeters: number;
  };
  minPriceMonthly: number;
  genderPolicy: 'putra' | 'putri' | 'campur';
  isAvailable: boolean;
  isVerified?: boolean;
  isFeatured?: boolean;
  facilities: string[];
  roomType?: string;
  onToggleFavorite?: (id: string, isFav: boolean) => void;
  initialFavorited?: boolean;
}

export function PropertyCard({
  id,
  name,
  slug,
  coverImage,
  neighborhood,
  city,
  nearestCampus,
  minPriceMonthly,
  genderPolicy,
  isAvailable,
  isVerified = false,
  isFeatured = false,
  facilities = [],
  onToggleFavorite,
  initialFavorited = false,
}: PropertyCardProps) {
  const { language } = useAppStore();
  const t = translations[language];
  const [isFavorited, setIsFavorited] = React.useState(initialFavorited);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nextState = !isFavorited;
    setIsFavorited(nextState);
    if (onToggleFavorite) onToggleFavorite(id, nextState);
  };

  const genderBadge = {
    putri: { label: t.badgePutri, bg: 'bg-rose-50 text-rose-700 border-rose-200' },
    putra: { label: t.badgePutra, bg: 'bg-blue-50 text-blue-700 border-blue-200' },
    campur: { label: t.badgeCampur, bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  }[genderPolicy];

  return (
    <div className="group relative flex flex-col rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden font-serif">
      {/* Photo Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <Image
          src={coverImage}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent opacity-80" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-bold border backdrop-blur-md shadow-sm ${genderBadge.bg}`}
            >
              {genderBadge.label}
            </span>
            {isFeatured && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-gold-500 text-navy-950 shadow-sm">
                <Sparkles className="h-3 w-3 fill-current" />
                Featured
              </span>
            )}
          </div>

          {/* Favorite Button */}
          <button
            type="button"
            onClick={handleFavorite}
            aria-label="Favorite"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-md text-slate-700 shadow-md hover:bg-white hover:scale-110 active:scale-95 transition-all"
          >
            <Heart
              className={`h-4.5 w-4.5 transition-colors ${
                isFavorited ? 'fill-rose-500 text-rose-500' : 'text-slate-600'
              }`}
            />
          </button>
        </div>

        {/* Bottom Image Overlay: Campus Proximity */}
        {nearestCampus && (
          <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between text-xs text-white drop-shadow">
            <div className="flex items-center gap-1.5 font-bold bg-navy-950/75 backdrop-blur-md px-2.5 py-1 rounded-lg">
              <GraduationCap className="h-3.5 w-3.5 text-gold-400" />
              <span>
                {formatDistance(nearestCampus.distanceMeters)} {t.toCampusPrefix} {nearestCampus.shortName}
              </span>
            </div>
            <span
              className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                isAvailable
                  ? 'bg-emerald-600/90 text-white'
                  : 'bg-rose-600/90 text-white'
              }`}
            >
              {isAvailable ? t.badgeAvailable : t.badgeFull}
            </span>
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center gap-1 text-xs text-slate-500 mb-1.5 font-bold">
          <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
          <span className="truncate">
            {neighborhood}, {city}
          </span>
          {isVerified && (
            <span className="ml-auto inline-flex items-center gap-1 text-emerald-600 text-[11px] font-bold">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.badgeVerified}
            </span>
          )}
        </div>

        <h3 className="font-bold text-navy-900 text-lg line-clamp-1 group-hover:text-gold-600 transition-colors">
          <Link href={`/kost/${slug}`}>{name.replace(' [DATA DEMO]', '')}</Link>
        </h3>

        {facilities.length > 0 && (
          <div className="mt-2.5 flex items-center gap-1.5 flex-wrap text-xs text-slate-600">
            {facilities.slice(0, 3).map((f, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold"
              >
                {f}
              </span>
            ))}
            {facilities.length > 3 && (
              <span className="text-[11px] text-slate-400 font-bold">
                +{facilities.length - 3} {t.moreFacilities}
              </span>
            )}
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-slate-400 font-bold">{t.startingFrom}</div>
            <div className="text-base font-extrabold text-navy-900">
              <span className="text-gold-600">{formatRupiah(minPriceMonthly)}</span>
              <span className="text-xs font-normal text-slate-500"> {t.perMonth}</span>
            </div>
          </div>

          <Link
            href={`/kost/${slug}`}
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors shadow-sm"
          >
            {t.viewDetails}
          </Link>
        </div>
      </div>
    </div>
  );
}
