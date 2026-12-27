import React from 'react'
import { createRoot, type Root } from 'react-dom/client'
import gsap from 'gsap'
import { BeyondTheScreenEntry, PersonalModeExperience } from '../components/ui/AboutBeyondTheScreen'

const STYLES = `
/* Reserve the vertical scrollbar gutter so it never appears/disappears between
   modes, which would shift the viewport horizontally (a visible "shake") on
   classic-scrollbar browsers. Applied only while the mode-switch is active. */
html.abm-mode-stable {
  scrollbar-gutter: stable;
  overflow-x: clip;
  max-width: 100%;
}

[data-about-modes="entry-mount"] {
  /* Shared mode-switch slot: anchored to the top-right of the hero, at the
     same coordinates as the Personal-mode return button (right edge aligns to
     the .abm-wrap column; top matches the personal top-return padding). */
  position: absolute;
  top: clamp(5.5rem, 8vw, 7rem);
  right: calc((100% - min(100% - clamp(2rem, 5vw, 5rem), 78rem)) / 2);
  z-index: 30;
  display: flex;
  justify-content: flex-end;
}

[data-about-modes="entry-mount"] .gab-label-short {
  display: none;
}

[data-about-modes="entry-mount"] .gab-label-full {
  display: inline;
}

.abm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  border-radius: 999px;
  border: 1px solid transparent;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.2s ease;
}

.abm-btn:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 3px;
}

.abm-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}

.abm-btn-icon {
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: #ffffff;
  color: #0a0a0a;
  transition: transform 0.25s ease, background-color 0.25s ease, color 0.25s ease;
}

.abm-btn-icon svg {
  width: 0.9rem;
  height: 0.9rem;
}

.abm-btn-return-compact {
  height: 2.5rem;
  padding: 0 1rem 0 0.35rem;
  background: rgba(10, 10, 10, 0.06);
  color: #0a0a0a;
  border-color: rgba(10, 10, 10, 0.14);
  font-size: 0.8125rem;
}

.abm-btn-return-compact:hover:not(:disabled) {
  background: #0a0a0a;
  color: #fff;
  border-color: #0a0a0a;
}

.abm-btn-return-compact .abm-btn-icon {
  width: 1.85rem;
  height: 1.85rem;
  background: rgba(10, 10, 10, 0.1);
  color: #0a0a0a;
}

.abm-btn-return-compact:hover:not(:disabled) .abm-btn-icon {
  background: #fff;
  color: #0a0a0a;
  transform: translateX(-2px);
}

.abm-btn-return-large {
  height: 3.1rem;
  padding: 0 1.4rem 0 0.45rem;
  background: #0a0a0a;
  color: #fff;
}

.abm-btn-return-large:hover:not(:disabled) {
  background: var(--color-ember, #e8363c);
  color: #fff;
}

.abm-btn-return-large:hover:not(:disabled) .abm-btn-icon {
  background: #fff;
  color: var(--color-ember, #e8363c);
  transform: translateX(-2px);
}

/* Personal Mode Container */
[data-about-modes="personal-mount"] {
  background: #ffffff;
  color: #0a0a0a;
  min-height: 100svh;
  width: 100%;
  max-width: 100%;
  overflow-x: clip;
}

[data-about-modes="personal-mount"][hidden] {
  display: none !important;
}

.abm-personal {
  background: #ffffff;
  color: #0a0a0a;
  width: 100%;
  max-width: 100%;
  overflow-x: clip;
  padding-bottom: clamp(4rem, 8vw, 7rem);
}

.abm-wrap {
  width: min(100% - clamp(2rem, 5vw, 5rem), 78rem);
  margin-inline: auto;
}

.abm-top-return {
  padding-top: clamp(5.5rem, 8vw, 7rem);
  padding-bottom: 1rem;
}

.abm-top-return-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.abm-mode-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  border: 1px solid rgba(10, 10, 10, 0.14);
  background: rgba(10, 10, 10, 0.04);
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.8);
}

.abm-hero {
  padding: clamp(2rem, 5vw, 4.5rem) 0 clamp(3rem, 6vw, 5rem);
  border-bottom: 1px solid rgba(10, 10, 10, 0.1);
}

.abm-eyebrow {
  margin: 0 0 1rem;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.56);
}

.abm-hero-title {
  margin: 0;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: clamp(2.6rem, 6.2vw, 5.2rem);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 0.96;
  max-width: 14ch;
  color: #0a0a0a;
}

.abm-hero-title em {
  font-family: var(--font-serif, Georgia, serif);
  font-style: italic;
  font-weight: 400;
  color: var(--color-ember, #e8363c);
}

.abm-hero-sub {
  margin: 1.5rem 0 0;
  max-width: 40rem;
  font-size: clamp(0.95rem, 1.3vw, 1.1rem);
  line-height: 1.65;
  color: rgba(10, 10, 10, 0.68);
}

.abm-section {
  padding: clamp(3.5rem, 7vw, 6rem) 0;
  border-bottom: 1px solid rgba(10, 10, 10, 0.08);
  background: #ffffff;
}

.abm-section-alt {
  background: #ffffff;
}

.abm-section-head {
  display: flex;
  align-items: baseline;
  gap: clamp(0.85rem, 2vw, 1.5rem);
  margin-bottom: clamp(2rem, 4vw, 3rem);
}

.abm-num {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.8125rem;
  color: var(--color-ember, #e8363c);
  letter-spacing: 0.08em;
}

.abm-section-title {
  margin: 0;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: clamp(1.75rem, 3.2vw, 2.75rem);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.08;
  color: #0a0a0a;
}

.abm-section-sub {
  margin: 0.5rem 0 0;
  font-size: 0.9rem;
  color: rgba(10, 10, 10, 0.56);
}

.abm-placeholder-tag {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.5);
}

/* 01 About Me */
.abm-about-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: start;
}

.abm-portrait-frame {
  aspect-ratio: 4 / 5;
  border-radius: 1.25rem;
  border: 1px dashed rgba(10, 10, 10, 0.22);
  background: linear-gradient(160deg, rgba(10, 10, 10, 0.04), rgba(10, 10, 10, 0.015));
  display: grid;
  place-items: center;
  padding: 1.5rem;
  text-align: center;
}

.abm-portrait-placeholder {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.abm-placeholder-caption {
  margin: 0;
  font-size: 0.8125rem;
  color: rgba(10, 10, 10, 0.52);
}

.abm-lead-note {
  margin: 0 0 2rem;
  font-size: clamp(1.05rem, 1.7vw, 1.3rem);
  line-height: 1.6;
  color: rgba(10, 10, 10, 0.84);
}

.abm-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.abm-meta-card {
  padding: 1.1rem 1.25rem;
  border-radius: 0.9rem;
  border: 1px solid rgba(10, 10, 10, 0.1);
  background: rgba(10, 10, 10, 0.025);
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.abm-meta-label {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.52);
}

.abm-meta-value {
  font-size: 0.95rem;
  color: #0a0a0a;
}

/* Two-column editorial composition (inside 01 A Little More About Me) */
.abm-editorial {
  margin-top: clamp(3rem, 5.5vw, 4.75rem);
  padding-top: clamp(2.5rem, 4.5vw, 3.75rem);
  border-top: 1px solid rgba(10, 10, 10, 0.08);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2.5rem, 5vw, 5rem);
  align-items: start;
}

.abm-editorial-head {
  margin: 0 0 clamp(1.75rem, 3vw, 2.25rem);
}

.abm-editorial-eyebrow {
  margin: 0 0 0.65rem;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.5);
}

.abm-editorial-title {
  margin: 0;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: clamp(1.75rem, 2.8vw, 2.5rem);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1.06;
  color: #0a0a0a;
}

/* Left Column — Where It All Started */
.abm-journey {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.abm-journey-timeline {
  position: relative;
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
}

.abm-journey-timeline::before {
  content: "";
  position: absolute;
  top: 23px;
  left: 16.666%;
  right: 16.666%;
  height: 1px;
  background: rgba(10, 10, 10, 0.14);
  z-index: 0;
}

.abm-journey-step {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.3rem;
  min-width: 0;
}

.abm-journey-icon {
  width: 46px;
  height: 46px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid rgba(10, 10, 10, 0.16);
  color: #18181b;
  display: grid;
  place-items: center;
  margin-bottom: 0.45rem;
  box-shadow: 0 1px 2px rgba(10, 10, 10, 0.03);
}

.abm-journey-step-accent .abm-journey-icon {
  border: 1.5px solid var(--color-ember, #e8363c);
  color: var(--color-ember, #e8363c);
  box-shadow: 0 0 0 4px rgba(232, 54, 60, 0.07);
}

.abm-journey-step-title {
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 0.9375rem;
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 1.2;
  color: #0a0a0a;
}

.abm-journey-step-accent .abm-journey-step-title {
  color: #0a0a0a;
}

.abm-journey-step-sub {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.02em;
  line-height: 1.3;
  color: rgba(10, 10, 10, 0.5);
}

/* Testimonial Highlight (replaces summary quote below Drawing/Tech/Design timeline) */
.abm-journey-quotes {
  margin-top: clamp(1.75rem, 3vw, 2.35rem);
}

.thl-card {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
  padding: clamp(1.15rem, 2.2vw, 1.5rem);
  border-radius: 1rem;
  background: #ffffff;
  border: 1px solid rgba(10, 10, 10, 0.09);
  border-left: 2px solid var(--color-ember, #e8363c);
  box-shadow: 0 1px 2px rgba(10, 10, 10, 0.03), 0 8px 22px -16px rgba(10, 10, 10, 0.16);
}

.thl-body {
  display: grid;
  gap: 0.7rem;
}

.thl-qmark {
  width: 22px;
  height: 16px;
  fill: rgba(10, 10, 10, 0.14);
}

.thl-stack {
  display: grid;
}

.thl-quote {
  grid-area: 1 / 1;
  margin: 0;
  transition: opacity 0.45s cubic-bezier(0.23, 1, 0.32, 1), transform 0.45s cubic-bezier(0.23, 1, 0.32, 1), filter 0.45s cubic-bezier(0.23, 1, 0.32, 1), visibility 0.45s;
}

.thl-state-active {
  opacity: 1;
  transform: translateY(0);
  filter: none;
  visibility: visible;
}

.thl-state-past {
  opacity: 0;
  transform: translateY(-4px);
  filter: blur(2px);
  visibility: hidden;
  transition-duration: 0.2s;
  transition-timing-function: ease-out;
}

.thl-state-future {
  opacity: 0;
  transform: translateY(10px);
  filter: blur(3px);
  visibility: hidden;
  transition-duration: 0s;
}

.thl-text {
  position: relative;
  isolation: isolate;
  margin: 0;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: clamp(0.95rem, 1.15vw, 1.05rem);
  font-weight: 500;
  line-height: 1.56;
  letter-spacing: -0.012em;
  color: #0a0a0a;
  text-wrap: pretty;
}

.thl-filter-defs {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}

.thl-stroke {
  pointer-events: none;
  position: absolute;
  z-index: -1;
  overflow: visible;
}

.thl-stroke-fill {
  fill: rgba(250, 224, 96, 0.72);
}

.thl-mark {
  background: transparent;
  color: inherit;
}

.thl-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.thl-author-slot {
  position: relative;
  min-width: 0;
  flex: 1;
  height: 2rem;
}

.thl-author {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  opacity: 0;
  transform: translateX(-8px);
  filter: blur(3px);
  transition: opacity 0.32s cubic-bezier(0.23, 1, 0.32, 1), transform 0.32s cubic-bezier(0.23, 1, 0.32, 1), filter 0.32s cubic-bezier(0.23, 1, 0.32, 1);
  pointer-events: none;
}

.thl-author.is-visible {
  opacity: 1;
  transform: translateX(0);
  filter: none;
  pointer-events: auto;
}

.thl-avatar {
  width: 1.9rem;
  height: 1.9rem;
  border-radius: 999px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  background: rgba(10, 10, 10, 0.05);
  border: 1px solid rgba(10, 10, 10, 0.1);
  color: #18181b;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.thl-author-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  min-width: 0;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: -0.015em;
  color: #0a0a0a;
  text-decoration: none;
  transition: color 0.2s ease;
}

.thl-author-link span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.thl-author-link svg {
  flex-shrink: 0;
  opacity: 0.5;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.thl-author-link:hover {
  color: var(--color-ember, #e8363c);
}

.thl-author-link:hover svg {
  opacity: 1;
  transform: translate(1px, -1px);
}

.thl-author-link:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 2px;
  border-radius: 4px;
}

.thl-controls {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  flex-shrink: 0;
}

.thl-dots {
  display: flex;
  align-items: center;
}

.thl-dot-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 2rem;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  border-radius: 999px;
}

.thl-dot-btn:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 1px;
}

.thl-dot {
  position: relative;
  height: 5px;
  width: 5px;
  border-radius: 999px;
  overflow: hidden;
  background: rgba(10, 10, 10, 0.16);
  transition: width 0.28s cubic-bezier(0.77, 0, 0.175, 1), background-color 0.2s ease;
}

.thl-dot.is-on {
  width: 1.25rem;
  background: rgba(10, 10, 10, 0.12);
}

.thl-dot-btn:hover .thl-dot:not(.is-on) {
  background: rgba(10, 10, 10, 0.42);
}

.thl-dot-fill {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  transform-origin: left center;
  transform: scaleX(0);
  background: var(--color-ember, #e8363c);
}

.thl-pause-btn {
  display: grid;
  place-items: center;
  width: 1.9rem;
  height: 1.9rem;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: rgba(10, 10, 10, 0.5);
  cursor: pointer;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.thl-pause-btn:hover {
  color: #0a0a0a;
  background: rgba(10, 10, 10, 0.05);
}

.thl-pause-btn:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 1px;
}

.thl-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Right Column — My Marvel Top Three */
.abm-marvel {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.abm-marvel-grid {
  list-style: none;
  margin: 0.25rem 0 0;
  padding: 0.5rem 0 0.25rem;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(0.85rem, 1.5vw, 1.35rem);
  align-items: start;
}

.abm-marvel-item {
  position: relative;
  min-width: 0;
  z-index: 1;
}

.abm-marvel-figure {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.abm-marvel-frame {
  background: #ffffff;
  padding: 0.35rem 0.35rem 0.75rem;
  border-radius: 0.2rem;
  border: 1px solid rgba(10, 10, 10, 0.09);
  box-shadow:
    0 2px 4px rgba(10, 10, 10, 0.04),
    0 12px 24px -14px rgba(10, 10, 10, 0.22);
  transform-origin: center center;
  will-change: transform;
  transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.38s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.38s ease;
}

.abm-marvel-item:nth-child(1) .abm-marvel-frame {
  transform: rotate(-3deg);
}

.abm-marvel-item:nth-child(2) .abm-marvel-frame {
  transform: translateY(-6px) rotate(0.6deg);
}

.abm-marvel-item:nth-child(3) .abm-marvel-frame {
  transform: rotate(2.8deg);
}

.abm-marvel-poster {
  position: relative;
  width: 100%;
  aspect-ratio: 2 / 3;
  overflow: hidden;
  border-radius: 0.1rem;
  background: #f5f5f4;
}

.abm-marvel-poster img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

@media (hover: hover) {
  .abm-marvel-item:hover {
    z-index: 10;
  }
  .abm-marvel-item:hover .abm-marvel-frame {
    transform: translateY(-8px) rotate(0deg) scale(1.045);
    border-color: rgba(10, 10, 10, 0.16);
    box-shadow:
      0 6px 14px rgba(10, 10, 10, 0.07),
      0 22px 38px -16px rgba(10, 10, 10, 0.3);
  }
}

.abm-marvel-caption {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding-inline: 0.15rem;
}

.abm-marvel-name {
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 1.28;
  color: #0a0a0a;
}

.abm-marvel-year {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.03em;
  color: rgba(10, 10, 10, 0.5);
}

@media (max-width: 960px) {
  .abm-editorial {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  .abm-marvel-grid {
    max-width: 34rem;
  }
}

@media (max-width: 600px) {
  .abm-journey-timeline::before {
    top: 21px;
  }
  .abm-journey-icon {
    width: 42px;
    height: 42px;
  }
  .abm-journey-step-title {
    font-size: 0.875rem;
  }
  .abm-journey-step-sub {
    font-size: 0.625rem;
  }
  .abm-marvel-grid {
    gap: 0.6rem;
    padding-inline: 0.15rem;
  }
  .abm-marvel-frame {
    padding: 0.25rem 0.25rem 0.55rem;
  }
  .abm-marvel-name {
    font-size: 0.7rem;
  }
  .abm-marvel-year {
    font-size: 0.62rem;
  }
}

/* 02 Bookshelf — BeUI 3D Interactive Shelf (silent, zero Sound toggle) */
.abm-shelf-stage {
  width: 100%;
  padding: clamp(0.5rem, 1.5vw, 1.25rem) 0;
}

.bsh-root {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
}

.bsh-frame {
  position: relative;
  width: 100%;
  max-width: 100%;
  overflow-x: clip;
  touch-action: pan-y;
  clip-path: inset(0);
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}

.bsh-frame.bsh-fade {
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 28px, #000 calc(100% - 28px), transparent);
  mask-image: linear-gradient(90deg, transparent, #000 28px, #000 calc(100% - 28px), transparent);
}

.bsh-scale {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
}

.bsh-list {
  position: absolute;
  top: 0;
  left: 0;
  margin: 0;
  padding: 0;
  width: 0;
  list-style: none;
}

.bsh-book {
  position: absolute;
  top: 0;
  left: 0;
  transform-style: preserve-3d;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}

.bsh-pan {
  position: absolute;
  inset: 0;
  display: block;
  transform-style: preserve-3d;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}

.bsh-visual {
  pointer-events: none;
  position: absolute;
  inset: 0;
  display: block;
  transform-style: preserve-3d;
}

.bsh-pull {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  transform-style: preserve-3d;
  transform-origin: 50% 100% 0;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}

.bsh-shadow {
  pointer-events: none;
  position: absolute;
  left: 0;
  display: block;
  background: radial-gradient(closest-side, rgba(0, 0, 0, 0.38), rgba(0, 0, 0, 0));
  transition: opacity 0.42s cubic-bezier(0.16, 1, 0.3, 1), transform 0.42s cubic-bezier(0.16, 1, 0.3, 1);
}

.bsh-tilt {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  transform-style: preserve-3d;
  transition: transform 0.18s ease-out;
}

.bsh-turn {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  transform-style: preserve-3d;
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}

.bsh-spine {
  position: absolute;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
  border-radius: 2px;
  padding: 12px 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transition: opacity 0.2s ease;
}

.bsh-spine-gloss {
  pointer-events: none;
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.26), rgba(255, 255, 255, 0.14) 28%, rgba(255, 255, 255, 0) 55%, rgba(0, 0, 0, 0.2));
}

.bsh-spine-rule {
  pointer-events: none;
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  background: currentColor;
  opacity: 0.28;
}

.bsh-spine-rule-top { top: 8px; }
.bsh-spine-rule-bot { bottom: 8px; }

.bsh-spine-author {
  position: relative;
  max-height: 30%;
  min-height: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 9.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.72;
  writing-mode: vertical-rl;
}

.bsh-spine-title {
  position: relative;
  margin-top: 10px;
  min-height: 0;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--font-serif, Georgia, serif);
  font-size: 13px;
  line-height: 1;
  writing-mode: vertical-rl;
}

.bsh-cover {
  position: absolute;
  top: 0;
  left: 0;
  overflow: hidden;
  border-radius: 2px 4px 4px 2px;
  text-align: left;
  transform-origin: 0 50%;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transition: opacity 0.2s ease;
}

.bsh-face-light {
  box-shadow: inset 0 0 0 1px rgba(10, 10, 10, 0.12);
}

.bsh-cover-hinge {
  pointer-events: none;
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.28), rgba(255, 255, 255, 0.12) 3%, rgba(0, 0, 0, 0.1) 5%, rgba(0, 0, 0, 0) 9%);
}

.bsh-cover-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  padding: 18px 18px 16px 20px;
  box-sizing: border-box;
}

.bsh-cover-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 9px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.72;
}

.bsh-cover-main {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-block: auto;
  padding-block: 10px;
}

.bsh-cover-bar {
  width: 24px;
  height: 2px;
  border-radius: 1px;
  opacity: 0.85;
}

.bsh-cover-title {
  font-family: var(--font-serif, Georgia, serif);
  font-size: 20px;
  line-height: 1.12;
  letter-spacing: -0.015em;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.bsh-cover-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid currentColor;
  border-color: color-mix(in srgb, currentColor 22%, transparent);
}

.bsh-cover-author {
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 9.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.78;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bsh-cover-mark {
  font-size: 10px;
  opacity: 0.55;
  flex-shrink: 0;
}

.bsh-shade {
  pointer-events: none;
  position: absolute;
  inset: 0;
  background: #000;
  transition: opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.bsh-hit {
  position: absolute;
  top: 0;
  left: 0;
  border: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
  outline: none;
}

.bsh-book:has(.bsh-hit:focus-visible) .bsh-spine,
.bsh-book:has(.bsh-hit:focus-visible) .bsh-cover {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 2px;
}

.bsh-hint {
  margin: 0;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  letter-spacing: 0.03em;
  color: rgba(10, 10, 10, 0.52);
  text-align: center;
}

.abm-card-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 500;
  color: #0a0a0a;
}

.abm-card-sub {
  margin: 0.2rem 0 0;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  color: rgba(10, 10, 10, 0.54);
}

.abm-card-note {
  margin: 0.45rem 0 0;
  font-size: 0.85rem;
  line-height: 1.5;
  color: rgba(10, 10, 10, 0.66);
}

/* 03 Vinyl */
.abm-vinyl-panel {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: clamp(1.75rem, 5vw, 4rem);
  align-items: center;
  padding: clamp(1.5rem, 3.5vw, 2.75rem);
  border-radius: 1.5rem;
  border: 1px solid rgba(10, 10, 10, 0.12);
  background: rgba(10, 10, 10, 0.025);
}

.abm-vinyl-visual {
  position: relative;
  display: flex;
  align-items: center;
  padding-right: 4.5rem;
}

.abm-vinyl-sleeve {
  position: relative;
  z-index: 2;
  width: clamp(9.5rem, 18vw, 13.5rem);
  aspect-ratio: 1;
  border-radius: 0.75rem;
  border: 1px dashed rgba(10, 10, 10, 0.24);
  background: linear-gradient(135deg, rgba(10, 10, 10, 0.06), rgba(10, 10, 10, 0.015));
  display: grid;
  place-items: center;
}

.abm-vinyl-disc {
  position: absolute;
  right: 0;
  width: clamp(8.75rem, 16.5vw, 12.25rem);
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    repeating-radial-gradient(circle at center, rgba(255, 255, 255, 0.06) 0 1px, rgba(0, 0, 0, 0) 1px 6px),
    radial-gradient(circle at center, #111 0%, #09090b 68%, #1d1d21 100%);
  border: 1px solid rgba(10, 10, 10, 0.15);
  display: grid;
  place-items: center;
}

.abm-vinyl-label {
  width: 34%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--color-ember, #e8363c);
  display: grid;
  place-items: center;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.5625rem;
  letter-spacing: 0.08em;
  color: #fff;
}

.abm-vinyl-title {
  margin: 0.25rem 0 0;
  font-size: clamp(1.5rem, 2.8vw, 2.25rem);
  font-weight: 500;
  letter-spacing: -0.025em;
  color: #0a0a0a;
}

.abm-vinyl-artist {
  margin: 0.5rem 0 1.25rem;
  font-size: 0.95rem;
  color: rgba(10, 10, 10, 0.66);
}

.abm-vinyl-controls-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.abm-vinyl-chip {
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  border: 1px solid rgba(10, 10, 10, 0.16);
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  color: rgba(10, 10, 10, 0.72);
}

/* 04 Photography */
.abm-photo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.abm-photo-tile {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.abm-photo-frame {
  aspect-ratio: 16 / 10;
  border-radius: 1rem;
  border: 1px dashed rgba(10, 10, 10, 0.2);
  background: linear-gradient(155deg, rgba(10, 10, 10, 0.045), rgba(10, 10, 10, 0.015));
  display: grid;
  place-items: center;
}

.abm-photo-caption {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  color: rgba(10, 10, 10, 0.54);
}

/* 05 Cinema */
.abm-cinema-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.abm-film-card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.abm-film-poster {
  aspect-ratio: 2 / 3;
  border-radius: 0.9rem;
  border: 1px dashed rgba(10, 10, 10, 0.22);
  background: linear-gradient(160deg, rgba(10, 10, 10, 0.05), rgba(10, 10, 10, 0.015));
  display: grid;
  place-items: center;
  margin-bottom: 0.4rem;
}

.abm-spidey-block {
  margin-top: clamp(2.5rem, 5vw, 4rem);
  padding: clamp(1.5rem, 3vw, 2.25rem);
  border-radius: 1.25rem;
  border: 1px solid rgba(232, 54, 60, 0.35);
  background: linear-gradient(135deg, rgba(232, 54, 60, 0.06), rgba(10, 10, 10, 0.015));
}

.abm-spidey-head {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.abm-spidey-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 500;
  color: #0a0a0a;
}

.abm-spidey-tag {
  margin-left: auto;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-ember, #e8363c);
}

.abm-spidey-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.abm-spidey-poster {
  aspect-ratio: 2 / 3;
  border-radius: 0.75rem;
  border: 1px dashed rgba(232, 54, 60, 0.38);
  background: rgba(10, 10, 10, 0.03);
  display: grid;
  place-items: center;
  margin-bottom: 0.4rem;
}

/* Bottom Return */
.abm-bottom-return {
  padding-top: clamp(3rem, 6vw, 5rem);
  background: #ffffff;
}

.abm-bottom-return-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.25rem;
}

.abm-bottom-note {
  margin: 0;
  font-size: 0.95rem;
  color: rgba(10, 10, 10, 0.62);
}

@media (max-width: 1023px) {
  .abm-about-grid {
    grid-template-columns: 1fr;
  }
  .abm-portrait-frame {
    max-width: 22rem;
  }
}

@media (max-width: 767px) {
  [data-about-modes="entry-mount"] {
    /* On mobile keep the switch compact and top-right, at the same offset as
       the personal return button, above the profile card heading. The right
       edge aligns to the same centered .abm-wrap column as the personal button. */
    top: clamp(5.5rem, 8vw, 7rem);
    right: calc((100% - min(100% - clamp(2rem, 5vw, 5rem), 78rem)) / 2);
  }
  [data-about-modes="entry-mount"] .gab {
    /* Compact mobile switch: reduced height, padding, font-size, and arrow
       spacing, while preserving the blue glass surface and hover/press state. */
    width: auto;
    height: 2.5rem;
    padding: 0 1rem;
    font-size: 0.8125rem;
    gap: 0.4rem;
    justify-content: center;
    white-space: nowrap;
  }
  [data-about-modes="entry-mount"] .gab-arrow {
    margin-left: 0.3rem;
    font-size: 0.9em;
  }
  [data-about-modes="entry-mount"] .gab-label-full {
    display: none;
  }
  [data-about-modes="entry-mount"] .gab-label-short {
    display: inline;
  }
  .abm-vinyl-panel {
    grid-template-columns: 1fr;
    text-align: left;
  }
  .abm-photo-grid,
  .abm-cinema-grid,
  .abm-spidey-grid,
  .abm-meta-grid {
    grid-template-columns: 1fr;
  }
  .abm-top-return-inner {
    /* Stack the return button at the top-right (same coordinates as the public
       switch) with the mode pill beneath it, rather than wrapping the button
       to a second line left-aligned. */
    flex-direction: column-reverse;
    align-items: flex-end;
    justify-content: flex-start;
    gap: 0.75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .abm-btn,
  .abm-btn-icon,
  .bsh-book,
  .bsh-pan,
  .bsh-pull,
  .bsh-turn,
  .bsh-tilt,
  .bsh-shadow,
  .bsh-shade,
  .abm-marvel-frame,
  .abm-marvel-poster img,
  .thl-quote,
  .thl-author,
  .thl-dot,
  .thl-author-link,
  .thl-pause-btn {
    transition: none;
  }
  .abm-marvel-item:hover .abm-marvel-frame,
  .abm-marvel-item:hover .abm-marvel-poster img {
    transform: none;
  }
}
`

interface MountState {
  pageEl: HTMLElement
  entryContainer: HTMLDivElement
  personalContainer: HTMLDivElement
  entryRoot: Root
  personalRoot: Root
  publicSections: HTMLElement[]
  mode: 'public' | 'personal'
  transitioning: boolean
  savedScrollY: number
}

let active: MountState | null = null
let navObserver: MutationObserver | null = null
let syncScheduled = false

function isAboutPath(): boolean {
  const p = window.location.pathname
  return p === '/about' || p === '/about/' || p === '/about.html'
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function ensureStylesheet() {
  if (!document.head) return
  if (document.querySelector('style[data-about-modes-css="1"]')) return
  const style = document.createElement('style')
  style.setAttribute('data-about-modes-css', '1')
  style.textContent = STYLES
  document.head.appendChild(style)
}

function renderState(state: MountState) {
  const rm = prefersReducedMotion()
  state.entryRoot.render(
    <BeyondTheScreenEntry onEnter={enterPersonal} isTransitioning={state.transitioning} />
  )
  state.personalRoot.render(
    <PersonalModeExperience
      onExit={exitPersonal}
      isActive={state.mode === 'personal'}
      isTransitioning={state.transitioning}
      reducedMotion={rm}
    />
  )
}

function collectPublicTargets(pageEl: HTMLElement): HTMLElement[] {
  const targets = new Set<HTMLElement>()
  Array.from(pageEl.children).forEach(el => {
    if (el instanceof HTMLElement && el.tagName === 'SECTION') {
      targets.add(el)
    }
  })
  const mainEl = document.querySelector<HTMLElement>('main#main')
  if (mainEl) {
    for (const sel of ['#experience-timeline', '#contribution-skyline']) {
      const node = mainEl.querySelector<HTMLElement>(sel)
      if (node && !node.closest('[data-about-modes="personal-mount"]')) {
        targets.add(node)
      }
    }
  }
  return Array.from(targets)
}

function enterPersonal() {
  if (!active || active.mode === 'personal') return
  const state = active
  state.transitioning = true
  state.savedScrollY = window.scrollY
  // Re-collect targets at switch time so late-mounted timeline/skyline widgets are included
  state.publicSections = collectPublicTargets(state.pageEl)
  renderState(state)

  const rm = prefersReducedMotion()

  // Strip any residual inline styles from earlier cycles so nothing lingers.
  gsap.set(state.personalContainer, { clearProps: 'all' })

  if (rm) {
    // Reduced motion: instant synchronous swap, no animation.
    state.publicSections.forEach(sec => {
      gsap.set(sec, { clearProps: 'all' })
      sec.hidden = true
      sec.setAttribute('aria-hidden', 'true')
    })
    state.personalContainer.hidden = false
    state.personalContainer.setAttribute('aria-hidden', 'false')
    state.mode = 'personal'
    state.transitioning = false
    window.scrollTo({ top: 0, behavior: 'auto' })
    renderState(state)
    return
  }

  // Animated enter: fade the public view out while the personal view fades in
  // over it, so there is never a blank frame or a layout jump. The incoming
  // view is rendered as a fixed, full-viewport overlay on top of the still-
  // present public page, so the two content layers overlap instead of shifting.
  window.scrollTo({ top: 0, behavior: 'auto' })

  state.personalContainer.hidden = false
  state.personalContainer.setAttribute('aria-hidden', 'false')
  gsap.set(state.personalContainer, {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflowY: 'auto',
    opacity: 0,
    clearProps: 'transform,filter,visibility'
  })

  const tl = gsap.timeline({
    onComplete: () => {
      state.publicSections.forEach(sec => {
        sec.hidden = true
        sec.setAttribute('aria-hidden', 'true')
        gsap.set(sec, { clearProps: 'all' })
      })
      // Release the overlay so the personal view settles into normal flow at the
      // top of the page (public sections are now hidden).
      gsap.set(state.personalContainer, { clearProps: 'all' })
      state.mode = 'personal'
      state.transitioning = false
      window.scrollTo({ top: 0, behavior: 'auto' })
      renderState(state)
    }
  })

  tl.to(state.publicSections, { opacity: 0, duration: 0.32, ease: 'power2.inOut' }, 0)
    .to(state.personalContainer, { opacity: 1, duration: 0.42, ease: 'power2.inOut' }, 0.06)
}

function exitPersonal() {
  if (!active || active.mode === 'public') return
  const state = active
  state.transitioning = true
  renderState(state)

  const rm = prefersReducedMotion()

  // Strip residual inline styles from earlier cycles.
  gsap.set(state.personalContainer, { clearProps: 'all' })

  if (rm) {
    // Reduced motion: instant synchronous swap, no animation.
    state.personalContainer.hidden = true
    state.personalContainer.setAttribute('aria-hidden', 'true')
    state.publicSections.forEach(sec => {
      gsap.set(sec, { clearProps: 'all' })
      sec.hidden = false
      sec.removeAttribute('aria-hidden')
    })
    state.mode = 'public'
    state.transitioning = false
    window.scrollTo({ top: state.savedScrollY, behavior: 'auto' })
    renderState(state)
    return
  }

  // Animated exit: restore the public page as the base layer underneath, then
  // fade the personal overlay away to reveal it — no blank frame, no jump.
  window.scrollTo({ top: state.savedScrollY, behavior: 'auto' })

  state.publicSections.forEach(sec => {
    gsap.set(sec, { clearProps: 'all' })
    sec.hidden = false
    sec.removeAttribute('aria-hidden')
    gsap.set(sec, { opacity: 0 })
  })

  // Turn the personal view into a fixed overlay so it fades out cleanly over the
  // restored public page instead of collapsing the layout.
  gsap.set(state.personalContainer, {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflowY: 'auto',
    clearProps: 'transform,filter,visibility'
  })

  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(state.personalContainer, { clearProps: 'all' })
      state.personalContainer.hidden = true
      state.personalContainer.setAttribute('aria-hidden', 'true')
      state.publicSections.forEach(sec => {
        gsap.set(sec, { clearProps: 'all' })
      })
      state.mode = 'public'
      state.transitioning = false
      window.scrollTo({ top: state.savedScrollY, behavior: 'auto' })
      renderState(state)
    }
  })

  tl.to(state.personalContainer, { opacity: 0, duration: 0.32, ease: 'power2.inOut' }, 0)
    .to(state.publicSections, { opacity: 1, duration: 0.42, ease: 'power2.inOut' }, 0.06)
}

function unmountActive() {
  if (!active) return
  // Restore any hidden public sections cleanly before unmounting
  active.publicSections.forEach(sec => {
    sec.hidden = false
    sec.removeAttribute('aria-hidden')
    gsap.set(sec, { clearProps: 'opacity,transform' })
  })
  document.documentElement.classList.remove('abm-mode-stable')
  try {
    active.entryRoot.unmount()
  } catch {
    // Ignore
  }
  try {
    active.personalRoot.unmount()
  } catch {
    // Ignore
  }
  if (active.entryContainer.isConnected) active.entryContainer.remove()
  if (active.personalContainer.isConnected) active.personalContainer.remove()
  active = null
}

function syncMount() {
  if (!isAboutPath()) {
    unmountActive()
    return
  }

  const pageEl = document.querySelector<HTMLElement>('main#main > [data-page="true"]')
  if (!pageEl) {
    unmountActive()
    return
  }

  if (active && active.pageEl === pageEl && active.entryContainer.isConnected && active.personalContainer.isConnected) {
    return
  }

  unmountActive()
  ensureStylesheet()

  const heroSection = pageEl.querySelector<HTMLElement>('section[data-tone="ink"]')
  const heroWrap = heroSection?.querySelector<HTMLElement>('.wrap')
  if (!heroSection || !heroWrap) return

  // Collect all existing public sections + sibling timeline/skyline widgets WITHOUT modifying or unmounting them
  const publicSections = collectPublicTargets(pageEl)
  if (publicSections.length === 0) return

  // Reuse pre-rendered entry/personal mounts if present so initial HTML is never duplicated.
  // When the entry-mount slot was rendered by Next.js RSC (carries a foreign __reactFiber$ key),
  // mount our React root into a clean inner container inside it so events never collide.
  const existingEntry = heroWrap.querySelector<HTMLDivElement>('[data-about-modes="entry-mount"]')
  const entryContainer = existingEntry ?? document.createElement('div')
  if (!existingEntry) {
    entryContainer.setAttribute('data-about-modes', 'entry-mount')
    heroWrap.appendChild(entryContainer)
  }
  const entryMountTarget = document.createElement('div')
  entryMountTarget.style.display = 'contents'
  entryContainer.replaceChildren(entryMountTarget)

  const existingPersonal = pageEl.querySelector<HTMLDivElement>('[data-about-modes="personal-mount"]')
  const personalContainer = existingPersonal ?? document.createElement('div')
  if (!existingPersonal) {
    personalContainer.setAttribute('data-about-modes', 'personal-mount')
    personalContainer.setAttribute('role', 'region')
    personalContainer.setAttribute('aria-label', 'Beyond the Screen personal mode')
    personalContainer.hidden = true
    personalContainer.setAttribute('aria-hidden', 'true')
    pageEl.appendChild(personalContainer)
  }

  const entryRoot = createRoot(entryMountTarget)
  const personalRoot = createRoot(personalContainer)

  document.documentElement.classList.add('abm-mode-stable')

  active = {
    pageEl,
    entryContainer,
    personalContainer,
    entryRoot,
    personalRoot,
    publicSections,
    mode: 'public',
    transitioning: false,
    savedScrollY: 0
  }

  renderState(active)
}

function scheduleSync() {
  if (syncScheduled) return
  syncScheduled = true
  queueMicrotask(() => {
    syncScheduled = false
    syncMount()
  })
}

function initLifecycle() {
  syncMount()
  if (!navObserver && document.body) {
    navObserver = new MutationObserver(() => {
      if (!isAboutPath()) {
        if (active) unmountActive()
        return
      }
      const currentPage = document.querySelector<HTMLElement>('main#main > [data-page="true"]')
      if (!currentPage || !active || active.pageEl !== currentPage || !active.entryContainer.isConnected) {
        scheduleSync()
      }
    })
    navObserver.observe(document.body, { childList: true, subtree: true })
  }
  window.addEventListener('popstate', scheduleSync, { passive: true })
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLifecycle, { once: true })
} else {
  initLifecycle()
}
