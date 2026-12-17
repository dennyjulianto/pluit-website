# RS Pluit — Website

Website publik untuk RS Pluit dibangun dengan Next.js 15 (App Router) + Tailwind v4. Design system di-port dari aplikasi mobile Pluscare (Flutter) supaya tampilan web + mobile konsisten.

**Live**: https://www.rspluit.id (segera)
**Preview dev**: http://localhost:3000

## Teknologi

| Area | Pilihan | Alasan |
|---|---|---|
| Framework | **Next.js 15 (App Router) + TypeScript** | SSR + SEO + co-located routing |
| Styling | **Tailwind CSS v4** | Design token mirror ke Flutter `AppColors` |
| Ikon | **lucide-react** | Konsisten dengan ikon Material Rounded di mobile |
| Font | **Plus Jakarta Sans** | Font Indonesian, kerning rapi untuk heading |
| Deployment | **Docker standalone** → on-prem di belakang nginx+ModSec | Lihat `../pluit-mobile-backend/docker-compose.yml` |

## Struktur

```
app/
  layout.tsx               # Shell (header + footer)
  page.tsx                 # Homepage
  dokter/                  # Daftar + detail dokter
  layanan/                 # List layanan
  janji-temu/              # Booking entry (login/guest/cek-status)
  tentang/                 # Visi misi + timeline
  kontak/                  # Info + form kontak
  berita/                  # Artikel edukasi medis (TODO)
  masuk/                   # Login portal pasien
  daftar/                  # Register (TODO)
  portal/                  # Patient portal — auth required (TODO)

components/
  brand-mark.tsx
  site-header.tsx
  site-footer.tsx
  doctor-card.tsx
  service-icon.tsx

lib/
  mock-data.ts             # Sampai CMS/backend live
  utils.ts                 # cn(), formatCurrency()
```

## Design tokens

Semua warna + radius + shadow di `app/globals.css`, port dari `pluit-mobile/lib/core/theme/app_colors.dart`. Jangan definisi hex lokal — pakai utility Tailwind yang sudah di-map:

| Flutter | Tailwind utility |
|---|---|
| `AppColors.primary` | `bg-primary`, `text-primary` |
| `AppColors.primarySoft` | `bg-primary-soft` |
| `AppColors.ink` | `text-ink` |
| `AppColors.muted` | `text-muted` |
| `AppColors.line` | `border-line` |
| `AppColors.canvas` | `bg-canvas` |
| `AppColors.surface` | `bg-surface` |
| `AppColors.inputFill` | `bg-input-fill` |
| `AppColors.success/warning/danger/gold` | `bg-success`, dll |
| `AppColors.catBlue/Teal/Pink/Violet/Orange/Green/Indigo` | `bg-cat-*`, `text-cat-*` |
| `AppColors.brandGradient` | `bg-brand-gradient` (utility) |
| `AppColors.softShadow` | `shadow-soft` |
| `AppColors.card()` | `card` utility class |
| `AppRadii.sm/md/lg/xl` | `rounded-[var(--radius-sm)]` dst |

## Dev

```bash
npm install
npm run dev
# Buka http://localhost:3000
```

Butuh backend NestJS (`../pluit-mobile-backend`) jalan di `localhost:3000` untuk fitur yang butuh API. Set env:

```bash
# .env.local
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
```

## Build production

```bash
npm run build
npm start
```

Output `standalone` (configured di `next.config.ts`) — ringan untuk container deployment.

## Docker

```bash
# Build image
docker build -t rspluit-website .

# Run standalone
docker run --rm -p 3100:3100 \
  -e NEXT_PUBLIC_API_BASE_URL=http://host.docker.internal:3000 \
  rspluit-website
```

Untuk deploy on-prem bareng backend + nginx WAF, tambahkan service `website` di `../pluit-mobile-backend/docker-compose.yml` (sudah di-scaffold). Routing: `nginx` → `/v1/*` ke backend, selain itu ke `website:3100`.

Detail infrastruktur: `../pluit-mobile-backend/DEPLOYMENT-ONPREM.md`.

## Konten & CMS

Data dokter, layanan, dan artikel sekarang masih di `lib/mock-data.ts`. Saat CMS dipilih (Payload/Strapi/Sanity), buat loader di `lib/api/*` yang fetch dari CMS dan replace import `mock-data` secara bertahap. Komponen `DoctorCard` + `ServiceIcon` sudah menerima props-based — swap data layer tanpa touch UI.

## Pattern mirror ke mobile

| Pattern mobile Flutter | Padanan web |
|---|---|
| `_BrandMark` di landing_page.dart | `<BrandMark />` |
| Quick-menu 2x2 di home | Hero card grid-cols-2 |
| `_DoctorOption` | `<DoctorCard />` |
| `StepLabel` + `showServiceLocationSheet` | TODO: form booking di-portal (next iterasi) |
| `InfoBanner` | TODO: shared `<Alert />` component |
| `AddressPickerCard` | TODO: untuk address form di portal |
| `showAppConfirmDialog` | TODO: pakai Radix Dialog kalau butuh |

## Pending (roadmap)

- [ ] Halaman `/berita` + `/berita/[slug]` (mock articles sudah ada)
- [ ] `/layanan/[slug]` detail per layanan
- [ ] `/faq` dengan accordion
- [ ] `/karir` jobs listing
- [ ] `/aplikasi` promo page + download links
- [ ] Register + lupa sandi
- [ ] Portal pasien (`/portal/dashboard`, `/portal/janji-temu`, `/portal/rekam-medis`)
- [ ] Integrasi API: `NEXT_PUBLIC_API_BASE_URL` fetch `/v1/doctors`, `/v1/appointments`, `/v1/articles`
- [ ] CMS pilih (Payload self-host recommended)
- [ ] i18n EN/ID (sekarang hardcode ID)
- [ ] OG image dynamic (`/api/og`)
- [ ] Sitemap + robots.txt (`next-sitemap`)
- [ ] Analytics (Umami self-host recommended, bukan GA)

## Lisensi

Proprietary — © PT Rumah Sakit Pluit.
