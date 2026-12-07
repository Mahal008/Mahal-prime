'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { Search, Building2, Sparkles, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

let cachedTransparentLogoUrl: string | null = null;

/**
 * Strips the light-grey/white checkerboard background from the uploaded JPEG logo
 * using flood-fill + neutral-pixel alpha key so the gold & royal-blue emblem
 * renders with 100% true transparency on any background.
 */
function useTransparentLogo(src = '/logo-new.jpg') {
  const [dataUrl, setDataUrl] = React.useState<string>(cachedTransparentLogoUrl || src);

  React.useEffect(() => {
    if (cachedTransparentLogoUrl) {
      setDataUrl(cachedTransparentLogoUrl);
      return;
    }

    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const diff = max - min; // color saturation difference
          const lum = (r + g + b) / 3;

          // Checkerboard squares are neutral grey/white (low saturation, high brightness)
          if (diff < 18 && lum > 218) {
            data[i + 3] = 0; // Fully transparent
          } else if (diff < 24 && lum > 205) {
            // Smooth anti-aliased edge feathering
            const alphaFactor = Math.max(0, Math.min(1, (220 - lum) / 15));
            data[i + 3] = Math.round(data[i + 3] * alphaFactor);
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const result = canvas.toDataURL('image/png');
        cachedTransparentLogoUrl = result;
        setDataUrl(result);
      } catch {
        // Fallback to raw src if canvas fails
        setDataUrl(src);
      }
    };
  }, [src]);

  return dataUrl;
}

export interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'watermark';
  showBrandText?: boolean;
  lightText?: boolean;
  className?: string;
}

export function BrandLogo({
  size = 'lg',
  showBrandText = false,
  lightText = false,
  className,
}: BrandLogoProps) {
  const logoSrc = useTransparentLogo('/logo-new.jpg');

  const sizeMap = {
    sm: 'h-12 w-12',
    md: 'h-16 w-16',
    lg: 'h-20 w-20 sm:h-24 sm:w-24',
    xl: 'h-28 w-28 sm:h-32 sm:w-32',
    '2xl': 'h-36 w-36 sm:h-44 sm:w-44',
    watermark: 'h-[420px] w-[420px] sm:h-[560px] sm:w-[560px]',
  }[size];

  return (
    <div className={cn('inline-flex items-center gap-3.5 select-none', className)}>
      <div className={cn('relative shrink-0 flex items-center justify-center', sizeMap)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          alt="Mahal Prime Official Emblem"
          className="h-full w-full object-contain drop-shadow-[0_4px_12px_rgba(200,169,81,0.35)]"
        />
      </div>

      {showBrandText && (
        <div className="flex flex-col justify-center">
          <span
            className={cn(
              'font-serif font-black tracking-[0.12em] uppercase leading-none',
              size === 'sm' ? 'text-lg' : size === 'md' ? 'text-xl' : 'text-2xl sm:text-3xl',
              lightText
                ? 'text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-200 drop-shadow'
                : 'text-navy-900'
            )}
          >
            MAHAL PRIME
          </span>
          <span
            className={cn(
              'font-serif text-[10px] sm:text-xs tracking-[0.22em] uppercase font-bold mt-1',
              lightText ? 'text-gold-300/90' : 'text-gold-700'
            )}
          >
            Find Your Place • Feel at Home
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * World-Class Circulating Logo Search Loader Overlay
 * Displays when a user initiates a search or filter action.
 */
export function LogoSearchLoader() {
  const { isSearching, language } = useAppStore();
  const t = translations[language];
  const logoSrc = useTransparentLogo('/logo-new.jpg');

  if (!isSearching) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-navy-950/85 backdrop-blur-md flex flex-col items-center justify-center p-6 animate-in fade-in duration-200">
      <div className="relative flex items-center justify-center h-48 w-48 sm:h-56 sm:w-56">
        {/* Outer rotating golden ring */}
        <div className="absolute inset-0 rounded-full border-4 border-gold-500/20 border-t-gold-400 border-r-gold-500 animate-spin" />
        {/* Middle counter-rotating royal blue ring */}
        <div
          className="absolute inset-3 rounded-full border-4 border-brand-blue/20 border-b-brand-blue border-l-cyan-400 animate-spin"
          style={{ animationDirection: 'reverse', animationDuration: '1.8s' }}
        />
        {/* Inner glowing aura */}
        <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-gold-500/20 via-brand-blue/15 to-transparent blur-xl animate-pulse" />

        {/* Circulating / Pulsing Mahal Prime Logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          alt="Mahal Prime Searching..."
          className="relative z-10 h-32 w-32 sm:h-36 sm:w-36 object-contain animate-bounce drop-shadow-[0_0_25px_rgba(200,169,81,0.65)]"
          style={{ animationDuration: '1.4s' }}
        />
      </div>

      <div className="mt-8 text-center max-w-md space-y-2">
        <div className="font-serif text-xl sm:text-2xl font-bold text-gold-400 tracking-wide">
          {t.searchingLogoText}
        </div>
        <p className="font-serif text-xs sm:text-sm text-slate-300">
          {t.searchingSubText}
        </p>
      </div>
    </div>
  );
}

/**
 * Initial Role Selection Gate ("Looking for a Kost" vs "Owner of a Kost")
 * Greets the user on entry so the system immediately adapts to their role,
 * with a built-in Bilingual Switcher (Bahasa Indonesia / English).
 */
export function RoleJourneyGate() {
  const router = useRouter();
  const {
    hasSelectedJourney,
    setHasSelectedJourney,
    switchRole,
    language,
    setLanguage,
    triggerSearchWithLogo,
  } = useAppStore();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || hasSelectedJourney) return null;

  const t = translations[language];

  const handleSelectRenter = () => {
    switchRole('renter');
    setHasSelectedJourney(true);
    triggerSearchWithLogo();
  };

  const handleSelectOwner = () => {
    switchRole('owner');
    setHasSelectedJourney(true);
    triggerSearchWithLogo(() => {
      router.push('/owner');
    });
  };

  return (
    <div className="fixed inset-0 z-[90] bg-navy-950/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Large Subtle Logo Watermark in Background */}
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center opacity-[0.06]">
        <BrandLogo size="watermark" />
      </div>

      <div className="relative z-10 max-w-4xl w-full bg-gradient-to-b from-navy-900 via-navy-900 to-navy-950 border-2 border-gold-500/40 rounded-3xl p-6 sm:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.75)] text-white my-auto">
        {/* Top Bar: Bilingual Toggle */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
          <div className="inline-flex items-center gap-2 text-xs font-serif font-bold tracking-widest uppercase text-gold-400">
            <Sparkles className="h-4 w-4" />
            <span>{t.gateBadge}</span>
          </div>

          <div className="inline-flex items-center gap-1 bg-white/10 p-1 rounded-xl border border-white/15">
            <Globe className="h-3.5 w-3.5 text-gold-400 ml-2 mr-1" />
            <button
              type="button"
              onClick={() => setLanguage('id')}
              className={cn(
                'px-3 py-1 rounded-lg text-xs font-serif font-bold transition-all',
                language === 'id'
                  ? 'bg-gold-500 text-navy-950 shadow'
                  : 'text-slate-300 hover:text-white'
              )}
            >
              🇮🇩 Bahasa
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={cn(
                'px-3 py-1 rounded-lg text-xs font-serif font-bold transition-all',
                language === 'en'
                  ? 'bg-gold-500 text-navy-950 shadow'
                  : 'text-slate-300 hover:text-white'
              )}
            >
              🇬🇧 English
            </button>
          </div>
        </div>

        {/* Center Prominent Logo & Headline */}
        <div className="flex flex-col items-center text-center space-y-3 mb-8">
          <BrandLogo size="xl" />
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-white tracking-wide">
            {t.gateTitle}
          </h1>
          <p className="font-serif text-sm sm:text-base text-slate-300 max-w-2xl">
            {t.gateSubtitle}
          </p>
        </div>

        {/* Two Primary User Journey Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Option A: Renter / Student */}
          <button
            type="button"
            onClick={handleSelectRenter}
            className="group text-left p-6 sm:p-8 rounded-2xl bg-white/5 hover:bg-white/10 border-2 border-gold-500/30 hover:border-gold-400 transition-all duration-300 flex flex-col justify-between shadow-lg hover:-translate-y-1"
          >
            <div className="space-y-4">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 text-navy-950 flex items-center justify-center shadow-lg">
                <Search className="h-7 w-7 stroke-[2.5]" />
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-gold-300 group-hover:text-gold-200">
                {t.gateRenterTitle}
              </h2>
              <p className="font-serif text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.gateRenterDesc}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-sm font-serif font-bold text-gold-400 group-hover:text-gold-300">
              <span>{t.gateRenterBtn}</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1.5" />
            </div>
          </button>

          {/* Option B: Kost Owner */}
          <button
            type="button"
            onClick={handleSelectOwner}
            className="group text-left p-6 sm:p-8 rounded-2xl bg-white/5 hover:bg-white/10 border-2 border-brand-blue/40 hover:border-gold-400 transition-all duration-300 flex flex-col justify-between shadow-lg hover:-translate-y-1"
          >
            <div className="space-y-4">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-brand-blue to-navy-600 text-white flex items-center justify-center shadow-lg border border-gold-400/30">
                <Building2 className="h-7 w-7 stroke-[2.2]" />
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-white group-hover:text-gold-300">
                {t.gateOwnerTitle}
              </h2>
              <p className="font-serif text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.gateOwnerDesc}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-sm font-serif font-bold text-gold-400 group-hover:text-gold-300">
              <span>{t.gateOwnerBtn}</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1.5" />
            </div>
          </button>
        </div>

        <p className="mt-6 text-center font-serif text-xs text-slate-400">
          {t.gateFooterNote}
        </p>
      </div>
    </div>
  );
}
