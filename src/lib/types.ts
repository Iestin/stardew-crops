export type Season = 'spring' | 'summer' | 'fall' | 'winter'

/** Seasons where crops grow outdoors. */
export type GrowingSeason = Exclude<Season, 'winter'>

export type SeedSource = 'pierre' | 'joja' | 'oasis' | 'travelingCart' | 'eggFestival' | 'found'

export interface SeedOption {
  source: SeedSource
  /** Gold per seed; 0 for seeds found for free. */
  price: number
}

export interface Crop {
  id: string
  name: string
  seasons: Season[]
  growthDays: number
  /** Days between harvests after the first one; null if the crop dies on harvest. */
  regrowDays: number | null
  /** Where seeds can come from. The first option is the default. */
  seedSources: SeedOption[]
  /** Base (normal quality) sell price per item. */
  sellPrice: number
  /** Items per harvest, e.g. Blueberry gives 3. */
  yieldPerHarvest: number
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
  /** Defaults to the crop's first seed source. */
  seedSource?: SeedSource
}

export interface PlantingResult {
  growthDays: number
  seedPrice: number
  harvests: number
  seedsBought: number
  itemsHarvested: number
  cost: number
  revenue: number
  profit: number
}

/** One line in a custom table. Professions live on the table, since they're per farmer. */
export interface CustomRow {
  id: string
  cropId: string
  season: Season
  plantDay: number
  plots: number
  fertilizer: Fertilizer
  seedSource?: SeedSource
}

/** One fruit tree line in a custom table. */
export interface CustomTreeRow {
  id: string
  treeId: string
  /** Any season, winter included: saplings grow all year. */
  plantSeason: Season
  plantDay: number
  trees: number
  /** Greenhouse or Ginger Island: fruits every season. */
  everySeason: boolean
}

export interface CustomTable {
  id: string
  name: string
  agriculturist: boolean
  tiller: boolean
  rows: CustomRow[]
  treeRows: CustomTreeRow[]
  /** How many years of fruit to count for the tree rows. */
  treeYears: number
}

export interface FruitTree {
  id: string
  name: string
  /** The season it fruits in outdoors. */
  season: GrowingSeason
  /** Gold for one sapling; 0 when it's bought with something other than gold. */
  saplingPrice: number
  saplingSource: 'pierre' | 'islandTrader'
  /** Base (normal quality) sell price per fruit. */
  fruitPrice: number
  note?: string
}

export interface TreePlanting {
  tree: FruitTree
  plantSeason: Season
  /** Day of the season the sapling goes in, 1-28. */
  plantDay: number
  trees: number
  /** Greenhouse or Ginger Island: fruits every season. */
  everySeason: boolean
  tiller: boolean
  /** How long to count, from the planting day. */
  years: number
}

export interface TreeResult {
  fruit: number
  /** Fruit in the first season it produces, which depends on the planting day. */
  firstSeasonFruit: number
  cost: number
  revenue: number
  profit: number
}
