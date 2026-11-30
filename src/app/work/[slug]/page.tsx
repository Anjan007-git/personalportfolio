import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Sparkles, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const nextProject = PROJECTS.find((p) => p.slug === project.next.slug) || PROJECTS[0];

  return (
    <>
      {/* Hero Cover Section */}
      <section
        data-tone="ink"
        className="tone-ink grain relative flex min-h-[85svh] flex-col justify-end overflow-hidden pt-28 pb-16"
      >
        <div className="pointer-events-none absolute inset-0">
          <img
            src={project.cover.url}
            alt={project.cover.alt}
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/75 to-[#0a0a0a]/50" />
        </div>

        <div className="wrap relative z-10">
          <Link
            href="/work"
            className="group mb-10 inline-flex h-10 items-center gap-2 rounded-pill border border-white/25 bg-black/40 px-4 text-sm text-white backdrop-blur-md transition-colors hover:border-[#e8363c] hover:bg-[#e8363c]"
          >
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>All work</span>
          </Link>

          <p className="text-meta mb-4 text-white/70">
            {project.categories.join(" · ")}
          </p>

          <h1 className="text-[clamp(2.75rem,7.5vw,7rem)] font-medium leading-[0.95] tracking-tight text-white">
            {project.title}
          </h1>

          <p className="mt-5 max-w-[46ch] text-lg font-light leading-relaxed text-white/85">
            {project.summary}
          </p>

          <p className="mt-6 inline-flex items-center gap-2 rounded-pill border border-white/25 bg-black/40 px-4 py-2 text-sm text-white backdrop-blur-md">
            <Sparkles className="size-3.5 text-[#e8363c]" />
            <span>{project.subtitle}</span>
          </p>
        </div>
      </section>

      {/* Specs Metadata */}
      <section data-tone="ink" className="tone-ink border-t border-white/15 py-12">
        <div className="wrap">
          <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-meta mb-2 text-muted">Role</dt>
              <dd className="text-base text-white">{project.role}</dd>
            </div>
            <div>
              <dt className="text-meta mb-2 text-muted">Year</dt>
              <dd className="text-base text-white">{project.year}</dd>
            </div>
            <div>
              <dt className="text-meta mb-2 text-muted">Status</dt>
              <dd className="inline-flex items-center gap-2 text-base text-white">
                <span className="size-2 rounded-full bg-[#e8363c]" aria-hidden="true" />
                {project.status}
              </dd>
            </div>
            <div>
              <dt className="text-meta mb-2 text-muted">Stack</dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-pill border border-white/20 px-3 py-0.5 text-xs text-white/85"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-2 rounded-pill bg-white px-6 text-sm font-medium text-[#0a0a0a] transition-colors hover:bg-[#e8363c] hover:text-white"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section data-tone="paper" className="tone-paper pt-16">
        <div className="wrap">
          <ul className="grid border-y border-line sm:grid-cols-2 lg:grid-cols-4">
            {project.metrics.map((metric) => (
              <li
                key={metric.label}
                className="border-b border-line py-8 last:border-b-0 sm:px-6 sm:first:pl-0 lg:border-b-0 lg:border-l lg:first:border-l-0"
              >
                <p className="text-[clamp(2rem,4vw,3.5rem)] font-medium leading-none tracking-tight text-ink">
                  {metric.value}
                </p>
                <p className="mt-3 text-sm text-muted">{metric.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Case Study Narrative */}
      <section data-tone="paper" className="tone-paper py-16 sm:py-24">
        <div className="wrap flex flex-col">
          {/* 01 Problem */}
          <div className="grid gap-6 border-t border-line py-12 first:border-t-0 first:pt-0 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="text-meta text-muted">(01)</span>
              <h2 className="mt-2 text-3xl font-medium tracking-tight text-ink">Problem</h2>
            </div>
            <div className="lg:col-span-8">
              <p className="max-w-[62ch] text-body text-ink/85">{project.problem}</p>
            </div>
          </div>

          {/* 02 Approach */}
          <div className="grid gap-6 border-t border-line py-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="text-meta text-muted">(02)</span>
              <h2 className="mt-2 text-3xl font-medium tracking-tight text-ink">Approach</h2>
            </div>
            <div className="space-y-5 lg:col-span-8">
              {project.approach.map((p, idx) => (
                <p key={idx} className="max-w-[62ch] text-body text-ink/85">
                  {p}
                </p>
              ))}
            </div>
          </div>

          {/* 03 Architecture */}
          <div className="grid gap-6 border-t border-line py-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="text-meta text-muted">(03)</span>
              <h2 className="mt-2 text-3xl font-medium tracking-tight text-ink">Architecture</h2>
            </div>
            <div className="min-w-0 space-y-6 lg:col-span-8">
              <p className="max-w-[62ch] text-body text-ink/85">
                {project.architectureSummary}
              </p>

              {/* Clean System Flow Diagram */}
              <div className="overflow-x-auto rounded-tile border border-line bg-black/[0.02] p-6">
                <div className="flex flex-wrap items-center gap-3">
                  {project.architectureNodes.map((node, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="rounded-lg border border-line bg-white px-4 py-2.5 text-xs font-medium text-ink shadow-xs">
                        {node.from}
                      </div>
                      <ArrowRight className="size-4 text-[#e8363c]" />
                      {i === project.architectureNodes.length - 1 && (
                        <div className="rounded-lg border border-[#e8363c]/40 bg-[#e8363c]/10 px-4 py-2.5 text-xs font-medium text-ink shadow-xs">
                          {node.to}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 04 Workflow Execution Pipeline */}
          <div className="grid gap-6 border-t border-line py-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="text-meta text-muted">(04)</span>
              <h2 className="mt-2 text-3xl font-medium tracking-tight text-ink">
                Workflow Execution Pipeline
              </h2>
            </div>
            <div className="lg:col-span-8">
              <ol className="max-w-[62ch] divide-y divide-line">
                {project.pipeline.map((step, i) => (
                  <li key={step.title} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="text-meta mt-1 text-[#e8363c]">0{i + 1}</span>
                    <div>
                      <strong className="font-medium text-ink">{step.title}.</strong>{" "}
                      <span className="text-ink/80">{step.detail}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section data-tone="paper" className="tone-paper pb-20">
        <div className="wrap">
          <div className="overflow-hidden rounded-card border border-line bg-black/[0.03]">
            <img
              src={project.cover.url}
              alt={project.cover.alt}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Next Project */}
      <section data-tone="ink" className="tone-ink grain relative py-20">
        <div className="wrap relative z-10">
          <div className="mb-8 flex items-end justify-between">
            <p className="text-meta text-muted">Next project</p>
            <p className="text-meta text-muted">© {project.year}</p>
          </div>

          <Link href={`/work/${nextProject.slug}`} className="group block">
            <div className="relative aspect-[16/7] overflow-hidden rounded-card border border-white/15 bg-black">
              <img
                src={nextProject.cover.url}
                alt={nextProject.cover.alt}
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            </div>

            <div className="mt-6 flex items-end justify-between gap-6">
              <h2 className="text-h1 leading-none text-white">{nextProject.title}</h2>
              <span className="grid size-14 shrink-0 place-items-center rounded-pill bg-white text-[#0a0a0a] transition-colors duration-300 group-hover:bg-[#e8363c] group-hover:text-white sm:size-16">
                <ArrowUpRight className="size-5" />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
