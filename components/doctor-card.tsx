import Link from "next/link";
import { CalendarCheck, Star } from "lucide-react";
import type { Doctor } from "@/lib/mock-data";

/** Kartu dokter — selaras `_DoctorOption` di mobile (avatar + nama + specialty + CTA). */
export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const initials = doctor.name
    .replace(/dr\.|Dr\.|,.*$/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <article className="card group flex h-full flex-col gap-4 p-4 transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-14 w-14 flex-none items-center justify-center rounded-full bg-brand-gradient text-lg font-extrabold text-white shadow-soft">
          {initials}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[15px] font-extrabold text-ink">
            {doctor.name}
          </h3>
          <p className="truncate text-xs font-medium text-muted">
            {doctor.specialty}
          </p>
          <div className="mt-1 flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 text-gold">
              <Star className="h-3 w-3 fill-current" />
              <span className="font-bold text-ink">
                {doctor.rating.toFixed(1)}
              </span>
            </span>
            <span className="text-muted">({doctor.reviewCount}+ ulasan)</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="rounded-full bg-input-fill px-2.5 py-1 text-[11px] font-semibold text-ink">
          {doctor.poli}
        </span>
        <span className="rounded-full bg-input-fill px-2.5 py-1 text-[11px] font-semibold text-muted">
          {doctor.experienceYears} tahun
        </span>
        {doctor.languages.map((l) => (
          <span
            key={l}
            className="rounded-full border border-line px-2 py-1 text-[11px] font-bold text-ink"
          >
            {l}
          </span>
        ))}
      </div>

      <p className="text-xs text-muted">{doctor.availability}</p>

      <div className="mt-auto flex gap-2 pt-1">
        <Link
          href={`/dokter/${doctor.slug}`}
          className="flex-1 rounded-full border border-line px-3 py-2 text-center text-xs font-semibold text-ink hover:border-primary hover:text-primary"
        >
          Profil
        </Link>
        <Link
          href={`/janji-temu?dokter=${doctor.slug}`}
          className="flex-1 rounded-full bg-primary px-3 py-2 text-center text-xs font-bold text-white shadow-soft hover:bg-primary-dark"
        >
          <CalendarCheck className="mr-1 inline h-3.5 w-3.5" />
          Booking
        </Link>
      </div>
    </article>
  );
}
