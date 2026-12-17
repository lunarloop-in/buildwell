import { Plus } from "lucide-react";
import { faqs } from "@/content/company";

/** Accessible FAQ built on native <details>, so it works without JavaScript. */
export function Faq({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-[var(--radius-card)] bg-white px-6 sm:px-10">
      {items.map((f) => (
        <details key={f.q} className="group py-6">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-canvas transition-transform duration-300 group-open:rotate-45 group-open:bg-accent group-open:text-white">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
