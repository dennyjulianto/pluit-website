import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rspluit.id"),
  title: {
    default: "RS Pluit — Rumah Sakit Modern di Jakarta Utara",
    template: "%s · RS Pluit",
  },
  description:
    "RS Pluit menghadirkan layanan medis komprehensif dengan standar internasional di Jakarta Utara — rawat jalan, rawat inap, MCU, telemedicine, dan homecare.",
  keywords: [
    "RS Pluit",
    "Rumah Sakit Pluit",
    "Jakarta Utara",
    "rumah sakit terbaik",
    "booking dokter online",
    "telemedicine",
    "medical check up",
    "homecare",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "RS Pluit",
    title: "RS Pluit — Perawatan Modern, Dekat di Hati Anda",
    description:
      "Layanan medis komprehensif berstandar internasional. Booking dokter, telemedicine, MCU, dan homecare dalam satu aplikasi.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#e51d1f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
