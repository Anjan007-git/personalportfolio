"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export function CraftSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="craft"
      data-tone="paper"
      className="tone-paper relative overflow-hidden border-t border-line py-[clamp(4.5rem,10vw,9rem)]"
    >
      <div className="wrap">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-meta text-muted">(Craft)</span>
          <h2 className="mt-4 text-[clamp(2.5rem,6.5vw,5.75rem)] font-medium leading-[0.95] tracking-tight text-ink">
            I use AI, but
            <br />
            I don&apos;t ship{" "}
            <span className="accent-serif text-[#e8363c]">slop.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[46ch] text-base leading-relaxed text-muted">
            The models make me faster. The decisions stay mine: every layout, every API contract, and every line is read, questioned, and refined until it earns its place.
          </p>
        </div>

        {/* Interactive Gallery Tabs + Preview */}
        <div className="mt-12">
          <div className="mb-6 flex flex-wrap justify-center gap-2">
            {PROJECTS.map((project, idx) => (
              <button
                key={project.slug}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-pill border px-4 py-2 text-xs font-medium transition-colors ${
                  idx === activeIndex
                    ? "border-transparent bg-[#0a0a0a] text-white"
                    : "border-line bg-transparent text-ink hover:border-ink/40"
                }`}
              >
                {project.number} · {project.title}
              </button>
            ))}
          </div>

          <div className="grid items-center gap-8 rounded-card border border-line bg-black/[0.02] p-5 sm:p-8 lg:grid-cols-12">
            <div className="overflow-hidden rounded-tile border border-line bg-white lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={activeProject.cover.url}
                  alt={activeProject.cover.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <span className="text-meta text-[#e8363c]">
                {activeProject.number} · {activeProject.subtitle}
              </span>
              <h3 className="text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                {activeProject.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {activeProject.summary}
              </p>
              <div className="border-t border-line pt-4">
                <p className="text-meta mb-2 text-muted">Architecture highlight</p>
                <p className="text-xs leading-relaxed text-ink/80">
                  {activeProject.architectureSummary}
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href={`/work/${activeProject.slug}`}
                  className="group inline-flex items-center gap-2 rounded-pill bg-[#0a0a0a] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#e8363c]"
                >
                  <span>Inspect case study</span>
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
