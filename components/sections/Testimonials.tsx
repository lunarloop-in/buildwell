"use client";

import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/content/company";
import { cn } from "@/lib/format";

const scorecardMetrics = [
  { label: "Google rating (11 reviews)", value: "4.6 / 5", ratio: 0.92 },
  { label: "Execution reliability", value: "End-to-end", ratio: 0.94 },
];

/** Decimal count-up for the 4.9 rating, mirroring <Counter> SSR-first behaviour. */
function RatingCounter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const started = useRef(false);

  useEffect(() => {
    if (reduce || !ref.current || started.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (rect.top > window.innerHeight) ref.current.textContent = "0.0";
  }, [reduce]);

  useEffect(() => {
    if (!inView || reduce || started.current || !ref.current) return;
    started.current = true;
    const node = ref.current;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = v.toFixed(1);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return <span ref={ref}>{value.toFixed(1)}</span>;
}

/** Client testimonials with an animated rating scorecard and previous/next switcher. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardInView = useInView(cardRef, { once: true, margin: "0px 0px -12% 0px" });
  const t = testimonials[index];
  const go = (dir: number) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
      <div
        ref={cardRef}
        className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-[var(--radius-card)] bg-accent p-6 sm:gap-8 sm:p-10"
      >
        <div className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

        <div className="relative flex items-center justify-between gap-4">
          <Quote className="h-10 w-10 text-ink" aria-hidden="true" />
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1" aria-label="Rated 4.6 out of 5 stars on Google">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={cardInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Star className="h-4 w-4 fill-ink text-ink" aria-hidden="true" />
                </motion.span>
              ))}
            </div>
            <span className="text-[11px] font-semibold tracking-[0.14em] text-ink/70 uppercase">
              Google · 11 reviews
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="flex items-baseline gap-1 font-display font-extrabold">
            <span className="text-6xl leading-none tracking-tight text-ink">
              <RatingCounter value={4.6} />
            </span>
            <span className="text-3xl text-ink/50">/5</span>
          </div>
          <p className="mt-2.5 max-w-[18rem] text-sm leading-relaxed text-ink/80">
            Rated 4.6 stars on Google across 11 reviews, with feedback noting reliable execution.
          </p>
        </div>

        <div className="relative space-y-4 border-t border-ink/15 pt-5">
          {scorecardMetrics.map((metric, i) => (
            <div key={metric.label}>
              <div className="flex items-center justify-between text-xs font-semibold text-ink">
                <span className="text-ink/80">{metric.label}</span>
                <span className="font-display">{metric.value}</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink/15">
                <motion.div
                  className="h-full origin-left rounded-full bg-ink"
                  initial={{ scaleX: 0 }}
                  animate={cardInView ? { scaleX: metric.ratio } : { scaleX: 0 }}
                  transition={{ duration: 1.1, delay: 0.25 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-[var(--radius-card)] bg-white p-6 sm:min-h-[22rem] sm:p-12">
        <AnimatePresence mode="wait">
          <motion.figure
            key={t.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-live="polite"
          >
            <blockquote className="font-display text-xl leading-snug font-semibold sm:text-[1.9rem]">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-ink font-display font-bold text-white">
                {t.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className="text-sm text-muted">
                  {t.role}, {t.company}
                </span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="mt-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5" aria-hidden="true">
              {testimonials.map((x, i) => (
                <span key={x.id} className={cn("h-1.5 rounded-full transition-all duration-500", i === index ? "w-8 bg-ink" : "w-3 bg-line")} />
              ))}
            </div>
            <span className="text-xs font-semibold tracking-wider text-muted tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
