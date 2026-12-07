import Image from 'next/image';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/main-layout';
import { Sparkles, Target, Compass, HeartHandshake, ShieldCheck, MapPin } from 'lucide-react';

export default function TentangPage() {
  return (
    <MainLayout>
      <div className="bg-slate-50 min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gold-100 text-gold-800 border border-gold-300">
              <Sparkles className="h-4 w-4" />
              <span>Tentang Mahal Prime</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-navy-900 tracking-tight">
              “Find Your Place. Feel at Home.”
            </h1>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
              Mahal Prime hadir untuk merevolusi pengalaman mencari dan mengelola akomodasi mahasiswa di Kota Medan dan seluruh Sumatera Utara.
            </p>
          </div>

          {/* Story & Vision */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-200/80 space-y-6">
            <h2 className="text-2xl font-extrabold text-navy-900">Cerita di Balik Mahal Prime</h2>
            <div className="space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
              <p>
                Setiap tahun ajaran baru, puluhan ribu mahasiswa dari berbagai penjuru Sumatera dan seluruh Indonesia datang ke Kota Medan untuk menuntut ilmu di universitas-universitas ternama seperti <strong>UMSU, USU, UNIMED, UMA, UIN Sumatera Utara, UNPRI, UHN,</strong> dan <strong>POLMED</strong>.
              </p>
              <p>
                Namun, proses mencari kost kerap melelahkan: berkeliling di bawah terik matahari, informasi harga yang tidak transparan, foto yang sering kali menipu, dan kebingungan mengenai jarak jalan kaki yang sesungguhnya ke gerbang kampus.
              </p>
              <p>
                <strong>Mahal Prime</strong> didirikan sebagai platform marketplace akomodasi mahasiswa berstandar dunia namun berakar kuat pada kearifan lokal Kota Medan. Kami menghadirkan data akurat dengan koordinat GPS nyata, foto informatif, sistem reservasi tertib, dan transparansi penuh antara pemilik kost dan calon penyewa.
              </p>
            </div>
          </div>

          {/* Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-50 text-gold-600">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="font-extrabold text-navy-900 text-lg">Misi Utama</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Menyediakan akses mudah, aman, dan dapat dipercaya bagi mahasiswa untuk menemukan rumah kedua yang nyaman selama menempuh pendidikan.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="font-extrabold text-navy-900 text-lg">Inovasi Berkelanjutan</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Memanfaatkan teknologi modern, verifikasi lokasi terukur, serta kesiapan pembayaran digital untuk kenyamanan seluruh pengguna.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <h3 className="font-extrabold text-navy-900 text-lg">Dukungan Pemilik Lokal</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Membantu para pemilik kost di Medan mengelola properti, menjaga tingkat okupansi kamar, dan menjangkau penyewa dengan mudah.
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
