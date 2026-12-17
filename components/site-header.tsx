"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dokter", label: "Dokter" },
  { href: "/layanan", label: "Layanan" },
  { href: "/janji-temu", label: "Buat Janji" },
  { href: "/berita", label: "Berita" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
];

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tutup drawer saat navigasi.
  useEffect(() => setOpen(false), [path]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-all duration-200",
        scrolled
          ? "border-line bg-surface/90 backdrop-blur-md shadow-soft"
          : "border-transparent bg-canvas"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <BrandMark />

        {/* Desktop nav */}
        <nav className="hidden flex-1 items-center gap-1 lg:flex">
          {nav.map((item) => {
            const active =
              path === item.href ||
              (item.href !== "/" && path.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3 py-2 text-sm font-semibold transition-colors",
                  active
                    ? "text-primary"
                    : "text-ink/80 hover:text-primary"
                )}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2 lg:flex-none">
          {/* IGD phone — selalu tampil desktop */}
          <a
            href="tel:+622166677777"
            className="hidden items-center gap-2 rounded-full border border-danger/20 bg-danger/5 px-3 py-1.5 text-xs font-bold text-danger hover:bg-danger/10 md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            IGD 24 Jam · (021) 666-77777
          </a>

          <Link
            href="/masuk"
            className="hidden rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink hover:border-primary hover:text-primary md:inline-flex"
          >
            Masuk
          </Link>
          <Link
            href="/daftar"
            className="hidden rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-soft hover:bg-primary-dark md:inline-flex"
          >
            Daftar
          </Link>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink hover:bg-input-fill lg:hidden"
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-line bg-surface shadow-soft lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-base font-semibold text-ink hover:bg-input-fill"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 border-t border-line pt-4">
              <Link
                href="/masuk"
                className="flex-1 rounded-full border border-line px-4 py-2.5 text-center text-sm font-semibold text-ink"
              >
                Masuk
              </Link>
              <Link
                href="/daftar"
                className="flex-1 rounded-full bg-primary px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Daftar
              </Link>
            </div>
            <a
              href="tel:+622166677777"
              className="mt-2 flex items-center justify-center gap-2 rounded-full border border-danger/20 bg-danger/5 px-3 py-2.5 text-sm font-bold text-danger"
            >
              <Phone className="h-4 w-4" />
              IGD 24 Jam · (021) 666-77777
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
