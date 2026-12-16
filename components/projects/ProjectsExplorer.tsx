"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { projects } from "@/content/projects";
import { cn } from "@/lib/format";

type Option = { value: string; label: string };

const sectorOptions: Option[] = [
  { value: "all", label: "All projects" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "interiors", label: "Interiors & 3D" },
];
const statusOptions: Option[] = [
  { value: "all", label: "Any status" },
  { value: "Completed", label: "Completed" },
  { value: "Ongoing", label: "Ongoing" },
];
const cityOptions: Option[] = [
  { value: "all", label: "All regions" },
  ...Array.from(new Set(projects.map((p) => p.city))).map((c) => ({ value: c, label: c })),
];

function FilterDropdown({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selected = options.find((o) => o.value === value) ?? options[0];
  const isFiltered = value !== "all";

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={label}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex min-h-11 w-full items-center justify-between gap-2 rounded-full border px-4 py-2.5 text-left text-sm font-semibold transition-colors",
          isFiltered
            ? "border-ink bg-ink text-white"
            : "border-line bg-canvas/70 text-ink hover:border-ink/40 hover:bg-canvas",
        )}
      >
        <span className="truncate">{selected.label}</span>
        <ChevronDown
          className={cn("h-4 w-4 shrink-0 transition-transform duration-200", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 left-0 z-30 mt-2 min-w-[11rem] origin-top rounded-2xl border border-ink/10 bg-white p-1.5 shadow-[0_24px_60px_-20px_rgba(18,20,20,0.35)] sm:left-auto"
          >
            {options.map((opt) => {
              const active = opt.value === value;
              return (
                <li key={opt.value} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex min-h-10 w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors",
                      active ? "bg-accent-soft font-semibold text-ink" : "text-ink-soft hover:bg-canvas",
                    )}
                  >
                    <span className="truncate">{opt.label}</span>
                    {active && <Check className="h-4 w-4 shrink-0 text-accent-deep" aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Filterable project grid. Filters live in the URL so a filtered view can be shared. */
export function ProjectsExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const sector = params.get("sector") ?? "all";
  const status = params.get("status") ?? "all";
  const city = params.get("city") ?? "all";

  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value === "all") next.delete(key);
    else next.set(key, value);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const visible = projects.filter(
    (p) => (sector === "all" || p.sector === sector) && (status === "all" || p.status === status) && (city === "all" || p.city === city),
  );

  return (
    <div>
      <div className="flex flex-col gap-2.5 rounded-[var(--radius-card)] bg-white p-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Phone view: compact dropdown menu for category */}
        <FilterDropdown
          label="Filter by category"
          value={sector}
          options={sectorOptions}
          onChange={(v) => setFilter("sector", v)}
          className="sm:hidden"
        />

        {/* Tablet & desktop: horizontal pill buttons */}
        <div role="group" aria-label="Filter by sector" className="hidden flex-wrap gap-1.5 sm:flex">
          {sectorOptions.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => setFilter("sector", o.value)}
              aria-pressed={sector === o.value}
              className={cn(
                "rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300",
                sector === o.value ? "bg-ink text-white" : "text-ink-soft hover:bg-canvas",
              )}
            >
              {o.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:p-0">
          <FilterDropdown
            label="Filter by status"
            value={status}
            options={statusOptions}
            onChange={(v) => setFilter("status", v)}
            className="sm:min-w-[8.5rem]"
          />
          <FilterDropdown
            label="Filter by region"
            value={city}
            options={cityOptions}
            onChange={(v) => setFilter("city", v)}
            className="sm:min-w-[9.5rem]"
          />
        </div>
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
      </p>

      <motion.div layout className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && (
        <div className="mt-4 rounded-[var(--radius-card)] bg-white p-10 text-center">
          <p className="font-display text-xl font-bold">No projects match these filters.</p>
          <button type="button" onClick={() => router.replace(pathname, { scroll: false })} className="mt-4 font-semibold text-accent-deep underline underline-offset-4">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

/** Static grid shown while the filterable version loads. */
export function ProjectsGridFallback() {
  return (
    <div className="mt-[5.5rem] grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <ProjectCard key={p.slug} project={p} />
      ))}
    </div>
  );
}
