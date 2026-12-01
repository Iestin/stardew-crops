export type Season = 'spring' | 'summer' | 'fall' | 'winter'

export type SeedSource = 'pierre' | 'joja' | 'oasis' | 'travelingCart' | 'eggFestival'

export interface Crop {
  id: string
  name: string
  seasons: Season[]
  growthDays: number
  /** Days between harvests after the first one; null if the crop dies on harvest. */
  regrowDays: number | null
  seedPrice: number
  /** Base (normal quality) sell price per item. */
  sellPrice: number
  /** Items per harvest, e.g. Blueberry gives 3. */
  yieldPerHarvest: number
  seedSource: SeedSource
  note?: string
}
