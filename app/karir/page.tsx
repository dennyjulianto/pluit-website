import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  Heart,
  MapPin,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Karir",
  description:
    "Bergabung dengan tim RS Pluit — lowongan medis, non-medis, dan internship. Benefit kompetitif, pengembangan karir, lingkungan kerja positif.",
};

const JOBS = [
  {
    title: "Perawat ICU",
    department: "Keperawatan",
    type: "Full-time",
    location: "Jakarta Utara",
    posted: "3 hari lalu",
    requirements: ["D3 Keperawatan", "STR aktif", "Pengalaman ICU 2+ tahun"],
  },
  {
    title: "Dokter Spesialis Jantung",
    department: "Medis",
    type: "Full-time",
    location: "Jakarta Utara",
    posted: "1 minggu lalu",
    requirements: ["Sp.JP aktif", "STR + SIP", "Pengalaman klinik 3+ tahun"],
  },
  {
    title: "Radiografer",
    department: "Penunjang Medis",
    type: "Full-time",
    location: "Jakarta Utara",
    posted: "1 minggu lalu",
    requirements: ["D3 Radiodiagnostik", "STRR aktif", "Familiar dengan CT scan"],
  },
  {
    title: "Admin IT Support",
    department: "IT",
    type: "Full-time",
    location: "Jakarta Utara",
    posted: "2 minggu lalu",
    requirements: ["D3/S1 Informatika", "Jaringan dasar", "On-call shift"],
  },
  {
    title: "Customer Service Representative",
    department: "Customer Care",
    type: "Full-time",
    location: "Jakarta Utara",
    posted: "2 minggu lalu",
    requirements: [
      "Minimal SMA/D3",
      "Komunikasi baik",
      "Shift siang/malam",
    ],
  },
  {
    title: "Internship — Rekam Medis",
    department: "Administrasi",
    type: "Internship 6 bulan",
    location: "Jakarta Utara",
    posted: "3 minggu lalu",
    requirements: [
      "Mahasiswa semester 5+",
      "D3/S1 Rekam Medis / Kesehatan",
    ],
  },
];

const BENEFITS = [
  { icon: Heart, title: "BPJS + Asuransi Swasta", body: "Coverage keluarga inti dari hari pertama." },
  { icon: GraduationCap, title: "Pendidikan Berkelanjutan", body: "Subsidi training, workshop, dan konferensi medis." },
  { icon: Award, title: "Bonus Kinerja", body: "Bonus tahunan + merit increase berbasis performance." },
  { icon: Users, title: "Tim Kolaboratif", body: "Rekan kerja supportif, mentoring, flat hierarchy." },
  { icon: BookOpen, title: "Pathway Karir Jelas", body: "Promosi internal, rotasi divisi, leadership track." },
  { icon: Briefcase, title: "Cuti Berimbang", body: "12 hari cuti tahunan + cuti melahirkan/ayah." },
];

export default function KarirPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div className="pointer-events-none absolute right-[-10%] top-0 -z-10 h-80 w-80 rounded-full bg-primary-soft blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Karir di RS Pluit
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
            Bantu kami merawat
            <br />
            <span className="bg-gradient-to-r from-primary to-primary-darker bg-clip-text text-transparent">
              generasi Indonesia berikutnya.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            RS Pluit mencari rekan kerja yang passionate di bidang kesehatan —
            dokter, perawat, tenaga medis, dan profesional pendukung. Kami
            percaya tim yang hebat adalah fondasi pelayanan terbaik.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#lowongan"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white shadow-soft hover:bg-primary-dark"
            >
              Lihat Lowongan
              <Briefcase className="h-4 w-4" />
            </Link>
            <a
              href="mailto:recruitment@rspluit.id?subject=Open Application"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-bold text-ink hover:border-primary hover:text-primary"
            >
              Kirim CV Umum
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Benefit
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Yang Anda dapat saat bergabung
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, body }) => (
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

      {/* Jobs */}
      <section id="lowongan" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Lowongan
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Posisi yang tersedia
            </h2>
            <p className="mt-2 text-sm text-muted">
              {JOBS.length} posisi terbuka · Update terakhir 2 hari lalu
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-3">
          {JOBS.map((j) => (
            <article
              key={j.title}
              className="card flex flex-col gap-4 p-6 transition hover:shadow-lg sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-bold text-primary">
                    {j.department}
                  </span>
                  <span className="rounded-full bg-input-fill px-2.5 py-1 text-[11px] font-bold text-ink">
                    {j.type}
                  </span>
                  <span className="text-[11px] text-muted">· {j.posted}</span>
                </div>
                <h3 className="mt-2 text-lg font-extrabold text-ink">{j.title}</h3>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                  <MapPin className="h-3.5 w-3.5" />
                  {j.location}
                </div>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink">
                  {j.requirements.map((r) => (
                    <li key={r} className="flex items-center gap-1">
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={`mailto:recruitment@rspluit.id?subject=Lamaran ${encodeURIComponent(j.title)}`}
                className="inline-flex flex-none items-center gap-2 self-start rounded-full bg-primary px-5 py-3 text-sm font-bold text-white shadow-soft hover:bg-primary-dark sm:self-center"
              >
                Lamar Posisi Ini
              </a>
            </article>
          ))}
        </div>

        <div className="mt-12 card bg-brand-gradient p-8 text-white">
          <h3 className="text-xl font-extrabold">Tidak ada posisi yang cocok?</h3>
          <p className="mt-1 text-sm text-white/80">
            Kirim CV umum ke email recruitment kami — kami simpan untuk 1 tahun
            dan hubungi saat ada posisi yang sesuai.
          </p>
          <a
            href="mailto:recruitment@rspluit.id?subject=Open Application"
            className="mt-5 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-bold text-primary"
          >
            Kirim ke recruitment@rspluit.id
          </a>
        </div>
      </section>
    </>
  );
}
