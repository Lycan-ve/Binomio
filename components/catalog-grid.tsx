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
      <div className="mb-14 flex flex-wrap gap-3">
        {BRAND_CHIPS.map((chip) => (
          <button
            key={chip.slug}
            onClick={() => setActive(chip.slug)}
            className={
              "rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] transition " +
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

      {groups.map((group) => (
        <section key={group.brandSlug} className="mb-20">
          <h3 className="mb-8 font-display text-3xl italic text-accent md:text-4xl">{group.brand}</h3>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {group.products.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 4) * 80}>
                <a
                  href={waProductLink(p)}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block overflow-hidden rounded-[1.5rem] border border-border bg-card transition duration-500 hover:-translate-y-2 hover:border-accent hover:shadow-glow"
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
      ))}
    </div>
  );
}
