import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarCheck, Check, Phone } from "lucide-react";
import { DOCTORS, SERVICES, SERVICE_DETAILS } from "@/lib/mock-data";
import { ServiceIcon } from "@/components/service-icon";
import { DoctorCard } from "@/components/doctor-card";
import { formatCurrency } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return { title: "Layanan Tidak Ditemukan" };
  return {
    title: s.title,
    description: s.description,
  };
}

export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const detail = SERVICE_DETAILS[slug];
  // Dokter terkait — match poli yang mengandung kata kunci dari judul layanan.
  const keyword = service.title.toLowerCase().split(" ")[0];
  const relatedDoctors = DOCTORS.filter((d) =>
    d.poli.toLowerCase().includes(keyword) ||
    d.specialty.toLowerCase().includes(keyword)
  ).slice(0, 3);

  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-1 text-xs text-muted">
            <Link href="/" className="hover:text-primary">Beranda</Link>
            <span>/</span>
            <Link href="/layanan" className="hover:text-primary">Layanan</Link>
            <span>/</span>
            <span className="font-semibold text-ink">{service.title}</span>
          </nav>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <ServiceIcon icon={service.icon} color={service.color} size="lg" />
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Layanan
              </p>
              <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                {service.title}
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
                {detail?.intro ?? service.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  href="/janji-temu"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white shadow-soft hover:bg-primary-dark"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Buat Janji
                </Link>
                <a
                  href="tel:+622166677777"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-bold text-ink hover:border-primary hover:text-primary"
                >
                  <Phone className="h-4 w-4" />
                  Tanya CS
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
        <article className="space-y-10">
          {detail?.bullets && (
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink">
                Yang Kami Tawarkan
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {detail.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 rounded-xl bg-surface p-4"
                  >
                    <span className="inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-success/15 text-success">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className="text-sm font-semibold text-ink">{b}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {detail?.procedure && (
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink">
                {detail.procedure.title}
              </h2>
              <ol className="mt-5 relative space-y-5 border-l-2 border-line pl-6">
                {detail.procedure.steps.map((step, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-[33px] flex h-7 w-7 items-center justify-center rounded-full bg-brand-gradient text-xs font-extrabold text-white shadow-soft">
                      {i + 1}
                    </span>
                    <p className="text-sm font-semibold text-ink">{step}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {detail?.faqs && detail.faqs.length > 0 && (
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink">
                Pertanyaan Umum
              </h2>
              <div className="mt-5 space-y-3">
                {detail.faqs.map((f, i) => (
                  <details
                    key={i}
                    className="group rounded-2xl border border-line bg-surface p-5 open:shadow-soft"
                  >
                    <summary className="flex cursor-pointer items-center justify-between text-sm font-bold text-ink">
                      <span>{f.q}</span>
                      <span className="ml-4 text-primary transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {relatedDoctors.length > 0 && (
            <section>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink">
                Dokter untuk Layanan Ini
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {relatedDoctors.map((d) => (
                  <DoctorCard key={d.slug} doctor={d} />
                ))}
              </div>
            </section>
          )}
        </article>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          {detail?.priceFrom && (
            <div className="card p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-muted">
                Harga Mulai
              </p>
              <p className="mt-2 text-3xl font-extrabold text-primary">
                {formatCurrency(detail.priceFrom)}
              </p>
              <p className="mt-2 text-xs text-muted">
                Harga dapat berubah sesuai paket dan fasilitas. Hubungi CS untuk
                detail dan verifikasi asuransi.
              </p>
              <Link
                href="/janji-temu"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-dark"
              >
                Booking Sekarang
              </Link>
            </div>
          )}

          <div className="card bg-brand-gradient p-6 text-white">
            <h3 className="text-base font-extrabold">Butuh info lebih?</h3>
            <p className="mt-1 text-sm text-white/80">
              CS kami siap bantu 24/7. Hubungi atau tanya via WhatsApp.
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <a
                href="tel:+622166677777"
                className="flex items-center justify-between rounded-xl bg-white/15 px-4 py-2.5 font-bold backdrop-blur-sm"
              >
                <span className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Telepon
                </span>
                <span className="text-xs text-white/80">(021) 666-77777</span>
              </a>
            </div>
          </div>

          <Link
            href="/layanan"
            className="flex items-center gap-1.5 px-2 text-xs font-bold text-primary hover:text-primary-dark"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Semua Layanan
          </Link>
        </aside>
      </section>
    </>
  );
}
