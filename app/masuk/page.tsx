import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock, Mail, ShieldCheck } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";

export const metadata: Metadata = {
  title: "Masuk ke Akun Anda",
  description:
    "Masuk ke portal pasien RS Pluit untuk booking janji temu, akses rekam medis, dan telemedicine.",
};

export default function MasukPage() {
  return (
    <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
      {/* Form */}
      <div className="flex flex-col justify-center">
        <div className="mx-auto w-full max-w-md">
          <BrandMark />
          <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Selamat datang kembali
          </h1>
          <p className="mt-2 text-sm text-muted">
            Masuk untuk akses riwayat kunjungan, booking dokter, dan telemedicine.
          </p>

          <form className="mt-8 space-y-4" method="post">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-bold text-ink"
              >
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="nama@email.com"
                  className="w-full rounded-xl border border-line bg-canvas py-3 pl-11 pr-4 text-sm font-medium text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="password" className="text-xs font-bold text-ink">
                  Kata Sandi
                </label>
                <Link
                  href="/lupa-sandi"
                  className="text-xs font-bold text-primary hover:text-primary-dark"
                >
                  Lupa sandi?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  minLength={10}
                  placeholder="Minimal 10 karakter"
                  className="w-full rounded-xl border border-line bg-canvas py-3 pl-11 pr-4 text-sm font-medium text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-ink">
              <input
                type="checkbox"
                name="remember"
                defaultChecked
                className="h-4 w-4 rounded border-line text-primary focus:ring-primary"
              />
              Tetap masuk di browser ini
            </label>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-bold text-white shadow-soft hover:bg-primary-dark"
            >
              Masuk
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            Belum punya akun?{" "}
            <Link
              href="/daftar"
              className="font-bold text-primary hover:text-primary-dark"
            >
              Daftar sekarang
            </Link>
          </p>

          <div className="mt-8 flex items-start gap-3 rounded-2xl bg-primary-soft p-4">
            <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-primary" />
            <p className="text-xs leading-relaxed text-ink">
              <span className="font-bold">Data Anda aman.</span> RS Pluit
              menerapkan enkripsi end-to-end dan audit log sesuai UU Pelindungan
              Data Pribadi.
            </p>
          </div>
        </div>
      </div>

      {/* Side panel */}
      <div className="relative hidden overflow-hidden rounded-3xl bg-brand-gradient p-10 text-white lg:flex">
        <div className="absolute -top-16 -right-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="relative flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/70">
              Portal Pasien
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight">
              Semua kebutuhan medis
              <br />
              Anda, dalam satu tempat.
            </h2>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Booking dokter kapan saja, tidak perlu telepon",
                "Akses rekam medis & hasil lab digital",
                "Konsultasi telemedicine dengan dokter",
                "Resep & obat diantar ke rumah Anda",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-white" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <blockquote className="mt-10 rounded-2xl bg-white/10 p-5 backdrop-blur-sm">
            <p className="text-sm leading-relaxed">
              "Booking jadi mudah, tidak perlu antri. Rekam medis saya bisa
              diakses langsung oleh dokter saat konsultasi — cepat sekali."
            </p>
            <footer className="mt-3 flex items-center gap-2 text-xs">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-[10px] font-bold">
                SA
              </span>
              <span className="font-bold">Siti Aminah</span>
              <span className="text-white/70">· Pasien RS Pluit sejak 2019</span>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
