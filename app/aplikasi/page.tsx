import type { Metadata } from "next";
import Link from "next/link";
import {
  Bell,
  CalendarCheck,
  CreditCard,
  FileText,
  HeartPulse,
  Hospital,
  Pill,
  Shield,
  Smartphone,
  Video,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Aplikasi Pluscare",
  description:
    "Download aplikasi Pluscare — booking dokter, telemedicine, rekam medis digital, resep online, dan layanan RS Pluit dalam satu aplikasi.",
};

const FEATURES = [
  {
    icon: CalendarCheck,
    title: "Booking Dokter",
    body: "Pilih dokter, jadwal, dan konfirmasi dalam 2 menit — tidak perlu antri.",
  },
  {
    icon: Video,
    title: "Telemedicine",
    body: "Konsultasi video dengan dokter spesialis tanpa keluar rumah.",
  },
  {
    icon: FileText,
    title: "Rekam Medis Digital",
    body: "Riwayat kunjungan, hasil lab, dan resep selalu di genggaman Anda.",
  },
  {
    icon: Pill,
    title: "Resep & Obat Antar",
    body: "Pesan obat langsung dari resep digital, antar ke rumah estimasi 2 jam.",
  },
  {
    icon: HeartPulse,
    title: "Health Dashboard",
    body: "Catat tekanan darah, gula, berat badan — analisis trend 90 hari.",
  },
  {
    icon: Bell,
    title: "Pengingat Obat",
    body: "Notifikasi minum obat + refill otomatis untuk obat kronis.",
  },
  {
    icon: Hospital,
    title: "Homecare",
    body: "Perawat, dokter, dan terapis ke rumah dengan jadwal fleksibel.",
  },
  {
    icon: CreditCard,
    title: "Pembayaran Multi-Metode",
    body: "QRIS, VA, kartu, cicilan, BPJS, dan asuransi swasta.",
  },
];

export default function AplikasiPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-96 w-96 rounded-full bg-primary-soft blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-[color:var(--cat-teal)]/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24 lg:px-8">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1.5 text-xs font-bold text-primary">
              <Smartphone className="h-3.5 w-3.5" />
              Aplikasi Mobile · iOS + Android
            </span>

            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Perawatan medis,
              <br />
              <span className="bg-gradient-to-r from-primary to-primary-darker bg-clip-text text-transparent">
                dalam genggaman.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Pluscare adalah aplikasi resmi RS Pluit — 44 modul layanan
              terintegrasi, dari booking dokter sampai homecare. Download gratis
              hari ini.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <StoreBadge store="App Store" primary />
              <StoreBadge store="Google Play" primary />
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-6">
              <div>
                <p className="text-2xl font-extrabold text-primary sm:text-3xl">
                  4.8
                </p>
                <p className="text-[11px] font-medium text-muted">
                  Rating App Store
                </p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-primary sm:text-3xl">
                  100K+
                </p>
                <p className="text-[11px] font-medium text-muted">Download</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-primary sm:text-3xl">
                  44
                </p>
                <p className="text-[11px] font-medium text-muted">Modul</p>
              </div>
            </div>
          </div>

          {/* Phone mockup */}
          <div className="relative mx-auto flex max-w-sm justify-center">
            <div className="relative">
              <div className="absolute inset-0 -z-10 translate-x-5 translate-y-5 rounded-[40px] bg-brand-gradient opacity-20 blur-xl" />
              {/* Phone frame */}
              <div className="relative overflow-hidden rounded-[40px] border-[10px] border-ink bg-surface shadow-2xl">
                <div className="h-6 bg-ink" />
                {/* Fake app UI */}
                <div className="bg-canvas p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-medium text-muted">Halo,</p>
                      <p className="text-sm font-extrabold text-ink">Siti A.</p>
                    </div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-gradient text-xs font-extrabold text-white">
                      SA
                    </span>
                  </div>
                  <div className="mt-3 rounded-2xl bg-brand-gradient p-4 text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-widest opacity-80">
                      Janji Berikutnya
                    </p>
                    <p className="mt-1 text-sm font-extrabold">
                      dr. Andi Wijaya
                    </p>
                    <p className="text-[11px] opacity-90">
                      Rabu, 18 Des · 14:30
                    </p>
                  </div>
                  <div className="mt-3 grid grid-cols-4 gap-2">
                    {[
                      { label: "Booking", color: "bg-primary-soft text-primary" },
                      { label: "Telemed", color: "bg-[color:var(--cat-blue)]/12 text-[color:var(--cat-blue)]" },
                      { label: "Rekam", color: "bg-[color:var(--cat-teal)]/12 text-[color:var(--cat-teal)]" },
                      { label: "Lainnya", color: "bg-input-fill text-ink" },
                    ].map((q) => (
                      <div
                        key={q.label}
                        className="flex flex-col items-center gap-1 rounded-xl bg-surface p-2"
                      >
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${q.color}`}
                        >
                          ●
                        </span>
                        <span className="text-[9px] font-bold text-ink">
                          {q.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 h-12 rounded-xl bg-surface" />
                  <div className="mt-2 h-12 rounded-xl bg-surface" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Fitur
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Semua kebutuhan medis Anda, satu aplikasi
            </h2>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <div key={title} className="card p-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-sm font-extrabold text-ink">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="card grid gap-8 overflow-hidden bg-surface p-8 lg:grid-cols-[1fr_1.4fr] lg:p-12">
          <div>
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
              <Shield className="h-7 w-7" />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
              Data Anda, aman di kami.
            </h2>
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-muted">
            <p>
              <strong className="text-ink">Enkripsi end-to-end.</strong> Semua
              data medis dienkripsi saat transit (TLS 1.3) dan at-rest
              (AES-256). Server berlokasi di Indonesia.
            </p>
            <p>
              <strong className="text-ink">UU PDP compliant.</strong> Audit log
              setiap akses rekam medis, hak-untuk-dihapus, dan persetujuan
              granular untuk setiap pemrosesan data.
            </p>
            <p>
              <strong className="text-ink">Biometric lock.</strong> Masuk
              aplikasi dengan sidik jari / Face ID — tanpa password yang bisa
              diintip.
            </p>
            <Link
              href="/kebijakan-privasi"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-dark"
            >
              Baca Kebijakan Privasi Lengkap →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA bottom */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-10 text-center text-white sm:p-14">
          <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">
            Mulai perjalanan sehat Anda hari ini
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-white/80">
            Gratis download. Tanpa langganan. Semua fitur siap pakai.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <StoreBadge store="App Store" />
            <StoreBadge store="Google Play" />
          </div>
        </div>
      </section>
    </>
  );
}

function StoreBadge({
  store,
  primary = false,
}: {
  store: "App Store" | "Google Play";
  primary?: boolean;
}) {
  return (
    <a
      href="#"
      className={`inline-flex items-center gap-3 rounded-2xl px-5 py-3 text-left transition hover:scale-105 ${
        primary ? "bg-ink text-white" : "bg-white text-ink"
      }`}
    >
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
          primary ? "bg-white/15" : "bg-ink"
        } ${primary ? "text-white" : "text-white"}`}
      >
        {store === "App Store" ? "" : "▶"}
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-[10px] opacity-70">Download di</span>
        <span className="text-sm font-extrabold">{store}</span>
      </span>
    </a>
  );
}
