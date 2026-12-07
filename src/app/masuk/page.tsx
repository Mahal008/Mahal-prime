'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { MainLayout } from '@/components/layout/main-layout';
import { useAppStore, UserRole } from '@/lib/store';
import { Sparkles, Shield, User, Building, Lock, ArrowRight } from 'lucide-react';

export default function MasukPage() {
  const router = useRouter();
  const { switchRole, currentUser } = useAppStore();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [role, setRole] = React.useState<UserRole>('renter');

  const handleDemoLogin = (targetRole: UserRole) => {
    switchRole(targetRole);
    if (targetRole === 'owner') {
      router.push('/owner');
    } else if (targetRole === 'admin') {
      router.push('/admin');
    } else {
      router.push('/penyewa');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleDemoLogin(role);
  };

  return (
    <MainLayout>
      <div className="bg-slate-50 min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-200/80">
          <div className="text-center space-y-2">
            <div className="inline-block relative h-12 w-32 mx-auto mb-2">
              <Image
                src="/logo.jpeg"
                alt="Mahal Prime Logo"
                fill
                className="object-contain"
              />
            </div>
            <h1 className="text-2xl font-black text-navy-900 tracking-tight">
              Masuk ke Akun Anda
            </h1>
            <p className="text-xs text-slate-500">
              Kelola pencarian kost, status reservasi, atau iklan properti Anda.
            </p>
          </div>

          {/* Quick Demo Role Switcher for Reviewers */}
          <div className="p-4 rounded-2xl bg-gold-50 border border-gold-200 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-gold-900">
              <Sparkles className="h-4 w-4 text-gold-600" />
              <span>Akses Cepat Mode Uji Coba (Demo):</span>
            </div>
            <p className="text-[11px] text-slate-600">
              Klik salah satu tombol peran di bawah untuk langsung mengevaluasi dashboard:
            </p>
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => handleDemoLogin('renter')}
                className="py-1.5 px-2 rounded-lg bg-navy-900 text-white text-[11px] font-bold hover:bg-gold-500 hover:text-navy-950 transition-colors"
              >
                Penyewa
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('owner')}
                className="py-1.5 px-2 rounded-lg bg-emerald-700 text-white text-[11px] font-bold hover:bg-emerald-600 transition-colors"
              >
                Pemilik Kost
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('admin')}
                className="py-1.5 px-2 rounded-lg bg-slate-800 text-white text-[11px] font-bold hover:bg-slate-700 transition-colors"
              >
                Admin
              </button>
            </div>
          </div>

          {/* Regular Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Alamat Email
              </label>
              <input
                type="email"
                required
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Kata Sandi
                </label>
                <a href="#" className="text-xs text-gold-700 hover:underline">
                  Lupa sandi?
                </a>
              </div>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Masuk Sebagai
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500 cursor-pointer"
              >
                <option value="renter">Penyewa (Mahasiswa / Perantau)</option>
                <option value="owner">Pemilik Kost (Owner)</option>
                <option value="admin">Administrator</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 hover:from-gold-600 hover:to-gold-500 text-navy-950 font-bold shadow-lg shadow-gold-500/25 transition-all flex items-center justify-center gap-2 text-sm"
            >
              <span>Masuk Sekarang</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="text-center text-xs text-slate-500">
            Belum memiliki akun Mahal Prime?{' '}
            <Link href="/daftar" className="font-bold text-navy-900 hover:text-gold-600">
              Daftar Gratis
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
