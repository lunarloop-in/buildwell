"use client";

import { animate, motion, useReducedMotion } from "framer-motion";
import { Building2, Clock, Home, Info, Layers } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { baseRates, cityFactors, estimate, formatRupees, specLevels, type SpecLevel } from "@/lib/estimator";
import type { SectorSlug } from "@/content/sectors";
import { cn, formatNumber } from "@/lib/format";

const sectorCards: { id: SectorSlug; label: string; icon: typeof Building2 }[] = [
  { id: "residential", label: "Residential", icon: Home },
  { id: "commercial", label: "Commercial", icon: Building2 },
  { id: "interiors", label: "Interiors & Finishing", icon: Layers },
];

const MIN_AREA = 500;
const MAX_AREA = 30000;

export function EstimatorFromParams() {
  const params = useSearchParams();
  const s = params.get("sector");
  return <Estimator initialSector={s === "commercial" || s === "interiors" ? s : "residential"} />;
}

export function EstimatorSkeleton() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]" aria-hidden="true">
      <div className="h-[34rem] animate-pulse rounded-[var(--radius-card)] bg-white p-6 sm:p-10" />
      <div className="h-[26rem] animate-pulse rounded-[var(--radius-card)] bg-ink/90 p-6 sm:p-10" />
    </div>
  );
}

export function Estimator({ initialSector = "residential" }: { initialSector?: SectorSlug }) {
  const [sector, setSector] = useState<SectorSlug>(initialSector);
  const [type, setType] = useState(baseRates[initialSector].types[0]);
  const [area, setArea] = useState(2500);
  const [spec, setSpec] = useState<SpecLevel>("premium");
  const [city, setCity] = useState("Dibrugarh");
  const ids = { type: useId(), area: useId(), areaNum: useId(), city: useId() };

  const result = estimate({ sector, areaSqft: area, spec, city });
  const bookingHref = `/book-a-visit?${new URLSearchParams({
    sector,
    type,
    area: String(area),
    city,
    budget: result.budgetBand,
  })}`;

  const chooseSector = (s: SectorSlug) => {
    setSector(s);
    setType(baseRates[s].types[0]);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
      {/* INPUTS */}
      <div className="space-y-8 rounded-[var(--radius-card)] bg-white p-6 sm:p-10">
        <fieldset>
          <legend className="text-sm font-semibold">1. What are you building?</legend>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
            {sectorCards.map((c) => (
              <label key={c.id} className="cursor-pointer">
                <input type="radio" name="est-sector" value={c.id} checked={sector === c.id} onChange={() => chooseSector(c.id)} className="peer sr-only" />
                <span className="flex h-full min-h-14 flex-row items-center justify-start gap-3 rounded-2xl border border-line px-4 py-3.5 text-left text-sm font-semibold transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-3 peer-focus-visible:ring-accent/40 hover:border-ink sm:flex-col sm:justify-center sm:gap-2 sm:p-5 sm:text-center">
                  <c.icon className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" aria-hidden="true" />
                  <span>{c.label}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor={ids.type} className="text-sm font-semibold">
              2. Building type
            </label>
            <select id={ids.type} value={type} onChange={(e) => setType(e.target.value)} className="field">
              {baseRates[sector].types.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
            <div className="flex flex-col gap-2">
            <label htmlFor={ids.city} className="text-sm font-semibold">
              3. Location / state
            </label>
            <select id={ids.city} value={city} onChange={(e) => setCity(e.target.value)} className="field">
              {Object.keys(cityFactors).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label htmlFor={ids.area} className="text-sm font-semibold">
              4. Built-up area
            </label>
            <div className="flex items-center gap-2">
              <label htmlFor={ids.areaNum} className="sr-only">
                Built-up area in square feet
              </label>
              <input
                id={ids.areaNum}
                type="number"
                inputMode="numeric"
                min={MIN_AREA}
                max={MAX_AREA}
                step={250}
                value={area}
                onChange={(e) => setArea(Math.min(MAX_AREA, Math.max(0, Number(e.target.value) || 0)))}
                onBlur={() => setArea((a) => Math.max(MIN_AREA, a))}
                className="field w-28 py-2 text-right font-semibold sm:w-36"
              />
              <span className="text-sm whitespace-nowrap text-muted">sq ft</span>
            </div>
          </div>
          <input
            id={ids.area}
            type="range"
            min={MIN_AREA}
            max={MAX_AREA}
            step={250}
            value={area}
            onChange={(e) => setArea(Number(e.target.value))}
            aria-valuetext={`${formatNumber(area)} square feet`}
            className="mt-5 w-full accent-[var(--color-accent)] pointer-coarse:h-11"
          />
          <div className="mt-1 flex justify-between text-xs text-muted">
            <span>500</span>
            <span>30,000 sq ft</span>
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold">5. Specification</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-3 sm:gap-3">
            {specLevels.map((s) => (
              <label key={s.id} className="cursor-pointer">
                <input type="radio" name="est-spec" value={s.id} checked={spec === s.id} onChange={() => setSpec(s.id)} className="peer sr-only" />
                <span className="block h-full rounded-2xl border border-line p-4 transition-colors peer-checked:border-ink peer-checked:bg-canvas peer-checked:ring-1 peer-checked:ring-ink peer-focus-visible:ring-3 peer-focus-visible:ring-accent/40 hover:border-ink">
                  <span className="block font-semibold">{s.label}</span>
                  <span className="mt-1 block text-xs text-muted">{s.note}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* RESULT */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-ink p-6 text-white sm:p-10">
          <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
          <div className="relative" aria-live="polite">
            <p className="text-sm font-semibold tracking-[0.14em] text-white/60 uppercase">Indicative cost</p>
            <p className="mt-3 font-display text-3xl leading-tight font-extrabold sm:text-5xl">
              <Rupees value={result.totalMin} />
              <span className="text-white/40"> – </span>
              <br className="sm:hidden" />
              <Rupees value={result.totalMax} />
            </p>
            <p className="mt-2 text-white/60">
              ₹{formatNumber(result.rateMin)} to ₹{formatNumber(result.rateMax)} per sq ft
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
              <div className="rounded-2xl bg-white/8 p-4">
                <Clock className="h-5 w-5 text-accent" aria-hidden="true" />
                <p className="mt-3 font-display text-xl font-bold whitespace-nowrap sm:text-2xl">~{result.months} months</p>
                <p className="text-xs text-white/60">Construction timeline</p>
              </div>
              <div className="rounded-2xl bg-white/8 p-4">
                <span className="font-display text-lg font-bold text-accent">₹</span>
                <p className="mt-2 font-display text-xl font-bold whitespace-nowrap sm:text-2xl">{result.budgetBand}</p>
                <p className="text-xs text-white/60">Budget band</p>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <ButtonLink href={bookingHref} size="lg" className="w-full justify-between">
                Request consultation with details
              </ButtonLink>
              <ButtonLink href={`${bookingHref}&tab=quote`} variant="light" className="w-full justify-between">
                Request a costed quote
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-start gap-2.5 px-2 text-xs leading-relaxed text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            Indicative planning range only. Excludes land, statutory fees, taxes and site-specific foundation
            conditions. Consult our Dibrugarh team for a project-specific estimate. See our{" "}
            <a href="/terms#estimator" className="tap font-semibold text-ink underline underline-offset-4 hover:text-accent-deep">
              terms
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

/** Animates between rupee values whenever the estimate changes. */
function Rupees({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = formatRupees(value);
      prev.current = value;
      return;
    }
    const controls = animate(prev.current, value, {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (el.textContent = formatRupees(v)),
    });
    prev.current = value;
    return () => controls.stop();
  }, [value, reduce]);

  return (
    <motion.span ref={ref} className={cn("tabular-nums")}>
      {formatRupees(value)}
    </motion.span>
  );
}
