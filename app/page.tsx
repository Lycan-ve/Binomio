import Image from "next/image";
import Link from "next/link";

import Reveal from "@/components/reveal";
import WaButton from "@/components/wa-button";
import WaFab from "@/components/wa-fab";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site";

// Fotos servidas desde public/__l5e/assets-v1/ (mismas rutas que la versión anterior).
const IMG = {
  soprano: "/__l5e/assets-v1/2bceeb5e-2903-49bd-8c8b-60ee185721ae/soprano.jpg",
  sauvage: "/__l5e/assets-v1/74d1190e-a691-4528-a9cd-8959ca8e8891/sauvage.jpg",
  afnan: "/__l5e/assets-v1/27ac14e5-2dac-411c-bf8b-63e1465c78dd/afnan-9pm.jpg",
  amberWhite: "/__l5e/assets-v1/4d99d045-6253-4b7a-90b4-ee926cc9b73d/amber-oud-white.jpg",
  zanzibar: "/__l5e/assets-v1/394d5808-5d65-40d7-b19a-6437e44d5a51/asad-zanzibar.jpg",
  yara: "/__l5e/assets-v1/eb5dd08c-e46a-49b6-800e-705dc5339ef6/yara.jpg",
  cdnWoman: "/__l5e/assets-v1/5314a8c3-ea97-4876-8bf2-55a477f1f868/club-de-nuit-woman.jpg",
  asad: "/__l5e/assets-v1/add47227-7280-43e3-a4f5-5dfe75f85142/asad.jpg",
  amberBlack: "/__l5e/assets-v1/cd449325-135e-48d8-bfb1-bc46-94862b55477f/amber-oud-black.jpg",
  honor: "/__l5e/assets-v1/e6442dae-8ae8-4b27-bc46-94862b55477f/honor-glory.jpg",
  amethyst: "/__l5e/assets-v1/9ebf5841-61e9-4b3c-8b7a-0db2f06817e7/amethyst.jpg",
  royal: "/__l5e/assets-v1/3a63cac1-974f-4186-82f4-8b0bb2ba11b9/royal-amber.jpg",
  giftSet: "/__l5e/assets-v1/59683715-f20e-4ece-8768-4b885b49fc7f/gift-set.jpg",
};

const gallery = [
  { img: IMG.sauvage, name: "Sauvage", brand: "Dior" },
  { img: IMG.afnan, name: "9 PM", brand: "Afnan" },
  { img: IMG.amberWhite, name: "Amber Oud White Edition", brand: "Al Haramain" },
  { img: IMG.zanzibar, name: "Asad Zanzibar", brand: "Lattafa" },
  { img: IMG.yara, name: "Yara", brand: "Lattafa" },
  { img: IMG.cdnWoman, name: "Club de Nuit Woman", brand: "Armaf" },
  { img: IMG.asad, name: "Asad", brand: "Lattafa" },
  { img: IMG.amberBlack, name: "Amber Oud Black Edition", brand: "Al Haramain" },
  { img: IMG.honor, name: "Bade'e Al Oud Honor & Glory", brand: "Lattafa" },
  { img: IMG.amethyst, name: "Bade'e Al Oud Amethyst", brand: "Lattafa" },
  { img: IMG.royal, name: "Royal Amber", brand: "Orientica" },
  { img: IMG.giftSet, name: "Sets de regalo", brand: "Colecciones" },
];

const brands = ["Xerjoff", "Dior", "Lattafa", "Al Haramain", "Afnan", "Armaf", "Orientica"];

export default function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      <header className="fixed inset-x-0 top-0 z-20 flex items-center justify-between bg-background/60 px-4 py-4 backdrop-blur-md md:px-12 md:py-5">
        <span className="font-display text-xl tracking-[0.3em] md:text-2xl md:tracking-[0.35em]">BINOMIO</span>
        <div className="flex items-center gap-4">
          <Link
            href="/coleccion"
            className="hidden rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.2em] transition hover:border-accent hover:text-accent md:inline-block"
          >
            Colección
          </Link>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.2em] transition hover:border-accent hover:text-accent"
          >
            {INSTAGRAM_HANDLE}
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-20 h-[480px] w-[480px] rounded-full bg-primary/30 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-[420px] w-[420px] rounded-full bg-accent/20 blur-3xl animate-blob [animation-delay:-6s]" />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none font-display text-[22vw] leading-none text-foreground/[0.04]"
        >
          BINOMIO
        </span>
        <div className="relative mx-auto grid min-h-[85vh] max-w-6xl items-center gap-10 px-6 pt-28 pb-16 md:grid-cols-[1.1fr_0.9fr] md:gap-14 md:px-12 md:pt-32 md:pb-20">
          <div>
            <Reveal>
              <p className="mb-6 inline-block rounded-full border border-accent/40 px-4 py-1 text-xs uppercase tracking-[0.35em] text-accent">
                Perfumería de autor
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="font-display text-5xl leading-[0.95] sm:text-6xl md:text-8xl">
                La confluencia perfecta de <em className="text-gradient">dos esencias.</em>
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 max-w-md text-base text-muted-foreground md:mt-8 md:text-lg">
                No vendemos perfumes. Te entregamos una firma. Fragancias árabes y de diseñador que
                hablan antes que tú.
              </p>
            </Reveal>
            <Reveal delay={360} className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 md:mt-10">
              <div className="sm:[&>a]:w-auto [&>a]:w-full [&>a]:justify-center">
                <WaButton label="Pedir por WhatsApp" />
              </div>
              <Link
                href="/coleccion"
                className="text-sm uppercase tracking-[0.2em] underline decoration-accent decoration-2 underline-offset-8 transition hover:text-accent"
              >
                Ver colección
              </Link>
            </Reveal>
          </div>
          <Reveal delay={200} className="relative">
            <div className="absolute inset-6 -rotate-6 rounded-[2rem] border border-accent/40" />
            <div className="animate-float">
              <Image
                src={IMG.soprano}
                alt="Xerjoff Soprano Eau de Parfum"
                priority
                width={960}
                height={1280}
                className="relative mx-auto aspect-[3/4] w-full max-w-sm rounded-[2rem] object-cover shadow-glow"
              />
            </div>
            <div className="absolute -bottom-4 -left-2 rotate-[-4deg] rounded-full bg-accent px-5 py-2 font-display text-lg italic text-accent-foreground md:left-4">
              Xerjoff — Soprano
            </div>
          </Reveal>
        </div>
      </section>

      <div className="relative -rotate-2 scale-105 overflow-hidden border-y border-primary/50 bg-primary py-4 md:py-5">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-2xl italic text-primary-foreground md:text-4xl">
          {[...brands, ...brands, ...brands, ...brands].map((b, i) => (
            <span key={i} className="flex items-center gap-12">
              {b}
              <span className="text-accent-foreground/60">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section id="coleccion" className="mx-auto max-w-6xl px-6 py-20 md:px-12 md:py-28">
        <Reveal className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-accent">Colección</p>
            <h2 className="mt-4 font-display text-5xl leading-none md:text-7xl">
              Elige tu <em className="text-gradient">obsesión</em>
            </h2>
          </div>
          <div>
            <p className="max-w-xs text-muted-foreground">
              Disponibilidad sujeta a existencia. Pregúntanos por WhatsApp.
            </p>
            <Link
              href="/coleccion"
              className="mt-3 inline-block text-xs uppercase tracking-[0.25em] text-accent underline underline-offset-4"
            >
              Ver catálogo completo →
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {gallery.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 100} className={i % 2 === 1 ? "lg:translate-y-10" : ""}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="group relative block overflow-hidden rounded-[1.5rem] border border-border bg-card transition duration-500 hover:-translate-y-2 hover:border-accent hover:shadow-glow"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={p.img}
                    alt={p.brand + " " + p.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background via-background/80 to-transparent p-4 pt-12">
                  <p className="text-[11px] uppercase tracking-[0.25em] text-accent">{p.brand}</p>
                  <p className="mt-1 font-display text-xl leading-tight">{p.name}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition group-hover:text-accent">
                    Consultar →
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-border">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30 blur-3xl animate-blob" />
        <Reveal className="relative mx-auto max-w-4xl px-6 py-20 text-center md:py-32">
          <h2 className="font-display text-4xl leading-[0.95] sm:text-5xl md:text-7xl">
            Huele a lo que <em className="text-gradient">quieres ser.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-muted-foreground">
            Cuéntanos qué te gusta y te recomendamos la fragancia ideal.
          </p>
          <div className="mt-12">
            <WaButton label={"Escríbenos: " + WHATSAPP_DISPLAY} />
          </div>
        </Reveal>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted-foreground md:flex-row md:px-12 md:py-10">
        <span className="font-display text-lg tracking-[0.3em] text-foreground">BINOMIO</span>
        <div className="flex gap-6">
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="hover:text-accent">
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hover:text-accent">
            Instagram {INSTAGRAM_HANDLE}
          </a>
        </div>
      </footer>
      <WaFab />
    </div>
  );
}
