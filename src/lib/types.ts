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

export type Fertilizer = 'none' | 'speedGro' | 'deluxeSpeedGro' | 'hyperSpeedGro'

export interface Modifiers {
  fertilizer: Fertilizer
  /** Farming level 10 profession: crops grow 10% faster. */
  agriculturist: boolean
  /** Farming level 5 profession: crops sell for 10% more. */
  tiller: boolean
}

export interface Planting {
  crop: Crop
  season: Season
  /** Day of the season the seeds go in, 1-28. */
  plantDay: number
  plots: number
  modifiers: Modifiers
}

export interface PlantingResult {
  growthDays: number
  harvests: number
  seedsBought: number
  itemsHarvested: number
  cost: number
  revenue: number
  profit: number
}
