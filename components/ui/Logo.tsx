import { cn } from "@/lib/format";

/** Buildwell mark: three rising columns, the tallest in the accent colour (sage on dark, moss on light). */
export function LogoMark({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const base = tone === "dark" ? "#121414" : "#ffffff";
  const bars = tone === "dark" ? "#ffffff" : "#121414";
  const lead = tone === "dark" ? "#c9cfb3" : "#4f5a3c";
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("h-9 w-9 shrink-0", className)}>
      <rect width="40" height="40" rx="11" fill={base} />
      <rect x="9" y="21" width="5.5" height="10" rx="1.6" fill={bars} />
      <rect x="17.25" y="15" width="5.5" height="16" rx="1.6" fill={bars} />
      <rect x="25.5" y="9" width="5.5" height="22" rx="1.6" fill={lead} />
    </svg>
  );
}

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark tone={tone} />
      <span
        className={cn(
          "font-display text-[1.35rem] font-extrabold tracking-tight",
          tone === "dark" ? "text-ink" : "text-white",
        )}
      >
        buildwell
      </span>
    </span>
  );
}
