"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

import Reveal from "@/components/reveal";
import { BRAND_CHIPS, CATALOG, waProductLink } from "@/lib/catalog";

export default function CatalogGrid() {
  const [active, setActive] = useState("todas");

  const groups = useMemo(
    () => (active === "todas" ? CATALOG : CATALOG.filter((g) => g.brandSlug === active)),
    [active],
  );

  return (
    <div>
      {/* Barra de filtros: scroll horizontal en móvil, fija bajo el header */}
      <div className="sticky top-[64px] z-10 -mx-6 bg-background/85 px-4 py-3 backdrop-blur-md md:static md:mx-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
        <div className="no-scrollbar flex snap-x gap-2 overflow-x-auto pb-1 md:flex-wrap md:gap-3 md:overflow-visible md:pb-0">
          {BRAND_CHIPS.map((chip) => (
            <button
              key={chip.slug}
              onClick={() => setActive(chip.slug)}
              className={
                "shrink-0 snap-start whitespace-nowrap rounded-full border px-4 py-2 text-xs uppercase tracking-[0.15em] transition md:tracking-[0.2em] " +
                (active === chip.slug
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border text-muted-foreground hover:border-accent hover:text-accent")
              }
            >
              {chip.label}
              <span className="ml-2 opacity-60">{chip.count}</span>
            </button>
          ))}
        </div>
      </div>

      {groups.map((group) => (
        <section key={group.brandSlug} className="mb-14 md:mb-20">
          <h3 className="mb-6 font-display text-2xl italic text-accent md:mb-8 md:text-4xl">{group.brand}</h3>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {group.products.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 4) * 80}>
                <a
                  href={waProductLink(p)}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block overflow-hidden rounded-[1rem] border border-border bg-card transition duration-500 hover:-translate-y-2 hover:border-accent hover:shadow-glow md:rounded-[1.5rem]"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={p.images[0]}
                      alt={p.brand + " " + p.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    {p.images[1] ? (
                      <Image
                        src={p.images[1]}
                        alt=""
                        aria-hidden
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                        className="object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                      />
                    ) : null}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background via-background/80 to-transparent p-3 pt-10 md:p-4 md:pt-12">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-accent md:text-[11px] md:tracking-[0.25em]">{p.brand}</p>
                    <p className="mt-1 font-display text-lg leading-tight md:text-xl">{p.name}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition group-hover:text-accent">
                      Consultar →
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
