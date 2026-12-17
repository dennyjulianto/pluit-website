import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  ChevronRight,
  Clock,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Video,
} from "lucide-react";
import { DOCTORS, SERVICES, ARTICLES } from "@/lib/mock-data";
import { ServiceIcon } from "@/components/service-icon";
import { DoctorCard } from "@/components/doctor-card";

const QUICK_ACTIONS = [
  { href: "/janji-temu", icon: CalendarCheck, label: "Buat Janji Dokter", hint: "Booking online 24/7" },
  { href: "/telemedicine", icon: Video, label: "Telemedicine", hint: "Konsultasi dari rumah" },
  { href: "/mcu", icon: HeartPulse, label: "Medical Check Up", hint: "6 paket tersedia" },
  { href: "/igd", icon: Stethoscope, label: "IGD 24 Jam", hint: "(021) 666-77777" },
];

const TRUST_METRICS = [
  { value: "40+", label: "Tahun Melayani" },
  { value: "200+", label: "Dokter Spesialis" },
  { value: "500K+", label: "Pasien per Tahun" },
  { value: "A+", label: "Akreditasi KARS" },
];

export default function HomePage() {
  const featuredDoctors = DOCTORS.slice(0, 3);
  const highlightServices = SERVICES.slice(0, 8);

  return (
    <>
      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Soft background pattern */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 right-[-10%] h-[500px] w-[500px] rounded-full bg-primary-soft blur-3xl opacity-60" />
          <div className="absolute bottom-[-15%] left-[-10%] h-[400px] w-[400px] rounded-full bg-[color:var(--cat-teal)]/10 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24 lg:px-8">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1.5 text-xs font-bold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Baru · Aplikasi Pasien Pluscare
            </span>

            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Perawatan Modern,
              <br />
              <span className="bg-gradient-to-r from-primary to-primary-darker bg-clip-text text-transparent">
                Dekat di Hati Anda.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Lebih dari 40 tahun RS Pluit menghadirkan layanan medis komprehensif
              berstandar internasional untuk keluarga Indonesia. Booking dokter,
              telemedicine, dan rekam medis digital — dalam satu genggaman.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/janji-temu"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-primary-dark hover:shadow-lg"
              >
                <CalendarCheck className="h-4 w-4" />
                Buat Janji Temu
              </Link>
              <Link
                href="/dokter"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 text-sm font-bold text-ink shadow-soft transition hover:border-primary hover:text-primary"
              >
                Cari Dokter
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {TRUST_METRICS.map((m) => (
                <div key={m.label} className="rounded-xl border border-line bg-surface p-3">
                  <p className="text-xl font-extrabold text-primary sm:text-2xl">
                    {m.value}
                  </p>
                  <p className="text-[11px] font-medium text-muted">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero quick-action card — selaras pattern grid 2x2 di mobile homepage */}
          <div className="relative">
            <div className="absolute inset-0 -z-10 translate-x-3 translate-y-3 rounded-[28px] bg-brand-gradient opacity-10" />
            <div className="card relative overflow-hidden p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-ink">Layanan Cepat</h3>
                  <p className="text-xs text-muted">Pilih yang Anda butuhkan</p>
                </div>
                <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[10px] font-bold text-primary">
                  24/7
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {QUICK_ACTIONS.map(({ href, icon: Icon, label, hint }) => (
                  <Link
                    key={href}
                    href={href}
                    className="group flex flex-col gap-2.5 rounded-2xl border border-line bg-canvas p-4 transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft/50"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-ink">{label}</p>
                      <p className="text-[11px] text-muted">{hint}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between rounded-2xl bg-ink px-4 py-3 text-white">
                <div>
                  <p className="text-[11px] font-semibold text-white/60">
                    Download Aplikasi
                  </p>
                  <p className="text-sm font-bold">Pluscare Mobile</p>
                </div>
                <Link
                  href="/aplikasi"
                  className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20"
                >
                  Lihat →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LAYANAN GRID ──────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Layanan Kami"
          title="Satu rumah sakit, semua kebutuhan medis Anda"
          description="Dari pemeriksaan rutin sampai tindakan spesialis kompleks — tim kami siap mendampingi perjalanan sehat Anda."
          action={{ href: "/layanan", label: "Lihat semua layanan" }}
        />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {highlightServices.map((s) => (
            <Link
              key={s.slug}
              href={`/layanan/${s.slug}`}
              className="card group flex flex-col gap-3 p-4 transition hover:-translate-y-1"
            >
              <ServiceIcon icon={s.icon} color={s.color} />
              <div>
                <h3 className="text-sm font-extrabold text-ink group-hover:text-primary">
                  {s.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {s.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── DOKTER FAVORIT ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Dokter Favorit"
          title="Dipercaya ribuan pasien"
          description="Dokter spesialis dengan rating tinggi, pengalaman puluhan tahun, dan jadwal fleksibel untuk Anda."
          action={{ href: "/dokter", label: "Jelajahi semua dokter" }}
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDoctors.map((d) => (
            <DoctorCard key={d.slug} doctor={d} />
          ))}
        </div>
      </section>

      {/* ── KEUNGGULAN ────────────────────────────────────────── */}
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Mengapa RS Pluit
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Standar internasional, sentuhan Indonesia
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "Terakreditasi KARS Paripurna",
                body: "Mutu pelayanan diukur dan diaudit tiap tahun oleh Komite Akreditasi Rumah Sakit.",
              },
              {
                icon: Users,
                title: "Tim Dokter Terbaik",
                body: "200+ dokter spesialis dan sub-spesialis — alumni universitas terkemuka.",
              },
              {
                icon: Award,
                title: "40+ Tahun Pengalaman",
                body: "Melayani lebih dari 500,000 pasien per tahun sejak 1980.",
              },
              {
                icon: Clock,
                title: "Siap 24 Jam",
                body: "IGD, apotek, dan layanan medis darurat siaga 24 jam, 7 hari seminggu.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex flex-col gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-base font-extrabold text-ink">{title}</h3>
                <p className="text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BERITA ────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Berita & Edukasi"
          title="Informasi kesehatan dari ahlinya"
          description="Artikel edukasi medis yang ditulis langsung oleh dokter kami."
          action={{ href: "/berita", label: "Semua artikel" }}
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {ARTICLES.map((a) => (
            <article key={a.slug} className="card group flex flex-col overflow-hidden">
              <div className="aspect-[16/9] bg-gradient-to-br from-primary-soft to-[color:var(--cat-teal)]/10" />
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[10px] font-bold text-primary">
                    {a.category}
                  </span>
                  <span className="text-[11px] text-muted">
                    {a.readMinutes} menit baca
                  </span>
                </div>
                <h3 className="text-base font-extrabold leading-tight text-ink group-hover:text-primary">
                  <Link href={`/berita/${a.slug}`}>{a.title}</Link>
                </h3>
                <p className="text-sm leading-relaxed text-muted">{a.excerpt}</p>
                <div className="mt-auto flex items-center justify-between pt-2 text-xs">
                  <span className="font-semibold text-ink">{a.author}</span>
                  <span className="text-muted">
                    {new Date(a.date).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-8 text-white sm:p-12">
          <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                Siap memulai perjalanan sehat Anda hari ini?
              </h2>
              <p className="mt-3 max-w-xl text-white/80">
                Download aplikasi Pluscare — booking dokter, cek jadwal real-time,
                akses rekam medis, dan konsultasi telemedicine dalam satu aplikasi.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/janji-temu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-primary shadow-lg hover:bg-white/95"
              >
                Buat Janji Sekarang
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/aplikasi"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/20"
              >
                Download Aplikasi
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:text-primary-dark"
        >
          {action.label}
          <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
