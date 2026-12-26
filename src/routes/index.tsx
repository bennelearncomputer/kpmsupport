import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Cable,
  ExternalLink,
  Gauge,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  PlugZap,
  RefreshCw,
  Server,
  ShoppingCart,
  Wrench,
  X,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { projectCategories, projects, type ProjectCategory } from "@/data/projects";
import logo from "@/assets/kpm-logo-new.jpeg.asset.json";
import heroImg from "@/assets/hero-panel.jpg";
import aboutImg from "@/assets/about-engineers.jpg";

const COMPANY = {
  name: "PT. Karya Putra Mandiri Electric",
  phoneDisplay: "(+62) 8211073494",
  phoneHref: "tel:+628211073494",
  whatsapp: "https://wa.me/628211073494",
  email: "adminkpm01@gmail.com",
  address:
    "Jalan Padat Karya 1 No. 70, Kp. Kandang RT 05 / 02, Desa Mekarwangi, Kec. Cisauk 15342, Kab. Tangerang – Banten.",
  siteUrl: "https://kpmsupport.lovable.app",
};

const mapsQuery = encodeURIComponent(
  "Jalan Padat Karya 1 No. 70, Kp. Kandang, Desa Mekarwangi, Kec. Cisauk, Kab. Tangerang, Banten 15342",
);
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KPME | Instalasi, Panel Listrik & Maintenance Kelistrikan Industri" },
      {
        name: "description",
        content:
          "PT. Karya Putra Mandiri Electric (KPME) — jasa instalasi, pabrikasi panel listrik (LVMDP, MVMDP, MCC, ATS/AMF), perawatan, retrofit, dan solusi kelistrikan industri di Tangerang.",
      },
      { property: "og:title", content: "KPME | Solusi Kelistrikan Industri" },
      {
        property: "og:description",
        content:
          "Instalasi, perawatan, panel listrik, dan solusi kelistrikan berstandar SNI/PUIL untuk industri dan komersial.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${COMPANY.siteUrl}/` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Electrician",
          name: COMPANY.name,
          alternateName: "KPM Electric",
          url: `${COMPANY.siteUrl}/`,
          email: COMPANY.email,
          telephone: "+628211073494",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Jl. Padat Karya 1 No. 70, Kp. Kandang, RT 005 / RW 002",
            addressLocality: "Desa Mekarwangi, Kec. Cisauk, Kab. Tangerang",
            addressRegion: "Banten",
            postalCode: "15342",
            addressCountry: "ID",
          },
        }),
      },
    ],
  }),
  component: Index,
});

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Portofolio", href: "#portofolio" },
  { label: "Kontak", href: "#kontak" },
];

const services = [
  {
    icon: Server,
    title: "Pabrikasi Panel Listrik",
    desc: "Perakitan panel LVMDP, MVMDP, MCC, ATS/AMF, dan capacitor bank sesuai kebutuhan beban.",
  },
  {
    icon: Zap,
    title: "Sistem Distribusi Daya",
    desc: "Instalasi transformator dan kubikel Medium Voltage 20 kV.",
  },
  {
    icon: Wrench,
    title: "Preventive & Corrective Maintenance",
    desc: "Perawatan berkala dan perbaikan panel serta transformator.",
  },
  {
    icon: RefreshCw,
    title: "Retrofit & System Upgrading",
    desc: "Peremajaan ACB, VCB, dan protection relay pada panel yang sudah beroperasi.",
  },
  {
    icon: Gauge,
    title: "Testing & Commissioning",
    desc: "Pengujian OCR/relay tester, insulation test, dan grounding test.",
  },
  {
    icon: PlugZap,
    title: "Backup Power Solutions",
    desc: "Instalasi genset dan panel sinkronisasi.",
  },
  {
    icon: Cable,
    title: "Instalasi Kabel & Support System",
    desc: "Power cabling, cable tray, dan cable ladder.",
  },
  {
    icon: ShoppingCart,
    title: "Trading & Procurement",
    desc: "Pengadaan komponen kelistrikan, breaker, spare part, dan instrumen.",
  },
];

const visi =
  "Menjadi salah satu perusahaan penyedia jasa instalasi, perawatan, panel listrik, dan solusi kelistrikan terbaik di Indonesia dengan penekanan pada pertumbuhan yang berkelanjutan serta pembangunan kompetensi melalui pengembangan sumber daya manusia, manajemen teknologi, dan tata kelola perusahaan yang baik.";

const misi = [
  "Meningkatkan daya saing perusahaan di industri kelistrikan dengan mengembangkan pelayanan, standar pabrikasi panel, dan teknologi terbaik kepada konsumen.",
  "Meningkatkan pelatihan SDM untuk menghasilkan teknisi dan tenaga kerja berkualitas tinggi, menciptakan lingkungan kerja yang kondusif dengan mengutamakan Keselamatan dan Kesehatan Kerja (K3), serta menyediakan lapangan kerja yang luas.",
];

function Portfolio() {
  const [category, setCategory] = useState<"Semua" | ProjectCategory>("Semua");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(
    () => (category === "Semua" ? projects : projects.filter((p) => p.category === category)),
    [category],
  );
  const visible = useMemo(
    () => (category === "Semua" && !showAll ? filtered.filter((p) => p.featured) : filtered),
    [filtered, category, showAll],
  );

  return (
    <div>
      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {(["Semua", ...projectCategories] as const).map((c) => {
          const active = c === category;
          return (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCategory(c);
                setShowAll(false);
              }}
              aria-pressed={active}
              className={
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors " +
                (active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground/75 hover:border-accent hover:text-primary")
              }
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 90}>
            <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-accent">
              {/* TODO(asset): foto sementara hasil ekstrak Company Profile PDF (resolusi rendah). */}
              <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
                <img
                  src={p.image}
                  alt={`${p.title} — ${p.client}`}
                  loading="lazy"
                  decoding="async"
                  width={900}
                  height={675}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="inline-flex w-fit items-center rounded-full bg-primary/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {p.category}
                </span>
                <h3 className="mt-3 text-lg font-bold leading-snug text-primary">{p.title}</h3>
                <p className="mt-1 text-sm font-semibold text-accent">{p.client}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {category === "Semua" && (
        <div className="mt-10 text-center">
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="border-primary/30 text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
          >
            {showAll ? "Tampilkan proyek unggulan" : `Lihat semua ${projects.length} proyek`}
          </Button>
        </div>
      )}
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6">
          <a href="#beranda" className="flex min-w-0 items-center gap-3">
            <img
              src={logo.url}
              alt="Logo KPME — PT. Karya Putra Mandiri Electric"
              className="h-12 w-auto shrink-0 object-contain sm:h-14"
              width={56}
              height={56}
            />
            <span className="min-w-0">
              <span className="block text-sm font-extrabold tracking-tight text-primary sm:text-base">
                KPME
              </span>
              <span
                className="block truncate text-[9px] font-medium leading-tight tracking-[0.12em] text-muted-foreground sm:text-[10px] sm:tracking-[0.18em]"
                title="PT. Karya Putra Mandiri Electric"
              >
                PT. Karya Putra Mandiri Electric
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-surface hover:text-primary"
              >
                {l.label}
              </a>
            ))}
            <Button asChild variant="hero" size="sm" className="ml-2">
              <a href="#kontak">Hubungi Kami</a>
            </Button>
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>

        {open && (
          <nav className="border-t border-border bg-background px-4 pb-4 pt-2 lg:hidden">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-3 text-sm font-medium text-foreground/85 transition-colors hover:bg-surface hover:text-primary"
              >
                {l.label}
              </a>
            ))}
            <Button asChild variant="hero" className="mt-2 w-full">
              <a href="#kontak" onClick={() => setOpen(false)}>
                Hubungi Kami
              </a>
            </Button>
          </nav>
        )}
      </header>

      <main>
        {/* Hero — sengaja tanpa Reveal agar headline langsung terlihat saat first paint (LCP). */}
        <section id="beranda" className="relative isolate overflow-hidden">
          <img
            src={heroImg}
            alt="Ruang panel listrik industri KPM Electric"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            width={1600}
            height={1000}
          />
          <div
            className="absolute inset-0 -z-10"
            style={{ background: "var(--gradient-hero)" }}
            aria-hidden="true"
          />
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
            <div className="max-w-3xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                PT. Karya Putra Mandiri Electric
              </p>
              <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-accent sm:text-6xl lg:text-7xl">
                Tenaga Penuh, Solusi Pasti.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
                Mitra tepercaya untuk Instalasi, Perawatan, dan Solusi Kelistrikan menyeluruh skala
                industri maupun komersial.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild variant="hero" size="xl">
                  <a href="#kontak">Hubungi Kami</a>
                </Button>
                <Button asChild variant="outlineLight" size="xl">
                  <a href="#layanan">Lihat Layanan</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Tentang Kami */}
        <section id="tentang" className="bg-background py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <img
                  src={aboutImg}
                  alt="Teknisi KPM Electric memeriksa panel kontrol listrik"
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="w-full rounded-xl object-cover shadow-[var(--shadow-card)]"
                />
              </Reveal>
              <Reveal delay={120}>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                  Tentang Kami
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
                  Tentang KPME
                </h2>
                <div className="mt-5 h-1 w-20 rounded-full bg-accent" />
                <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  PT. Karya Putra Mandiri Electric menghadirkan keandalan energi melalui keahlian
                  teknik instalasi, perawatan, dan pabrikasi panel. Kami berkomitmen memberikan
                  standar keamanan (SNI/PUIL) untuk menjaga efisiensi dan kelancaran operasional
                  bisnis Anda.
                </p>
                <dl className="mt-8 grid grid-cols-2 gap-4 sm:max-w-md">
                  <div className="rounded-lg border border-border bg-surface p-4">
                    <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Standar
                    </dt>
                    <dd className="mt-1 text-lg font-bold text-primary">SNI / PUIL</dd>
                  </div>
                  <div className="rounded-lg border border-border bg-surface p-4">
                    <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Skala
                    </dt>
                    <dd className="mt-1 text-lg font-bold text-primary">Industri & Komersial</dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <Reveal className="mt-16">
              <div className="rounded-2xl border border-border bg-surface p-6 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                  Visi & Misi
                </p>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
                  Arah Perusahaan
                </h3>
                <div className="mt-8 grid gap-6 lg:grid-cols-5">
                  <div className="rounded-xl border border-border bg-card p-6 lg:col-span-2">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-primary">
                      Visi
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{visi}</p>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-6 lg:col-span-3">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-primary">
                      Misi
                    </h4>
                    <ol className="mt-3 space-y-4">
                      {misi.map((m, i) => (
                        <li
                          key={i}
                          className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                            {i + 1}
                          </span>
                          <span>{m}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Layanan */}
        <section id="layanan" className="bg-surface py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                Layanan Utama
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
                Fokus Layanan Kami
              </h2>
              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-accent" />
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                Dari pabrikasi panel dan instalasi distribusi daya hingga perawatan preventif dan
                pengadaan komponen kelistrikan.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s, i) => (
                <Reveal key={s.title} delay={(i % 4) * 90}>
                  <article className="group h-full rounded-xl border border-border bg-card p-7 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-2 hover:border-accent">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                      <s.icon className="!h-7 !w-7" strokeWidth={2} />
                    </span>
                    <h3 className="mt-6 text-lg font-bold leading-snug text-primary">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Portofolio */}
        <section id="portofolio" className="bg-background py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                Portofolio
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
                Proyek yang Sudah Kami Kerjakan
              </h2>
              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-accent" />
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                Sebagian pekerjaan retrofit, maintenance, dan pengadaan panel listrik di fasilitas
                industri, komersial, dan residensial.
              </p>
            </Reveal>

            <div className="mt-2">
              <Portfolio />
            </div>
          </div>
        </section>

        {/* Kontak & Footer */}
        <footer id="kontak" className="bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                Kontak
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Siap Membantu Kebutuhan Kelistrikan Anda
              </h2>
              <div className="mt-5 h-1 w-20 rounded-full bg-accent" />
              <p className="mt-6 text-base leading-relaxed text-primary-foreground/80">
                Hubungi tim ahli kami untuk konsultasi, survei lapangan, atau permintaan penawaran.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <Reveal>
                <div className="flex h-full gap-4 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-6">
                  <MapPin className="mt-1 h-6 w-6 shrink-0 text-accent" />
                  <div className="min-w-0">
                    <h3 className="font-semibold">Alamat Kantor</h3>
                    <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">
                      {COMPANY.address}
                    </p>
                    <a
                      href={mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
                    >
                      Buka di Google Maps
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={120} className="h-full">
                <div className="flex h-full flex-col gap-4">
                  <div className="flex gap-4 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-6">
                    <Phone className="mt-1 h-6 w-6 shrink-0 text-accent" />
                    <div className="min-w-0">
                      <h3 className="font-semibold">Telepon / WhatsApp</h3>
                      <a
                        href={COMPANY.phoneHref}
                        className="mt-2 inline-block text-sm font-medium text-accent hover:underline"
                      >
                        {COMPANY.phoneDisplay}
                      </a>
                      <p className="mt-1 text-xs text-primary-foreground/60">
                        <a
                          href={COMPANY.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          Chat WhatsApp
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-6">
                    <Mail className="mt-1 h-6 w-6 shrink-0 text-accent" />
                    <div className="min-w-0">
                      <h3 className="font-semibold">Email</h3>
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="mt-2 inline-block break-all text-sm font-medium text-accent hover:underline"
                      >
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal className="mt-10">
              <Button asChild variant="hero" size="xl">
                <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer">
                  Konsultasi via WhatsApp
                  <ArrowRight className="!h-4 !w-4" />
                </a>
              </Button>
            </Reveal>
          </div>

          <div className="border-t border-primary-foreground/15">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-3 px-4 py-6 sm:flex-row sm:gap-4 sm:px-6">
              <img
                src={logo.url}
                alt="Logo KPME"
                className="h-9 w-auto object-contain opacity-90"
                width={36}
                height={36}
              />
              <span className="text-center text-xs text-primary-foreground/70">
                Copyright © 2026 PT. Karya Putra Mandiri Electric. All Rights Reserved.
              </span>
            </div>
          </div>
        </footer>
      </main>

      {/* Floating WhatsApp */}
      <a
        href={COMPANY.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp KPM Electric"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-[var(--shadow-gold)] transition-transform hover:scale-110"
      >
        <span
          className="absolute inset-0 animate-ping rounded-full bg-accent/60"
          aria-hidden="true"
        />
        <MessageCircle className="relative !h-7 !w-7" strokeWidth={2.2} />
      </a>
    </div>
  );
}
