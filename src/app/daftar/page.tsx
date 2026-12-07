'use client';

export const dynamic = 'force-dynamic';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { MainLayout } from '@/components/layout/main-layout';
import { useAppStore, UserRole } from '@/lib/store';
import { Sparkles, Building, User, ArrowRight } from 'lucide-react';

function DaftarContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = (searchParams.get('role') as UserRole) || 'renter';

  const { switchRole, setCurrentUser } = useAppStore();
  const [role, setRole] = React.useState<UserRole>(initialRole);
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser({
      id: 'user-' + Date.now(),
      name: name || (role === 'owner' ? 'Pemilik Kost Baru' : 'Mahasiswa Baru'),
      email: email || 'user@example.com',
      phone: phone || '+6281234567890',
      role,
      avatarUrl:
        role === 'owner'
          ? 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
          : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    });

    if (role === 'owner') {
      router.push('/owner/tambah');
    } else {
      router.push('/penyewa');
    }
  };

  return (
    <MainLayout>
      <div className="bg-slate-50 min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-200/80">
          <div className="text-center space-y-2">
            <div className="inline-block relative h-12 w-32 mx-auto mb-2">
              <Image src="/logo.jpeg" alt="Mahal Prime Logo" fill className="object-contain" />
            </div>
            <h1 className="text-2xl font-black text-navy-900 tracking-tight">
              Buat Akun Mahal Prime
            </h1>
            <p className="text-xs text-slate-500">
              Pilih jenis akun yang sesuai dengan kebutuhan Anda di Kota Medan.
            </p>
          </div>

          {/* Role Selection Tabs */}
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-100">
            <button
              type="button"
              onClick={() => setRole('renter')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
                role === 'renter'
                  ? 'bg-white text-navy-900 shadow-sm'
                  : 'text-slate-500 hover:text-navy-900'
              }`}
            >
              <User className="h-4 w-4" />
              <span>Saya Ingin Sewa Kost</span>
            </button>
            <button
              type="button"
              onClick={() => setRole('owner')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all ${
                role === 'owner'
                  ? 'bg-gold-500 text-navy-950 shadow-sm'
                  : 'text-slate-500 hover:text-navy-900'
              }`}
            >
              <Building className="h-4 w-4" />
              <span>Saya Pemilik Kost</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Budi Santoso"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>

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
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Nomor WhatsApp / HP (+62)
              </label>
              <input
                type="tel"
                required
                placeholder="+62 812 xxxx xxxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Kata Sandi
              </label>
              <input
                type="password"
                required
                placeholder="Minimal 8 karakter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 hover:from-gold-600 hover:to-gold-500 text-navy-950 font-bold shadow-lg shadow-gold-500/25 transition-all flex items-center justify-center gap-2 text-sm"
            >
              <span>{role === 'owner' ? 'Lanjut ke Pasang Iklan' : 'Daftar Akun Penyewa'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="text-center text-xs text-slate-500">
            Sudah memiliki akun?{' '}
            <Link href="/masuk" className="font-bold text-navy-900 hover:text-gold-600">
              Masuk di sini
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default function DaftarPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center text-sm font-bold text-navy-900">
          Memuat halaman pendaftaran...
        </div>
      }
    >
      <DaftarContent />
    </React.Suspense>
  );
}
