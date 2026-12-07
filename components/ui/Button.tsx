import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/format";

type Variant = "accent" | "dark" | "light" | "outline";

const styles: Record<Variant, string> = {
  accent: "bg-accent text-ink hover:bg-accent-hover",
  dark: "bg-ink text-white hover:bg-ink-soft",
  light: "bg-white text-ink hover:bg-sand",
  outline: "border border-ink/15 bg-transparent text-ink hover:border-ink hover:bg-white",
};

const arrowStyles: Record<Variant, string> = {
  accent: "bg-ink text-white",
  dark: "bg-accent text-ink",
  light: "bg-ink text-white",
  outline: "bg-ink text-white",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  size?: "md" | "lg";
};

/** Pill-shaped link button with an optional arrow badge that nudges on hover. */
export function ButtonLink({ href, children, variant = "accent", className, arrow = true, size = "md" }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 rounded-full font-semibold transition-colors duration-300",
        size === "lg" ? "py-2 pr-2 pl-6 text-base" : "py-1.5 pr-1.5 pl-5 text-sm",
        !arrow && (size === "lg" ? "pr-6" : "pr-5"),
        styles[variant],
        className,
      )}
    >
      <span className={cn(!arrow && (size === "lg" ? "py-2" : "py-1.5"))}>{children}</span>
      {arrow && (
        <span
          className={cn(
            "grid place-items-center rounded-full transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:rotate-45",
            size === "lg" ? "h-10 w-10" : "h-8 w-8",
            arrowStyles[variant],
          )}
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      )}
    </Link>
  );
}

export function Eyebrow({ children, tone = "dark", className }: { children: React.ReactNode; tone?: "dark" | "light"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase",
        tone === "dark" ? "border-ink/12 bg-white/70 text-ink" : "border-white/20 bg-white/5 text-white",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "dark",
  align = "left",
  className,
  action,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
  action?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <h2
          className={cn(
            "mt-5 text-[2rem] leading-[1.08] font-bold sm:text-[2.6rem] lg:text-[3.1rem]",
            tone === "light" && "text-white",
          )}
        >
          {title}
        </h2>
        {intro && (
          <p className={cn("mt-5 max-w-2xl text-lg leading-relaxed", tone === "light" ? "text-white/70" : "text-muted", align === "center" && "mx-auto")}>
            {intro}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
