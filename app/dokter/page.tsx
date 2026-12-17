import type { Metadata } from "next";
import { Search } from "lucide-react";
import { DOCTORS } from "@/lib/mock-data";
import { DoctorCard } from "@/components/doctor-card";

export const metadata: Metadata = {
  title: "Daftar Dokter Spesialis",
  description:
    "Cari dokter spesialis terbaik di RS Pluit — jantung, anak, kebidanan, bedah, kulit, mata, dan lainnya. Booking online langsung via aplikasi.",
};

// Halaman baca searchParams (filter + search) — render di request time.
export const instant = false;

type Props = {
  searchParams: Promise<{ q?: string; poli?: string }>;
};

export default async function DoctorsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const query = (sp.q ?? "").toLowerCase().trim();
  const poli = sp.poli ?? "";

  const polis = Array.from(new Set(DOCTORS.map((d) => d.poli))).sort();

  const filtered = DOCTORS.filter((d) => {
    if (poli && d.poli !== poli) return false;
    if (query) {
      const hay = `${d.name} ${d.specialty} ${d.poli}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Daftar Dokter
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Temukan dokter yang tepat untuk Anda
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            200+ dokter spesialis lintas disiplin — dari jantung sampai jiwa.
            Cari berdasarkan nama atau poli, lalu booking dalam hitungan detik.
          </p>

          <form className="mt-6 flex flex-col gap-3 sm:flex-row" method="get">
            <label className="relative flex flex-1 items-center">
              <Search className="absolute left-4 h-4 w-4 text-muted" />
              <input
                name="q"
                defaultValue={query}
                placeholder="Cari nama dokter atau spesialisasi…"
                className="w-full rounded-full border border-line bg-canvas py-3 pl-11 pr-4 text-sm font-medium text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </label>
            <select
              name="poli"
              defaultValue={poli}
              className="rounded-full border border-line bg-canvas px-4 py-3 text-sm font-semibold text-ink focus:border-primary focus:outline-none"
            >
              <option value="">Semua Poli</option>
              {polis.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-white shadow-soft hover:bg-primary-dark"
            >
              Cari
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="mb-6 text-sm font-semibold text-muted">
          Menampilkan{" "}
          <span className="font-extrabold text-ink">{filtered.length}</span>{" "}
          dokter
          {poli && (
            <>
              {" "}
              di <span className="font-extrabold text-ink">{poli}</span>
            </>
          )}
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-surface p-12 text-center">
            <p className="text-lg font-bold text-ink">
              Tidak ada dokter yang cocok
            </p>
            <p className="mt-2 text-sm text-muted">
              Coba kata kunci lain atau pilih poli berbeda.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d) => (
              <DoctorCard key={d.slug} doctor={d} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
