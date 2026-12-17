"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useLayoutEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { mainNav, site } from "@/content/site";
import { cn } from "@/lib/format";

/** Desktop nav link: active item highlighted in brand orange with an accent underline. */
function navLinkClass(active: boolean) {
  return cn(
    "relative flex items-center gap-1 px-2 py-2 text-[0.95rem] font-medium transition-colors",
    "after:absolute after:inset-x-2 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-accent after:transition-transform after:duration-300",
    active ? "font-semibold text-accent-deep after:scale-x-100" : "text-ink-soft after:scale-x-0 hover:text-accent-deep",
  );
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  // The menu remembers which page it was opened on, so it closes itself after navigation.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const setOpen = (value: boolean | ((v: boolean) => boolean)) =>
    setOpenFor(() => ((typeof value === "function" ? value(open) : value) ? pathname : null));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu if this subtree is hidden.
  useLayoutEffect(() => () => setOpenFor(null), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenFor(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "no-print fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-500",
        scrolled || open
          ? "border-ink/10 bg-white/95 shadow-[0_10px_40px_-24px_rgba(38,38,38,0.28)] backdrop-blur-xl"
          : "border-line/70 bg-white",
      )}
    >
      <div className="container-bw">
        <div className="flex h-[76px] items-center justify-between gap-4">
          <Link href="/" aria-label="Griha Design & Construction home" onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-2 xl:gap-5">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={navLinkClass(active)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 px-2.5 text-sm font-semibold text-ink-soft transition-colors hover:text-accent-deep xl:flex"
            >
              <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
              {site.phone}
            </a>
            <Link
              href="/contact"
              className="group hidden items-center gap-2 rounded-xl bg-accent px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-accent-hover sm:inline-flex"
            >
              Enquire Now
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-white lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="container-bw pb-4 lg:hidden"
          >
            <nav
              aria-label="Mobile"
              className="max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-[2rem] border border-ink/10 bg-white p-3 shadow-[0_30px_80px_-30px_rgba(38,38,38,0.45)]"
            >
              <ul className="flex flex-col">
                {mainNav.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-lg font-semibold",
                          active ? "bg-ink text-white" : "text-ink hover:bg-canvas",
                        )}
                      >
                        {item.label}
                        {active && <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 grid gap-2 border-t border-ink/10 pt-4">
                <ButtonLink href="/contact" size="lg" className="justify-between">
                  Start an enquiry
                </ButtonLink>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={site.phoneHref}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-canvas px-4 py-3 text-base font-semibold text-ink hover:bg-sand"
                  >
                    <Phone className="h-4 w-4 text-accent-deep" aria-hidden="true" /> {site.phone}
                  </a>
                  <a
                    href={site.emailHref}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent-soft px-4 py-3 text-base font-semibold text-accent-deep hover:bg-accent hover:text-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" /> Email us
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
