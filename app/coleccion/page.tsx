import type { Metadata } from "next";
import Link from "next/link";

import CatalogGrid from "@/components/catalog-grid";
import { ALL_PRODUCTS } from "@/lib/catalog";
import { WHATSAPP_DISPLAY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Colección — Binomio",
  description:
    "Explora el catálogo de Binomio: fragancias árabes y de diseñador. Consulta disponibilidad por WhatsApp.",
};

export default function ColeccionPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 pb-24 pt-28 md:px-12">
      <header className="mb-14">
        <Link
          href="/"
          className="text-xs uppercase tracking-[0.3em] text-muted-foreground transition hover:text-accent"
        >
          ← Inicio
        </Link>
        <h1 className="mt-6 font-display text-5xl leading-none md:text-7xl">
          Elige tu <em className="text-gradient">obsesión</em>
        </h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          {ALL_PRODUCTS.length} fragancias en catálogo. Aún sin stock en línea: consulta
          disponibilidad por WhatsApp al {WHATSAPP_DISPLAY}.
        </p>
      </header>
      <CatalogGrid />
    </main>
  );
}
