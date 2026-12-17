import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/mock-data";
import { ServiceIcon } from "@/components/service-icon";

export const metadata: Metadata = {
  title: "Layanan Medis",
  description:
    "Layanan medis RS Pluit — rawat jalan 20+ poli, rawat inap, MCU, telemedicine, homecare, IGD 24 jam, dan lebih banyak lagi.",
};

export default function LayananPage() {
  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Layanan Medis
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Perawatan yang lengkap, dalam satu rumah sakit
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Dari pemeriksaan preventif sampai tindakan spesialis, kami menyediakan
            berbagai layanan medis untuk semua tahap kehidupan Anda.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              id={s.slug}
              href={`/layanan/${s.slug}`}
              className="card group flex flex-col gap-4 p-6 transition hover:-translate-y-1"
            >
              <ServiceIcon icon={s.icon} color={s.color} size="lg" />
              <div>
                <h2 className="text-lg font-extrabold text-ink group-hover:text-primary">
                  {s.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {s.description}
                </p>
              </div>
              <div className="mt-auto flex items-center gap-1 pt-2 text-xs font-bold text-primary">
                Pelajari lebih lanjut
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
