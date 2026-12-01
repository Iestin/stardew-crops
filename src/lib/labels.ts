import type { Fertilizer, SeedSource } from './types'

/** Kept short because they sit inside a table cell. */
export const SEED_SOURCE_LABELS: Record<SeedSource, string> = {
  pierre: 'Pierre',
  joja: 'Joja',
  oasis: 'Oasis',
  travelingCart: 'Cart',
  eggFestival: 'Festival',
  found: 'Found',
}

export const FERTILIZER_LABELS: Record<Fertilizer, string> = {
  none: 'None',
  speedGro: 'Speed-Gro',
  deluxeSpeedGro: 'Deluxe',
  hyperSpeedGro: 'Hyper',
}
