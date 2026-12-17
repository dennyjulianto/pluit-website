import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description:
    "Hubungi RS Pluit — alamat, nomor telepon IGD 24 jam, email, jam layanan rawat jalan. Kirim pertanyaan lewat form kontak.",
};

const INFO = [
  {
    icon: MapPin,
    title: "Alamat",
    body: (
      <>
        Jl. Raya Pluit Selatan No. 2
        <br />
        Penjaringan, Jakarta Utara 14440
      </>
    ),
  },
  {
    icon: Phone,
    title: "Telepon",
    body: (
      <>
        <a href="tel:+622166677777" className="font-bold hover:text-primary">
          (021) 666-77777
        </a>
        <br />
        IGD 24 Jam siaga 7 hari seminggu
      </>
    ),
  },
  {
    icon: Mail,
    title: "Email",
    body: (
      <>
        <a
          href="mailto:info@rspluit.id"
          className="font-bold hover:text-primary"
        >
          info@rspluit.id
        </a>
        <br />
        Response SLA 1x24 jam hari kerja
      </>
    ),
  },
  {
    icon: Clock,
    title: "Jam Layanan",
    body: (
      <>
        Rawat Jalan:
        <br />
        Senin–Sabtu, 07.00–21.00 WIB
      </>
    ),
  },
];

export default function KontakPage() {
  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Hubungi Kami
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Kami siap mendengar Anda
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Punya pertanyaan, saran, atau feedback? Tim Customer Care kami siap
            membantu. Untuk kondisi darurat, langsung ke IGD atau hubungi
            nomor 24 jam.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INFO.map(({ icon: Icon, title, body }) => (
            <div key={title} className="card p-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-3 text-sm font-extrabold text-ink">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form + Map */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <form className="card space-y-4 p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-ink">Kirim Pesan</h2>
            <p className="text-sm text-muted">
              Isi form di bawah. Tim kami akan merespon dalam 1×24 jam hari kerja.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nama Lengkap" name="name" required />
              <Field
                label="Nomor WhatsApp"
                name="phone"
                type="tel"
                required
              />
            </div>
            <Field label="Email" name="email" type="email" required />
            <div>
              <label
                htmlFor="subject"
                className="mb-1.5 block text-xs font-bold text-ink"
              >
                Topik
              </label>
              <select
                id="subject"
                name="subject"
                className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm font-medium text-ink focus:border-primary focus:outline-none"
              >
                <option>Informasi layanan</option>
                <option>Komplain pelayanan</option>
                <option>Konfirmasi janji temu</option>
                <option>Pertanyaan tagihan</option>
                <option>Lainnya</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-bold text-ink"
              >
                Pesan Anda
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm font-medium text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                placeholder="Tulis pertanyaan atau pesan Anda…"
                required
              />
            </div>
            <label className="flex items-start gap-3 text-xs text-muted">
              <input type="checkbox" required className="mt-0.5" />
              Saya menyetujui pengumpulan data pribadi sesuai UU Pelindungan
              Data Pribadi untuk keperluan merespons pesan ini.
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-primary px-6 py-3 text-sm font-bold text-white shadow-soft hover:bg-primary-dark"
            >
              Kirim Pesan
            </button>
          </form>

          {/* Map placeholder */}
          <div className="card overflow-hidden p-0">
            <iframe
              title="Lokasi RS Pluit"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1983.1235!2d106.78!3d-6.12"
              width="100%"
              height="100%"
              className="aspect-[4/3] lg:aspect-auto lg:h-full"
              style={{ border: 0, minHeight: 320 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-xs font-bold text-ink">
        {label}
        {required && <span className="ml-1 text-primary">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm font-medium text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
