import React, { type CSSProperties } from 'react'

export type ComicTextProps = {
  children: string
  className?: string
  style?: CSSProperties
  fontSize?: number
}

/**
 * ComicText — faithful, dependency-free port of Magic UI's ComicText.
 * Features the classic Bangers display typeface, yellow (#FACC15) fill with
 * red (#EF4444) halftone dot matrix clipped to text, crisp black ink outline,
 * subtle italic skew, and stacked comic drop-shadow.
 */
export function ComicText({
  children,
  className = '',
  style,
  fontSize = 5,
}: ComicTextProps) {
  const dotColor = '#EF4444'
  const backgroundColor = '#FACC15'

  return (
    <span
      className={className ? `abm-comic-text ${className}` : 'abm-comic-text'}
      style={{
        display: 'inline-block',
        userSelect: 'none',
        fontSize: `clamp(${(fontSize * 0.68).toFixed(2)}rem, 3.1vw, ${fontSize}rem)`,
        fontFamily: "'Bangers', 'Impact', 'Arial Black', sans-serif",
        fontWeight: 900,
        lineHeight: 1.08,
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
        transform: 'skewX(-10deg)',
        transformOrigin: 'left center',
        WebkitTextStroke: `${Math.max(1.2, fontSize * 0.55).toFixed(1)}px #000000`,
        paintOrder: 'stroke fill',
        backgroundColor,
        backgroundImage: `radial-gradient(circle at 1px 1px, ${dotColor} 1.15px, transparent 0)`,
        backgroundSize: '6px 6px',
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
        filter:
          'drop-shadow(0.055em 0.055em 0 #000000) drop-shadow(0.03em 0.03em 0 #EF4444)',
        paddingRight: '0.12em',
        paddingBottom: '0.06em',
        ...style,
      }}
    >
      {children}
    </span>
  )
}
