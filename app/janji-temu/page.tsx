import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  CalendarCheck,
  Check,
  Clock,
  Download,
  Phone,
  User,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Buat Janji Temu",
  description:
    "Booking dokter spesialis RS Pluit secara online. 4 langkah sederhana untuk janji temu Anda.",
};

const STEPS = [
  {
    step: "1",
    title: "Pilih Poliklinik",
    body: "20+ poli spesialis — jantung, anak, kandungan, bedah, mata, kulit, dan lainnya.",
  },
  {
    step: "2",
    title: "Pilih Dokter",
    body: "Lihat profil, jadwal praktik, dan rating pasien sebelum memilih.",
  },
  {
    step: "3",
    title: "Pilih Tanggal & Jam",
    body: "Slot waktu real-time — langsung dari sistem antrean kami.",
  },
  {
    step: "4",
    title: "Konfirmasi via OTP",
    body: "Verifikasi nomor HP, kode booking dikirim lewat WhatsApp.",
  },
];

export default function JanjiTemuPage() {
  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Janji Temu
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Booking dokter dalam 2 menit
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Tidak perlu telepon, tidak perlu antri. Pilih dokter, waktu, dan
            konfirmasi lewat OTP — selesai.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          {/* Dua jalur booking */}
          <div className="space-y-4">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink">
              Pilih jalur booking Anda
            </h2>

            <Link
              href="/masuk?redirect=/portal/booking"
              className="card group flex items-start gap-4 p-6 transition hover:-translate-y-0.5"
            >
              <span className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <User className="h-6 w-6" />
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-extrabold text-ink group-hover:text-primary">
                    Saya pasien lama / punya akun
                  </h3>
                  <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-bold text-success">
                    Direkomendasikan
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-muted">
                  Login untuk booking lebih cepat — data pasien, rekam medis,
                  dan metode pembayaran sudah tersimpan.
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-ink">
                  <li className="inline-flex items-center gap-1">
                    <Check className="h-3.5 w-3.5 text-success" /> Riwayat tersimpan
                  </li>
                  <li className="inline-flex items-center gap-1">
                    <Check className="h-3.5 w-3.5 text-success" /> Family account
                  </li>
                  <li className="inline-flex items-center gap-1">
                    <Check className="h-3.5 w-3.5 text-success" /> Diskon member
                  </li>
                </ul>
              </div>
            </Link>

            <Link
              href="/tamu/booking"
              className="card group flex items-start gap-4 p-6 transition hover:-translate-y-0.5"
            >
              <span className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-[color:var(--cat-blue)]/12 text-[color:var(--cat-blue)]">
                <Building2 className="h-6 w-6" />
              </span>
              <div className="flex-1">
                <h3 className="text-base font-extrabold text-ink group-hover:text-primary">
                  Saya pasien baru / tanpa akun
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Booking langsung tanpa daftar akun — cukup nomor HP + OTP
                  untuk verifikasi.
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-ink">
                  <li className="inline-flex items-center gap-1">
                    <Check className="h-3.5 w-3.5 text-success" /> Tanpa daftar
                  </li>
                  <li className="inline-flex items-center gap-1">
                    <Check className="h-3.5 w-3.5 text-success" /> OTP via WhatsApp
                  </li>
                </ul>
              </div>
            </Link>

            <Link
              href="/tamu/cek-status"
              className="card group flex items-start gap-4 border-dashed p-6 transition hover:-translate-y-0.5"
            >
              <span className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-input-fill text-ink">
                <CalendarCheck className="h-6 w-6" />
              </span>
              <div className="flex-1">
                <h3 className="text-base font-extrabold text-ink group-hover:text-primary">
                  Cek status janji temu
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Sudah booking sebelumnya? Masukkan kode booking + nomor HP
                  untuk cek atau batalkan.
                </p>
              </div>
            </Link>
          </div>

          {/* Steps visual */}
          <aside className="card p-6">
            <h3 className="text-sm font-extrabold text-ink">
              Cara kerja singkat
            </h3>
            <ol className="mt-5 space-y-5">
              {STEPS.map((s) => (
                <li key={s.step} className="flex items-start gap-3">
                  <span className="inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-brand-gradient text-xs font-extrabold text-white shadow-soft">
                    {s.step}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink">{s.title}</p>
                    <p className="mt-0.5 text-xs text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex items-center gap-2 rounded-xl bg-primary-soft p-3 text-xs">
              <Clock className="h-4 w-4 flex-none text-primary" />
              <p className="text-ink">
                <span className="font-bold">Walk-in juga bisa.</span> Datang
                langsung ke front desk, tapi disarankan booking untuk hindari
                antrean.
              </p>
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <a
                href="tel:+622166677777"
                className="flex items-center justify-between rounded-xl border border-line px-4 py-3 hover:border-primary"
              >
                <span className="flex items-center gap-2 font-semibold text-ink">
                  <Phone className="h-4 w-4 text-primary" />
                  Booking via telepon
                </span>
                <span className="text-xs text-muted">(021) 666-77777</span>
              </a>
              <Link
                href="/aplikasi"
                className="flex items-center justify-between rounded-xl border border-line px-4 py-3 hover:border-primary"
              >
                <span className="flex items-center gap-2 font-semibold text-ink">
                  <Download className="h-4 w-4 text-primary" />
                  Aplikasi mobile
                </span>
                <span className="text-xs text-muted">iOS · Android</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
