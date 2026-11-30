import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export function SelectedWork() {
  return (
    <section
      id="work"
      data-tone="paper"
      className="tone-paper relative border-t border-line py-[clamp(4.5rem,10vw,9rem)]"
    >
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-meta text-muted">(04) Selected Work</span>
            <h2 className="mt-3 text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[0.98] tracking-tight">
              Selected work{" "}
              <span className="text-meta align-top text-muted">(0{PROJECTS.length})</span>
            </h2>
          </div>

          <Link
            href="/work"
            className="group inline-flex h-11 items-center gap-2 rounded-pill border border-line px-5 text-sm font-medium text-ink transition-colors hover:border-[#e8363c] hover:text-[#e8363c]"
          >
            <span>View all projects</span>
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <article key={project.slug} className="group flex flex-col">
              <Link
                href={`/work/${project.slug}`}
                className="block overflow-hidden rounded-card border border-line bg-black/[0.03]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={project.cover.url}
                    alt={project.cover.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  <span className="text-meta absolute left-4 top-4 rounded-pill bg-[#0a0a0a]/80 px-3 py-1 text-white backdrop-blur-md">
                    {project.number}
                  </span>
                </div>
              </Link>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span>{project.role}</span>
                    <span>·</span>
                    <span>{project.year}</span>
                    <span>·</span>
                    <span>{project.status}</span>
                  </div>
                  <h3 className="mt-1.5 text-2xl font-medium tracking-tight text-ink">
                    <Link
                      href={`/work/${project.slug}`}
                      className="transition-colors group-hover:text-[#e8363c]"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm font-medium text-ink/80">
                    {project.subtitle}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                    {project.tagline}
                  </p>
                </div>

                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`Open ${project.title} case study`}
                  className="grid size-11 shrink-0 place-items-center rounded-pill border border-line text-ink transition-colors duration-300 group-hover:border-[#e8363c] group-hover:bg-[#e8363c] group-hover:text-white"
                >
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.slice(0, 5).map((tech) => (
                  <li
                    key={tech}
                    className="rounded-pill border border-line px-2.5 py-0.5 text-xs text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
