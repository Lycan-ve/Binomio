import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";
import soprano from "@/assets/perfumes/soprano.jpg.asset.json";
import sauvage from "@/assets/perfumes/sauvage.jpg.asset.json";
import afnan from "@/assets/perfumes/afnan-9pm.jpg.asset.json";
import zanzibar from "@/assets/perfumes/asad-zanzibar.jpg.asset.json";
import asad from "@/assets/perfumes/asad.jpg.asset.json";
import amberWhite from "@/assets/perfumes/amber-oud-white.jpg.asset.json";
import amberBlack from "@/assets/perfumes/amber-oud-black.jpg.asset.json";
import cdnWoman from "@/assets/perfumes/club-de-nuit-woman.jpg.asset.json";
import yara from "@/assets/perfumes/yara.jpg.asset.json";
import honor from "@/assets/perfumes/honor-glory.jpg.asset.json";
import amethyst from "@/assets/perfumes/amethyst.jpg.asset.json";
import royal from "@/assets/perfumes/royal-amber.jpg.asset.json";
import giftSet from "@/assets/perfumes/gift-set.jpg.asset.json";

const WA = "https://wa.me/584121876620?text=" + encodeURIComponent("Hola Binomio, quiero información sobre sus perfumes");
const IG = "https://instagram.com/binomioperfume";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Binomio — La confluencia perfecta de dos esencias" },
      { name: "description", content: "Perfumes árabes y de diseñador: Xerjoff, Dior, Lattafa, Al Haramain y más. Escríbenos por WhatsApp." },
      { property: "og:title", content: "Binomio — Perfumes" },
      { property: "og:description", content: "La confluencia perfecta de dos esencias. Pide el tuyo por WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const gallery = [
  { img: sauvage, name: "Sauvage", brand: "Dior" },
  { img: afnan, name: "9 PM", brand: "Afnan" },
  { img: amberWhite, name: "Amber Oud White Edition", brand: "Al Haramain" },
  { img: zanzibar, name: "Asad Zanzibar", brand: "Lattafa" },
  { img: yara, name: "Yara", brand: "Lattafa" },
  { img: cdnWoman, name: "Club de Nuit Woman", brand: "Armaf" },
  { img: asad, name: "Asad", brand: "Lattafa" },
  { img: amberBlack, name: "Amber Oud Black Edition", brand: "Al Haramain" },
  { img: honor, name: "Bade'e Al Oud Honor & Glory", brand: "Lattafa" },
  { img: amethyst, name: "Bade'e Al Oud Amethyst", brand: "Lattafa" },
  { img: royal, name: "Royal Amber", brand: "Orientica" },
  { img: giftSet, name: "Sets de regalo", brand: "Colecciones" },
];

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function WaButton({ label }: { label: string }) {
  return (
    <a href={WA} target="_blank" rel="noreferrer" className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-primary px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground shadow-glow transition duration-300 hover:-translate-y-1 hover:scale-[1.03]">
      <span className="absolute inset-0 -translate-x-full bg-accent/40 transition duration-500 group-hover:translate-x-0" />
      <span className="relative">{label}</span>
      <span className="relative transition group-hover:translate-x-1">→</span>
    </a>
  );
}

const brands = ["Xerjoff", "Dior", "Lattafa", "Al Haramain", "Afnan", "Armaf", "Orientica"];

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      <header className="fixed inset-x-0 top-0 z-20 flex items-center justify-between bg-background/60 px-6 py-5 backdrop-blur-md md:px-12">
        <span className="font-display text-2xl tracking-[0.35em]">BINOMIO</span>
        <a href={IG} target="_blank" rel="noreferrer" className="rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.2em] transition hover:border-accent hover:text-accent">@binomioperfume</a>
      </header>

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-20 h-[480px] w-[480px] rounded-full bg-primary/30 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-[420px] w-[420px] rounded-full bg-accent/20 blur-3xl animate-blob [animation-delay:-6s]" />
        <span aria-hidden className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none font-display text-[22vw] leading-none text-foreground/[0.04]">BINOMIO</span>
        <div className="relative mx-auto grid min-h-[90vh] max-w-6xl items-center gap-14 px-6 pt-32 pb-20 md:grid-cols-[1.1fr_0.9fr] md:px-12">
          <div>
            <Reveal><p className="mb-6 inline-block rounded-full border border-accent/40 px-4 py-1 text-xs uppercase tracking-[0.35em] text-accent">Perfumería de autor</p></Reveal>
            <Reveal delay={120}>
              <h1 className="font-display text-6xl leading-[0.95] md:text-8xl">
                La confluencia perfecta de <em className="text-gradient">dos esencias.</em>
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-8 max-w-md text-lg text-muted-foreground">
                No vendemos perfumes. Te entregamos una firma. Fragancias árabes y de diseñador que hablan antes que tú.
              </p>
            </Reveal>
            <Reveal delay={360} className="mt-10 flex flex-wrap items-center gap-5">
              <WaButton label="Pedir por WhatsApp" />
              <a href="#coleccion" className="text-sm uppercase tracking-[0.2em] underline decoration-accent decoration-2 underline-offset-8 transition hover:text-accent">Ver colección</a>
            </Reveal>
          </div>
          <Reveal delay={200} className="relative">
            <div className="absolute inset-6 -rotate-6 rounded-[2rem] border border-accent/40" />
            <div className="animate-float">
              <img src={soprano.url} alt="Xerjoff Soprano Eau de Parfum" fetchPriority="high" width={960} height={1280} className="relative mx-auto aspect-[3/4] w-full max-w-sm rounded-[2rem] object-cover shadow-glow" />
            </div>
            <div className="absolute -bottom-4 -left-2 rotate-[-4deg] rounded-full bg-accent px-5 py-2 font-display text-lg italic text-accent-foreground md:left-4">Xerjoff — Soprano</div>
          </Reveal>
        </div>
      </section>

      <div className="relative -rotate-2 scale-105 overflow-hidden border-y border-primary/50 bg-primary py-5">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-3xl italic text-primary-foreground md:text-4xl">
          {[...brands, ...brands, ...brands, ...brands].map((b, i) => (
            <span key={i} className="flex items-center gap-12">{b}<span className="text-accent-foreground/60">✦</span></span>
          ))}
        </div>
      </div>

      <section id="coleccion" className="mx-auto max-w-6xl px-6 py-28 md:px-12">
        <Reveal className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-accent">Colección</p>
            <h2 className="mt-4 font-display text-5xl leading-none md:text-7xl">Elige tu <em className="text-gradient">obsesión</em></h2>
          </div>
          <p className="max-w-xs text-muted-foreground">Disponibilidad sujeta a existencia. Pregúntanos por WhatsApp.</p>
        </Reveal>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {gallery.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 100} className={i % 2 === 1 ? "lg:translate-y-10" : ""}>
              <a href={WA} target="_blank" rel="noreferrer" className="group relative block overflow-hidden rounded-[1.5rem] border border-border bg-card transition duration-500 hover:-translate-y-2 hover:border-accent hover:shadow-glow">
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={p.img.url} alt={`${p.brand} ${p.name}`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background via-background/80 to-transparent p-4 pt-12">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-accent">{p.brand}</p>
                  <p className="mt-1 font-display text-xl leading-tight">{p.name}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition group-hover:text-accent">Consultar →</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-border">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30 blur-3xl animate-blob" />
        <Reveal className="relative mx-auto max-w-4xl px-6 py-32 text-center">
          <h2 className="font-display text-5xl leading-[0.95] md:text-7xl">Huele a lo que <em className="text-gradient">quieres ser.</em></h2>
          <p className="mx-auto mt-6 max-w-md text-muted-foreground">Cuéntanos qué te gusta y te recomendamos la fragancia ideal.</p>
          <div className="mt-12"><WaButton label="Escríbenos: 0412-1876620" /></div>
        </Reveal>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-muted-foreground md:flex-row md:px-12">
        <span className="font-display text-lg tracking-[0.3em] text-foreground">BINOMIO</span>
        <div className="flex gap-6">
          <a href={WA} target="_blank" rel="noreferrer" className="hover:text-accent">WhatsApp 0412-1876620</a>
          <a href={IG} target="_blank" rel="noreferrer" className="hover:text-accent">Instagram @binomioperfume</a>
        </div>
      </footer>
    </div>
  );
}
