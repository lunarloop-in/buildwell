"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { cn } from "@/lib/format";

export type ProcessStep = {
  title: string;
  text: string;
  duration: string;
};

/**
 * Eight-step process grid with staggered scroll reveal and a sliding
 * Framer Motion highlight surface that glides between steps on hover.
 */
export function ProcessStepsGrid({ steps }: { steps: readonly ProcessStep[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <LayoutGroup id="process-steps">
      <motion.div
        className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
        onMouseLeave={() => setActive(null)}
      >
        {steps.map((step, i) => {
          const isActive = active === i;
          return (
            <motion.div
              key={step.title}
              variants={{
                hidden: { opacity: 0, y: 28 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive((prev) => (prev === i ? null : i))}
              className={cn("relative bg-canvas p-7", isActive ? "z-10" : "z-0")}
            >
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    layoutId="process-step-highlight"
                    exit={{ opacity: 0, transition: { duration: 0.16 } }}
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="pointer-events-none absolute inset-0 z-0 bg-white shadow-[inset_0_3px_0_0_var(--color-accent-deep)]"
                    aria-hidden="true"
                  />
                )}
              </AnimatePresence>

              <div
                className={cn(
                  "relative z-10 transition-transform duration-300 ease-[var(--ease-out-soft)]",
                  isActive && "-translate-y-0.5",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-accent-deep">
                    Step {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={cn("text-xs transition-colors duration-300", isActive ? "font-medium text-ink" : "text-muted")}>
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </LayoutGroup>
  );
}
