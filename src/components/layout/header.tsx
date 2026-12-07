'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Menu,
  X,
  ChevronDown,
  User,
  LayoutDashboard,
  Search,
  Heart,
  ClipboardList,
  MessageSquare,
  Settings,
  LogOut,
  Building2,
  Plus,
  HelpCircle,
  Globe,
  RefreshCw,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { BrandLogo } from '@/components/ui/brand-logo';

type UserRole = 'renter' | 'owner' | 'admin';

interface UserInfo {
  name: string;
  email: string;
  avatarUrl?: string;
  role: UserRole;
}

interface HeaderProps {
  user?: UserInfo | null;
}

export default function Header({ user: propUser }: HeaderProps) {
  const {
    currentUser,
    setCurrentUser,
    language,
    setLanguage,
    setHasSelectedJourney,
  } = useAppStore();
  const user = propUser || currentUser;
  const t = translations[language];

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navLinks = [
    { label: t.navHome, href: '/' },
    { label: t.navSearch, href: '/cari' },
    { label: t.navCampus, href: '/kampus' },
    { label: t.navHowItWorks, href: '/cara-kerja' },
    { label: t.navAbout, href: '/tentang' },
    { label: t.navHelp, href: '/bantuan' },
  ];

  const roleMenuItems: Record<UserRole, { label: string; href: string; icon: React.ElementType }[]> = {
    renter: [
      { label: language === 'id' ? 'Ringkasan Penyewa' : 'Renter Dashboard', href: '/penyewa', icon: LayoutDashboard },
      { label: t.navSearch, href: '/cari', icon: Search },
      { label: language === 'id' ? 'Kost Tersimpan' : 'Saved Properties', href: '/penyewa', icon: Heart },
      { label: language === 'id' ? 'Pesanan & Pembayaran' : 'Bookings & Payments', href: '/penyewa/reservasi', icon: ClipboardList },
      { label: language === 'id' ? 'Pesan' : 'Messages', href: '/pesan', icon: MessageSquare },
    ],
    owner: [
      { label: language === 'id' ? 'Dashboard Pemilik' : 'Owner Dashboard', href: '/owner', icon: LayoutDashboard },
      { label: language === 'id' ? 'Tambah Kost Baru' : 'Add New Property', href: '/owner/tambah', icon: Plus },
      { label: language === 'id' ? 'Pesan Masuk' : 'Messages', href: '/pesan', icon: MessageSquare },
    ],
    admin: [
      { label: 'Admin Dashboard', href: '/admin', icon: LayoutDashboard },
      { label: language === 'id' ? 'Kelola Kampus' : 'Manage Campuses', href: '/kampus', icon: Settings },
    ],
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-300 font-serif',
          'bg-white/95 backdrop-blur-md',
          scrolled
            ? 'shadow-lg border-b border-gold-200/70'
            : 'border-b border-slate-100'
        )}
      >
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-4 lg:px-8 gap-3">
          {/* ── Prominent Official Brand Logo ── */}
          <Link href="/" className="flex-shrink-0 group" aria-label="Mahal Prime">
            <BrandLogo size="md" showBrandText />
          </Link>

          {/* ── Desktop Navigation ── */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Navigasi Utama">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative px-3 py-2 text-[15px] font-bold text-navy-800 rounded-lg',
                  'transition-colors duration-200',
                  'hover:text-gold-600 hover:bg-gold-50/70'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* ── Desktop Right Controls: Language Toggle + Journey Switcher + Auth ── */}
          <div className="hidden lg:flex items-center gap-2.5">
            {/* Bilingual ID / EN Switcher */}
            <div
              className="inline-flex items-center rounded-xl bg-slate-100 p-1 border border-slate-200"
              title="Pilih Bahasa / Select Language"
            >
              <Globe className="h-3.5 w-3.5 text-gold-600 ml-1.5 mr-1" />
              <button
                type="button"
                onClick={() => setLanguage('id')}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-xs font-bold transition-all',
                  language === 'id'
                    ? 'bg-navy-900 text-gold-400 shadow-sm'
                    : 'text-slate-600 hover:text-navy-900'
                )}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-xs font-bold transition-all',
                  language === 'en'
                    ? 'bg-navy-900 text-gold-400 shadow-sm'
                    : 'text-slate-600 hover:text-navy-900'
                )}
              >
                EN
              </button>
            </div>

            {/* Switch Role Gate Button */}
            <button
              type="button"
              onClick={() => setHasSelectedJourney(false)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gold-300 bg-gold-50/70 hover:bg-gold-100 text-navy-900 text-xs font-bold transition-all"
              title={t.switchJourney}
            >
              <RefreshCw className="h-3.5 w-3.5 text-gold-600" />
              <span>{t.switchJourney}</span>
            </button>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  onBlur={() => setTimeout(() => setDropdownOpen(false), 200)}
                  className={cn(
                    'flex items-center gap-2.5 rounded-xl px-3 py-1.5 border border-slate-200 bg-white',
                    'transition-colors hover:bg-slate-50'
                  )}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-white text-sm font-bold overflow-hidden">
                    {user.avatarUrl ? (
                      <Image
                        src={user.avatarUrl}
                        alt={user.name}
                        width={36}
                        height={36}
                        className="rounded-full object-cover"
                      />
                    ) : (
                      user.name.charAt(0).toUpperCase()
                    )}
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-navy-900 leading-tight">{user.name}</p>
                    <p className="text-[11px] font-semibold text-gold-700">
                      {user.role === 'renter'
                        ? language === 'id'
                          ? 'Pencari Kost'
                          : 'Renter'
                        : user.role === 'owner'
                        ? language === 'id'
                          ? 'Pemilik Kost'
                          : 'Kost Owner'
                        : 'Admin'}
                    </p>
                  </div>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 text-slate-400 transition-transform duration-200',
                      dropdownOpen && 'rotate-180'
                    )}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-60 rounded-2xl border border-slate-200 bg-white py-2 shadow-2xl">
                    {roleMenuItems[user.role].map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href + item.label}
                          href={item.href}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-navy-800 hover:bg-gold-50 hover:text-gold-700 transition-colors"
                        >
                          <Icon className="h-4 w-4 text-gold-600" />
                          {item.label}
                        </Link>
                      );
                    })}
                    <div className="my-1 border-t border-slate-100" />
                    <button
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-bold text-rose-600 hover:bg-rose-50 transition-colors"
                      onClick={() => {
                        setCurrentUser(null);
                        setDropdownOpen(false);
                      }}
                    >
                      <LogOut className="h-4 w-4" />
                      {language === 'id' ? 'Keluar' : 'Sign Out'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/masuk">
                  <Button variant="ghost" size="sm" className="font-bold text-navy-800">
                    {t.btnLogin}
                  </Button>
                </Link>
                <Link href="/daftar">
                  <Button variant="secondary" size="sm" className="font-bold">
                    {t.btnRegister}
                  </Button>
                </Link>
              </>
            )}

            <Link href="/owner/tambah">
              <Button size="sm" className="gap-1.5 font-bold shadow-md">
                <Plus className="h-4 w-4" />
                {t.btnPostAd}
              </Button>
            </Link>
          </div>

          {/* ── Mobile Menu Button & Language Pill ── */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
              className="px-2.5 py-1.5 rounded-lg bg-navy-900 text-gold-400 text-xs font-bold border border-gold-400/40"
            >
              {language === 'id' ? '🇮🇩 ID' : '🇬🇧 EN'}
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-navy-800 hover:bg-slate-100"
              aria-label="Menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Drawer ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden font-serif">
          <div
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 z-50 flex w-80 max-w-[85vw] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <Link href="/" onClick={() => setMobileOpen(false)}>
                <BrandLogo size="sm" showBrandText />
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setHasSelectedJourney(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gold-50 border border-gold-300 text-navy-900 text-xs font-bold"
              >
                <RefreshCw className="h-4 w-4 text-gold-600" />
                <span>{t.switchJourney}</span>
              </button>

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center rounded-xl px-4 py-3 text-base font-bold text-navy-800 hover:bg-gold-50 hover:text-gold-700"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="border-t border-slate-100 p-4 space-y-2.5">
              <Link href="/owner/tambah" onClick={() => setMobileOpen(false)} className="block">
                <Button className="w-full gap-1.5 font-bold">
                  <Plus className="h-4 w-4" />
                  {t.btnPostAd}
                </Button>
              </Link>
              <div className="flex gap-2">
                <Link href="/masuk" onClick={() => setMobileOpen(false)} className="flex-1">
                  <Button variant="outline" className="w-full font-bold">
                    {t.btnLogin}
                  </Button>
                </Link>
                <Link href="/daftar" onClick={() => setMobileOpen(false)} className="flex-1">
                  <Button variant="secondary" className="w-full font-bold">
                    {t.btnRegister}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export { Header };
