import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { footerNav, offices, site, CONTENT_YEAR } from "@/content/site";

export function Footer() {
  return (
    <footer className="no-print bg-ink pb-28 text-white sm:pb-10">
      <div className="container-bw pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-white/65">
              Commercial, industrial and residential construction across five Indian cities. Built right, handed
              over on time, since {site.founded}.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-white/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {site.hq.line1}, {site.hq.line2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={site.phoneHref} className="tap hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="tap break-all hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-sm font-semibold tracking-[0.14em] text-white/50 uppercase">
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-3 pointer-coarse:space-y-0">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="tap text-white/85 transition-colors hover:text-accent">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-2 border-t border-white/10 pt-8">
          {offices.map((o) => (
            <span key={o.city} className="rounded-full border border-white/12 px-4 py-1.5 text-sm text-white/70">
              {o.city} <span className="text-white/35">· {o.area}</span>
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {CONTENT_YEAR} {site.legalName.replace(/\.$/, "")}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="tap hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="tap hover:text-white">
              Terms
            </Link>
            <Link href="/vendors" className="tap hover:text-white">
              Vendors
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
