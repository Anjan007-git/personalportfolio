import type { Metadata } from "next";
import { PROJECTS } from "@/data/portfolio";
import { WorkGrid } from "@/components/WorkGrid";

export const metadata: Metadata = {
  title: "Work",
  description:
    "All work and case studies by Anjan Prajapati across AI engineering, agentic systems, full-stack products, and cloud infrastructure.",
};

export default function WorkPage() {
  return (
    <section
      data-tone="paper"
      className="tone-paper min-h-screen pt-32 pb-[clamp(4rem,9vw,8rem)]"
    >
      <div className="wrap">
        <header className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-meta text-muted">(Portfolio)</span>
            <h1 className="text-h1 mt-3">
              Work
              <span className="text-meta ml-3 align-top font-normal text-muted">
                (0{PROJECTS.length})
              </span>
            </h1>
          </div>
          <p className="max-w-[30ch] text-sm leading-relaxed text-muted">
            Verified AI systems and full-stack applications. Open any project for the full technical case study.
          </p>
        </header>

        <WorkGrid />
      </div>
    </section>
  );
}
