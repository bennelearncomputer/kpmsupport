import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Zap, Wrench, Server, Lightbulb, MapPin, Phone, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import logo from "@/assets/kpm-logo-new.jpeg.asset.json";
import heroImg from "@/assets/hero-panel.jpg";
import aboutImg from "@/assets/about-engineers.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KPME | Instalasi & Panel Listrik Industri" },
      {
        name: "description",
        content:
          "PT. Karya Putra Mandiri Electric (KPME) — mitra tepercaya instalasi, perawatan, pabrikasi panel listrik, dan solusi kelistrikan industri di Tangerang.",
      },
      { property: "og:title", content: "KPME | Solusi Kelistrikan Industri" },
      {
        property: "og:description",
        content:
          "Instalasi, perawatan, panel listrik, dan solusi kelistrikan berstandar SNI/PUIL untuk industri dan komersial.",
      },
    ],
  }),
  component: Index,
});

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Kontak", href: "#kontak" },
];

const services = [
  {
    icon: Zap,
    title: "Instalasi",
    desc: "Pemasangan sistem kelistrikan baru yang aman dan berstandar untuk industri.",
  },
  {
    icon: Wrench,
    title: "Perawatan",
    desc: "Maintenance rutin untuk mencegah downtime dan menjaga umur pakai komponen listrik.",
  },
  {
    icon: Server,
    title: "Panel Listrik",
    desc: "Pabrikasi dan perakitan berbagai jenis panel listrik (LVMDP, MV, dll) custom sesuai beban.",
  },
  {
    icon: Lightbulb,
    title: "Solusi Kelistrikan",
    desc: "Konsultasi, sistem automasi, dan troubleshooting masalah kelistrikan kompleks.",
  },
];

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
              <span className="block truncate text-sm font-extrabold tracking-tight text-primary sm:text-base">
                KPME
              </span>
              <span className="block truncate text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                PT. Karya Putra Mandiri Electric
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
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
            className="md:hidden"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>

        {open && (
          <nav className="border-t border-border bg-background px-4 pb-4 pt-2 md:hidden">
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
        {/* Hero */}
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
            <Reveal className="max-w-3xl">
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
            </Reveal>
          </div>
        </section>

        {/* Tentang Kami */}
        <section id="tentang" className="bg-background py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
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
                PT. Karya Putra Mandiri menghadirkan keandalan energi melalui keahlian teknik
                instalasi, perawatan dan pabrikasi panel. Kami berkomitmen memberikan standar
                keamanan (SNI/PUIL) untuk menjaga efisiensi dan kelancaran operasional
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
            </Reveal>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s, i) => (
                <Reveal key={s.title} delay={i * 100}>
                  <article className="group h-full rounded-xl border border-border bg-card p-7 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-2 hover:border-accent">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                      <s.icon className="!h-7 !w-7" strokeWidth={2} />
                    </span>
                    <h3 className="mt-6 text-xl font-bold text-primary">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  </article>
                </Reveal>
              ))}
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
            </Reveal>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <Reveal>
                <div className="flex gap-4 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-6">
                  <MapPin className="mt-1 h-6 w-6 shrink-0 text-accent" />
                  <div className="min-w-0">
                    <h3 className="font-semibold">Alamat</h3>
                    <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">
                      Jalan Padat Karya 1 No. 70, Kp. Kandang RT 05 / 02, Desa Mekarwangi, Kec.
                      Cisauk 15342, Kab. Tangerang – Banten.
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="flex gap-4 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-6">
                  <Phone className="mt-1 h-6 w-6 shrink-0 text-accent" />
                  <div className="min-w-0">
                    <h3 className="font-semibold">Telepon / WhatsApp</h3>
                    <a
                      href="https://wa.me/628211073494"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm font-medium text-accent hover:underline"
                    >
                      (+62) 8211073494
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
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
        href="https://wa.me/628211073494"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp KPM Electric"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-[var(--shadow-gold)] transition-transform hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-accent/60" aria-hidden="true" />
        <MessageCircle className="relative !h-7 !w-7" strokeWidth={2.2} />
      </a>
    </div>
  );
}
