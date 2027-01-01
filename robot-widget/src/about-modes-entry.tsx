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

/* 04 Photography — Scroll-driven 3D Lens (3 stages) + Editorial Carousel */
.abm-lens-section {
  background: #ffffff;
}

.apl-track {
  position: relative;
  width: 100%;
  max-width: 100%;
  height: 460svh;
  overflow-x: clip;
  background: #ffffff;
}

.apl-sticky {
  --apl-home: 1;
  --apl-inspect: 0;
  --apl-sample: 0;
  --apl-accent: var(--color-ember, #e8363c);
  --apl-gutter: clamp(1.25rem, 4.7vw, 4.5rem);
  position: sticky;
  top: 0;
  width: 100%;
  max-width: 100%;
  height: 100svh;
  overflow: hidden;
  background: transparent;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.apl-shadow {
  position: absolute;
  pointer-events: none;
  left: 68.1%;
  top: calc(50% + min(17vw, 24svh));
  width: min(62vw, 90svh);
  aspect-ratio: 4.65;
  transform: translate(-50%, -50%) skewY(-10deg);
  transform-origin: 0 0;
  opacity: 0;
  will-change: transform, opacity;
  background:
    radial-gradient(ellipse 32.26% 22.5%, #000c, #02020299 50%, transparent 100%),
    radial-gradient(ellipse 38.39% 36% at 52.5% 45%, #0008, #01010255 47%, transparent 100%),
    radial-gradient(ellipse 48.71% 48%, #03030350, transparent);
}

.apl-sticky[data-ready="true"] .apl-shadow {
  width: 930px;
  left: 0;
  top: 0;
}

.apl-rear-shadow {
  opacity: 0;
}

.apl-canvas {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: auto;
  cursor: grab;
  touch-action: pan-y pinch-zoom;
  background: transparent;
}

.apl-canvas:active {
  cursor: grabbing;
}

.apl-sticky[data-view="2"] .apl-canvas,
.apl-sticky[data-fallback="true"] .apl-canvas {
  pointer-events: none;
  cursor: auto;
}

.apl-sticky[data-fallback="true"] .apl-canvas {
  visibility: hidden;
}

.apl-canvas:focus-visible {
  outline: 2px solid var(--apl-accent);
  outline-offset: -4px;
}

.apl-fallback-img {
  position: absolute;
  left: 50%;
  top: 48%;
  transform: translate(-50%, -50%);
  width: min(82vw, 72svh);
  max-height: 70svh;
  object-fit: contain;
  pointer-events: none;
  z-index: 1;
}

/* Top Stage Navigation — editorial sans-serif, subtle active pill, zero red dots */
.apl-stage-nav {
  position: absolute;
  top: clamp(5rem, 9svh, 6.25rem);
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.3rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(10, 10, 10, 0.09);
  box-shadow: 0 2px 10px -6px rgba(10, 10, 10, 0.14);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  white-space: nowrap;
}

.apl-stage-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.48rem 1rem;
  border: 0;
  border-radius: 999px;
  background: transparent;
  font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1;
  color: rgba(10, 10, 10, 0.56);
  cursor: pointer;
  transition: color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease;
}

.apl-stage-btn:hover {
  color: #0a0a0a;
  background: rgba(10, 10, 10, 0.045);
}

.apl-stage-btn[aria-current="step"] {
  color: #ffffff;
  background: #0a0a0a;
  box-shadow: 0 2px 6px -2px rgba(10, 10, 10, 0.28);
}

.apl-stage-btn:focus-visible {
  outline: 2px solid #0a0a0a;
  outline-offset: 2px;
}

/* Overline label */
.apl-overline {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: clamp(0.65rem, 0.8vw, 0.75rem);
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.56);
}

.apl-overline::before {
  content: "";
  width: 1.5rem;
  height: 1.5px;
  background: var(--apl-accent);
}

.apl-overline-center {
  justify-content: center;
}

/* Stage 01 — Overview */
.apl-overview {
  position: absolute;
  top: 50%;
  left: var(--apl-gutter);
  z-index: 3;
  max-width: min(36vw, 28rem);
  pointer-events: none;
  opacity: var(--apl-home, 1);
  transform: translate(calc(-6% + 6% * var(--apl-home, 1)), -50%);
  will-change: opacity, transform;
}

.apl-hero-spec {
  margin: 0.35rem 0 0;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: clamp(3.5rem, min(8.2vw, 14svh), 7.5rem);
  font-weight: 500;
  line-height: 0.94;
  letter-spacing: -0.06em;
  color: #0a0a0a;
}

.apl-hero-spec span {
  display: block;
  font-weight: 300;
  letter-spacing: -0.04em;
  color: rgba(10, 10, 10, 0.42);
}

.apl-overview-note {
  margin: 1rem 0 1.4rem;
  max-width: 24rem;
  font-size: clamp(0.84rem, 1vw, 0.95rem);
  line-height: 1.55;
  color: rgba(10, 10, 10, 0.62);
}

.apl-action {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  height: 2.75rem;
  padding: 0 1.3rem;
  border-radius: 999px;
  border: 1px solid #0a0a0a;
  background: #0a0a0a;
  color: #ffffff;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 0.84rem;
  font-weight: 500;
  cursor: pointer;
  pointer-events: none;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.apl-sticky[data-interactive="home"] .apl-action {
  pointer-events: auto;
}

.apl-action:hover {
  background: var(--apl-accent);
  border-color: var(--apl-accent);
}

.apl-action:focus-visible {
  outline: 2px solid var(--apl-accent);
  outline-offset: 3px;
}

/* Stage 02 — Inside the lens */
.apl-breakdown {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  opacity: max(0.001, var(--apl-inspect, 0));
  will-change: opacity;
}

.apl-stage-head {
  position: absolute;
  top: clamp(8.25rem, 15svh, 9.75rem);
  left: 0;
  right: 0;
  text-align: center;
  pointer-events: none;
}

.apl-pin {
  position: absolute;
  z-index: 3;
  top: var(--apl-pin-y, 50%);
  left: var(--apl-pin-x, 50%);
  width: 10px;
  height: 10px;
  border: 2px solid #ffffff;
  background: var(--apl-accent);
  border-radius: 999px;
  box-shadow: 0 0 0 6px rgba(232, 54, 60, 0.22);
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.apl-inspect {
  position: absolute;
  bottom: clamp(4.25rem, 9svh, 5.5rem);
  left: 50%;
  transform: translateX(-50%);
  width: min(100% - clamp(2rem, 5vw, 5rem), 38rem);
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.85rem 1.05rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid rgba(10, 10, 10, 0.1);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow:
    0 2px 6px rgba(10, 10, 10, 0.03),
    0 18px 40px -22px rgba(10, 10, 10, 0.22);
  pointer-events: none;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.apl-sticky[data-interactive="parts"] .apl-inspect {
  pointer-events: auto;
}

.apl-sticky[data-interactive="parts"] .apl-inspect:hover {
  border-color: rgba(10, 10, 10, 0.16);
  box-shadow:
    0 4px 10px rgba(10, 10, 10, 0.04),
    0 22px 46px -22px rgba(10, 10, 10, 0.26);
}

.apl-part-copy {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.18rem;
  text-align: center;
  padding-inline: 0.35rem;
}

.apl-part-meta {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.625rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.44);
}

.apl-part-copy strong {
  font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.2;
  color: #0a0a0a;
}

.apl-part-desc {
  font-size: 0.8rem;
  line-height: 1.4;
  color: rgba(10, 10, 10, 0.6);
  max-width: 30rem;
}

.apl-nav-btn {
  width: 2.45rem;
  height: 2.45rem;
  border-radius: 999px;
  border: 1px solid rgba(10, 10, 10, 0.12);
  background: #fafafa;
  color: #0a0a0a;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.18s ease;
}

.apl-nav-btn:hover {
  background: #0a0a0a;
  border-color: #0a0a0a;
  color: #ffffff;
  transform: scale(1.04);
}

.apl-nav-btn:active {
  transform: scale(0.96);
}

.apl-nav-btn:focus-visible {
  outline: 2px solid #0a0a0a;
  outline-offset: 2px;
}

/* Stage 03 — Depth of Field */
.apl-lab {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  opacity: max(0.001, var(--apl-sample, 0));
  transform: translateY(calc(12px - 12px * var(--apl-sample, 0)));
  will-change: opacity, transform;
}

.apl-setting {
  position: absolute;
  left: 26.7%;
  top: 66%;
  transform: translateX(-50%);
  width: min(32vw, 28rem);
  text-align: center;
}

.apl-fstop {
  display: block;
  margin-top: 0.35rem;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  font-size: clamp(2.1rem, 3.4vw, 3.5rem);
  line-height: 1.05;
  letter-spacing: -0.055em;
  color: #0a0a0a;
}

.apl-dial {
  position: relative;
  width: 100%;
  margin: 0.9rem 0 0.45rem;
}

.apl-ticks,
.apl-numbers {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  position: relative;
}

.apl-ticks {
  height: 24px;
}

.apl-ticks i {
  background: rgba(10, 10, 10, 0.25);
  width: 1px;
  height: 7px;
}

.apl-ticks .apl-minor {
  height: 11px;
}

.apl-ticks .apl-major {
  height: 18px;
  background: rgba(10, 10, 10, 0.65);
}

.apl-ticks b {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 25px;
  transform: translateX(28.57%);
  pointer-events: none;
}

.apl-ticks b::before {
  content: "";
  position: absolute;
  left: -1.5px;
  width: 3px;
  height: 100%;
  background: var(--apl-accent);
  border-radius: 1px;
}

.apl-numbers {
  margin: 0 -16px;
}

.apl-numbers button {
  width: 36px;
  height: 32px;
  border: 0;
  background: transparent;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.78rem;
  color: rgba(10, 10, 10, 0.56);
  cursor: pointer;
}

.apl-numbers button[aria-pressed="true"] {
  color: var(--apl-accent);
  font-weight: 600;
}

.apl-dial input {
  appearance: none;
  display: block;
  position: absolute;
  width: calc(100% + 28px);
  height: 38px;
  left: -14px;
  top: -8px;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
  touch-action: pan-y;
}

.apl-dial:has(input:focus-visible) {
  outline: 2px solid var(--apl-accent);
  outline-offset: 4px;
  border-radius: 6px;
}

.apl-dial-note {
  margin: 0.35rem 0 0;
  font-size: 0.8rem;
  line-height: 1.45;
  color: rgba(10, 10, 10, 0.58);
}

.apl-sticky[data-interactive="lab"] .apl-dial,
.apl-sticky[data-interactive="lab"] .apl-photo a,
.apl-sticky[data-interactive="lab"] .apl-frame button {
  pointer-events: auto;
}

.apl-photo {
  margin: 0;
  position: absolute;
  top: 52%;
  left: 71%;
  width: min(46vw, 82svh);
  transform: translate(-50%, -48%);
}

.apl-frame {
  position: relative;
  container-type: inline-size;
  overflow: hidden;
  border-radius: 1rem;
  box-shadow: 0 22px 54px -20px rgba(10, 10, 10, 0.28);
  background: #252527;
}

.apl-frame img,
.apl-frame canvas,
.apl-background,
.apl-defocus,
.apl-distant {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  user-select: none;
  pointer-events: none;
}

.apl-frame canvas {
  will-change: opacity;
}

.apl-distant {
  opacity: 0;
  transition: opacity 0.32s ease;
}

.apl-frame[data-far="true"] .apl-distant {
  opacity: 1;
}

.apl-defocus {
  mask-image: radial-gradient(ellipse 16% 49% at 50% 61%, black 71%, transparent 100%), linear-gradient(transparent 64%, black 83%);
  -webkit-mask-image: radial-gradient(ellipse 16% 49% at 50% 61%, black 71%, transparent 100%), linear-gradient(transparent 64%, black 83%);
}

.apl-frame .apl-ground {
  mask-image: linear-gradient(transparent 67%, black 82%);
  -webkit-mask-image: linear-gradient(transparent 67%, black 82%);
}

.apl-refocus,
.apl-retry {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  padding: 0;
  background: transparent;
  cursor: crosshair;
  outline-offset: -4px;
}

.apl-retry {
  color: #ffffff;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.8rem;
  cursor: pointer;
}

.apl-sight {
  position: absolute;
  top: 43%;
  left: 50%;
  width: 21%;
  height: 37%;
  transform: translate(-50%, -50%);
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.4));
  transition: top 0.32s ease, left 0.32s ease, width 0.32s ease, height 0.32s ease;
}

.apl-frame[data-far="true"] .apl-sight {
  left: 27%;
  top: 41%;
  width: 23%;
  height: 28%;
}

.apl-sight i {
  border: solid rgba(255, 255, 255, 0.9);
  border-width: 1.5px 0 0 1.5px;
  width: clamp(10px, 2.2cqw, 18px);
  aspect-ratio: 1;
}

.apl-sight i:nth-child(even) {
  justify-self: end;
  scale: -1 1;
}

.apl-sight i:nth-child(n + 3) {
  align-self: end;
  transform: scaleY(-1);
}

.apl-focus-caption {
  position: absolute;
  bottom: 5%;
  left: 4%;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background: rgba(16, 17, 20, 0.86);
  padding: 0.45rem 0.8rem;
  border-radius: 999px;
  color: #ffffff;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: clamp(0.68rem, 2cqw, 0.82rem);
  font-weight: 500;
  border: 1px solid rgba(255, 255, 255, 0.28);
}

.apl-focus-caption span {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--apl-accent);
}

.apl-figcaption {
  margin-top: 0.7rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  color: rgba(10, 10, 10, 0.6);
}

.apl-figcaption a {
  color: rgba(10, 10, 10, 0.56);
  text-decoration: none;
  font-family: var(--font-sans, system-ui, sans-serif);
}

.apl-figcaption a:hover {
  color: var(--apl-accent);
  text-decoration: underline;
}

/* Bottom Hint & Reset (scroll progress indicator removed) */
.apl-footer-bar {
  position: absolute;
  left: var(--apl-gutter);
  right: var(--apl-gutter);
  bottom: clamp(1rem, 2.8svh, 1.75rem);
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  pointer-events: none;
}

.apl-footer-hint {
  font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
  font-size: 0.72rem;
  font-weight: 450;
  letter-spacing: 0.01em;
  color: rgba(10, 10, 10, 0.48);
}

.apl-footer-right {
  display: inline-flex;
  align-items: center;
  pointer-events: auto;
}

.apl-reset-btn {
  width: 2rem;
  height: 2rem;
}

/* Portrait (Tablet / Mobile) */
.apl-sticky[data-portrait="true"] .apl-overview {
  top: 23%;
  left: 0;
  right: 0;
  max-width: none;
  padding-inline: 1.25rem;
  text-align: center;
  transform: translateY(-50%);
}

.apl-sticky[data-portrait="true"] .apl-overline {
  justify-content: center;
}

.apl-sticky[data-portrait="true"] .apl-hero-spec {
  font-size: min(14vw, 8.2svh);
}

.apl-sticky[data-portrait="true"] .apl-hero-spec span {
  display: inline;
  margin-left: 0.22em;
}

.apl-sticky[data-portrait="true"] .apl-overview-note {
  margin: 0.65rem auto 0;
  max-width: 20rem;
  font-size: 0.8rem;
}

.apl-sticky[data-portrait="true"] .apl-action {
  display: none;
}

.apl-sticky[data-portrait="true"] .apl-setting {
  top: 41%;
  left: 50%;
  width: min(82vw, 24rem);
}

.apl-sticky[data-portrait="true"] .apl-dial-note {
  display: none;
}

.apl-sticky[data-portrait="true"] .apl-photo {
  left: 50%;
  top: 71%;
  width: min(88vw, 46svh);
  transform: translate(-50%, -50%);
}

.apl-sticky[data-portrait="true"] .apl-stage-head {
  top: 7.25rem;
}

@media (max-width: 767px) {
  .apl-track {
    height: 420svh;
  }
  .apl-stage-nav {
    top: 4.9rem;
    gap: 0.15rem;
    padding: 0.24rem;
  }
  .apl-stage-btn {
    padding: 0.42rem 0.72rem;
    font-size: 0.68rem;
    letter-spacing: -0.005em;
  }
  .apl-inspect {
    border-radius: 1.75rem;
    padding: 0.7rem 0.75rem;
    gap: 0.55rem;
    bottom: 4.25rem;
  }
  .apl-part-copy strong {
    font-size: 0.88rem;
  }
  .apl-part-desc {
    font-size: 0.72rem;
  }
  .apl-nav-btn {
    width: 2.15rem;
    height: 2.15rem;
  }
  .apl-footer-hint {
    font-size: 0.65rem;
  }
  /* Mobile-only Depth of Field vertical spacing: prevent overlap between f-stop numbers and image/focus control */
  .apl-sticky[data-portrait="true"] .apl-setting {
    top: 37%;
  }
  .apl-sticky[data-portrait="true"] .apl-photo {
    top: 74%;
    width: min(88vw, 41svh);
  }
  .apl-fstop {
    font-size: 1.85rem;
  }
  .apl-numbers button {
    font-size: 0.68rem;
    width: 28px;
  }
}

.abm-lens-gallery {
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

/* 35mm WebGL2 Film Reel (visual-only photography strip below Section 04 lens) */
.abm-film-reel-slot {
  position: relative;
  width: 100%;
  max-width: 100%;
  margin-top: clamp(2rem, 4vw, 3.25rem);
  padding-block: clamp(3.5rem, 8svh, 5.5rem);
  overflow-x: clip;
  overflow-y: visible;
  background: #ffffff;
}

.flr-root {
  position: relative;
  width: 100%;
  max-width: 100%;
}

.flr-band {
  position: relative;
  width: 100%;
  height: 36svh;
  min-height: 15rem;
  max-height: 24rem;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
}

.flr-band[data-dragging] {
  cursor: grabbing;
}

.flr-band[data-over] {
  cursor: pointer;
}

.flr-canvas {
  pointer-events: none;
  position: absolute;
  left: 0;
  right: 0;
  top: -45%;
  width: 100%;
  height: 190%;
  opacity: 0;
  transition: opacity 0.65s ease;
}

.flr-canvas.is-ready {
  opacity: 1;
}

.flr-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
  list-style: none;
}

.flr-plain {
  display: flex;
  gap: 0.75rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding: 1.5rem clamp(1rem, 4vw, 2.5rem);
  background: #121212;
  scrollbar-width: none;
}

.flr-plain::-webkit-scrollbar {
  display: none;
}

.flr-plain-item {
  flex: 0 0 min(70vw, 24rem);
  padding: 0;
  border: 0;
  background: transparent;
  scroll-snap-align: center;
  cursor: pointer;
}

.flr-plain-item img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  border-radius: 3px;
}

@media (max-width: 767px) {
  .abm-film-reel-slot {
    padding-block: clamp(2.5rem, 6svh, 4rem);
  }
  .flr-band {
    height: 36svh;
    min-height: 13.5rem;
  }
}

/* Editorial Horizontal Photography Carousel */
.pcr-root {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  width: 100%;
  max-width: 100%;
}

.pcr-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.pcr-counter {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  font-variant-numeric: tabular-nums;
  color: rgba(10, 10, 10, 0.56);
}

.pcr-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.pcr-btn {
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 999px;
  border: 1px solid rgba(10, 10, 10, 0.16);
  background: #ffffff;
  color: #0a0a0a;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, opacity 0.2s ease;
}

.pcr-btn:hover:not(:disabled) {
  background: #0a0a0a;
  border-color: #0a0a0a;
  color: #ffffff;
}

.pcr-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.pcr-btn:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 2px;
}

.pcr-viewport {
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-y pan-x;
  cursor: grab;
  padding-bottom: 0.25rem;
}

.pcr-viewport::-webkit-scrollbar {
  display: none;
}

.pcr-viewport.is-dragging {
  cursor: grabbing;
  scroll-snap-type: none;
  scroll-behavior: auto;
}

.pcr-viewport:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 4px;
  border-radius: 0.5rem;
}

.pcr-track {
  display: flex;
  align-items: flex-end;
  gap: clamp(1rem, 2vw, 1.75rem);
  width: max-content;
  max-width: none;
}

.pcr-slide {
  margin: 0;
  flex: 0 0 auto;
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.pcr-ratio-wide {
  width: clamp(17rem, 52vw, 40rem);
}

.pcr-ratio-square {
  width: clamp(15rem, 34vw, 26rem);
}

.pcr-ratio-tall {
  width: clamp(14rem, 28vw, 22rem);
}

.pcr-frame {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 0.5rem;
  border: 1px dashed rgba(10, 10, 10, 0.18);
  background: #fafafa;
  display: grid;
  place-items: center;
}

.pcr-ratio-wide .pcr-frame {
  aspect-ratio: 16 / 10;
}

.pcr-ratio-square .pcr-frame {
  aspect-ratio: 1 / 1;
}

.pcr-ratio-tall .pcr-frame {
  aspect-ratio: 4 / 5;
}

.pcr-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.pcr-caption {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  color: rgba(10, 10, 10, 0.54);
}

.pcr-dots {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.pcr-dot {
  width: 6px;
  height: 6px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: rgba(10, 10, 10, 0.18);
  cursor: pointer;
  transition: width 0.25s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease;
}

.pcr-dot.is-active {
  width: 22px;
  background: var(--color-ember, #e8363c);
}

.pcr-dot:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 2px;
}

@media (max-width: 767px) {
  .apl-track {
    height: 220svh;
  }
  .apl-inspect {
    border-radius: 1rem;
    padding: 0.55rem 0.6rem;
    gap: 0.45rem;
  }
  .apl-part-copy strong {
    font-size: 0.82rem;
  }
  .apl-part-copy span {
    font-size: 0.7rem;
  }
  .apl-reset-btn {
    display: none;
  }
  .pcr-ratio-wide,
  .pcr-ratio-square,
  .pcr-ratio-tall {
    width: 82vw;
  }
}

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
  if (!document.querySelector('style[data-about-modes-css="1"]')) {
    const style = document.createElement('style')
    style.setAttribute('data-about-modes-css', '1')
    style.textContent = STYLES
    document.head.appendChild(style)
  }
  if (!document.querySelector('link[data-vinyl-player-css="1"]')) {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = '/music/vinyl-player.css'
    link.setAttribute('data-vinyl-player-css', '1')
    document.head.appendChild(link)
  }
  if (!document.querySelector('link[data-comic-font="1"]')) {
    const fontLink = document.createElement('link')
    fontLink.rel = 'stylesheet'
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Bangers&display=swap'
    fontLink.setAttribute('data-comic-font', '1')
    document.head.appendChild(fontLink)
  }
}

function renderState(state: MountState) {
  const rm = prefersReducedMotion()
  state.entryRoot.render(
    <BeyondTheScreenEntry onEnter={enterPersonal} isTransitioning={state.transitioning} />
  )
  state.personalRoot.render(
    <PersonalModeExperience
      onExit={exitPersonal}
      isActive={state.mode === 'personal' && !state.transitioning}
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

let hydrationGateObserver: MutationObserver | null = null
let lifecycleStarted = false

function isAboutHydrationCommitted(): boolean {
  const hasAnnouncer = Boolean(document.querySelector('next-route-announcer'))
  if (!hasAnnouncer) return false
  const reduced = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  return reduced || document.documentElement.classList.contains('lenis')
}

function disconnectHydrationGate() {
  if (hydrationGateObserver) {
    hydrationGateObserver.disconnect()
    hydrationGateObserver = null
  }
}

function initLifecycle() {
  if (lifecycleStarted) return
  lifecycleStarted = true
  disconnectHydrationGate()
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

function waitForAboutHydration() {
  if (lifecycleStarted) return
  if (isAboutHydrationCommitted()) {
    window.setTimeout(initLifecycle, 0)
    return
  }
  if (window.MutationObserver && !hydrationGateObserver) {
    hydrationGateObserver = new MutationObserver(() => {
      if (isAboutHydrationCommitted()) {
        window.setTimeout(initLifecycle, 0)
      }
    })
    hydrationGateObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
      childList: true,
      subtree: true
    })
  }
}

if (document.readyState === 'complete') {
  waitForAboutHydration()
} else {
  window.addEventListener('load', waitForAboutHydration, { once: true })
}
