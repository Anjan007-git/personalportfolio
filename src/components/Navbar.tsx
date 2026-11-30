"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, X, Sparkles, ArrowUpRight } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";

const NAV_ITEMS = [
  { href: "/", label: "Home", count: null },
  { href: "/work", label: "Work", count: "04" },
  { href: "/about", label: "About", count: null },
  { href: "/contact", label: "Contact", count: null },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const previewImage =
    hoveredHref === "/work"
      ? PROJECTS[0].cover.url
      : hoveredHref === "/about"
      ? PROFILE.profilePhotoUrl
      : PROFILE.avatarUrl;

  const previewCaption =
    hoveredHref === "/work"
      ? "Selected Work — 4 Verified Case Studies"
      : hoveredHref === "/about"
      ? `${PROFILE.name} — ${PROFILE.location}`
      : `${PROFILE.brand} — ${PROFILE.availability}`;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 py-4 sm:py-5">
        <div className="wrap flex items-center justify-between gap-3">
          {/* Brand */}
          <Link
            href="/"
            className="pointer-events-auto inline-flex items-center gap-1 rounded-pill bg-[#0a0a0a]/80 px-4 py-2 text-[0.9375rem] font-medium tracking-tight text-white backdrop-blur-md transition-colors hover:text-[#e8363c] border border-white/10"
          >
            <span>{PROFILE.shortName}</span>
            <sup className="text-[0.65em] text-white/70">®</sup>
          </Link>

          {/* Center Floating Pill */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="pointer-events-auto inline-flex items-center gap-3 rounded-pill border border-white/15 bg-[#161616]/90 px-4 py-2 text-[0.8125rem] text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-[#1f1f1f]"
          >
            <span className="inline-flex items-center gap-1.5 font-medium">
              {menuOpen ? (
                <X className="size-3.5 text-[#e8363c]" />
              ) : (
                <LayoutGrid className="size-3.5 text-white/80" />
              )}
              <span>{menuOpen ? "Close" : "Menu"}</span>
            </span>
            <span className="hidden items-center gap-1.5 border-l border-white/15 pl-3 text-white/70 sm:inline-flex">
              <span className="size-1.5 rounded-full bg-[#e8363c]" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </span>
          </button>

          {/* Right CTA */}
          <Link
            href="/contact"
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-pill border border-white/15 bg-[#0a0a0a]/90 px-4 py-2 text-[0.8125rem] font-medium text-white backdrop-blur-md transition-colors duration-300 hover:border-[#e8363c] hover:bg-[#e8363c] hover:text-white"
          >
            <Sparkles className="size-3.5" />
            <span>Get in touch</span>
          </Link>
        </div>
      </header>

      {/* Editorial Navigation Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0a0a0a]/96 text-white backdrop-blur-xl pt-24 pb-8"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="wrap grid flex-1 items-center gap-10 lg:grid-cols-12">
            <nav className="lg:col-span-7" aria-label="Primary">
              <p className="text-meta mb-6 text-white/50">Navigation</p>
              <ul className="flex flex-col border-t border-white/15">
                {NAV_ITEMS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href} className="border-b border-white/15">
                      <Link
                        href={item.href}
                        onMouseEnter={() => setHoveredHref(item.href)}
                        onMouseLeave={() => setHoveredHref(null)}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center justify-between py-5 transition-colors hover:text-[#e8363c]"
                      >
                        <span className="flex items-baseline gap-3 text-[clamp(2rem,5vw,4rem)] font-medium tracking-tight">
                          <span className={active ? "text-[#e8363c]" : ""}>
                            {item.label}
                          </span>
                          {item.count && (
                            <span className="text-meta text-white/50">({item.count})</span>
                          )}
                        </span>
                        <ArrowUpRight className="size-6 text-white/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#e8363c]" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Hover Preview Card (Desktop) */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="overflow-hidden rounded-card border border-white/15 bg-white/5 p-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-tile bg-black">
                  <img
                    src={previewImage}
                    alt={previewCaption}
                    className="h-full w-full object-cover transition-all duration-500"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-white/75">
                  <span>{previewCaption}</span>
                  <span className="text-meta text-[#e8363c]">{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/60">
            <div className="flex flex-wrap gap-6">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
            <a href={`mailto:${PROFILE.email}`} className="transition-colors hover:text-white">
              {PROFILE.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
