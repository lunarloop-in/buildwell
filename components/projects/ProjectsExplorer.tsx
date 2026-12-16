"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { projects } from "@/content/projects";
import { cn } from "@/lib/format";

const sectorOptions = [
  { value: "all", label: "All projects" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "interiors", label: "Interiors & 3D" },
];
const statusOptions = [
  { value: "all", label: "Any status" },
  { value: "Completed", label: "Completed" },
  { value: "Ongoing", label: "Ongoing" },
];
const cityOptions = ["all", ...Array.from(new Set(projects.map((p) => p.city)))];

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
      <div className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-white p-3 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by sector" className="flex flex-wrap gap-1.5">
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
        <div className="grid grid-cols-2 gap-2 px-1 pb-1 sm:flex sm:flex-wrap lg:p-0">
          <label className="sr-only" htmlFor="filter-status">
            Status
          </label>
          <select
            id="filter-status"
            value={status}
            onChange={(e) => setFilter("status", e.target.value)}
            className="field w-full rounded-full py-2.5 text-sm sm:w-auto"
          >
            {statusOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <label className="sr-only" htmlFor="filter-city">
            City
          </label>
          <select
            id="filter-city"
            value={city}
            onChange={(e) => setFilter("city", e.target.value)}
            className="field w-full rounded-full py-2.5 text-sm sm:w-auto"
          >
            {cityOptions.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "All regions" : c}
              </option>
            ))}
          </select>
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
