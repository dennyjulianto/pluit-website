import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Pertanyaan Umum",
  description:
    "Jawaban untuk pertanyaan yang sering diajukan — booking, asuransi, BPJS, rawat inap, biaya, dan layanan di RS Pluit.",
};

const FAQS = [
  {
    category: "Booking & Janji Temu",
    questions: [
      {
        q: "Bagaimana cara booking dokter?",
        a: "Ada 3 cara: (1) via aplikasi mobile Pluscare, (2) via website di menu Buat Janji, (3) telepon CS kami di (021) 666-77777. Booking online bisa 24/7, walk-in juga tetap bisa.",
      },
      {
        q: "Apakah perlu daftar akun dulu untuk booking?",
        a: "Tidak harus. Booking sebagai tamu cukup dengan nomor HP + verifikasi OTP. Tapi pasien lama sebaiknya login supaya histori dan metode pembayaran tersimpan.",
      },
      {
        q: "Bisa reschedule atau batal janji temu?",
        a: "Bisa, selama lebih dari 2 jam sebelum jadwal. Masuk ke aplikasi/portal → janji temu saya → batalkan/ubah jadwal. Tidak dikenakan biaya pembatalan.",
      },
      {
        q: "Berapa lama sebelum jadwal saya harus datang?",
        a: "Sarankan datang 15 menit lebih awal untuk verifikasi identitas dan asuransi. Untuk pasien pertama, datang 30 menit sebelumnya.",
      },
    ],
  },
  {
    category: "Asuransi & BPJS",
    questions: [
      {
        q: "Apakah RS Pluit menerima BPJS Kesehatan?",
        a: "Ya, RS Pluit adalah faskes tingkat 2 untuk BPJS Kesehatan. Pastikan Anda sudah punya rujukan dari Puskesmas / FKTP Anda.",
      },
      {
        q: "Asuransi swasta apa saja yang diterima?",
        a: "AdMedika, AXA Mandiri, Allianz, Prudential, FWD, Mandiri Inhealth, Tugu Mandiri, dan Great Eastern. Daftar lengkap di halaman Asuransi.",
      },
      {
        q: "Bagaimana prosedur klaim asuransi cashless?",
        a: "Bawa kartu asuransi + KTP saat kunjungan. Tim admisi kami akan koordinasi langsung dengan asuransi Anda. Pre-authorization untuk tindakan besar butuh 1-3 hari kerja.",
      },
    ],
  },
  {
    category: "Rawat Inap",
    questions: [
      {
        q: "Apa saja kelas kamar yang tersedia?",
        a: "6 kelas: Kelas 3 (4 orang), Kelas 2 (2 orang), Kelas 1 (2 orang), VIP, VVIP, dan Presidential Suite. Semua dengan AC, TV, dan kamar mandi dalam.",
      },
      {
        q: "Bisa upgrade kelas kamar di tengah rawat inap?",
        a: "Bisa, selama kamar tersedia. Selisih biaya akan ditagih di akhir. Dari BPJS ke kelas lebih tinggi, Anda bayar selisih sendiri.",
      },
      {
        q: "Jam besuk kapan saja?",
        a: "11.00-13.00 dan 17.00-20.00 WIB. Untuk pasien ICU, besuk terbatas sesuai protokol infeksi.",
      },
    ],
  },
  {
    category: "Biaya & Pembayaran",
    questions: [
      {
        q: "Berapa biaya konsultasi dokter spesialis?",
        a: "Mulai Rp 150.000 untuk spesialis umum, Rp 250.000-500.000 untuk sub-spesialis senior. Detail per dokter bisa dilihat di profil dokter.",
      },
      {
        q: "Metode pembayaran apa saja yang diterima?",
        a: "Tunai, debit, kredit (Visa/Mastercard/JCB), QRIS, transfer, virtual account, dan e-wallet (OVO, GoPay, DANA). Cicilan 3-12 bulan via kartu kredit partner.",
      },
      {
        q: "Bisa minta estimasi biaya sebelum tindakan?",
        a: "Ya, untuk tindakan elektif (operasi, MCU, dsb). Hubungi CS atau tanya ke admisi saat booking. Estimasi berdasarkan paket + kelas kamar + lama rawat.",
      },
    ],
  },
  {
    category: "Aplikasi & Akun",
    questions: [
      {
        q: "Apakah aplikasi Pluscare gratis?",
        a: "Ya, 100% gratis download dan pakai. Yang berbayar hanya layanan medis (konsultasi, MCU, dll).",
      },
      {
        q: "Lupa kata sandi, bagaimana?",
        a: "Di halaman login, klik 'Lupa sandi?'. Kami akan kirim link reset ke email terdaftar. Link berlaku 1 jam.",
      },
      {
        q: "Data pribadi saya aman?",
        a: "Ya. Kami enkripsi data end-to-end, audit log sesuai UU Pelindungan Data Pribadi, dan server berlokasi di Indonesia. Detail di Kebijakan Privasi.",
      },
    ],
  },
];

export const metadata2 = { title: "FAQ" };

export default function FaqPage() {
  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Pertanyaan Umum
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Punya pertanyaan? Mungkin ada di sini.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Jawaban singkat untuk pertanyaan yang paling sering kami terima.
            Tidak ketemu yang Anda cari? Hubungi CS kami — kami senang membantu.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-10">
          {FAQS.map((group) => (
            <div key={group.category}>
              <h2 className="text-xl font-extrabold tracking-tight text-ink">
                {group.category}
              </h2>
              <div className="mt-4 space-y-3">
                {group.questions.map((f, i) => (
                  <details
                    key={i}
                    className="group rounded-2xl border border-line bg-surface p-5 open:shadow-soft"
                  >
                    <summary className="flex cursor-pointer items-start justify-between gap-4 text-sm font-bold text-ink">
                      <span className="flex items-start gap-2">
                        <HelpCircle className="mt-0.5 h-4 w-4 flex-none text-primary" />
                        <span>{f.q}</span>
                      </span>
                      <span className="text-primary transition group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 pl-6 text-sm leading-relaxed text-muted">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 card flex flex-col items-start gap-4 bg-brand-gradient p-8 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-xl font-extrabold">Tidak menemukan jawaban?</h3>
            <p className="mt-1 text-sm text-white/80">
              Tim Customer Service kami siap membantu via telepon, email, atau
              chat.
            </p>
          </div>
          <div className="flex gap-2">
            <a
              href="tel:+622166677777"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-primary"
            >
              <Phone className="h-4 w-4" />
              Telepon
            </a>
            <Link
              href="/kontak"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/20"
            >
              Form Kontak
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
