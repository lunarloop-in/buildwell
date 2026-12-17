import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/format";

type Variant = "accent" | "dark" | "light" | "outline";

const styles: Record<Variant, string> = {
  accent: "bg-accent text-white hover:bg-accent-hover",
  dark: "bg-ink text-white hover:bg-ink-soft",
  light: "bg-white text-ink hover:bg-sand",
  outline: "border border-ink/15 bg-transparent text-ink hover:border-accent hover:bg-accent-soft hover:text-accent-deep",
};

const arrowStyles: Record<Variant, string> = {
  accent: "bg-white text-ink",
  dark: "bg-accent text-white",
  light: "bg-accent text-white",
  outline: "bg-ink text-white group-hover:bg-accent",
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
        "group inline-flex items-center gap-3.5 rounded-full font-semibold transition-colors duration-300",
        size === "lg" ? "py-3 pr-3 pl-8 text-lg" : "py-2.5 pr-2.5 pl-7 text-base",
        !arrow && (size === "lg" ? "pr-8" : "pr-7"),
        styles[variant],
        className,
      )}
    >
      <span className={cn(!arrow && (size === "lg" ? "py-1.5" : "py-1"))}>{children}</span>
      {arrow && (
        <span
          className={cn(
            "grid place-items-center rounded-full transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:rotate-45",
            size === "lg" ? "h-12 w-12" : "h-10 w-10",
            arrowStyles[variant],
          )}
        >
          <ArrowUpRight className={cn(size === "lg" ? "h-5 w-5" : "h-4 w-4")} aria-hidden="true" />
        </span>
      )}
    </Link>
  );
}

export function Eyebrow({ children, tone = "dark", className }: { children: React.ReactNode; tone?: "dark" | "light"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block text-xs font-semibold tracking-[0.16em] uppercase",
        tone === "dark" ? "text-accent-deep" : "text-accent",
        className,
      )}
    >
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
