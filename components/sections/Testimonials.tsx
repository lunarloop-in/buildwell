"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useState } from "react";
import { testimonials } from "@/content/company";
import { cn } from "@/lib/format";

/** Client testimonials with a simple previous/next switcher. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];
  const go = (dir: number) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
      <div className="flex flex-col justify-between rounded-[var(--radius-card)] bg-accent p-8 sm:p-10">
        <Quote className="h-12 w-12" aria-hidden="true" />
        <div>
          <p className="font-display text-6xl font-extrabold">4.9/5</p>
          <p className="mt-2 max-w-[16rem] text-ink/80">Average client rating across our last 50 handovers.</p>
        </div>
      </div>
      <div className="flex min-h-[22rem] flex-col justify-between rounded-[var(--radius-card)] bg-white p-8 sm:p-12">
        <AnimatePresence mode="wait">
          <motion.figure
            key={t.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-live="polite"
          >
            <blockquote className="font-display text-2xl leading-snug font-semibold sm:text-[1.9rem]">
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
          <div className="flex gap-1.5" aria-hidden="true">
            {testimonials.map((x, i) => (
              <span key={x.id} className={cn("h-1.5 rounded-full transition-all duration-500", i === index ? "w-8 bg-ink" : "w-3 bg-line")} />
            ))}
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
