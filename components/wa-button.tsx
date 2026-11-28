import { WHATSAPP_URL } from "@/lib/site";

export default function WaButton({ label }: { label: string }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-primary px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground shadow-glow transition duration-300 hover:-translate-y-1 hover:scale-[1.03]"
    >
      <span className="absolute inset-0 -translate-x-full bg-accent/40 transition duration-500 group-hover:translate-x-0" />
      <span className="relative">{label}</span>
      <span className="relative transition group-hover:translate-x-1">→</span>
    </a>
  );
}
