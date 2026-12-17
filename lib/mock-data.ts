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
  {
    slug: "persiapan-mcu-pertama",
    title: "Panduan Persiapan Medical Check Up Pertama Anda",
    excerpt:
      "Puasa 10 jam, hindari olahraga berat, bawa resep obat rutin — simak checklist lengkap sebelum MCU.",
    category: "Medical Check Up",
    date: "2026-11-02",
    readMinutes: 4,
    author: "dr. Rina Kusuma, Sp.PD",
  },
  {
    slug: "menjaga-kesehatan-mental-pandemi",
    title: "Strategi Menjaga Kesehatan Mental di Era Digital",
    excerpt:
      "Teknik 4-7-8 breathing, journaling, dan boundary layar — praktik self-care terbukti dari psikolog kami.",
    category: "Kesehatan Jiwa",
    date: "2026-10-20",
    readMinutes: 8,
    author: "Psi. Dewi Mardiana, M.Psi",
  },
  {
    slug: "olahraga-untuk-jantung",
    title: "Olahraga Terbaik untuk Kesehatan Jantung di Usia 40+",
    excerpt:
      "Bukan cuma lari. Jalan cepat 150 menit/minggu dan latihan beban 2x/minggu adalah kombinasi ideal.",
    category: "Jantung & Saraf",
    date: "2026-10-05",
    readMinutes: 6,
    author: "dr. Andi Wijaya, Sp.JP",
  },
  {
    slug: "imunisasi-dewasa-sering-terlupakan",
    title: "5 Vaksin Dewasa yang Sering Terlupakan",
    excerpt:
      "HPV, tetanus booster, pneumonia, influenza tahunan, herpes zoster — kapan terakhir Anda vaksin dewasa?",
    category: "Vaksinasi",
    date: "2026-09-22",
    readMinutes: 5,
    author: "dr. Rina Kusuma, Sp.PD",
  },
  {
    slug: "panduan-pasca-operasi",
    title: "Panduan Pemulihan Pasca Operasi di Rumah",
    excerpt:
      "Nutrisi, posisi tidur, perawatan luka, kapan boleh mandi, dan tanda bahaya yang harus segera dilaporkan.",
    category: "Rawat Inap",
    date: "2026-09-10",
    readMinutes: 7,
    author: "dr. Hendra Wibowo, Sp.B",
  },
];

/** Isi detail artikel — paragraph plain untuk mock, nanti ganti dengan MDX dari CMS. */
export const ARTICLE_BODIES: Record<string, string[]> = {
  "kenali-tanda-tanda-stroke": [
    "Stroke adalah kondisi kegawatdaruratan medis yang terjadi ketika suplai darah ke otak terganggu. Setiap menit yang berlalu tanpa penanganan, 1,9 juta sel otak mati. Karena itu, mengenali gejala sedini mungkin menjadi penentu antara pemulihan total dan disabilitas permanen.",
    "Metode FAST adalah akronim yang dipakai praktisi medis di seluruh dunia untuk memudahkan masyarakat awam mengenali tanda-tanda stroke. FAST adalah singkatan dari Face drooping, Arm weakness, Speech difficulty, dan Time to call ambulance.",
    "F — Face drooping. Minta orang yang dicurigai stroke tersenyum. Jika salah satu sisi wajah tampak turun atau miring, ini adalah tanda khas stroke.",
    "A — Arm weakness. Minta mengangkat kedua tangan ke depan. Jika salah satu tangan jatuh atau sulit diangkat, waspada.",
    "S — Speech difficulty. Minta mengucapkan kalimat sederhana. Jika bicara pelo, sulit, atau kata-kata tidak jelas, ini tanda serius.",
    "T — Time. Begitu satu dari tiga tanda di atas muncul, segera hubungi IGD RS Pluit di (021) 666-77777 atau 119. Golden period stroke adalah 4,5 jam — semakin cepat tiba di RS, semakin besar peluang pemulihan.",
    "RS Pluit memiliki Stroke Unit yang beroperasi 24 jam dengan tim neurologi, radiologi intervensi, dan rehabilitasi medis. Protokol code stroke kami memungkinkan terapi trombolitik dimulai dalam 60 menit sejak pasien tiba di IGD.",
  ],
  "panduan-vaksin-anak-2026": [
    "Ikatan Dokter Anak Indonesia (IDAI) merilis jadwal imunisasi anak 2026 dengan beberapa perubahan dari tahun sebelumnya. Vaksin tetap menjadi investasi kesehatan terpenting di 1000 hari pertama kehidupan.",
    "Yang baru di 2026: penambahan vaksin RSV (Respiratory Syncytial Virus) untuk bayi 0-8 bulan, serta rekomendasi booster HPV di usia 9-14 tahun untuk anak laki-laki dan perempuan.",
    "Jadwal bayi 0-12 bulan tetap mencakup Hepatitis B, BCG, Polio, DPT-HB-Hib kombinasi, PCV, dan Rotavirus. Ditambah vaksin Influenza tahunan mulai usia 6 bulan.",
    "Usia 1-3 tahun: MR (Measles-Rubella), Varicella, Hepatitis A, Influenza tahunan, dan tifoid.",
    "Jangan panik kalau jadwal tertinggal — vaksin bisa dikejar dengan skema catch-up. Konsultasikan dengan dokter anak kami untuk membuat jadwal pengejaran yang aman.",
  ],
  "diet-seimbang-untuk-diabetes": [
    "Diabetes bukan vonis untuk tidak makan enak. Dengan pola makan yang tepat, gula darah bisa terkontrol tanpa terasa seperti menghukum diri.",
    "Prinsip 3-2-1 yang direkomendasikan Perkeni: 3 bagian sayuran non-tepung, 2 bagian protein tanpa lemak, 1 bagian karbohidrat kompleks dalam setiap piring makan utama.",
    "Karbohidrat kompleks lebih baik daripada sederhana — nasi merah/coklat, gandum utuh, ubi, jagung. Hindari nasi putih, roti putih, dan makanan tinggi gula olahan.",
    "Protein: ikan 3x seminggu, ayam tanpa kulit, tahu-tempe, telur. Batasi daging merah 1x seminggu.",
    "Lemak sehat dari alpukat, kacang, zaitun — tetap perlu, jangan dihilangkan total. Takaran: 1 sendok makan minyak masak sehari.",
  ],
};

/** Deskripsi detail per-service (dipakai /layanan/[slug]). */
export const SERVICE_DETAILS: Record<string, {
  intro: string;
  bullets: string[];
  procedure?: { title: string; steps: string[] };
  priceFrom?: number;
  faqs?: { q: string; a: string }[];
}> = {
  "rawat-jalan": {
    intro:
      "Layanan rawat jalan RS Pluit mencakup 20+ poli spesialis — dari penyakit dalam, anak, kebidanan, jantung, saraf, bedah, mata, kulit, sampai kejiwaan. Konsultasi dengan dokter spesialis berpengalaman dengan slot jadwal fleksibel.",
    bullets: [
      "20+ poli spesialis & sub-spesialis",
      "200+ dokter dengan jadwal praktik siang & malam",
      "Booking online via aplikasi atau website",
      "Antrean real-time, tidak perlu datang pagi-pagi",
      "Terima BPJS, asuransi swasta, umum",
    ],
    procedure: {
      title: "Alur Kunjungan",
      steps: [
        "Booking online pilih poli + dokter + jadwal",
        "Datang 15 menit sebelum jadwal ke front desk",
        "Konfirmasi identitas + verifikasi BPJS/asuransi (bila ada)",
        "Pemeriksaan di poli oleh dokter",
        "Resep obat ke farmasi / jadwal lanjutan",
      ],
    },
    priceFrom: 150000,
    faqs: [
      {
        q: "Apa perlu puasa sebelum konsultasi poli?",
        a: "Tidak perlu, kecuali ada tes darah khusus yang diminta dokter. Konfirmasi saat booking.",
      },
      {
        q: "Bisa ganti dokter saat sudah sampai di RS?",
        a: "Bisa, selama slot dokter tujuan masih tersedia. Lapor ke front desk.",
      },
    ],
  },
  "rawat-inap": {
    intro:
      "Kamar rawat inap RS Pluit dari kelas 3 sampai Presidential Suite — semua dengan standar hygiene internasional, perawat jaga 24 jam, dan sistem call-nurse digital.",
    bullets: [
      "6 kelas kamar: Kelas 3, 2, 1, VIP, VVIP, Presidential",
      "Call nurse digital (bukan bel kuno)",
      "Menu gizi dirancang ahli gizi klinis",
      "Visitor hours fleksibel dengan protokol infeksi",
      "Diskon membership & corporate insurance",
    ],
    priceFrom: 500000,
  },
  mcu: {
    intro:
      "6 paket Medical Check Up dari basic sampai eksekutif — mencakup lab darah lengkap, EKG, rontgen, USG, konsultasi dokter, dan laporan digital terintegrasi di aplikasi.",
    bullets: [
      "Paket Basic, Standard, Comprehensive, Executive, Platinum, Diamond",
      "Hasil lab digital 1×24 jam",
      "Laporan terintegrasi dengan rekam medis",
      "Konsultasi dokter penyakit dalam untuk interpretasi",
      "Harga mulai Rp 1,2 juta (Basic) sampai Rp 18 juta (Diamond)",
    ],
    procedure: {
      title: "Alur MCU",
      steps: [
        "Daftar + pilih paket di aplikasi atau front desk",
        "Datang puasa 10-12 jam untuk tes darah",
        "Pendaftaran + pengambilan sampel darah & urin",
        "Pemeriksaan fisik + EKG + rontgen + USG",
        "Konsultasi dokter + penerimaan laporan digital",
      ],
    },
    priceFrom: 1200000,
  },
  igd: {
    intro:
      "IGD RS Pluit siaga 24 jam dengan tim dokter emergency bersertifikat ACLS/ATLS, ambulans dengan paramedic, dan akses langsung ke Stroke Unit & Cath Lab untuk kasus emergency jantung.",
    bullets: [
      "Dokter emergency ACLS/ATLS siaga 24/7",
      "Ambulans 2 unit dengan monitor + defibrillator",
      "Triase 5-level internasional",
      "Direct access ke Stroke Unit & Cath Lab",
      "Hotline 24 jam: (021) 666-77777",
    ],
  },
  telemedicine: {
    intro:
      "Konsultasi online via video dengan dokter spesialis — tanpa perlu ke RS. Resep elektronik langsung ke apotek terdekat atau antar ke rumah.",
    bullets: [
      "Video call HD terenkripsi end-to-end",
      "Jadwal fleksibel sampai malam",
      "Resep elektronik + antar obat",
      "Rekam konsultasi disimpan di rekam medis Anda",
      "Harga mulai Rp 85.000 per sesi",
    ],
    priceFrom: 85000,
  },
  homecare: {
    intro:
      "Perawat, dokter, dan terapis ke rumah Anda — untuk perawatan luka, infus, lansia, fisioterapi, dan paliatif. Praktis untuk pasien yang sulit ke RS.",
    bullets: [
      "Perawat luka & infus",
      "Fisioterapi geriatri & pediatri",
      "Dokter visit untuk kontrol rutin",
      "Paket paliatif untuk pasien kronis",
      "Jadwal fleksibel, dari 2 jam sampai live-in",
    ],
    priceFrom: 250000,
  },
  vaksinasi: {
    intro:
      "Klinik vaksinasi untuk semua usia — bayi, anak, dewasa, lansia, dan persyaratan khusus (umroh/haji, travel, kerja luar negeri).",
    bullets: [
      "Vaksin lengkap IDAI untuk anak",
      "Vaksin dewasa: influenza, HPV, hepatitis, pneumonia, herpes zoster",
      "Vaksin umroh & haji: meningitis",
      "Vaksin travel: yellow fever, typhoid, hepatitis A",
      "Vaksin kerja: medical fitness untuk visa",
    ],
  },
  pediatri: {
    intro:
      "Klinik tumbuh kembang anak dengan tim dokter spesialis anak, psikolog anak, nutrisionis, dan terapis. Fokus pada pencegahan dan edukasi orang tua.",
    bullets: [
      "Pemeriksaan tumbuh kembang 0-18 tahun",
      "Imunisasi lengkap sesuai IDAI",
      "Konseling nutrisi & ASI",
      "Deteksi dini autism, ADHD, learning difficulties",
      "Baby spa & massage untuk 0-1 tahun",
    ],
  },
  radiologi: {
    intro:
      "Pusat radiologi dengan teknologi terkini — CT scan 128-slice, MRI 3T, mammografi tomosintesis, dan interpretasi AI-assisted untuk akurasi yang lebih tinggi.",
    bullets: [
      "CT scan 128-slice, MRI 3 Tesla",
      "Mammografi tomosintesis 3D",
      "USG 4D untuk kebidanan",
      "Fluoroskopi, DSA, intervention radiology",
      "AI-assisted reading oleh radiolog bersertifikat",
    ],
  },
  farmasi: {
    intro:
      "Farmasi rawat jalan dengan obat lengkap, tim apoteker 24 jam, dan layanan antar ke rumah estimasi 2 jam dalam area Jakarta.",
    bullets: [
      "Stok obat generik + branded lengkap",
      "Apoteker konsultasi 24 jam",
      "Antar ke rumah 2 jam area Jakarta",
      "Resep digital langsung dari dokter",
      "Refill otomatis untuk obat kronis",
    ],
  },
};
