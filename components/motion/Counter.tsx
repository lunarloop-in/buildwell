"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * Count-up number. The real value is rendered on the server (so search engines and
 * no-JS visitors never see "0"); on the client it counts up once it scrolls into view.
 */
export function Counter({ value, suffix = "", prefix = "", className }: { value: number; suffix?: string; prefix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const started = useRef(false);

  // Before the number is visible, reset it to 0 directly in the DOM (no re-render).
  useEffect(() => {
    if (reduce || !ref.current || started.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (rect.top > window.innerHeight) ref.current.textContent = `${prefix}0${suffix}`;
  }, [prefix, suffix, reduce]);

  useEffect(() => {
    if (!inView || reduce || started.current || !ref.current) return;
    started.current = true;
    const node = ref.current;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = `${prefix}${Math.round(v).toLocaleString("en-IN")}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
