import { TECH_SHOWCASE } from "@/data/portfolio";

export function TechShowcase() {
  return (
    <section
      id="toolkit"
      data-tone="paper"
      className="tone-paper relative overflow-hidden py-[clamp(4.5rem,10vw,8.5rem)]"
    >
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-meta text-muted">(03) Technology Showcase</span>
            <h2 className="mt-3 text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[0.98] tracking-tight">
              My key skills
              <br />
              <span className="accent-serif text-[#e8363c]">ready to build.</span>
            </h2>
          </div>
          <p className="max-w-[34ch] text-sm leading-relaxed text-muted">
            Every technology below is verified from shipped projects and production engineering work — no decorative filler.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
          {TECH_SHOWCASE.map((tech) => (
            <div
              key={tech.name}
              className="group flex flex-col items-center justify-center gap-2.5 rounded-tile border border-line bg-black/[0.02] p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#e8363c]/40 hover:bg-black/[0.04]"
            >
              <img
                src={tech.icon}
                alt={tech.name}
                className="size-10 object-contain transition-transform duration-300 group-hover:scale-110"
              />
              <div>
                <p className="text-xs font-medium text-ink">{tech.name}</p>
                <p className="text-[0.65rem] text-muted">{tech.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
