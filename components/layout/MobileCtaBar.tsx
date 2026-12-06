"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { site } from "@/content/site";

/** Sticky bottom bar on phones, so the main action is always one tap away. */
export function MobileCtaBar() {
  const pathname = usePathname();
  if (pathname === "/book-a-visit" || pathname.startsWith("/admin")) return null;

  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-40 p-3 sm:hidden">
      <div className="flex items-center gap-2 rounded-full border border-ink/10 bg-white/95 p-1.5 shadow-[0_18px_50px_-18px_rgba(21,24,28,0.5)] backdrop-blur">
        <a
          href={site.phoneHref}
          aria-label={`Call ${site.phone}`}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-canvas text-ink"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
        <Link
          href="/book-a-visit"
          className="flex h-12 flex-1 items-center justify-center rounded-full bg-accent font-semibold text-ink"
        >
          Book a site visit
        </Link>
      </div>
    </div>
  );
}
