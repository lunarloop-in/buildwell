import Image from "next/image";
import { cn } from "@/lib/format";

/** Griha Design & Construction logo mark using the official circular brand artwork on a crisp light surface. */
export function LogoMark({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span
      className={cn(
        "relative inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5",
        tone === "dark" ? "ring-1 ring-ink/10" : "shadow-sm ring-1 ring-white/20",
        className,
      )}
    >
      <Image
        src="/images/griha-logo.png"
        alt="Griha Design & Construction logo"
        width={88}
        height={88}
        className="h-full w-full object-contain"
        priority
      />
    </span>
  );
}

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark tone={tone} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.15rem] font-extrabold tracking-tight sm:text-[1.25rem]",
            tone === "dark" ? "text-ink" : "text-white",
          )}
        >
          Griha
        </span>
        <span
          className={cn(
            "mt-0.5 text-[0.65rem] font-semibold tracking-[0.14em] uppercase",
            tone === "dark" ? "text-muted" : "text-white/70",
          )}
        >
          Design &amp; Construction
        </span>
      </span>
    </span>
  );
}
