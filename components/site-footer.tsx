import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/social-icons";
import { BrandMark } from "./brand-mark";
import { FooterCopyright } from "./footer-copyright";

const LINKS = {
  layanan: [
    { href: "/layanan#rawat-jalan", label: "Rawat Jalan" },
    { href: "/layanan#rawat-inap", label: "Rawat Inap" },
    { href: "/layanan#mcu", label: "Medical Check Up" },
    { href: "/layanan#telemedicine", label: "Telemedicine" },
    { href: "/layanan#homecare", label: "Homecare" },
    { href: "/layanan#igd", label: "IGD 24 Jam" },
  ],
  informasi: [
    { href: "/tentang", label: "Tentang RS Pluit" },
    { href: "/dokter", label: "Daftar Dokter" },
    { href: "/berita", label: "Berita & Edukasi" },
    { href: "/faq", label: "Pertanyaan Umum" },
    { href: "/karir", label: "Karir" },
  ],
  legal: [
    { href: "/kebijakan-privasi", label: "Kebijakan Privasi" },
    { href: "/syarat-ketentuan", label: "Syarat & Ketentuan" },
    { href: "/kebijakan-kuki", label: "Kebijakan Cookie" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Brand + about */}
          <div className="lg:col-span-2">
            <BrandMark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Rumah Sakit Pluit — pelayanan medis komprehensif berstandar
              internasional di jantung Jakarta Utara. Kami hadir memberikan
              perawatan terbaik untuk keluarga Anda sejak 1980.
            </p>

            <div className="mt-5 flex items-start gap-3 text-sm text-ink">
              <MapPin className="mt-0.5 h-4 w-4 flex-none text-primary" />
              <p>
                Jl. Raya Pluit Selatan No. 2<br />
                Penjaringan, Jakarta Utara 14440
              </p>
            </div>
            <div className="mt-3 flex items-start gap-3 text-sm text-ink">
              <Phone className="mt-0.5 h-4 w-4 flex-none text-primary" />
              <div>
                <a href="tel:+622166677777" className="font-semibold hover:text-primary">
                  (021) 666-77777
                </a>
                <span className="text-muted"> · 24 jam</span>
              </div>
            </div>
            <div className="mt-3 flex items-start gap-3 text-sm text-ink">
              <Mail className="mt-0.5 h-4 w-4 flex-none text-primary" />
              <a href="mailto:info@rspluit.id" className="hover:text-primary">
                info@rspluit.id
              </a>
            </div>
            <div className="mt-3 flex items-start gap-3 text-sm text-ink">
              <Clock className="mt-0.5 h-4 w-4 flex-none text-primary" />
              <p>Rawat Jalan Senin–Sabtu, 07.00–21.00 WIB</p>
            </div>

            <div className="mt-6 flex gap-2">
              {[
                { Icon: InstagramIcon, href: "https://instagram.com/rspluit" },
                { Icon: FacebookIcon, href: "https://facebook.com/rspluit" },
                { Icon: YoutubeIcon, href: "https://youtube.com/@rspluit" },
              ].map(({ Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={href}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Layanan" links={LINKS.layanan} />
          <FooterColumn title="Informasi" links={LINKS.informasi} />

          {/* App download promo */}
          <div>
            <h4 className="text-sm font-bold text-ink">Aplikasi Mobile</h4>
            <p className="mt-2 text-sm text-muted">
              Booking, telemed, dan rekam medis dalam satu genggaman.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <AppBadge store="App Store" />
              <AppBadge store="Google Play" />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <FooterCopyright />
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {LINKS.legal.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="hover:text-ink hover:underline"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="text-sm font-bold text-ink">{title}</h4>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-muted hover:text-primary"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AppBadge({ store }: { store: "App Store" | "Google Play" }) {
  return (
    <a
      href="#"
      className="group inline-flex items-center gap-2 rounded-xl border border-line bg-canvas px-3 py-2 text-left transition hover:border-primary"
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-white">
        {store === "App Store" ? "" : "▶"}
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-[10px] text-muted">Download di</span>
        <span className="text-xs font-bold text-ink">{store}</span>
      </div>
    </a>
  );
}
