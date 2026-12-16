import Link from "next/link";
import { Car, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { footerNav, offices, site, CONTENT_YEAR } from "@/content/site";

export function Footer() {
  return (
    <footer className="no-print bg-ink pb-10 text-white">
      <div className="container-bw pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-white/65">
              Full-service architecture, 3D visualization, interior design and construction firm in Dibrugarh, Assam,
              serving projects across Assam, Arunachal Pradesh and Nagaland.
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
                <span className="text-white/30">·</span>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap inline-flex items-center gap-1.5 text-accent hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> WhatsApp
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
              <li className="flex gap-3 text-white/65">
                <Car className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{site.parking} · Walk-in or phone/WhatsApp consultations</span>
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

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-white/10 pt-8 lg:grid-cols-4 lg:gap-6">
          {offices.map((o) => (
            <div key={o.city} className="border-l border-accent/40 pl-3.5">
              <p className="font-display text-sm font-semibold text-white">{o.city}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/55">{o.area}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {CONTENT_YEAR} {site.legalName}. ASTC Bus Stand, Chowkidingee, Dibrugarh.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="tap hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="tap hover:text-white">
              Terms
            </Link>
            <Link href="/brochure" className="tap hover:text-white">
              Studio Profile
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
