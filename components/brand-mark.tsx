import Link from "next/link";
import { Cross } from "lucide-react";

/**
 * Logo + nama RS Pluit (konsisten dengan `_BrandMark` di mobile landing_page).
 * Pakai variant `compact` untuk header mobile.
 */
export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-2.5"
      aria-label="RS Pluit — Beranda"
    >
      <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-soft transition-transform group-hover:-translate-y-0.5">
        <span className="absolute inset-1 rounded-lg bg-brand-gradient opacity-10" />
        <Cross className="h-5 w-5 fill-primary text-primary" strokeWidth={2.5} />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-extrabold tracking-tight text-ink">
            RS PLUIT
          </span>
          <span className="text-[11px] font-medium text-muted">
            Modern Hospital
          </span>
        </span>
      )}
    </Link>
  );
}
