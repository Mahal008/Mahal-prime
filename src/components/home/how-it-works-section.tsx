'use client';

import * as React from 'react';
import { Search, SlidersHorizontal, CreditCard, Building2, UserPlus, CheckCircle2 } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';

export function HowItWorksSection() {
  const { language } = useAppStore();
  const t = translations[language];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white font-serif">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400 bg-gold-400/10 px-3 py-1 rounded-full border border-gold-400/20">
            {t.howBadge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.howTitle}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            {t.howSubtitle}
          </p>
        </div>

        <Tabs defaultValue="renter" className="w-full">
          <div className="flex justify-center">
            <TabsList className="bg-slate-800 border border-slate-700 p-1.5 rounded-2xl">
              <TabsTrigger
                value="renter"
                className="px-6 py-2.5 rounded-xl font-bold text-sm"
              >
                {t.howTabRenter}
              </TabsTrigger>
              <TabsTrigger
                value="owner"
                className="px-6 py-2.5 rounded-xl font-bold text-sm"
              >
                {t.howTabOwner}
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="renter" className="mt-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-slate-800/60 border border-slate-700/80 space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-gold-500 to-gold-300 text-navy-950 font-black text-xl shadow-lg">
                  <Search className="h-7 w-7" />
                </div>
                <div className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-gold-500/20 text-gold-300 border border-gold-400/30">
                  {t.step1Label}
                </div>
                <h3 className="text-xl font-bold text-white">{t.renterStep1Title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{t.renterStep1Desc}</p>
              </div>

              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-slate-800/60 border border-slate-700/80 space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand-blue to-cyan-400 text-navy-950 font-black text-xl shadow-lg">
                  <SlidersHorizontal className="h-7 w-7" />
                </div>
                <div className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-blue/20 text-cyan-300 border border-cyan-400/30">
                  {t.step2Label}
                </div>
                <h3 className="text-xl font-bold text-white">{t.renterStep2Title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{t.renterStep2Desc}</p>
              </div>

              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-slate-800/60 border border-slate-700/80 space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-500 to-emerald-300 text-navy-950 font-black text-xl shadow-lg">
                  <CreditCard className="h-7 w-7" />
                </div>
                <div className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  {t.step3Label}
                </div>
                <h3 className="text-xl font-bold text-white">{t.renterStep3Title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{t.renterStep3Desc}</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="owner" className="mt-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-slate-800/60 border border-slate-700/80 space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-gold-500 to-gold-300 text-navy-950 font-black text-xl shadow-lg">
                  <UserPlus className="h-7 w-7" />
                </div>
                <div className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-gold-500/20 text-gold-300 border border-gold-400/30">
                  {t.step1Label}
                </div>
                <h3 className="text-xl font-bold text-white">{t.ownerStep1Title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{t.ownerStep1Desc}</p>
              </div>

              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-slate-800/60 border border-slate-700/80 space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand-blue to-cyan-400 text-navy-950 font-black text-xl shadow-lg">
                  <Building2 className="h-7 w-7" />
                </div>
                <div className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-blue/20 text-cyan-300 border border-cyan-400/30">
                  {t.step2Label}
                </div>
                <h3 className="text-xl font-bold text-white">{t.ownerStep2Title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{t.ownerStep2Desc}</p>
              </div>

              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-slate-800/60 border border-slate-700/80 space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-500 to-emerald-300 text-navy-950 font-black text-xl shadow-lg">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <div className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  {t.step3Label}
                </div>
                <h3 className="text-xl font-bold text-white">{t.ownerStep3Title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{t.ownerStep3Desc}</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
