"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export function WorkGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const set = new Set<string>();
    PROJECTS.forEach((p) => p.categories.forEach((c) => set.add(c)));
    return ["All", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(selectedCategory));
  }, [selectedCategory]);

  return (
    <div>
      {/* Category Filters */}
      <div
        role="group"
        aria-label="Filter by category"
        className="mb-12 flex flex-wrap gap-2"
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(cat)}
              className={`h-10 rounded-pill border px-4 text-sm transition-colors duration-300 ${
                active
                  ? "border-transparent bg-[#0a0a0a] text-white"
                  : "border-line bg-transparent text-ink hover:border-ink/40"
              }`}
            >
              <span>{cat}</span>
              {cat === "All" && (
                <span className={`ml-1.5 ${active ? "text-white/60" : "text-muted"}`}>
                  0{PROJECTS.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {filtered.map((project) => (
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
                <h2 className="mt-1.5 text-2xl font-medium tracking-tight text-ink">
                  <Link
                    href={`/work/${project.slug}`}
                    className="transition-colors group-hover:text-[#e8363c]"
                  >
                    {project.title}
                  </Link>
                </h2>
                <p className="mt-1 text-sm font-medium text-ink/80">{project.subtitle}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>
              </div>

              <Link
                href={`/work/${project.slug}`}
                aria-label={`Open ${project.title}`}
                className="grid size-11 shrink-0 place-items-center rounded-pill border border-line text-ink transition-colors duration-300 group-hover:border-[#e8363c] group-hover:bg-[#e8363c] group-hover:text-white"
              >
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            <ul className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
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
  );
}
