"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

// The very first page load is not animated, so the server-rendered page is visible
// immediately (good for speed and for visitors without JavaScript).
// Every client-side navigation after that fades and rises in.
let isFirstLoad = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const animateIn = !isFirstLoad;

  useEffect(() => {
    isFirstLoad = false;
  }, []);

  return (
    <motion.div
      initial={animateIn ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
