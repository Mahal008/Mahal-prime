'use client';

import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { BrandLogo } from '@/components/ui/brand-logo';

const KAMPUS_LINKS = [
  { label: 'Dekat UMSU', href: '/cari?univ=umsu' },
  { label: 'Dekat USU', href: '/cari?univ=usu' },
  { label: 'Dekat UNIMED', href: '/cari?univ=unimed' },
  { label: 'Dekat UMA', href: '/cari?univ=uma' },
  { label: 'Dekat UIN SU', href: '/cari?univ=uin-su' },
  { label: 'Dekat UNPRI', href: '/cari?univ=unpri' },
  { label: 'Dekat UHN', href: '/cari?univ=uhn' },
  { label: 'Dekat POLMED', href: '/cari?univ=polmed' },
];

const SOCIAL_LINKS = [
  { label: 'Facebook', icon: Facebook, href: '#' },
  { label: 'Instagram', icon: Instagram, href: '#' },
  { label: 'Twitter', icon: Twitter, href: '#' },
  { label: 'YouTube', icon: Youtube, href: '#' },
];

export default function Footer() {
  const { language } = useAppStore();
  const t = translations[language];

  const navigasiLinks = [
    { label: t.navHome, href: '/' },
    { label: t.navSearch, href: '/cari' },
    { label: t.navCampus, href: '/kampus' },
    { label: t.navHowItWorks, href: '/cara-kerja' },
    { label: t.navAbout, href: '/tentang' },
    { label: t.btnPostAd, href: '/owner/tambah' },
  ];

  const bantuanLinks = [
    { label: t.navHelp, href: '/bantuan' },
    { label: language === 'id' ? 'Kebijakan Privasi' : 'Privacy Policy', href: '/bantuan' },
    { label: language === 'id' ? 'Syarat & Ketentuan' : 'Terms & Conditions', href: '/bantuan' },
    { label: language === 'id' ? 'Kebijakan Pembatalan' : 'Cancellation Policy', href: '/bantuan' },
    { label: language === 'id' ? 'Hubungi Kami' : 'Contact Us', href: '/bantuan' },
  ];

  return (
    <footer className="relative bg-navy-900 text-white overflow-hidden font-serif border-t-4 border-gold-500">
      {/* Subtle Large Logo Watermark in Footer Background */}
      <div className="pointer-events-none absolute -right-24 -bottom-24 opacity-[0.05]">
        <BrandLogo size="watermark" />
      </div>

      {/* ── Main Footer Content ── */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Brand Info */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo size="lg" showBrandText lightText />
            </Link>

            <p className="text-sm leading-relaxed text-slate-300">
              {t.footerDesc}
            </p>

            <div className="space-y-2.5 text-sm text-slate-300 pt-2">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 flex-shrink-0 text-gold-400" />
                <span>Medan, Sumatera Utara, Indonesia</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 flex-shrink-0 text-gold-400" />
                <span>+62 61 800 1234</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 flex-shrink-0 text-gold-400" />
                <span>info@mahalprime.id</span>
              </div>
            </div>
          </div>

          {/* Column 2 — Navigasi */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-gold-400">
              {t.footerNavTitle}
            </h3>
            <ul className="space-y-2.5">
              {navigasiLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href as any}
                    className="text-sm text-slate-300 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Cari Berdasarkan Kampus */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-gold-400">
              {t.footerCampusTitle}
            </h3>
            <ul className="space-y-2.5">
              {KAMPUS_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href as any}
                    className="text-sm text-slate-300 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Bantuan */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-gold-400">
              {t.footerHelpTitle}
            </h3>
            <ul className="space-y-2.5">
              {bantuanLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href as any}
                    className="text-sm text-slate-300 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── Very Bottom Grand Brand Crest & Signature Section ── */}
      <div className="relative z-10 border-t border-navy-700/80 bg-navy-950/90 py-10 px-4">
        <div className="mx-auto max-w-7xl flex flex-col items-center text-center space-y-4">
          <BrandLogo size="xl" />
          <div className="space-y-1">
            <div className="text-2xl sm:text-4xl font-black tracking-[0.2em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-200">
              MAHAL PRIME
            </div>
            <p className="text-xs sm:text-sm tracking-[0.25em] uppercase text-gold-400/90 font-semibold">
              MORE THAN A BRAND • IT&apos;S A VISION
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-800 border border-gold-500/30 text-gold-400 transition-all hover:bg-gold-500 hover:text-navy-950 hover:scale-110"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>

          <p className="text-xs text-slate-400 pt-2">
            © {new Date().getFullYear()} MAHAL PRIME — Medan, North Sumatra, Indonesia. {t.footerRights}
          </p>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
