import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { GlassActionButton } from './GlassActionButton'
import { BeuiBookshelf, type BookshelfBook } from './BeuiBookshelf'
import { TestimonialHighlight, type Testimonial } from './TestimonialHighlight'

const ENTRY_SWEEP = {
  from: 'center' as const,
  colors: ['#0b3fb8', '#0a6cff', '#5aa9ff', '#d6e9ff']
}

export interface BeyondTheScreenEntryProps {
  onEnter: () => void
  isTransitioning: boolean
}

export function BeyondTheScreenEntry({ onEnter, isTransitioning }: BeyondTheScreenEntryProps) {
  // Single mode-switch button. Positioned at the top-right of the hero in the
  // ' entry-mount' slot — the same coordinates as the Personal-mode return button
  // so the switch appears to stay in one place while the page content changes.
  return (
    <GlassActionButton
      material="tinted"
      size="lg"
      className="bg-[#0a6cff] text-white"
      sweep={ENTRY_SWEEP}
      onAction={onEnter}
      isTransitioning={isTransitioning}
      disabled={isTransitioning}
      ariaLabel="Enter Beyond the Screen personal mode"
    >
      {/* Full label on desktop/tablet; short label on mobile (toggled by CSS). */}
      <span className="gab-label-full">Explore Beyond the Screen</span>
      <span className="gab-label-short" aria-hidden="true">Beyond the Screen</span>
    </GlassActionButton>
  )
}

export interface PersonalModeProps {
  onExit: () => void
  isActive: boolean
  isTransitioning: boolean
  reducedMotion: boolean
}

const LIBRARY_BOOKS: readonly BookshelfBook[] = [
  // Books I've Read (5)
  { id: 'warmth', title: 'Warmth', group: "Read", color: '#e8a8b8', textColor: '#26161c', accent: '#7c2f44', thickness: 34 },
  { id: 'tips-to-study-better', title: 'Tips to Study Better', group: 'Read', color: '#f2cf5b', textColor: '#1f1907', accent: '#8c6500', thickness: 32 },
  { id: 'can-we-be-strangers-again', title: 'Can We Be Strangers Again?', group: 'Read', color: '#b9dcc0', textColor: '#16261a', accent: '#2f6b3e', thickness: 38 },
  { id: 'until-love-sets-us-apart', title: 'Until Love Sets Us Apart', group: 'Read', color: '#f7f6f2', textColor: '#1c1917', accent: '#e8363c', thickness: 36 },
  { id: 'designing-data-intensive-apps', title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', group: 'Read', color: '#1d4f5f', textColor: '#fafaf9', accent: '#7fd1e2', thickness: 54 },

  // Science, Technology & Engineering (10)
  { id: 'what-if', title: 'What If?', author: 'Randall Munroe', group: 'Science', color: '#c44536', textColor: '#fafaf9', accent: '#ffd2c8', thickness: 38 },
  { id: 'thing-explainer', title: 'Thing Explainer', author: 'Randall Munroe', group: 'Science', color: '#1f4e79', textColor: '#fafaf9', accent: '#9cc9f5', thickness: 44 },
  { id: 'the-way-things-work-now', title: 'The Way Things Work Now', author: 'David Macaulay', group: 'Engineering', color: '#b88b3b', textColor: '#1c1917', accent: '#2e1f08', thickness: 50 },
  { id: 'how-to-invent-everything', title: 'How to Invent Everything', author: 'Ryan North', group: 'Science', color: '#3f5d47', textColor: '#fafaf9', accent: '#c9e0ce', thickness: 42 },
  { id: 'hello-world', title: 'Hello World', author: 'Hannah Fry', group: 'Tech', color: '#2b2f36', textColor: '#fafaf9', accent: '#e8363c', thickness: 36 },
  { id: 'the-code-book', title: 'The Code Book', author: 'Simon Singh', group: 'Tech', color: '#6e2c30', textColor: '#fafaf9', accent: '#f3b7ba', thickness: 40 },
  { id: 'the-boy-who-harnessed-the-wind', title: 'The Boy Who Harnessed the Wind', author: 'William Kamkwamba', group: 'Engineering', color: '#b55233', textColor: '#fafaf9', accent: '#f7d1c0', thickness: 36 },
  { id: 'the-design-of-everyday-things', title: 'The Design of Everyday Things', author: 'Don Norman', group: 'Design', color: '#d8d0be', textColor: '#1c1917', accent: '#e8363c', thickness: 38 },
  { id: 'the-cartoon-guide-to-physics', title: 'The Cartoon Guide to Physics', author: 'Larry Gonick', group: 'Science', color: '#333a63', textColor: '#fafaf9', accent: '#c5cdf5', thickness: 34 },
  { id: 'the-innovators', title: 'The Innovators', author: 'Walter Isaacson', group: 'Tech', color: '#1f2328', textColor: '#fafaf9', accent: '#a8b3c2', thickness: 52 },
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

const FAVORITE_QUOTES: readonly Testimonial[] = [
  {
    name: 'Krishna Das',
    quote: "We'll see what happens next; what's happening right now is already hard enough to watch.",
    highlight: 'already hard enough to watch',
    href: 'https://www.linkedin.com/in/krishna-das-a897303a3/',
  },
  {
    name: 'Dilip Chaudhary',
    quote: 'Take your work seriously, but never yourself. A little laughter makes the hard days easier and the journey worth it.',
    highlight: 'makes the hard days easier',
    href: 'https://www.linkedin.com/in/dilip-chaudhary-5816aa393/',
  },
  {
    name: 'Sai Ganesh',
    quote: "The effort you put into learning today will open doors you haven't even imagined tomorrow.",
    highlight: "open doors you haven't even imagined",
    href: 'https://www.linkedin.com/in/saiganesh-yalamanchi-714801309/',
  },
  {
    name: 'Pragnesh Shah',
    quote: 'True education is not just about gaining knowledge; it is about questioning ideas, thinking independently, and helping others learn.',
    highlight: 'thinking independently, and helping others learn',
    href: 'https://www.linkedin.com/in/pragneshshah22/',
  },
] as const

const MARVEL_TOP_THREE = [
  {
    rank: '01',
    title: 'Avengers: Endgame',
    year: '2019',
    src: '/about/marvel/marvel-avengers-endgame.jpg',
    alt: 'Avengers: Endgame (2019) theatrical poster'
  },
  {
    rank: '02',
    title: 'Spider-Man: No Way Home',
    year: '2021',
    src: '/about/marvel/marvel-spiderman-no-way-home.jpg',
    alt: 'Spider-Man: No Way Home (2021) theatrical poster'
  },
  {
    rank: '03',
    title: 'Iron Man',
    year: '2008',
    src: '/about/marvel/marvel-iron-man.jpg',
    alt: 'Iron Man (2008) theatrical poster'
  }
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
    // Instant reveal: the incoming personal content appears fully and immediately —
    // no fade or slide animation on mode entry.
    const items = rootRef.current.querySelectorAll<HTMLElement>('[data-abm-reveal]')
    gsap.set(items, { opacity: 1, y: 0, clearProps: 'transform' })
  }, [isActive])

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

          {/* Where It All Started + My Marvel Top Three */}
          <div className="abm-editorial" aria-label="Where It All Started and My Marvel Top Three">
            {/* Left Column — Where It All Started */}
            <div className="abm-journey" aria-labelledby="abm-journey-heading">
              <div className="abm-editorial-head">
                <p className="abm-editorial-eyebrow">WHERE IT ALL STARTED</p>
                <h3 id="abm-journey-heading" className="abm-editorial-title">A small full circle.</h3>
              </div>

              <ol className="abm-journey-timeline" aria-label="Creative and technical journey">
                <li className="abm-journey-step">
                  <span className="abm-journey-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
                    </svg>
                  </span>
                  <span className="abm-journey-step-title">Drawing</span>
                  <span className="abm-journey-step-sub">The beginning</span>
                </li>

                <li className="abm-journey-step">
                  <span className="abm-journey-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                  </span>
                  <span className="abm-journey-step-title">Tech</span>
                  <span className="abm-journey-step-sub">A new curiosity</span>
                </li>

                <li className="abm-journey-step abm-journey-step-accent">
                  <span className="abm-journey-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19l7-7 3 3-7 7-3-3Z" />
                      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z" />
                      <path d="M2 2l7.586 7.586" />
                      <circle cx="11" cy="11" r="2" />
                    </svg>
                  </span>
                  <span className="abm-journey-step-title">Design</span>
                  <span className="abm-journey-step-sub">Both, together</span>
                </li>
              </ol>

              <div className="abm-journey-quotes">
                <TestimonialHighlight testimonials={FAVORITE_QUOTES} interval={6500} />
              </div>
            </div>

            {/* Right Column — My Marvel Top Three */}
            <div className="abm-marvel" aria-labelledby="abm-marvel-heading">
              <div className="abm-editorial-head">
                <p className="abm-editorial-eyebrow">MOVIE NIGHT FAVOURITES</p>
                <h3 id="abm-marvel-heading" className="abm-editorial-title">My Marvel top three.</h3>
              </div>

              <ol className="abm-marvel-grid">
                {MARVEL_TOP_THREE.map(film => (
                  <li key={film.rank} className="abm-marvel-item">
                    <figure className="abm-marvel-figure">
                      <div className="abm-marvel-frame">
                        <div className="abm-marvel-poster">
                          <img
                            src={film.src}
                            alt={film.alt}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                          />
                        </div>
                      </div>
                      <figcaption className="abm-marvel-caption">
                        <span className="abm-marvel-name">{film.title}</span>
                        <span className="abm-marvel-year">{film.year}</span>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ol>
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
              <p className="abm-section-sub">Books I&rsquo;ve read alongside science, technology, and engineering favourites.</p>
            </div>
          </div>

          <div className="abm-shelf-stage" data-abm-slot="bookshelf">
            <BeuiBookshelf
              books={LIBRARY_BOOKS}
              defaultValue="designing-data-intensive-apps"
            />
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
