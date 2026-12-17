import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Share2 } from "lucide-react";
import { ARTICLES, ARTICLE_BODIES } from "@/lib/mock-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: a.title,
    description: a.excerpt,
    openGraph: {
      title: a.title,
      description: a.excerpt,
      type: "article",
      publishedTime: a.date,
      authors: [a.author],
      tags: [a.category],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const body = ARTICLE_BODIES[slug] ?? [
    "Artikel sedang dipersiapkan. Silakan kembali lagi nanti.",
  ];

  const related = ARTICLES.filter(
    (a) => a.slug !== slug && a.category === article.category
  ).slice(0, 3);

  return (
    <article className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 flex items-center gap-1 text-xs text-muted">
        <Link href="/" className="hover:text-primary">Beranda</Link>
        <span>/</span>
        <Link href="/berita" className="hover:text-primary">Berita</Link>
        <span>/</span>
        <span className="font-semibold text-ink">{article.category}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <main>
          <Link
            href="/berita"
            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-dark"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Semua Berita
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-bold text-primary">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-muted">
              <Clock className="h-3 w-3" />
              {article.readMinutes} menit baca
            </span>
            <span className="text-xs text-muted">·</span>
            <time className="text-xs text-muted">
              {new Date(article.date).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          </div>

          <h1 className="mt-3 text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-muted">
            {article.excerpt}
          </p>

          <div className="mt-6 flex items-center justify-between border-y border-line py-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-gradient text-sm font-extrabold text-white">
                {article.author
                  .replace(/dr\.|Dr\.|,.*$/g, "")
                  .trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join("")
                  .toUpperCase()}
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{article.author}</p>
                <p className="text-xs text-muted">Kontributor RS Pluit</p>
              </div>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-bold text-ink hover:border-primary hover:text-primary"
            >
              <Share2 className="h-3.5 w-3.5" />
              Bagikan
            </button>
          </div>

          <div className="mt-4 aspect-[16/8] rounded-2xl bg-gradient-to-br from-primary-soft via-primary/5 to-[color:var(--cat-teal)]/10" />

          <div className="prose-rs mt-10 space-y-5 text-base leading-[1.75] text-ink">
            {body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Disclaimer */}
          <div className="mt-10 rounded-2xl border border-line bg-surface p-5 text-sm leading-relaxed text-muted">
            <p className="font-bold text-ink">Disclaimer</p>
            <p className="mt-1.5">
              Artikel ini bersifat edukasi dan tidak menggantikan konsultasi
              medis profesional. Konsultasikan kondisi spesifik Anda dengan
              dokter.{" "}
              <Link href="/janji-temu" className="font-bold text-primary hover:underline">
                Buat janji temu →
              </Link>
            </p>
          </div>
        </main>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {related.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-ink">Artikel Terkait</h3>
              <div className="mt-3 space-y-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/berita/${r.slug}`}
                    className="card group block p-4 transition hover:-translate-y-0.5"
                  >
                    <p className="text-xs font-bold text-primary">
                      {r.category}
                    </p>
                    <h4 className="mt-1 text-sm font-extrabold leading-tight text-ink group-hover:text-primary">
                      {r.title}
                    </h4>
                    <p className="mt-1 text-xs text-muted">
                      {r.readMinutes} menit · {r.author}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="card bg-brand-gradient p-5 text-white">
            <h3 className="text-base font-extrabold">Butuh konsultasi?</h3>
            <p className="mt-1 text-sm text-white/80">
              Dokter kami siap bantu Anda — di RS, lewat telemedicine, atau
              homecare.
            </p>
            <Link
              href="/janji-temu"
              className="mt-4 inline-flex rounded-full bg-white px-4 py-2 text-xs font-bold text-primary"
            >
              Buat Janji Temu →
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
