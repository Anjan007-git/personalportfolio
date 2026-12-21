import React, { useEffect } from 'react'

/**
 * GlassActionButton — a liquid-glass action button.
 *
 * Visual reference:
 *   - material="tinted", size="lg"
 *   - className="bg-[#0a6cff] text-white"
 *   - blue liquid palette: ['#0b3fb8', '#0a6cff', '#5aa9ff', '#d6e9ff']
 *
 * This is a pure presentational button: it renders the glass/tinted surface, the
 * label, and the forward arrow, and fires `onAction`/`onClick` when pressed.
 * The mode transition itself (fade, blur, restrained upward reveal) is coordinated
 * by the caller in `about-modes-entry.tsx`. This component no longer renders any
 * liquid wave, sweep portal, or page-pull transform.
 */

export const BLUE_PALETTE = ['#0b3fb8', '#0a6cff', '#5aa9ff', '#d6e9ff']

export interface GlassSweepConfig {
  from: 'center' | 'left' | 'right'
  colors: string[]
}

export interface GlassActionButtonProps {
  children?: React.ReactNode
  label?: string
  /** Fired together with onAction (convenience alias). */
  onClick?: () => void
  /** Fired on press; the caller triggers the mode switch here. */
  onAction?: () => void
  material?: 'tinted' | 'glass'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  /** Accepted for API compatibility with the reference usage; ignored. */
  sweep?: GlassSweepConfig
  disabled?: boolean
  /** Accepted for API compatibility; transition orchestrated by caller. */
  isTransitioning?: boolean
  ariaLabel?: string
}

let cssInjected = false

function ensureGlassCss() {
  if (cssInjected) return
  cssInjected = true
  const style = document.createElement('style')
  style.setAttribute('data-gab-css', '1')
  style.textContent = `
.gab {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.22);
  font-family: inherit;
  font-weight: 500;
  line-height: 1;
  color: #fff;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.2s ease, box-shadow 0.25s ease, filter 0.25s ease;
}
.gab:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.gab:disabled { opacity: 0.6; cursor: wait; pointer-events: none; }
.gab-sm { height: 2.25rem; padding: 0 1rem; font-size: 0.8125rem; }
.gab-md { height: 2.625rem; padding: 0 1.25rem; font-size: 0.875rem; }
.gab-lg { height: 3rem; padding: 0 1.5rem; font-size: 0.95rem; }
.gab-glass {
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: inherit;
  background: radial-gradient(120% 150% at 50% 0%, rgba(255,255,255,0.18), rgba(255,255,255,0.04) 55%, rgba(255,255,255,0.09));
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  mix-blend-mode: screen;
}
.gab-tinted .gab-glass { background: radial-gradient(120% 150% at 50% 0%, rgba(255,255,255,0.22), rgba(255,255,255,0.06) 55%, rgba(255,255,255,0.12)); }
.gab-shine {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.3) 45%, transparent 70%);
  transform: translateX(-120%);
  pointer-events: none;
}
.gab:hover:not(:disabled) .gab-shine { animation: gabShine 0.7s ease forwards; }
@keyframes gabShine { to { transform: translateX(120%); } }
.gab-label { position: relative; z-index: 2; }
.gab-arrow {
  display: inline-flex;
  align-items: center;
  margin-left: 0.5rem;
  opacity: 0.78;
  transform: translateX(0);
  transition: transform 0.25s ease, opacity 0.25s ease;
  vertical-align: middle;
}
.gab:hover:not(:disabled) .gab-arrow { transform: translateX(4px); opacity: 1; }
@media (prefers-reduced-motion: reduce) {
  .gab-arrow { transition: none; transform: none; }
}
@media (max-width: 767px) {
  [data-about-modes="entry-mount"] .gab { width: 100%; justify-content: space-between; }
}
`
  document.head.appendChild(style)
}

export function GlassActionButton(props: GlassActionButtonProps) {
  const {
    children,
    label,
    onClick,
    onAction,
    material = 'tinted',
    size = 'lg',
    className,
    disabled,
    ariaLabel
  } = props

  useEffect(() => {
    ensureGlassCss()
  }, [])

  const handleClick = () => {
    if (disabled) return
    onClick?.()
    onAction?.()
  }

  return (
    <button
      type="button"
      className={`gab gab-${size} ${material === 'tinted' ? 'gab-tinted' : ''} ${className ?? ''}`}
      onClick={handleClick}
      disabled={disabled}
      aria-label={ariaLabel}
      data-gab="button"
    >
      <span className="gab-glass" aria-hidden="true" />
      <span className="gab-shine" aria-hidden="true" />
      <span className="gab-label">
        {children ?? label}
        <span className="gab-arrow" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10" />
            <path d="M9 4l4 4-4 4" />
          </svg>
        </span>
      </span>
    </button>
  )
}
