import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

export interface BeyondTheScreenEntryProps {
  onEnter: () => void
  isTransitioning: boolean
}

export function BeyondTheScreenEntry({ onEnter, isTransitioning }: BeyondTheScreenEntryProps) {
  return (
    <div className="abm-entry" data-about-modes="entry-card">
      <div className="abm-entry-inner">
        <div className="abm-entry-copy">
          <div className="abm-entry-kicker">
            <span className="abm-entry-dot" aria-hidden="true" />
            <span>Personal Edition</span>
          </div>
          <h2 className="abm-entry-title">Beyond the Screen</h2>
          <p className="abm-entry-desc">
            Step away from the code to discover my personal side — books, vinyl, photography, and the stories behind the engineer.
          </p>
        </div>

        <button
          type="button"
          className="abm-btn abm-btn-enter"
          onClick={onEnter}
          disabled={isTransitioning}
          aria-label="Enter Beyond the Screen personal mode"
        >
          <span>Explore Beyond the Screen</span>
          <span className="abm-btn-icon" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  )
}

export interface PersonalModeProps {
  onExit: () => void
  isActive: boolean
  isTransitioning: boolean
  reducedMotion: boolean
}

const BOOK_SLOTS = [
  { id: 'book-01', index: '01', title: 'Book Title Slot', author: 'Author Name', note: 'Short reflection or favourite takeaway will go here.' },
  { id: 'book-02', index: '02', title: 'Book Title Slot', author: 'Author Name', note: 'Short reflection or favourite takeaway will go here.' },
  { id: 'book-03', index: '03', title: 'Book Title Slot', author: 'Author Name', note: 'Short reflection or favourite takeaway will go here.' },
  { id: 'book-04', index: '04', title: 'Book Title Slot', author: 'Author Name', note: 'Short reflection or favourite takeaway will go here.' }
] as const

const PHOTO_SLOTS = [
  { id: 'photo-01', ratio: 'tall', label: 'Frame 01', caption: 'Location / lighting note placeholder' },
  { id: 'photo-02', ratio: 'wide', label: 'Frame 02', caption: 'Location / lighting note placeholder' },
  { id: 'photo-03', ratio: 'square', label: 'Frame 03', caption: 'Location / lighting note placeholder' },
  { id: 'photo-04', ratio: 'square', label: 'Frame 04', caption: 'Location / lighting note placeholder' }
] as const

const CINEMA_SLOTS = [
  { id: 'film-01', index: '01', title: 'Feature Film Slot', meta: 'Year · Director', note: 'Why this film stayed with me.' },
  { id: 'film-02', index: '02', title: 'Feature Film Slot', meta: 'Year · Director', note: 'Why this film stayed with me.' },
  { id: 'film-03', index: '03', title: 'Feature Film Slot', meta: 'Year · Director', note: 'Why this film stayed with me.' }
] as const

const SPIDERMAN_SLOTS = [
  { id: 'spidey-01', label: 'Chapter I', title: 'Poster Slot' },
  { id: 'spidey-02', label: 'Chapter II', title: 'Poster Slot' },
  { id: 'spidey-03', label: 'Chapter III', title: 'Poster Slot' }
] as const

export function PersonalModeExperience({
  onExit,
  isActive,
  isTransitioning,
  reducedMotion
}: PersonalModeProps) {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const topButtonRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!isActive || !rootRef.current) return
    const items = rootRef.current.querySelectorAll<HTMLElement>('[data-abm-reveal]')
    if (reducedMotion) {
      gsap.set(items, { opacity: 1, y: 0, clearProps: 'transform' })
      return
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
          stagger: 0.08,
          clearProps: 'transform'
        }
      )
    }, rootRef)

    return () => ctx.revert()
  }, [isActive, reducedMotion])

  useEffect(() => {
    if (isActive && topButtonRef.current) {
      const t = window.setTimeout(() => topButtonRef.current?.focus({ preventScroll: true }), 120)
      return () => window.clearTimeout(t)
    }
  }, [isActive])

  return (
    <div ref={rootRef} className="abm-personal" data-about-modes="personal-inner">
      {/* Compact top return bar (intentionally minimal, not a heavy sticky header) */}
      <div className="abm-top-return" data-abm-reveal>
        <div className="abm-wrap abm-top-return-inner">
          <div className="abm-mode-pill" aria-label="Current mode: Beyond the Screen">
            <span className="abm-entry-dot" aria-hidden="true" />
            <span>Beyond the Screen</span>
          </div>
          <button
            ref={topButtonRef}
            type="button"
            className="abm-btn abm-btn-return-compact"
            onClick={onExit}
            disabled={isTransitioning}
            aria-label="Back to Professional Profile"
          >
            <span className="abm-btn-icon abm-btn-icon-back" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 8H3M7 4 3 8l4 4" />
              </svg>
            </span>
            <span>Back to Professional Profile</span>
          </button>
        </div>
      </div>

      {/* Personal Mode Intro Header */}
      <header className="abm-hero" data-abm-reveal>
        <div className="abm-wrap">
          <p className="abm-eyebrow">(Beyond the Screen · Personal Archive)</p>
          <h1 className="abm-hero-title">
            The person <em>behind</em> the terminal.
          </h1>
          <p className="abm-hero-sub">
            A curated personal space for the books, records, frames, and films that shape how I see design and life. Personal entries below are structured placeholders ready for real content.
          </p>
        </div>
      </header>

      {/* 01 — A Little More About Me */}
      <section className="abm-section" aria-labelledby="abm-sec-01" data-abm-reveal>
        <div className="abm-wrap">
          <div className="abm-section-head">
            <span className="abm-num">01</span>
            <h2 id="abm-sec-01" className="abm-section-title">A Little More About Me</h2>
          </div>

          <div className="abm-about-grid">
            <div className="abm-portrait-frame" role="img" aria-label="Portrait placeholder for personal mode">
              <div className="abm-portrait-placeholder">
                <span className="abm-placeholder-tag">PORTRAIT · 4:5</span>
                <p className="abm-placeholder-caption">Space reserved for a personal candid photograph.</p>
              </div>
            </div>

            <div className="abm-about-copy">
              <p className="abm-lead-note">
                Personal biography placeholder — a few warm, unhurried paragraphs about life outside engineering, everyday curiosities, and what energizes me off the clock.
              </p>
              <div className="abm-meta-grid">
                <div className="abm-meta-card">
                  <span className="abm-meta-label">Currently Exploring</span>
                  <span className="abm-meta-value">Placeholder entry</span>
                </div>
                <div className="abm-meta-card">
                  <span className="abm-meta-label">Outside Work</span>
                  <span className="abm-meta-value">Placeholder entry</span>
                </div>
                <div className="abm-meta-card">
                  <span className="abm-meta-label">Favourite Ritual</span>
                  <span className="abm-meta-value">Placeholder entry</span>
                </div>
                <div className="abm-meta-card">
                  <span className="abm-meta-label">Note</span>
                  <span className="abm-meta-value">No fabricated entries</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — My Bookshelf */}
      <section className="abm-section abm-section-alt" aria-labelledby="abm-sec-02" data-abm-reveal>
        <div className="abm-wrap">
          <div className="abm-section-head">
            <span className="abm-num">02</span>
            <div>
              <h2 id="abm-sec-02" className="abm-section-title">My Bookshelf</h2>
              <p className="abm-section-sub">Structured for a future interactive bookshelf component.</p>
            </div>
          </div>

          <div className="abm-books-grid" data-abm-slot="bookshelf">
            {BOOK_SLOTS.map(book => (
              <article key={book.id} className="abm-book-card">
                <div className="abm-book-cover" aria-hidden="true">
                  <span className="abm-book-spine" />
                  <span className="abm-placeholder-tag">COVER {book.index}</span>
                </div>
                <div className="abm-book-meta">
                  <h3 className="abm-card-title">{book.title}</h3>
                  <p className="abm-card-sub">{book.author}</p>
                  <p className="abm-card-note">{book.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — Currently on Repeat */}
      <section className="abm-section" aria-labelledby="abm-sec-03" data-abm-reveal>
        <div className="abm-wrap">
          <div className="abm-section-head">
            <span className="abm-num">03</span>
            <div>
              <h2 id="abm-sec-03" className="abm-section-title">Currently on Repeat</h2>
              <p className="abm-section-sub">Prepared for a future custom vinyl player — no audio autoplays.</p>
            </div>
          </div>

          <div className="abm-vinyl-panel" data-abm-slot="vinyl-player">
            <div className="abm-vinyl-visual" aria-hidden="true">
              <div className="abm-vinyl-sleeve">
                <span className="abm-placeholder-tag">ALBUM ART</span>
              </div>
              <div className="abm-vinyl-disc">
                <div className="abm-vinyl-label">
                  <span>SIDE A</span>
                </div>
              </div>
            </div>

            <div className="abm-vinyl-info">
              <span className="abm-eyebrow">Track Slot · Ready for Player</span>
              <h3 className="abm-vinyl-title">Track Title Placeholder</h3>
              <p className="abm-vinyl-artist">Artist Name · Album · Year</p>
              <div className="abm-vinyl-controls-preview" aria-label="Future player controls placeholder">
                <span className="abm-vinyl-chip">No autoplay</span>
                <span className="abm-vinyl-chip">Interactive player slot</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — Through My Lens */}
      <section className="abm-section abm-section-alt" aria-labelledby="abm-sec-04" data-abm-reveal>
        <div className="abm-wrap">
          <div className="abm-section-head">
            <span className="abm-num">04</span>
            <div>
              <h2 id="abm-sec-04" className="abm-section-title">Through My Lens</h2>
              <p className="abm-section-sub">Responsive gallery layout ready for a future photography carousel.</p>
            </div>
          </div>

          <div className="abm-photo-grid" data-abm-slot="photography-gallery">
            {PHOTO_SLOTS.map(photo => (
              <figure key={photo.id} className={`abm-photo-tile abm-photo-${photo.ratio}`}>
                <div className="abm-photo-frame">
                  <span className="abm-placeholder-tag">{photo.label}</span>
                </div>
                <figcaption className="abm-photo-caption">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — My Cinema Universe */}
      <section className="abm-section" aria-labelledby="abm-sec-05" data-abm-reveal>
        <div className="abm-wrap">
          <div className="abm-section-head">
            <span className="abm-num">05</span>
            <div>
              <h2 id="abm-sec-05" className="abm-section-title">My Cinema Universe</h2>
              <p className="abm-section-sub">Editorial movie shelf with a dedicated Spider-Man collection area.</p>
            </div>
          </div>

          <div className="abm-cinema-grid" data-abm-slot="cinema-universe">
            {CINEMA_SLOTS.map(film => (
              <article key={film.id} className="abm-film-card">
                <div className="abm-film-poster" aria-hidden="true">
                  <span className="abm-placeholder-tag">POSTER {film.index}</span>
                </div>
                <h3 className="abm-card-title">{film.title}</h3>
                <p className="abm-card-sub">{film.meta}</p>
                <p className="abm-card-note">{film.note}</p>
              </article>
            ))}
          </div>

          {/* Dedicated Spider-Man Collection */}
          <div className="abm-spidey-block" data-abm-slot="spiderman-collection">
            <div className="abm-spidey-head">
              <span className="abm-entry-dot" aria-hidden="true" />
              <h3 className="abm-spidey-title">Spider-Man Collection</h3>
              <span className="abm-spidey-tag">Dedicated Shelf</span>
            </div>
            <div className="abm-spidey-grid">
              {SPIDERMAN_SLOTS.map(item => (
                <div key={item.id} className="abm-spidey-card">
                  <div className="abm-spidey-poster">
                    <span className="abm-placeholder-tag">{item.label}</span>
                  </div>
                  <p className="abm-card-sub">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Return CTA */}
      <footer className="abm-bottom-return" data-abm-reveal>
        <div className="abm-wrap abm-bottom-return-inner">
          <p className="abm-bottom-note">Ready to head back to the engineering side?</p>
          <button
            type="button"
            className="abm-btn abm-btn-return-large"
            onClick={onExit}
            disabled={isTransitioning}
          >
            <span className="abm-btn-icon abm-btn-icon-back" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 8H3M7 4 3 8l4 4" />
              </svg>
            </span>
            <span>Back to Professional Profile</span>
          </button>
        </div>
      </footer>
    </div>
  )
}
