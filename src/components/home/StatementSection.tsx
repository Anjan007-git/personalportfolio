import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function StatementSection() {
  return (
    <section
      id="statement"
      data-tone="ink"
      className="tone-ink grain relative border-t border-white/10 py-[clamp(4.5rem,10vw,9rem)]"
    >
      <div className="wrap relative z-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="text-meta text-muted">(01) About Introduction</span>
          <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-tight tracking-tight">
            Models. Web. Systems.{" "}
            <span className="accent-serif text-[#e8363c]">One engineer.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-8">
          <p className="text-[clamp(1.25rem,2.2vw,2rem)] font-normal leading-snug tracking-tight text-white/95">
            I engineer intelligent applications from the model pipeline to the user interface — combining practical AI systems with fast, reliable full-stack software.
          </p>

          <div className="grid gap-6 border-t border-white/12 pt-6 sm:grid-cols-2">
            {PROFILE.extendedBio.map((paragraph, index) => (
              <p key={index} className="text-body text-white/70">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#e8363c]"
            >
              <span>Read full background &amp; experience</span>
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
