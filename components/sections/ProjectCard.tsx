import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/format";

export function ProjectCard({ project, className, large = false }: { project: Project; className?: string; large?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group block overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:border-ink/25 hover:shadow-[0_20px_50px_-30px_rgba(38,38,38,0.2)]",
        className,
      )}
    >
      <div className={cn("relative overflow-hidden bg-sand", large ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/3]")}>
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold capitalize text-ink shadow-xs backdrop-blur">
            {project.sector === "interiors" ? "Interiors & Finishing" : project.sector}
          </span>
        </div>
        <span className="absolute right-4 bottom-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-accent text-white opacity-0 shadow-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      <div className="p-6 sm:p-7">
        <p className="text-xs font-semibold tracking-[0.08em] text-accent-deep uppercase">{project.type}</p>
        <h3 className="mt-2 font-display text-xl font-bold text-ink">{project.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{project.summary}</p>
        <p className="mt-4 text-xs font-medium text-ink-soft">
          {project.scope.slice(0, 3).join(" · ")}
        </p>
        <div className="mt-5 flex items-center gap-1.5 border-t border-line pt-4 text-xs font-medium text-ink-soft">
          <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>{project.location}</span>
        </div>
      </div>
    </Link>
  );
}
