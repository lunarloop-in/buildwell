import Link from "next/link";
import { BadgeCheck, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { CONTENT_YEAR, footerNav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="no-print bg-ink pb-10 text-white">
      <div className="container-bw pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/70">
              A Dibrugarh-based architecture, interior design and construction practice.
            </p>
            <ul className="mt-7 space-y-3 text-sm text-white/85">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{site.hq.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={site.phoneHref} className="tap font-medium hover:text-accent">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={site.emailHref} className="tap break-all font-medium hover:text-accent">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/75">
                <BadgeCheck className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>Udyam Reg: {site.udyam}</span>
              </li>
            </ul>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-sm font-semibold tracking-[0.14em] text-white/55 uppercase">
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-2.5 pointer-coarse:space-y-0">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="tap text-sm text-white/85 transition-colors hover:text-accent">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-l-2 border-accent pl-3.5">
            <p className="font-display text-sm font-semibold text-white">Enterprise Name</p>
            <p className="mt-1 text-xs text-white/60">{site.legalName}</p>
          </div>
          <div className="border-l-2 border-accent pl-3.5">
            <p className="font-display text-sm font-semibold text-white">Established</p>
            <p className="mt-1 text-xs text-white/60">{site.established}</p>
          </div>
          <div className="border-l-2 border-accent pl-3.5">
            <p className="font-display text-sm font-semibold text-white">Udyam Number</p>
            <p className="mt-1 text-xs text-white/60">{site.udyam}</p>
          </div>
          <div className="border-l-2 border-accent pl-3.5">
            <p className="font-display text-sm font-semibold text-white">Enterprise Category</p>
            <p className="mt-1 text-xs text-white/60">
              {site.registration.enterpriseCategory} ({site.registration.classificationYear}) · {site.registration.majorActivity}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {CONTENT_YEAR} {site.legalName} · Dibrugarh, Assam
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="tap hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="tap hover:text-white">
              Terms
            </Link>
            <Link href="/brochure" className="tap hover:text-white">
              Company Profile
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
