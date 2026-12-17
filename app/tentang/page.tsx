import type { Metadata } from "next";
import { Award, Heart, Shield, Sparkles, Target, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Mengenal lebih dekat RS Pluit — 40+ tahun melayani kesehatan keluarga Indonesia dengan standar internasional.",
};

const VALUES = [
  {
    icon: Heart,
    title: "Patient-Centric",
    body: "Setiap keputusan medis selalu mengutamakan kenyamanan, keselamatan, dan hasil terbaik untuk pasien.",
  },
  {
    icon: Shield,
    title: "Integritas",
    body: "Transparansi biaya, protokol medis, dan data pasien — sesuai UU PDP dan standar etik kedokteran.",
  },
  {
    icon: Sparkles,
    title: "Inovasi",
    body: "Teknologi medis terbaru, telemedicine, dan AI-assisted diagnostic untuk hasil yang lebih akurat.",
  },
  {
    icon: Users,
    title: "Kolaborasi",
    body: "Tim multidisiplin — dokter, perawat, farmasis, dan tenaga medis — bekerja sebagai satu kesatuan.",
  },
];

const TIMELINE = [
  { year: "1980", event: "RS Pluit berdiri sebagai klinik keluarga di Jakarta Utara." },
  { year: "1992", event: "Ekspansi menjadi rumah sakit umum tipe B dengan 200 tempat tidur." },
  { year: "2005", event: "Akreditasi KARS Paripurna pertama diterima." },
  { year: "2015", event: "Pembukaan Pusat Jantung Terpadu dengan teknologi kateterisasi." },
  { year: "2022", event: "Transformasi digital: EMR, telemedicine, dan aplikasi pasien." },
  { year: "2026", event: "Launching super-app Pluscare: 44 modul layanan terintegrasi." },
];

export default function TentangPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div className="pointer-events-none absolute right-[-10%] top-[-10%] -z-10 h-72 w-72 rounded-full bg-primary-soft blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Tentang RS Pluit
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
            Lebih dari 40 tahun merawat
            <br />
            <span className="bg-gradient-to-r from-primary to-primary-darker bg-clip-text text-transparent">
              keluarga Indonesia.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            RS Pluit berdiri sejak 1980 di Jakarta Utara. Dari klinik keluarga,
            kami bertransformasi menjadi rumah sakit dengan 300+ tempat tidur,
            200+ dokter spesialis, dan 44 modul layanan digital terintegrasi.
          </p>
        </div>
      </section>

      {/* Visi Misi */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="card p-8">
            <Target className="h-8 w-8 text-primary" />
            <h2 className="mt-4 text-2xl font-extrabold text-ink">Visi</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Menjadi rumah sakit pilihan utama keluarga Indonesia dengan
              pelayanan medis berstandar internasional, inovasi digital, dan
              sentuhan kemanusiaan yang hangat.
            </p>
          </div>
          <div className="card p-8">
            <Award className="h-8 w-8 text-primary" />
            <h2 className="mt-4 text-2xl font-extrabold text-ink">Misi</h2>
            <ul className="mt-3 space-y-2 text-base leading-relaxed text-muted">
              <li>• Memberikan layanan medis berkualitas, aman, dan terjangkau.</li>
              <li>• Mengembangkan tenaga medis melalui pendidikan berkelanjutan.</li>
              <li>• Mengadopsi teknologi untuk pengalaman pasien yang lebih baik.</li>
              <li>• Berkontribusi pada kesehatan masyarakat melalui edukasi.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Nilai */}
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Nilai Kami
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              4 prinsip yang memandu kami setiap hari
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, body }) => (
              <div key={title} className="card p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-base font-extrabold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Perjalanan Kami
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Dari klinik kecil sampai rumah sakit modern
          </h2>
        </div>

        <ol className="relative mx-auto mt-12 max-w-2xl space-y-8 border-l-2 border-line pl-6">
          {TIMELINE.map((t) => (
            <li key={t.year} className="relative">
              <span className="absolute -left-[33px] flex h-8 w-8 items-center justify-center rounded-full bg-brand-gradient text-xs font-extrabold text-white shadow-soft">
                {t.year.slice(-2)}
              </span>
              <div className="card p-5">
                <p className="text-sm font-bold text-primary">{t.year}</p>
                <p className="mt-1 text-base font-semibold text-ink">{t.event}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
