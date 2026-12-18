"use client";

import { usePathname } from "next/navigation";

/** Applies a smooth pop-up entrance animation on initial visit, browser refresh, and route navigation. */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="animate-popup">
      {children}
    </div>
  );
}
