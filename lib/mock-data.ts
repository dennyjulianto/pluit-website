/**
 * Data contoh untuk fase sebelum CMS.
 * Ganti dengan fetch dari backend NestJS `/v1/doctors`, `/v1/articles` dll
 * saat endpoint-nya siap.
 */

export type Doctor = {
  slug: string;
  name: string;
  specialty: string;
  poli: string;
  photo?: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  languages: string[];
  availability: string;
};

export const DOCTORS: Doctor[] = [
  {
    slug: "dr-andi-wijaya-spjp",
    name: "dr. Andi Wijaya, Sp.JP",
    specialty: "Spesialis Jantung & Pembuluh Darah",
    poli: "Poli Jantung",
    experienceYears: 18,
    rating: 4.9,
    reviewCount: 1240,
    languages: ["ID", "EN"],
    availability: "Senin–Jumat · 09:00–16:00",
  },
  {
    slug: "dr-maria-tanuwijaya-spa",
    name: "dr. Maria Tanuwijaya, Sp.A",
    specialty: "Spesialis Anak",
    poli: "Poli Anak",
    experienceYears: 12,
    rating: 4.8,
    reviewCount: 980,
    languages: ["ID", "EN", "CN"],
    availability: "Senin–Sabtu · 08:00–15:00",
  },
  {
    slug: "dr-budi-santoso-spog",
    name: "dr. Budi Santoso, Sp.OG",
    specialty: "Spesialis Kebidanan & Kandungan",
    poli: "Poli Kandungan",
    experienceYears: 22,
    rating: 4.9,
    reviewCount: 1560,
    languages: ["ID", "EN"],
    availability: "Senin–Sabtu · 10:00–18:00",
  },
  {
    slug: "dr-karina-pradipta-spkk",
    name: "dr. Karina Pradipta, Sp.KK",
    specialty: "Spesialis Kulit & Kelamin",
    poli: "Poli Kulit",
    experienceYears: 9,
    rating: 4.7,
    reviewCount: 640,
    languages: ["ID", "EN"],
    availability: "Selasa–Sabtu · 11:00–19:00",
  },
  {
    slug: "dr-hendra-wibowo-spb",
    name: "dr. Hendra Wibowo, Sp.B",
    specialty: "Spesialis Bedah Umum",
    poli: "Poli Bedah",
    experienceYears: 15,
    rating: 4.8,
    reviewCount: 410,
    languages: ["ID"],
    availability: "Senin–Jumat · 13:00–20:00",
  },
  {
    slug: "dr-lisa-anggraini-spm",
    name: "dr. Lisa Anggraini, Sp.M",
    specialty: "Spesialis Mata",
    poli: "Poli Mata",
    experienceYears: 11,
    rating: 4.8,
    reviewCount: 720,
    languages: ["ID", "EN"],
    availability: "Senin–Jumat · 08:00–14:00",
  },
];

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon:
    | "heart"
    | "baby"
    | "stethoscope"
    | "syringe"
    | "flask"
    | "scan"
    | "ambulance"
    | "home"
    | "video"
    | "pill";
  color: "primary" | "cat-blue" | "cat-teal" | "cat-pink" | "cat-violet" | "cat-orange" | "cat-green" | "cat-indigo";
};

export const SERVICES: Service[] = [
  {
    slug: "rawat-jalan",
    title: "Rawat Jalan",
    description: "20+ poli spesialis — dari jantung sampai jiwa.",
    icon: "stethoscope",
    color: "primary",
  },
  {
    slug: "rawat-inap",
    title: "Rawat Inap",
    description: "Kamar VIP sampai kelas 3 dengan standar hygiene internasional.",
    icon: "heart",
    color: "cat-pink",
  },
  {
    slug: "mcu",
    title: "Medical Check Up",
    description: "6 paket MCU komprehensif, laporan digital 1x24 jam.",
    icon: "flask",
    color: "cat-teal",
  },
  {
    slug: "igd",
    title: "IGD 24 Jam",
    description: "Ambulans dengan tim dokter emergency siaga 24/7.",
    icon: "ambulance",
    color: "primary",
  },
  {
    slug: "telemedicine",
    title: "Telemedicine",
    description: "Konsultasi video dengan dokter dari rumah.",
    icon: "video",
    color: "cat-blue",
  },
  {
    slug: "homecare",
    title: "Homecare",
    description: "Perawat & dokter ke rumah — luka, infus, geriatri.",
    icon: "home",
    color: "cat-orange",
  },
  {
    slug: "vaksinasi",
    title: "Vaksinasi",
    description: "Dewasa, bayi, umroh/haji, travel — lengkap.",
    icon: "syringe",
    color: "cat-violet",
  },
  {
    slug: "pediatri",
    title: "Klinik Anak",
    description: "Tumbuh kembang, imunisasi, nutrisi.",
    icon: "baby",
    color: "cat-blue",
  },
  {
    slug: "radiologi",
    title: "Radiologi",
    description: "CT scan, MRI, mammografi dengan AI-assisted reading.",
    icon: "scan",
    color: "cat-indigo",
  },
  {
    slug: "farmasi",
    title: "Farmasi Delivery",
    description: "Obat diantar ke rumah 2 jam estimasi.",
    icon: "pill",
    color: "cat-green",
  },
];

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readMinutes: number;
  author: string;
  image?: string;
};

export const ARTICLES: Article[] = [
  {
    slug: "kenali-tanda-tanda-stroke",
    title: "Kenali Tanda-Tanda Stroke dengan Metode FAST",
    excerpt:
      "Stroke bisa dicegah fatalitasnya kalau ditangani 4 jam pertama. Pelajari 4 tanda utama yang harus Anda tahu.",
    category: "Jantung & Saraf",
    date: "2026-12-10",
    readMinutes: 5,
    author: "dr. Andi Wijaya, Sp.JP",
  },
  {
    slug: "panduan-vaksin-anak-2026",
    title: "Panduan Lengkap Jadwal Vaksin Anak 2026",
    excerpt:
      "IDAI merilis jadwal vaksin baru. Cek apa saja yang berubah dan kapan jadwal vaksin anak Anda berikutnya.",
    category: "Kesehatan Anak",
    date: "2026-11-28",
    readMinutes: 7,
    author: "dr. Maria Tanuwijaya, Sp.A",
  },
  {
    slug: "diet-seimbang-untuk-diabetes",
    title: "Diet Seimbang untuk Penderita Diabetes",
    excerpt:
      "Bukan sekadar hindari gula. Nutrisionis kami jelaskan pola makan 3-2-1 yang terbukti kontrol gula darah.",
    category: "Nutrisi",
    date: "2026-11-15",
    readMinutes: 6,
    author: "Ratih Puspitasari, S.Gz",
  },
];
