"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { LocalTime } from "@/components/LocalTime";

export function HeroSection() {
  return (
    <section
      id="hero"
      data-tone="ink"
      className="tone-ink grain relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28 sm:pb-12"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[15%] h-[36rem] w-[36rem] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(232,54,60,0.35) 0%, rgba(232,54,60,0.05) 55%, transparent 75%)",
        }}
      />

      <div className="wrap relative z-10 grid flex-1 items-center gap-8 lg:grid-cols-12">
        {/* Left Editorial Typography */}
        <div className="animate-hero-in lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="text-meta inline-flex items-center gap-2 rounded-pill border border-white/15 bg-white/5 px-3.5 py-1.5 text-white/80">
              <span className="size-1.5 rounded-full bg-[#e8363c]" aria-hidden="true" />
              {PROFILE.location}
            </span>
            <LocalTime className="text-meta text-white/55" />
          </div>

          <h1 className="text-[clamp(2.75rem,7.2vw,6.5rem)] font-medium leading-[0.94] tracking-[-0.035em] text-white">
            Anjan
            <br />
            Prajapati<span className="accent-serif text-[#e8363c]">.</span>
          </h1>

          <p className="mt-5 text-meta tracking-wider text-[#e8363c]">
            {PROFILE.role}
          </p>

          <p className="mt-5 max-w-[44ch] text-[clamp(1.0625rem,1.4vw,1.3125rem)] font-light leading-relaxed text-white/80">
            {PROFILE.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 rounded-pill bg-white px-6 text-sm font-medium text-[#0a0a0a] transition-colors duration-300 hover:bg-[#e8363c] hover:text-white"
            >
              <span>Selected work (04)</span>
              <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <Link
              href="/contact"
              className="group inline-flex h-12 items-center gap-2 rounded-pill border border-white/25 bg-white/5 px-6 text-sm font-medium text-white transition-colors duration-300 hover:border-[#e8363c] hover:text-[#e8363c]"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Right Hero Portrait */}
        <div className="animate-hero-in lg:col-span-5" style={{ animationDelay: "120ms" }}>
          <div className="relative mx-auto aspect-[4/5] max-w-[26rem] overflow-hidden rounded-card border border-white/15 bg-[#121212] shadow-2xl">
            <img
              src={PROFILE.portraitUrl}
              alt={`${PROFILE.name} — ${PROFILE.headlineRole}`}
              className="h-full w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-5">
              <p className="text-meta text-white/60">Available for</p>
              <p className="mt-0.5 text-sm font-medium text-white">
                {PROFILE.availability}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="wrap relative z-10 mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-white/50">
        <span>Scroll to explore</span>
        <span className="text-meta">AI Systems · Full-Stack · Hardware</span>
      </div>
    </section>
  );
}
