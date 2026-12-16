import { cn } from "@/lib/format";

/** Griha mark: crisp architectural gable and twin columns in charcoal and sage. */
export function LogoMark({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const base = tone === "dark" ? "#121414" : "#ffffff";
  const stroke = tone === "dark" ? "#ffffff" : "#121414";
  const accent = tone === "dark" ? "#c9cfb3" : "#4f5a3c";
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("h-9 w-9 shrink-0", className)}>
      <rect width="40" height="40" rx="11" fill={base} />
      <path
        d="M9.5 19.5L20 10L30.5 19.5"
        fill="none"
        stroke={accent}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="12.5" y="21" width="5" height="9.5" rx="1.2" fill={stroke} />
      <rect x="22.5" y="21" width="5" height="9.5" rx="1.2" fill={stroke} />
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
        griha
      </span>
    </span>
  );
}
