import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Button";
import { cn } from "@/lib/format";

type Crumb = { label: string; href?: string };

/** Hero used by every inner page: breadcrumb, headline, intro and an optional image panel. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt = "",
  crumbs = [],
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section className="container-bw pt-24 sm:pt-32">
      <div className={cn("grid gap-4", image && "lg:grid-cols-[1.15fr_1fr]")}>
        <div className="flex flex-col justify-between rounded-[var(--radius-panel)] bg-white p-6 sm:p-10 lg:p-12">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
                <li>
                  <Link href="/" className="tap hover:text-ink">
                    Home
                  </Link>
                </li>
                {crumbs.map((c) => (
                  <li key={c.label} className="flex items-center gap-1.5">
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    {c.href ? (
                      <Link href={c.href} className="tap hover:text-ink">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-ink">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <div className="animate-rise mt-6 sm:mt-10 lg:mt-16">
              <Eyebrow>{eyebrow}</Eyebrow>
              <h1 className="mt-4 text-[2.1rem] leading-[1.04] font-extrabold sm:mt-6 sm:text-6xl lg:text-[4.2rem]">{title}</h1>
              {intro && <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:mt-6 sm:text-lg">{intro}</p>}
            </div>
          </div>
          {children && <div className="mt-7 sm:mt-10">{children}</div>}
        </div>
        {image && (
          <div className="relative min-h-[15rem] overflow-hidden rounded-[var(--radius-panel)] bg-sand sm:min-h-[24rem]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              preload
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="animate-slow-zoom object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}
