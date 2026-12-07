'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MainLayout } from '@/components/layout/main-layout';
import { UNIVERSITIES } from '@/lib/data';
import { GraduationCap, MapPin, Globe, ArrowRight, Building, Search } from 'lucide-react';

export default function CampusesPage() {
  const [search, setSearch] = React.useState('');

  const filtered = UNIVERSITIES.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.shortName.toLowerCase().includes(search.toLowerCase()) ||
      u.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="bg-slate-50 min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gold-100 text-gold-800 border border-gold-300">
              <GraduationCap className="h-4 w-4" />
              <span>Universitas & Perguruan Tinggi di Medan</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-navy-900 tracking-tight">
              Eksplorasi Kampus & Akomodasi Sekitarnya
            </h1>
            <p className="text-slate-600 text-sm sm:text-base">
              Mahal Prime menggunakan titik koordinat GPS terverifikasi untuk mengukur jarak jalan kaki dan berkendara dari setiap kost ke gerbang kampus pilihanmu di Medan.
            </p>

            {/* Campus search input */}
            <div className="relative max-w-md mx-auto pt-2">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari nama kampus (contoh: UMSU, USU, UNIMED)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>
          </div>

          {/* Campus Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((univ) => (
              <div
                key={univ.id}
                className="group flex flex-col rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] w-full bg-slate-100">
                  <Image
                    src={univ.image}
                    alt={univ.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-lg bg-gold-500 text-navy-950 font-black text-xs tracking-wider shadow-sm">
                      {univ.shortName}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-5 space-y-3">
                  <h3 className="font-extrabold text-navy-900 text-base line-clamp-1 group-hover:text-gold-600 transition-colors">
                    {univ.name}
                  </h3>

                  <div className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-start gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{univ.address}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <Building className="h-3.5 w-3.5 text-slate-400" />
                      <span>{univ.campusCount} Lokasi Kampus Resmi</span>
                    </div>
                  </div>

                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={`/cari?univ=${univ.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 group-hover:text-gold-600"
                    >
                      <span>Lihat Kost Terdekat</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
