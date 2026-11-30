import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { PROFILE, FAQS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who Anjan Prajapati is: an AI engineer and full-stack developer in Mumbai, India. Background, education, experience, skills, and how to work with him.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        data-tone="ink"
        className="tone-ink grain relative overflow-hidden pt-32 pb-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[54%] aspect-square w-[min(120vw,70rem)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(232,54,60,0.38) 0%, rgba(232,54,60,0.1) 40%, transparent 68%)",
          }}
        />

        <div className="wrap relative z-10 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-meta text-muted">(About)</span>
            <h1 className="text-h1 mt-4">
              An engineer who ships the{" "}
              <span className="accent-serif text-[#e8363c]">whole product.</span>
            </h1>
            <p className="mt-6 max-w-[46ch] text-lg font-light leading-relaxed text-white/80">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/work"
                className="group inline-flex h-12 items-center gap-2 rounded-pill bg-white px-6 text-sm font-medium text-[#0a0a0a] transition-colors hover:bg-[#e8363c] hover:text-white"
              >
                <span>See my work (04)</span>
                <ArrowUpRight className="size-4" />
              </Link>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-pill border border-white/25 px-6 text-sm font-medium text-white transition-colors hover:border-[#e8363c] hover:text-[#e8363c]"
              >
                <FileText className="size-4" />
                <span>Résumé (PDF)</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm overflow-hidden rounded-card border border-white/15 bg-black">
              <img
                src={PROFILE.profilePhotoUrl}
                alt={PROFILE.name}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section data-tone="paper" className="tone-paper py-20">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-t border-line pt-8">
            <span className="text-meta text-muted">Capabilities (05)</span>
            <p className="text-sm text-muted">Based in {PROFILE.location}</p>
          </div>

          <div className="divide-y divide-line border-b border-line">
            {PROFILE.capabilities.map((cap) => (
              <div
                key={cap.id}
                className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline"
              >
                <span className="text-meta text-[#e8363c] md:col-span-2">({cap.id})</span>
                <h2 className="text-2xl font-medium tracking-tight text-ink md:col-span-4">
                  {cap.title}
                </h2>
                <p className="text-body text-muted md:col-span-6">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Education */}
      <section data-tone="paper" className="tone-paper border-t border-line py-20">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="text-meta text-muted">Background (AP® — 04)</span>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-ink">
              Experience &amp; Education
            </h2>
          </div>

          <div className="space-y-12 lg:col-span-8">
            <div>
              <h3 className="text-meta mb-6 text-muted">Experience (02 roles)</h3>
              <div className="space-y-6">
                {PROFILE.experience.map((exp) => (
                  <div
                    key={exp.role}
                    className="rounded-card border border-line bg-black/[0.02] p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-xl font-medium text-ink">{exp.role}</h4>
                      <span className="text-meta text-[#e8363c]">{exp.period}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-muted">{exp.company}</p>
                    <p className="mt-3 text-body text-ink/80">{exp.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-meta mb-6 text-muted">Education</h3>
              <div className="space-y-4">
                {PROFILE.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-card border border-line bg-black/[0.02] p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-lg font-medium text-ink">{edu.degree}</h4>
                      <span className="text-meta text-[#e8363c]">{edu.note}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted">{edu.institution}</p>
                    <p className="mt-1 text-xs text-muted">{edu.period}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-meta mb-4 text-muted">Off the screen</h3>
              <ul className="flex flex-wrap gap-2">
                {PROFILE.interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-pill border border-line px-4 py-2 text-sm text-ink"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Common Questions (FAQ) */}
      <section data-tone="paper" className="tone-paper border-t border-line py-20">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="text-meta text-muted">(02)</span>
            <h2 className="mt-2 text-3xl font-medium tracking-tight text-ink">
              Common questions
            </h2>
          </div>

          <div className="divide-y divide-line border-b border-line lg:col-span-8">
            {FAQS.map((faq) => (
              <details key={faq.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-ink transition-colors hover:text-[#e8363c]">
                  <span>{faq.q}</span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-sm transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-[60ch] text-body text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
