import Image from "next/image";
import { Eyebrow } from "@/components/ui/Button";
import { cn } from "@/lib/format";

/** Hero used by inner pages: eyebrow, headline, intro and an optional image panel. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt = "",
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="container-bw pt-24 sm:pt-32">
      <div className={cn("grid gap-4", image && "lg:grid-cols-[1.15fr_1fr]")}>
        <div className="flex flex-col justify-between rounded-[var(--radius-panel)] bg-white p-6 sm:p-10 lg:p-12">
          <div className="animate-rise">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-4 text-[2rem] leading-[1.06] font-extrabold sm:mt-6 sm:text-5xl lg:text-[3.5rem]">{title}</h1>
            {intro && <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:mt-6 sm:text-lg">{intro}</p>}
          </div>
          {children && <div className="mt-7 sm:mt-10">{children}</div>}
        </div>
        {image && (
          <div className="relative min-h-[15rem] overflow-hidden rounded-[var(--radius-panel)] bg-sand sm:min-h-[24rem]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              loading="eager"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="animate-slow-zoom object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}
