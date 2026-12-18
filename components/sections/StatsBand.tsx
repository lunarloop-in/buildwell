"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { BadgeCheck, CalendarDays, Layers, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/format";

const credentials = [
  {
    index: "01",
    label: "Established",
    value: site.established,
    note: "Commencement of business",
    icon: CalendarDays,
  },
  {
    index: "02",
    label: "Location",
    value: "Dibrugarh, Assam",
    note: "Shop 3, ASTC Bus Stand, Chowkidingee",
    icon: MapPin,
  },
  {
    index: "03",
    label: "Udyam Registration",
    value: site.udyam,
    note: "Micro Enterprise · Services",
    icon: BadgeCheck,
  },
  {
    index: "04",
    label: "Core Scope",
    value: "7 Service Areas",
    note: "12 registered NIC activities",
    icon: Layers,
  },
];

/** Four standalone animated architectural credential cards with gliding Framer Motion highlight. */
export function StatsBand() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="container-bw py-6" aria-label="Griha Design and Construction verified profile">
      <LayoutGroup id="practice-credentials">
        <motion.dl
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some", margin: "120px 0px 120px 0px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
          onMouseLeave={() => setActive(null)}
        >
          {credentials.map((item, i) => {
            const isActive = active === i;
            return (
              <motion.div
                key={item.label}
                variants={{
                  hidden: { opacity: 0.9, y: 20, scale: 0.95 },
                  show: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { type: "spring", stiffness: 260, damping: 22 },
                  },
                }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive((prev) => (prev === i ? null : i))}
                className={cn(
                  "group relative flex cursor-default flex-col justify-between overflow-hidden rounded-3xl border bg-white p-6 transition-colors duration-300 sm:p-7",
                  isActive
                    ? "border-accent/40 shadow-[0_22px_48px_-28px_rgba(249,87,0,0.28)]"
                    : "border-line shadow-[0_14px_34px_-28px_rgba(38,38,38,0.18)]",
                )}
              >
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      layoutId="stats-card-highlight"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.16 } }}
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent-soft/65 via-white to-white shadow-[inset_0_3px_0_0_var(--color-accent)]"
                      aria-hidden="true"
                    />
                  )}
                </AnimatePresence>

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <dt className="text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
                    <span className="mr-1.5 font-display text-accent-deep">{item.index}</span>
                    {item.label}
                  </dt>
                  <span
                    className={cn(
                      "grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-all duration-300",
                      isActive
                        ? "scale-105 bg-accent text-white shadow-sm"
                        : "bg-accent-soft text-accent-deep",
                    )}
                  >
                    <item.icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                </div>

                <div className="relative z-10 mt-8">
                  <dd className="font-display text-lg font-bold tracking-tight whitespace-nowrap text-ink sm:text-xl xl:text-[1.22rem]">
                    {item.value}
                  </dd>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">{item.note}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.dl>
      </LayoutGroup>
    </section>
  );
}
