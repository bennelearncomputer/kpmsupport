export type ProjectCategory = "Retrofit & Upgrade" | "Maintenance" | "Pengadaan Panel";

export interface Project {
  slug: string;
  title: string;
  /** Nama klien / lokasi proyek sebagaimana tercantum di Company Profile. */
  client: string;
  category: ProjectCategory;
  /** Lingkup pekerjaan sesuai judul proyek di Company Profile. */
  scope: string;
  description: string;
  /** File di /public/portfolio. Sementara memakai foto hasil ekstrak PDF (resolusi kecil). */
  image: string;
  featured?: boolean;
}

export const projectCategories: ProjectCategory[] = [
  "Retrofit & Upgrade",
  "Maintenance",
  "Pengadaan Panel",
];

/**
 * 16 proyek unik dari Company Profile PT KPME (PT. Naufarm tercantum di dua
 * halaman booklet sehingga totalnya 17 entri). Semua deskripsi diambil dari
 * narasi booklet — tidak ada data tambahan yang dikarang.
 */
export const projects: Project[] = [
  {
    slug: "pltmh-rakit",
    title: "Retrofit Panel MVMDP 20 kV",
    client: "PLTMH Rakit, Banjarnegara",
    category: "Retrofit & Upgrade",
    scope: "Retrofit panel MVMDP 20 kV",
    description:
      "Analisa teknis menyeluruh untuk memastikan integrasi komponen baru berjalan dengan sistem yang sudah ada, dikerjakan dengan penerapan standar K3 yang disiplin.",
    image: "/portfolio/pltmh-rakit.jpg",
    featured: true,
  },
  {
    slug: "flavor-bliss",
    title: "Retrofit ACB + Maintenance LVMDP, MVMDP & Transformer",
    client: "Flavor Bliss Alam Sutera",
    category: "Retrofit & Upgrade",
    scope: "Retrofit ACB, maintenance MVMDP, transformator & LVMDP",
    description:
      "Pembaruan sistem melalui retrofit Air Circuit Breaker (ACB) sekaligus pemeliharaan preventif menyeluruh pada instalasi MVMDP, transformator, dan LVMDP kawasan komersial.",
    image: "/portfolio/flavor-bliss.jpg",
    featured: true,
  },
  {
    slug: "emerald-tower",
    title: "Maintenance Panel LVMDP",
    client: "Emerald Tower",
    category: "Maintenance",
    scope: "Inspeksi mekanikal, pengujian proteksi & perawatan panel",
    description:
      "Diawali safety briefing (toolbox meeting), tim melakukan inspeksi mekanikal, pengujian sistem proteksi, dan perawatan komponen panel secara komprehensif.",
    image: "/portfolio/emerald-tower.jpg",
    featured: true,
  },
  {
    slug: "aston-anyer",
    title: "Maintenance Panel LVMDP, MVMDP & Transformer",
    client: "Hotel Aston Anyer",
    category: "Maintenance",
    scope: "Terminasi transformator, inspeksi kubikel MVMDP, uji breaker LVMDP",
    description:
      "Pengecekan fisik dan terminasi transformator, inspeksi kubikel Medium Voltage (MVMDP), hingga pengujian breaker panel Low Voltage (LVMDP) untuk mendeteksi anomali seperti panas berlebih sejak dini.",
    image: "/portfolio/aston-anyer.jpg",
    featured: true,
  },
  {
    slug: "m-town",
    title: "Maintenance Panel LVMDP",
    client: "Apartemen M-Town Residence",
    category: "Maintenance",
    scope: "Pengecekan operasional, retightening & pengujian sistem",
    description:
      "Pemeliharaan rutin sistem kelistrikan pusat: pengecekan operasional breaker dan busbar, pengencangan ulang sambungan kabel (retightening), serta pengujian sistem sesuai standar keselamatan.",
    image: "/portfolio/m-town.jpg",
    featured: true,
  },
  {
    slug: "pakubuwono-panel-lv",
    title: "Pengadaan Panel LV",
    client: "Apartemen The Pakubuwono Residence",
    category: "Pengadaan Panel",
    scope: "Perakitan interior panel (wiring), QC & pengujian",
    description:
      "Perakitan interior panel (wiring) dengan Quality Control dan pengujian ketat sebelum unit dikirim ke lokasi, mengacu pada standar kelistrikan nasional (PUIL).",
    image: "/portfolio/pakubuwono-panel-lv.jpg",
    featured: true,
  },
  {
    slug: "aston-cilegon",
    title: "Perawatan & Pemeliharaan Panel MVMDP, LVMDP & Transformer",
    client: "Hotel Aston Cilegon",
    category: "Maintenance",
    scope: "MVMDP, LVMDP & transformator",
    description:
      "Perawatan dan pemeliharaan panel MVMDP, LVMDP, serta transformator untuk menjaga keandalan suplai listrik fasilitas hotel.",
    image: "/portfolio/aston-cilegon.jpg",
  },
  {
    slug: "menara-1",
    title: "Maintenance Panel LVMDP",
    client: "Gedung Menara 1",
    category: "Maintenance",
    scope: "Panel LVMDP",
    description: "Pemeliharaan panel LVMDP untuk menjaga keandalan distribusi listrik gedung.",
    image: "/portfolio/menara-1.jpg",
  },
  {
    slug: "kensington",
    title: "Maintenance Panel LVMDP",
    client: "Apartemen Kensington Royal Suites",
    category: "Maintenance",
    scope: "Panel LVMDP",
    description: "Pemeliharaan panel LVMDP pada sistem kelistrikan apartemen.",
    image: "/portfolio/kensington.jpg",
  },
  {
    slug: "rainbow",
    title: "Maintenance Panel LVMDP",
    client: "Apartemen Rainbow",
    category: "Maintenance",
    scope: "Inspeksi menyeluruh, uji proteksi & pembersihan panel",
    description:
      "Inspeksi menyeluruh, pengujian komponen proteksi, serta pembersihan panel untuk mencegah risiko downtime dan bahaya korsleting pada pasokan listrik unit apartemen.",
    image: "/portfolio/rainbow.jpg",
  },
  {
    slug: "santika-ice",
    title: "Retrofit Panel MVMDP",
    client: "Hotel Santika ICE BSD",
    category: "Retrofit & Upgrade",
    scope: "Retrofit panel MVMDP",
    description:
      "Retrofit panel MVMDP untuk memastikan panel tegangan menengah bekerja dengan andal.",
    image: "/portfolio/santika-ice.jpg",
  },
  {
    slug: "mall-ciputra",
    title: "Maintenance Panel LVMDP & MVMDP",
    client: "Mall Ciputra Tangerang",
    category: "Maintenance",
    scope: "LVMDP & MVMDP",
    description:
      "Pemeliharaan panel LVMDP dan MVMDP untuk menjaga keandalan kelistrikan kawasan mal.",
    image: "/portfolio/mall-ciputra.jpg",
  },
  {
    slug: "gedung-m2",
    title: "Maintenance Panel LVMDP, MVMDP & Transformer",
    client: "Gedung M2",
    category: "Maintenance",
    scope: "LVMDP, MVMDP & transformator",
    description: "Pemeliharaan panel LVMDP, MVMDP, serta transformator gedung.",
    image: "/portfolio/gedung-m2.jpg",
  },
  {
    slug: "naufarm",
    title: "Maintenance Panel LVMDP, MVMDP & Transformer",
    client: "PT. Naufarm",
    category: "Maintenance",
    scope: "LVMDP, MVMDP & transformator",
    description: "Pemeliharaan panel LVMDP, MVMDP, serta transformator fasilitas industri.",
    image: "/portfolio/naufarm.jpg",
  },
  {
    slug: "pltmh-karekan",
    title: "Maintenance Panel MVMDP 20 kV",
    client: "PLTMH Karekan, Banjarnegara",
    category: "Maintenance",
    scope: "Panel MVMDP 20 kV",
    description: "Pemeliharaan panel MVMDP 20 kV pada pembangkit listrik tenaga mikro hidro.",
    image: "/portfolio/pltmh-karekan.jpg",
  },
  {
    slug: "pakubuwono-lvmdr",
    title: "Maintenance Panel LVMDP",
    client: "Apartemen Pakubuwono Residence",
    category: "Maintenance",
    scope: "Panel LVMDP",
    description: "Pemeliharaan panel LVMDP pada sistem kelistrikan apartemen.",
    image: "/portfolio/pakubuwono-lvmdr.jpg",
  },
];
