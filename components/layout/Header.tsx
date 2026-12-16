"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useLayoutEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { mainNav, site } from "@/content/site";
import { cn } from "@/lib/format";

const mobileNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Residential", href: "/services/residential", sub: true },
  { label: "Commercial", href: "/services/commercial", sub: true },
  { label: "Interiors & 3D", href: "/services/interiors", sub: true },
  { label: "Projects", href: "/projects" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

/** Desktop nav link: plain text; the current page is shown in the accent colour with a short underline. */
function navLinkClass(active: boolean) {
  return cn(
    "relative flex items-center gap-1 px-2 py-2 text-[0.95rem] font-medium transition-colors",
    "after:absolute after:inset-x-2 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-accent-deep after:transition-transform after:duration-300",
    active ? "text-accent-deep after:scale-x-100" : "text-ink-soft after:scale-x-0 hover:text-ink",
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

  // Close the mobile menu if this subtree is hidden (Cache Components keeps routes mounted).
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
          ? "border-ink/8 bg-white/95 shadow-[0_10px_40px_-24px_rgba(21,24,28,0.3)] backdrop-blur-xl"
          : "border-transparent bg-white",
      )}
    >
      <div className="container-bw">
        <div className="flex h-[76px] items-center justify-between gap-6">
          <Link href="/" aria-label="Griha Design and Construction home" onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-2 xl:gap-4">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                if (item.children) {
                  return (
                    <li key={item.href} className="group relative">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={navLinkClass(active)}
                      >
                        {item.label}
                        <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" aria-hidden="true" />
                      </Link>
                      <div className="invisible absolute top-full left-0 pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                        <ul className="w-56 rounded-3xl border border-ink/8 bg-white p-2 shadow-[0_24px_60px_-24px_rgba(21,24,28,0.35)]">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                aria-current={pathname === child.href ? "page" : undefined}
                                className={cn(
                                  "block rounded-2xl px-4 py-2.5 text-sm transition-colors",
                                  pathname === child.href ? "bg-accent-soft font-semibold text-ink" : "text-ink-soft hover:bg-canvas",
                                )}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  );
                }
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

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 px-3 text-sm font-medium text-ink-soft xl:flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phone}
            </a>
            <Link
              href="/book-a-visit"
              className="group hidden items-center gap-1.5 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-hover sm:inline-flex"
            >
              Visit / Consult
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-lg bg-ink text-white lg:hidden"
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
              className="max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-[2rem] border border-ink/8 bg-white p-3 shadow-[0_30px_80px_-30px_rgba(21,24,28,0.45)]"
            >
              <ul className="flex flex-col">
                {mobileNav.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-2xl px-4 font-display font-semibold",
                          item.sub ? "ml-4 py-2.5 text-base" : "py-3.5 text-lg",
                          active ? "bg-ink text-white" : "text-ink hover:bg-canvas",
                        )}
                      >
                        {item.label}
                        {active && <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 grid gap-2 border-t border-ink/8 pt-4">
                <ButtonLink href="/book-a-visit" size="lg" className="justify-between">
                  Onsite consultation
                </ButtonLink>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={site.phoneHref}
                    className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-canvas px-3 py-2.5 text-sm font-semibold text-ink hover:bg-sand"
                  >
                    <Phone className="h-4 w-4 text-accent-deep" aria-hidden="true" /> Call
                  </a>
                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent-soft px-3 py-2.5 text-sm font-semibold text-accent-deep hover:bg-accent"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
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
