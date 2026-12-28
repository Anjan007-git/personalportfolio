export type ReelItem = {
  src: string
  alt: string
  title?: string
  caption?: string
  href?: string
}

/**
 * Centralized Film Reel photography list.
 * Replace the URLs below with your own image paths (e.g. "/about/photos/01.jpg")
 * without modifying FilmReel.tsx or its animation logic.
 */
const FILM_BASE = 'https://reacthive.dev/library/photos/film'

export const FILM_REEL_ITEMS: readonly ReelItem[] = [
  { src: `${FILM_BASE}/hvar-square.webp`, alt: 'People crossing a stone town square under a bell tower' },
  { src: `${FILM_BASE}/agnes.webp`, alt: 'A woman in a brown jumper standing in front of the sea' },
  { src: `${FILM_BASE}/villa-pool.webp`, alt: 'A hotel pool under palm trees, sun loungers along the far side' },
  { src: `${FILM_BASE}/coast-morning.webp`, alt: 'A wide empty beach with mountains across the bay' },
  { src: `${FILM_BASE}/rust-wall.webp`, alt: 'A small car parked in front of a rusted steel wall' },
  { src: `${FILM_BASE}/ama.webp`, alt: 'A woman with curly hair in a red patterned top, trees behind her' },
  { src: `${FILM_BASE}/hvar-beach.webp`, alt: 'A crowded pebble beach with a lifeguard tower' },
  { src: `${FILM_BASE}/villa-terrace.webp`, alt: 'A terrace looking over pine trees to the sea' },
  { src: `${FILM_BASE}/lifeguard.webp`, alt: 'A lifeguard chair on a quiet beach in the morning' },
  { src: `${FILM_BASE}/yellow-cup.webp`, alt: 'A yellow cup casting a long shadow on a stone floor' },
  { src: `${FILM_BASE}/noon.webp`, alt: 'A woman with her eyes closed in bright midday light' },
  { src: `${FILM_BASE}/hvar-lane.webp`, alt: 'A woman walking a dog down a lane between fields' },
  { src: `${FILM_BASE}/shingle.webp`, alt: 'A shingle beach running out to a low island' },
  { src: `${FILM_BASE}/tomas.webp`, alt: 'A young man in a red fleece jacket looking away, dry grass behind' },
  { src: `${FILM_BASE}/island.webp`, alt: 'A small rocky island in a calm green sea' },
  { src: `${FILM_BASE}/grass.webp`, alt: 'A woman sitting in tall grass by the water' },
] as const
