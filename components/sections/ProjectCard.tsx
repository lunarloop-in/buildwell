import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/content/projects";
import { formatSqft, cn } from "@/lib/format";

export function ProjectCard({ project, className, large = false }: { project: Project; className?: string; large?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn("group block overflow-hidden rounded-[var(--radius-card)] bg-white", className)}
    >
      <div className={cn("relative overflow-hidden", large ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/3]")}>
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.06]"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold capitalize backdrop-blur">
            {project.sector}
          </span>
          <span
            className={cn(
              "rounded-full px-3 py-1 text-xs font-semibold backdrop-blur",
              project.status === "Ongoing" ? "bg-accent text-ink" : "bg-ink/80 text-white",
            )}
          >
            {project.status === "Ongoing" ? `Ongoing · ${project.progress}%` : `Completed ${project.year}`}
          </span>
        </div>
        <span className="absolute right-4 bottom-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-accent text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold">{project.name}</h3>
        <p className="mt-1.5 text-sm text-muted">{project.type}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-4 text-sm text-ink-soft">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-accent-deep" aria-hidden="true" />
            {project.location}
          </span>
          <span>{formatSqft(project.areaSqft)}</span>
        </div>
      </div>
    </Link>
  );
}
