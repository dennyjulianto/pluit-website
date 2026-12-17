import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CalendarCheck,
  Clock,
  Globe,
  GraduationCap,
  MessageCircle,
  Phone,
  Star,
  Stethoscope,
  Users,
} from "lucide-react";
import { DOCTORS } from "@/lib/mock-data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return DOCTORS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = DOCTORS.find((d) => d.slug === slug);
  if (!doc) return { title: "Dokter Tidak Ditemukan" };
  return {
    title: `${doc.name} — ${doc.specialty}`,
    description: `Profil ${doc.name}, ${doc.specialty} di RS Pluit. Booking jadwal praktik online.`,
  };
}

export default async function DoctorDetail({ params }: Props) {
  const { slug } = await params;
  const doc = DOCTORS.find((d) => d.slug === slug);
  if (!doc) notFound();

  const initials = doc.name
    .replace(/dr\.|Dr\.|,.*$/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-1 text-xs text-muted">
            <Link href="/" className="hover:text-primary">Beranda</Link>
            <span>/</span>
            <Link href="/dokter" className="hover:text-primary">Dokter</Link>
            <span>/</span>
            <span className="font-semibold text-ink">{doc.name}</span>
          </nav>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <span className="inline-flex h-28 w-28 flex-none items-center justify-center rounded-3xl bg-brand-gradient text-3xl font-extrabold text-white shadow-soft sm:h-32 sm:w-32">
              {initials}
            </span>
            <div className="flex-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-bold text-primary">
                {doc.poli}
              </span>
              <h1 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">
                {doc.name}
              </h1>
              <p className="mt-1 text-base font-semibold text-muted sm:text-lg">
                {doc.specialty}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-gold text-gold" />
                  <span className="font-extrabold text-ink">{doc.rating.toFixed(1)}</span>
                  <span className="text-muted">({doc.reviewCount}+ ulasan)</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-ink">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  {doc.experienceYears} tahun pengalaman
                </span>
                <span className="inline-flex items-center gap-1.5 text-ink">
                  <Globe className="h-4 w-4 text-primary" />
                  {doc.languages.join(" · ")}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  href={`/janji-temu?dokter=${doc.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white shadow-soft hover:bg-primary-dark"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Buat Janji
                </Link>
                <Link
                  href={`/telemedicine?dokter=${doc.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-bold text-ink hover:border-primary hover:text-primary"
                >
                  <MessageCircle className="h-4 w-4" />
                  Konsultasi Online
                </Link>
                <a
                  href="tel:+622166677777"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-bold text-ink hover:border-primary hover:text-primary"
                >
                  <Phone className="h-4 w-4" />
                  Hubungi RS
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:px-8">
        {/* Kolom kiri — tentang */}
        <article className="space-y-8">
          <div>
            <h2 className="text-xl font-extrabold text-ink">Tentang Dokter</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {doc.name} adalah {doc.specialty.toLowerCase()} dengan pengalaman{" "}
              {doc.experienceYears} tahun menangani ribuan pasien. Berpraktik
              di RS Pluit sejak bergabung sebagai tim medis tetap, beliau
              dikenal dengan pendekatan yang hangat dan penjelasan kondisi medis
              yang mudah dimengerti pasien.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-extrabold text-ink">Keahlian</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                "Konsultasi umum",
                "Pemeriksaan rutin",
                "Pencegahan & edukasi",
                "Second opinion",
              ].map((e) => (
                <span
                  key={e}
                  className="rounded-full bg-input-fill px-3 py-1.5 text-xs font-semibold text-ink"
                >
                  {e}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-extrabold text-ink">Edukasi & Sertifikasi</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li className="flex items-start gap-2">
                <GraduationCap className="mt-0.5 h-4 w-4 flex-none text-primary" />
                Fakultas Kedokteran, Universitas Indonesia
              </li>
              <li className="flex items-start gap-2">
                <GraduationCap className="mt-0.5 h-4 w-4 flex-none text-primary" />
                Spesialisasi {doc.specialty}, FKUI
              </li>
              <li className="flex items-start gap-2">
                <GraduationCap className="mt-0.5 h-4 w-4 flex-none text-primary" />
                Anggota Ikatan Dokter Indonesia (IDI)
              </li>
            </ul>
          </div>
        </article>

        {/* Kolom kanan — jadwal + fakta */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-extrabold text-ink">Jadwal Praktik</h3>
            </div>
            <p className="mt-3 rounded-xl bg-input-fill p-3 text-sm font-semibold text-ink">
              {doc.availability}
            </p>
            <p className="mt-3 text-xs text-muted">
              Jadwal dapat berubah sewaktu-waktu. Untuk kepastian, konfirmasi
              saat booking atau hubungi (021) 666-77777.
            </p>
          </div>

          <div className="card p-5">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-extrabold text-ink">Statistik</h3>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg bg-input-fill p-3">
                <dt className="text-[11px] font-medium text-muted">Pasien</dt>
                <dd className="text-lg font-extrabold text-ink">
                  {(doc.reviewCount * 3).toLocaleString("id-ID")}+
                </dd>
              </div>
              <div className="rounded-lg bg-input-fill p-3">
                <dt className="text-[11px] font-medium text-muted">Ulasan</dt>
                <dd className="text-lg font-extrabold text-ink">{doc.reviewCount}</dd>
              </div>
              <div className="rounded-lg bg-input-fill p-3">
                <dt className="text-[11px] font-medium text-muted">Rating</dt>
                <dd className="text-lg font-extrabold text-ink">
                  {doc.rating.toFixed(1)}/5
                </dd>
              </div>
              <div className="rounded-lg bg-input-fill p-3">
                <dt className="text-[11px] font-medium text-muted">Pengalaman</dt>
                <dd className="text-lg font-extrabold text-ink">
                  {doc.experienceYears} thn
                </dd>
              </div>
            </dl>
          </div>

          <div className="card bg-brand-gradient p-5 text-white">
            <Stethoscope className="h-6 w-6" />
            <h3 className="mt-2 text-base font-extrabold">Butuh konsultasi cepat?</h3>
            <p className="mt-1 text-sm text-white/80">
              Konsultasi online via telemedicine — tanpa perlu ke RS.
            </p>
            <Link
              href={`/telemedicine?dokter=${doc.slug}`}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-primary"
            >
              Mulai Telemed →
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}
