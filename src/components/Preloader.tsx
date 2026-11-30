"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

export function Preloader() {
  const [phase, setPhase] = useState<"intro" | "found" | "open" | "done">("intro");

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setPhase("done");
      return;
    }

    // Already shown in this tab session -> fast exit
    if (typeof window !== "undefined" && sessionStorage.getItem("anjan_intro_seen")) {
      setPhase("done");
      return;
    }

    const t1 = window.setTimeout(() => setPhase("found"), 450);
    const t2 = window.setTimeout(() => {
      setPhase("open");
      try {
        sessionStorage.setItem("anjan_intro_seen", "1");
      } catch {
        // ignore storage errors
      }
    }, 1150);
    const t3 = window.setTimeout(() => setPhase("done"), 1950);

    // Hard safety fallback
    const failsafe = window.setTimeout(() => setPhase("done"), 3500);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(failsafe);
    };
  }, []);

  if (phase === "done") return null;

  const isOpen = phase === "open";

  return (
    <div
      className={`pre fixed inset-0 z-[100] grid place-items-center overflow-hidden transition-opacity duration-500 ${
        isOpen ? "pointer-events-none" : "pointer-events-auto"
      }`}
      data-found={phase !== "intro" ? "" : undefined}
      data-open={isOpen ? "" : undefined}
      aria-hidden={isOpen ? "true" : undefined}
    >
      {/* Top Curtain */}
      <div
        className="pre-half-top absolute inset-x-0 top-0 h-1/2 bg-[#0a0a0a] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ transform: isOpen ? "translateY(-100%)" : "translateY(0)" }}
      />
      {/* Bottom Curtain */}
      <div
        className="pre-half-bottom absolute inset-x-0 bottom-0 h-1/2 bg-[#0a0a0a] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ transform: isOpen ? "translateY(100%)" : "translateY(0)" }}
      />

      {/* Center Editorial Intro */}
      <div
        className={`relative z-10 flex flex-col items-center gap-3 px-6 text-center transition-all duration-500 ${
          isOpen ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <p className="text-meta text-white/55">
          {phase === "intro" ? "Initializing portfolio" : PROFILE.location}
        </p>
        <p className="text-2xl font-medium tracking-tight text-white sm:text-4xl">
          {phase === "intro" ? (
            <>
              AI Engineer &amp; <span className="accent-serif text-[#e8363c]">Builder.</span>
            </>
          ) : (
            <>
              Anjan <span className="accent-serif text-[#e8363c]">Prajapati.</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
