import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { ARTICLES } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Berita & Edukasi Kesehatan",
  description:
    "Artikel edukasi medis dari dokter RS Pluit — jantung, nutrisi, kesehatan anak, mental, dan topik kesehatan terkini.",
};

export const instant = false;

type Props = {
  searchParams: Promise<{ kategori?: string }>;
};

export default async function BeritaPage({ searchParams }: Props) {
  const sp = await searchParams;
  const category = sp.kategori ?? "";

  const categories = Array.from(new Set(ARTICLES.map((a) => a.category))).sort();

  const filtered = category
    ? ARTICLES.filter((a) => a.category === category)
    : ARTICLES;

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Berita & Edukasi
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Informasi kesehatan dari ahlinya
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Artikel medis yang ditulis langsung oleh dokter kami, dengan
            referensi ilmiah terkini. Edukasi untuk hidup lebih sehat.
          </p>

          <nav className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/berita"
              className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                !category
                  ? "border-primary bg-primary-soft text-primary"
                  : "border-line bg-surface text-ink hover:border-primary hover:text-primary"
              }`}
            >
              Semua
            </Link>
            {categories.map((c) => (
              <Link
                key={c}
                href={`/berita?kategori=${encodeURIComponent(c)}`}
                className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                  category === c
                    ? "border-primary bg-primary-soft text-primary"
                    : "border-line bg-surface text-ink hover:border-primary hover:text-primary"
                }`}
              >
                {c}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {featured && (
          <Link
            href={`/berita/${featured.slug}`}
            className="card group mb-12 grid overflow-hidden transition hover:-translate-y-0.5 lg:grid-cols-2"
          >
            <div className="aspect-[16/10] bg-gradient-to-br from-primary-soft via-primary/5 to-[color:var(--cat-teal)]/10 lg:aspect-auto" />
            <div className="flex flex-col justify-center gap-4 p-8 lg:p-12">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[10px] font-bold text-primary">
                  {featured.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                  <Clock className="h-3 w-3" />
                  {featured.readMinutes} menit
                </span>
                <span className="text-[11px] text-muted">·</span>
                <time className="text-[11px] text-muted">
                  {new Date(featured.date).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
              </div>
              <h2 className="text-2xl font-extrabold leading-tight text-ink group-hover:text-primary sm:text-3xl">
                {featured.title}
              </h2>
              <p className="text-base leading-relaxed text-muted">
                {featured.excerpt}
              </p>
              <p className="text-sm font-semibold text-ink">
                Oleh {featured.author}
              </p>
            </div>
          </Link>
        )}

        {rest.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => (
              <Link
                key={a.slug}
                href={`/berita/${a.slug}`}
                className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-primary-soft to-[color:var(--cat-teal)]/10" />
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[10px] font-bold text-primary">
                      {a.category}
                    </span>
                    <span className="text-[11px] text-muted">
                      {a.readMinutes} min
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold leading-tight text-ink group-hover:text-primary">
                    {a.title}
                  </h3>
                  <p className="line-clamp-2 text-sm leading-relaxed text-muted">
                    {a.excerpt}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-2 text-xs">
                    <span className="font-semibold text-ink">{a.author}</span>
                    <time className="text-muted">
                      {new Date(a.date).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                      })}
                    </time>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-line bg-surface p-12 text-center">
            <p className="text-lg font-bold text-ink">Belum ada artikel</p>
            <p className="mt-2 text-sm text-muted">
              Kategori {category} belum punya artikel. Coba kategori lain.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
