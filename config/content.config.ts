import { z } from "zod";
import { env } from "@/lib/env";

/* =====================================================================
   content.config.ts — PER-CLIENT SINGLE SOURCE OF TRUTH
   ---------------------------------------------------------------------
   Swapping this template to a new developer client means editing ONLY
   this file (plus dropping image assets in /public/clients/{slug}). No
   component code is touched for a standard delivery.

   The WhatsApp number and Maps embed URL intentionally live in env
   (see lib/env.ts) and are surfaced here so components import them from
   this one config object — nothing is hardcoded in a component.
   ===================================================================== */

/* ---------- Sub-schemas ---------- */

export const colorTokensSchema = z.object({
  primary: z.string(),
  primaryDark: z.string(),
  primarySoft: z.string(),
  accent: z.string(),
  accentDark: z.string(),
  base: z.string(),
  surface: z.string(),
  ink: z.string(),
  muted: z.string(),
  border: z.string(),
});
export type ColorTokens = z.infer<typeof colorTokensSchema>;

export const legalBadgeSchema = z.object({
  label: z.string(),
  title: z.string(),
  icon: z.string(),
});

export const statSchema = z.object({
  value: z.number(),
  suffix: z.string().optional(),
  label: z.string(),
  /** when true the number animates with a count-up effect */
  animate: z.boolean().default(false),
});

export const heroSchema = z.object({
  badge: z.string(),
  headlineLead: z.string(),
  headlineHighlight: z.string(),
  description: z.string(),
  primaryCtaLabel: z.string(),
  secondaryCtaLabel: z.string(),
  heroImage: z.string(),
  legalBadges: z.array(legalBadgeSchema),
  stats: z.array(statSchema),
});

export const landmarkSchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string(),
  time: z.string(),
});

export const locationSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  description: z.string(),
  landmarks: z.array(landmarkSchema),
  mapCaptionTitle: z.string(),
});

export const unitTypeSchema = z.object({
  name: z.string(),
  rooms: z.string(),
  landArea: z.string(),
  buildingArea: z.string(),
  description: z.string(),
  priceFrom: z.string(),
  image: z.string(),
  status: z.enum(["available", "soldout"]),
});

export const unitsSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  subtitle: z.string(),
  items: z.array(unitTypeSchema),
  footnote: z.string(),
});

export const kprSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  note: z.string(),
  disclaimer: z.string(),
  defaultHarga: z.number(),
  hargaPresets: z.array(z.number()),
  defaultDpPercent: z.number(),
  dpMin: z.number(),
  dpMax: z.number(),
  tenorOptions: z.array(z.number()),
  defaultTenor: z.number(),
  /** annual interest rate as a fraction, e.g. 0.09 = 9% */
  ratePercent: z.number(),
});

export const galleryFilterSchema = z.object({
  key: z.string(),
  label: z.string(),
});

export const galleryImageSchema = z.object({
  /** Unsplash photo id, e.g. "photo-1719887805632-de5be825f72b" */
  id: z.string(),
  type: z.string(),
  alt: z.string(),
});

export const gallerySchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  subtitle: z.string(),
  filters: z.array(galleryFilterSchema),
  images: z.array(galleryImageSchema),
});

export const amenitySchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string(),
});

export const amenitiesSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  subtitle: z.string(),
  items: z.array(amenitySchema),
});

export const testimonialSchema = z.object({
  quote: z.string(),
  initials: z.string(),
  name: z.string(),
  role: z.string(),
});

export const testimonialsSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  items: z.array(testimonialSchema),
  trackRecordTitle: z.string(),
  trackRecords: z.array(z.string()),
  bankPartnersTitle: z.string(),
  bankPartners: z.array(z.string()),
});

export const ctaSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  description: z.string(),
  chatCtaLabel: z.string(),
});

export const marqueeItemSchema = z.object({
  icon: z.string(),
  label: z.string(),
});

export const trustMarqueeSchema = z.object({
  items: z.array(marqueeItemSchema),
});

export const footerLinkSchema = z.object({
  label: z.string(),
  href: z.string(),
});

export const footerColumnSchema = z.object({
  title: z.string(),
  links: z.array(footerLinkSchema),
});

export const socialSchema = z.object({
  platform: z.string(),
  href: z.string(),
  icon: z.string(),
});

export const footerSchema = z.object({
  about: z.string(),
  columns: z.array(footerColumnSchema),
  contact: z.array(z.object({ icon: z.string(), label: z.string() })),
  socials: z.array(socialSchema),
  copyright: z.string(),
  poweredBy: z.string(),
});

export const navLinkSchema = z.object({
  label: z.string(),
  href: z.string(),
});

export const contactSchema = z.object({
  whatsappNumber: z.string(),
  mapsEmbedUrl: z.string(),
  phoneDisplay: z.string(),
  email: z.string(),
  address: z.string(),
  salesHours: z.string(),
  navLinks: z.array(navLinkSchema),
  floatingButtonLabel: z.string(),
});

export const whatsappMessagesSchema = z.object({
  /** {short} and {name} placeholders are filled at render time */
  interest: z.string(),
  survey: z.string(),
  promo: z.string(),
  contact: z.string(),
});

export const processStepSchema = z.object({
  title: z.string(),
  description: z.string(),
});

export const processSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  subtitle: z.string(),
  steps: z.array(processStepSchema),
});

export const faqItemSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

export const faqSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  subtitle: z.string(),
  items: z.array(faqItemSchema),
});

/* ---------- Root schema ---------- */

export const contentSchema = z.object({
  developer: z.object({
    name: z.string(),
    shortName: z.string(),
    logoText: z.string(),
    legalName: z.string(),
  }),
  colors: colorTokensSchema,
  project: z.object({
    name: z.string(),
    shortName: z.string(),
    locationLabel: z.string(),
    address: z.string(),
  }),
  hero: heroSchema,
  location: locationSchema,
  units: unitsSchema,
  kpr: kprSchema,
  gallery: gallerySchema,
  amenities: amenitiesSchema,
  testimonials: testimonialsSchema,
  cta: ctaSchema,
  trustMarquee: trustMarqueeSchema,
  process: processSchema,
  faq: faqSchema,
  footer: footerSchema,
  contact: contactSchema,
  whatsapp: whatsappMessagesSchema,
});

export type SiteContent = z.infer<typeof contentSchema>;

/* =====================================================================
   DUMMY DATA — Cluster Anara Residence (mirrors mockup/index.html)
   ===================================================================== */

export const content: SiteContent = contentSchema.parse({
  developer: {
    name: "PT Anara Sinar Properti",
    shortName: "Anara",
    logoText: "Anara",
    legalName: "PT Anara Sinar Properti",
  },
  colors: {
    primary: "#1d4d3e",
    primaryDark: "#143328",
    primarySoft: "#e7efe9",
    accent: "#c96f4a",
    accentDark: "#a8512f",
    base: "#f7f3ec",
    surface: "#ffffff",
    ink: "#1c2520",
    muted: "#5c665e",
    border: "#e7ddcc",
  },
  project: {
    name: "Cluster Anara Residence",
    shortName: "Anara",
    locationLabel: "Timur Jakarta · Bekasi Selatan",
    address: "Jl. Anara Asri No. 8, Bekasi Selatan, Jawa Barat",
  },
  hero: {
    badge: "Timur Jakarta · Bekasi Selatan",
    headlineLead: "Hunian Asri untuk Keluarga yang",
    headlineHighlight: "Tumbuh Berkualitas.",
    description:
      "Cluster Anara Residence menghadirkan rumah tapak modern dengan taman tematik, keamanan 24 jam, dan lingkungan yang tenang — hanya 8 menit dari tol.",
    primaryCtaLabel: "Jadwalkan Survey",
    secondaryCtaLabel: "Chat via WhatsApp",
    heroImage:
      "https://images.unsplash.com/photo-1675657144518-025804f1812c?auto=format&fit=crop&w=1900&q=80",
    legalBadges: [
      { label: "SHM", title: "Sertifikat Hak Milik", icon: "file-badge" },
      { label: "HGB", title: "Hak Guna Bangunan", icon: "file-badge" },
      {
        label: "IMB / PBG",
        title: "Izin Mendirikan Bangunan / Persetujuan Bangunan Gedung",
        icon: "file-check",
      },
      { label: "Legal 100%", title: "Legalitas Lengkap", icon: "shield-check" },
    ],
    stats: [
      { value: 80, suffix: "%", label: "Sudah Terjual", animate: true },
      { value: 3, suffix: "", label: "Tipe Unit", animate: true },
      { value: 8, suffix: "", label: "Fasilitas", animate: true },
      { value: 1200, suffix: "+", label: "Keluarga Bahagia", animate: false },
    ],
  },
  location: {
    eyebrow: "Keunggulan Lokasi",
    title: "Strategis, dekat segalanya. Untungnya untuk keluarga.",
    description:
      "Berada di jantung Bekasi Selatan, Anara Residence menempatkan Anda dekat pusat pendidikan, kesehatan, dan hiburan dalam hitungan menit.",
    landmarks: [
      {
        icon: "graduation-cap",
        title: "Sekolah & Kampus",
        description: "SD-SMA unggulan & perguruan tinggi",
        time: "5 mnt",
      },
      {
        icon: "car-front",
        title: "Tol Jakarta–Cikampek",
        description: "Akses gerbang tol terdekat",
        time: "8 mnt",
      },
      {
        icon: "heart-pulse",
        title: "Rumah Sakit",
        description: "RS mitra & klinik 24 jam",
        time: "10 mnt",
      },
      {
        icon: "shopping-bag",
        title: "Mall & Pusat Belanja",
        description: "Lifestyle & groceries lengkap",
        time: "12 mnt",
      },
    ],
    mapCaptionTitle: "Cluster Anara Residence",
  },
  units: {
    eyebrow: "Tipe Unit",
    title: "Pilih rumah yang pas untuk keluarga.",
    subtitle:
      "Tiga pilihan tipe dengan spesifikasi matang. Cicilan bisa disimulasikan di kalkulator KPR kami.",
    items: [
      {
        name: "Tipe 36/72",
        rooms: "2 KT · 1 KM",
        landArea: "LT 72 m²",
        buildingArea: "LB 36 m²",
        description: "Cocok untuk pasangan muda & keluarga baru.",
        priceFrom: "Rp450.000.000",
        image:
          "https://images.unsplash.com/photo-1724582586529-62622e50c0b3?auto=format&fit=crop&w=900&q=80",
        status: "available",
      },
      {
        name: "Tipe 45/90",
        rooms: "2 KT · 1 KM",
        landArea: "LT 90 m²",
        buildingArea: "LB 45 m²",
        description: "Ruang lebih lapang dengan taman pribadi.",
        priceFrom: "Rp580.000.000",
        image:
          "https://images.unsplash.com/photo-1649083048770-82e8ffd80431?auto=format&fit=crop&w=900&q=80",
        status: "available",
      },
      {
        name: "Tipe 60/120",
        rooms: "3 KT · 2 KM",
        landArea: "LT 120 m²",
        buildingArea: "LB 60 m²",
        description: "Family home dengan ruang multipurpose.",
        priceFrom: "Rp820.000.000",
        image:
          "https://images.unsplash.com/photo-1673563932832-a0c9e0ed26f8?auto=format&fit=crop&w=900&q=80",
        status: "soldout",
      },
    ],
    /* The trailing CTA is rendered as a WhatsApp link right after this text,
       so the footnote must not repeat it. */
    footnote:
      "Harga belum termasuk PPN & biaya AJB. Promo DP ringan khusus tahap 1 —",
  },
  kpr: {
    eyebrow: "Simulasi KPR",
    title: "Cek estimasi cicilan bulananmu.",
    note: "Kalkulator ini memperkirakan cicilan dengan skema anuitas. Angka sewaktu-waktu dapat berubah mengikuti suku bunga bank.",
    disclaimer: "Estimasi bukan penawaran mengikat.",
    defaultHarga: 450000000,
    hargaPresets: [450000000, 580000000, 820000000],
    defaultDpPercent: 15,
    dpMin: 10,
    dpMax: 50,
    tenorOptions: [5, 10, 15, 20],
    defaultTenor: 15,
    ratePercent: 9,
  },
  gallery: {
    eyebrow: "Galeri & Denah",
    title: "Lihat lebih dekat rumah impianmu.",
    subtitle:
      "Foto eksterior, interior, hingga denah tiap tipe. Klik untuk memperbesar.",
    filters: [
      { key: "all", label: "Semua" },
      { key: "Eksterior", label: "Eksterior" },
      { key: "Interior", label: "Interior" },
      { key: "Denah Tipe 36/72", label: "Denah 36/72" },
      { key: "Denah Tipe 45/90", label: "Denah 45/90" },
      { key: "Denah Tipe 60/120", label: "Denah 60/120" },
      { key: "Fasilitas", label: "Fasilitas" },
    ],
    images: [
      {
        id: "photo-1719887805632-de5be825f72b",
        type: "Eksterior",
        alt: "Tampak depan cluster",
      },
      {
        id: "photo-1559329145-afaf18e3f349",
        type: "Eksterior",
        alt: "Fasad rumah tipe menengah",
      },
      {
        id: "photo-1675657144172-db4a84e4f896",
        type: "Eksterior",
        alt: "Jalan lingkungan cluster",
      },
      {
        id: "photo-1713026510982-e782524cf9b6",
        type: "Eksterior",
        alt: "Gerbang & one-gate system",
      },
      {
        id: "photo-1724582586529-62622e50c0b3",
        type: "Interior",
        alt: "Ruang tamu Tipe 36/72",
      },
      {
        id: "photo-1649083048770-82e8ffd80431",
        type: "Interior",
        alt: "Ruang keluarga Tipe 45/90",
      },
      {
        id: "photo-1724582586458-a51791349977",
        type: "Interior",
        alt: "Kamar utama",
      },
      {
        id: "photo-1724582586495-d050726cf354",
        type: "Interior",
        alt: "Area makan",
      },
      {
        id: "photo-1673563932832-a0c9e0ed26f8",
        type: "Interior",
        alt: "Ruang multifungsi Tipe 60/120",
      },
      {
        id: "photo-1682662045815-9016c6225dd3",
        type: "Interior",
        alt: "Dapur & kamar",
      },
      {
        id: "photo-1757344454333-cc666252e596",
        type: "Interior",
        alt: "Kamar tidur modern",
      },
      {
        id: "photo-1642497589194-b0c5f6e16db4",
        type: "Interior",
        alt: "Dapur minimalis",
      },
      {
        id: "photo-1707575532556-9e4febd8c171",
        type: "Fasilitas",
        alt: "Kolam renang clubhouse",
      },
      {
        id: "photo-1776831091361-c7e590680f0f",
        type: "Fasilitas",
        alt: "Pool & taman",
      },
      {
        id: "photo-1768284146796-8fb25655016e",
        type: "Fasilitas",
        alt: "Playground anak",
      },
      {
        id: "photo-1542621334-a254cf47733d",
        type: "Denah Tipe 36/72",
        alt: "Denah lantai Tipe 36/72",
      },
      {
        id: "photo-1721244654392-9c912a6eb236",
        type: "Denah Tipe 45/90",
        alt: "Denah lantai Tipe 45/90",
      },
      {
        id: "photo-1721244653721-bc681b2dfd27",
        type: "Denah Tipe 60/120",
        alt: "Denah lantai Tipe 60/120",
      },
      {
        id: "photo-1721244654394-36a7bc2da288",
        type: "Denah Tipe 60/120",
        alt: "Tampak & potongan Tipe 60/120",
      },
      {
        id: "photo-1610650394144-a778795cf585",
        type: "Denah Tipe 36/72",
        alt: "Detail ukuran Tipe 36/72",
      },
    ],
  },
  amenities: {
    eyebrow: "Fasilitas Cluster",
    title: "Lengkap, untuk hidup yang nyaman.",
    subtitle:
      "Fasilitas bersama yang dirancang agar keluarga bisa tumbuh dengan aman dan bahagia.",
    items: [
      {
        icon: "shield-check",
        title: "Keamanan 24 Jam",
        description: "Satpam & one-gate system",
      },
      {
        icon: "video",
        title: "CCTV Area Publik",
        description: "Pemantauan di titik rawan",
      },
      {
        icon: "trees",
        title: "Taman Tematik",
        description: "Ruang hijau & gazebo",
      },
      {
        icon: "bike",
        title: "Jogging Track",
        description: "Lintasan olahraga 400m",
      },
      { icon: "baby", title: "Playground", description: "Area bermain anak" },
      { icon: "waves", title: "Kolam Renang", description: "Clubhouse & pool" },
      { icon: "car", title: "Carport Lebar", description: "Muat 2 kendaraan" },
      {
        icon: "zap",
        title: "Listrik 2200VA",
        description: "Siap huni & ramah AC",
      },
    ],
  },
  testimonials: {
    eyebrow: "Testimoni & Kepercayaan",
    title: "Dipercaya keluarga & mitra.",
    items: [
      {
        quote:
          "Proses KPR-nya dibimbing dari awal, unitnya rapi dan lingkungannya bener-bener adem. Anak senang ada playground.",
        initials: "BP",
        name: "Bapak Rizki",
        role: "Penghuni Tipe 45/90",
      },
      {
        quote:
          "Dekat tol & sekolah anak, cocok buat kami yang kerja di Jakarta. CS-nya responsif di WA, enak diajak konsultasi.",
        initials: "SA",
        name: "Ibu Anita",
        role: "Penghuni Tipe 36/72",
      },
      {
        quote:
          "Investasi pertama kami, legalitasnya lengkap (SHM) jadi tenang. Sekarang harganya sudah naik dari waktu beli.",
        initials: "HF",
        name: "Bapak Fajar",
        role: "Investor Tipe 60/120",
      },
    ],
    trackRecordTitle: "Track Record Developer",
    trackRecords: [
      "Graha Sentosa",
      "Citra Harmoni",
      "Bumi Asri",
      "Taman Cemara",
    ],
    bankPartnersTitle: "Partner KPR Bank",
    bankPartners: ["BCA", "Mandiri", "BNI", "BTN", "BSI"],
  },
  cta: {
    eyebrow: "Jangan Lepaskan Kesempatan",
    title: "Sisa unit terbatas. Ambil langkah pertamamu sekarang.",
    description:
      "Isi data singkat di samping, tim marketing kami akan menghubungi lewat WhatsApp untuk penawaran terbaik tahap 1.",
    chatCtaLabel: "Chat Sekarang",
  },
  trustMarquee: {
    items: [
      { icon: "badge-check", label: "Sertifikat SHM Resmi" },
      { icon: "shield-check", label: "Legalitas 100% Aman" },
      { icon: "building-2", label: "12 Proyek Selesai" },
      { icon: "heart-handshake", label: "1.200+ Keluarga Percaya" },
      { icon: "banknote", label: "KPR Bersubsidi BTN" },
      { icon: "star", label: "Rating 4.9 / 5.0" },
    ],
  },
  process: {
    eyebrow: "Alur Pembelian",
    title: "Cara mudah jadi penghuni Anara.",
    subtitle:
      "Proses transparan, dibimbing tim marketing dari survey pertama hingga kunci rumah di tangan.",
    steps: [
      {
        title: "Survey Lokasi",
        description:
          "Jadwalkan kunjungan ke cluster bersama tim marketing. Lihat unit, fasilitas, dan lingkungan secara langsung.",
      },
      {
        title: "Pilih Tipe Unit",
        description:
          "Tentukan tipe yang pas untuk keluarga. Cek ketersediaan, spesifikasi, dan simulasikan cicilan KPR.",
      },
      {
        title: "Ajukan KPR",
        description:
          "Tim kami dampingi pengajuan ke bank mitra (BCA, Mandiri, BNI, BTN, BSI) hingga approval.",
      },
      {
        title: "Serah Terima",
        description:
          "Lengkapi berita acara & legalitas (SHM/HGB, IMB-PBG), lalu kunci rumah resmi milik Anda.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Pertanyaan yang sering ditanyakan.",
    subtitle:
      "Belum yakin? Tim marketing siap bantu lewat WhatsApp kapan saja.",
    items: [
      {
        question: "Apakah unit sudah dilengkapi legalitas lengkap?",
        answer:
          "Ya. Setiap unit memiliki sertifikat SHM/HGB dan IMB/PBG (Persetujuan Bangunan Gedung). Legalitas 100% aman dan bisa dicek ke notaris.",
      },
      {
        question: "Berapa DP minimum yang diperlukan?",
        answer:
          "DP mulai 10% dari harga unit, dengan tenor KPR hingga 20 tahun. Gunakan kalkulator KPR kami untuk estimasi cicilan bulanan.",
      },
      {
        question: "Apakah bisa beli untuk investasi, bukan huni?",
        answer:
          "Tentu. Banyak pembeli menjadikan Anara sebagai investasi karena lokasi strategis dekat tol dan tren kenaikan harga area Bekasi Selatan.",
      },
      {
        question: "Bank apa saja yang bekerjasama untuk KPR?",
        answer:
          "Kami bermitra dengan BCA, Mandiri, BNI, BTN, dan BSI. Tim marketing akan bantu proses pengajuan hingga disetujui.",
      },
      {
        question: "Apakah ada promo untuk tahap 1?",
        answer:
          "Ya, tersedia promo DP ringan khusus tahap 1 dengan kuota terbatas. Chat WhatsApp kami untuk info terbaru.",
      },
    ],
  },
  footer: {
    about:
      "Cluster hunian asri & modern di Bekasi Selatan. Legalitas lengkap, cicilan KPR terjangkau.",
    columns: [
      {
        title: "Navigasi",
        links: [
          { label: "Beranda", href: "/" },
          { label: "Tipe Unit", href: "/tipe" },
          { label: "Simulasi KPR", href: "/kpr" },
          { label: "Galeri & Denah", href: "/galeri" },
          { label: "Tentang", href: "/tentang" },
          { label: "Kontak", href: "/kontak" },
        ],
      },
    ],
    contact: [
      { icon: "map-pin", label: "Jl. Anara Asri No. 8, Bekasi Selatan" },
      { icon: "phone", label: "0812-3456-7890" },
      { icon: "mail", label: "marketing@anara.co.id" },
      { icon: "clock", label: "Sales office: 08.00–17.00" },
    ],
    /* Socials are rendered only when href is a real URL (see Footer). Leave a
       platform out entirely rather than pointing it at a placeholder. */
    socials: [
      {
        platform: "Instagram",
        href: "https://instagram.com/anararesidence",
        icon: "camera",
      },
      {
        platform: "Facebook",
        href: "https://facebook.com/anararesidence",
        icon: "users",
      },
      {
        platform: "YouTube",
        href: "https://youtube.com/@anararesidence",
        icon: "play",
      },
      {
        platform: "TikTok",
        href: "https://tiktok.com/@anararesidence",
        icon: "music-2",
      },
    ],
    copyright: "© {year} PT Anara Sinar Properti. Hak cipta dilindungi.",
    poweredBy: "Vorca Studio",
  },
  contact: {
    whatsappNumber: env.NEXT_PUBLIC_WHATSAPP_NUMBER,
    mapsEmbedUrl: env.NEXT_PUBLIC_MAPS_EMBED_URL,
    phoneDisplay: "0812-3456-7890",
    email: "marketing@anara.co.id",
    address: "Jl. Anara Asri No. 8, Bekasi Selatan",
    salesHours: "Sales office: 08.00–17.00",
    navLinks: [
      { label: "Beranda", href: "/" },
      { label: "Tipe Unit", href: "/tipe" },
      { label: "Simulasi KPR", href: "/kpr" },
      { label: "Galeri", href: "/galeri" },
      { label: "Tentang", href: "/tentang" },
      { label: "Kontak", href: "/kontak" },
    ],
    floatingButtonLabel: "Chat WA",
  },
  whatsapp: {
    interest:
      "Halo {short}, saya tertarik dengan {name}. Boleh info lebih lanjut?",
    survey:
      "Halo {short}, saya ingin menjadwalkan survey ke {name}. Kapan jadwal tersedia?",
    promo: "Halo {short}, saya mau tanya promo DP ringan tahap 1.",
    contact: "Halo {short}, saya mau jadwalkan survey langsung.",
  },
});
