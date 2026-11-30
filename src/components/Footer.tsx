"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { LocalTime } from "./LocalTime";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact-footer"
      data-tone="ink"
      className="tone-ink grain relative overflow-hidden border-t border-white/10"
    >
      {/* Subtle radial glow matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[28rem] w-[72rem] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(232,54,60,0.45) 0%, rgba(232,54,60,0.08) 45%, transparent 75%)",
        }}
      />

      <div className="wrap relative z-10 flex flex-col justify-between gap-12 pt-16 pb-8 sm:pt-24">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="text-meta mb-4 text-white/50">Navigation</p>
            <nav aria-label="Footer">
              <ul className="flex flex-col gap-2 text-sm">
                <li>
                  <Link href="/" className="transition-colors hover:text-[#e8363c]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="text-white/75 transition-colors hover:text-[#e8363c]">
                    Work (04)
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-white/75 transition-colors hover:text-[#e8363c]">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-white/75 transition-colors hover:text-[#e8363c]">
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Socials Column */}
          <div className="md:col-span-3">
            <p className="text-meta mb-4 text-white/50">Socials</p>
            <ul className="flex flex-col gap-2 text-sm">
              {PROFILE.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/75 transition-colors hover:text-[#e8363c]"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Local Time */}
          <div className="md:col-span-3">
            <p className="text-meta mb-4 text-white/50">Location &amp; Time</p>
            <p className="text-sm text-white">{PROFILE.location}</p>
            <LocalTime className="mt-1.5 block text-sm text-white/65" />
          </div>

          {/* Back to Top */}
          <div className="flex items-start md:col-span-3 md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 rounded-pill border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#e8363c] hover:bg-[#e8363c]"
            >
              <span>Back to top</span>
              <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Oversized Editorial Mark */}
        <div className="mt-4 select-none overflow-hidden">
          <p className="text-[clamp(4rem,16vw,13rem)] font-medium leading-[0.85] tracking-tighter text-white/95">
            Anjan<span className="text-[#e8363c]">©</span>
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-white/60">
          <span>© {new Date().getFullYear()} {PROFILE.name}. Code &amp; design by Anjan.</span>
          <span>{PROFILE.headlineRole}</span>
        </div>
      </div>
    </footer>
  );
}
