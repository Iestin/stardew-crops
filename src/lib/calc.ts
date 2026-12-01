import type {
  Crop,
  Fertilizer,
  GrowingSeason,
  Modifiers,
  Planting,
  PlantingResult,
  Season,
  SeedSource,
} from './types'

export const DAYS_PER_SEASON = 28

export const SEASON_ORDER: Season[] = ['spring', 'summer', 'fall', 'winter']

/** No crops grow outdoors in winter. */
export const GROWING_SEASONS: GrowingSeason[] = ['spring', 'summer', 'fall']

export const FERTILIZER_SPEED: Record<Fertilizer, number> = {
  none: 0,
  speedGro: 0.1,
  deluxeSpeedGro: 0.25,
  hyperSpeedGro: 0.33,
}

/** Gold price per bag at Pierre's. Hyper Speed-Gro costs Qi Gems, so it counts as 0 gold. */
export const FERTILIZER_PRICE: Record<Fertilizer, number> = {
  none: 0,
  speedGro: 100,
  deluxeSpeedGro: 150,
  hyperSpeedGro: 0,
}

const AGRICULTURIST_SPEED = 0.1
const TILLER_PRICE_BONUS = 1.1

/**
 * Days from planting to first harvest, after speed bonuses.
 *
 * The game removes ceil(growthDays * totalSpeedBonus) days, and the bonuses add together.
 */
export function growthDays(crop: Crop, modifiers: Modifiers): number {
  const speedBonus =
    FERTILIZER_SPEED[modifiers.fertilizer] + (modifiers.agriculturist ? AGRICULTURIST_SPEED : 0)
  // The small epsilon stops float noise (20 * 0.35 = 7.000000000000001) from rounding up a whole day.
  const daysRemoved = Math.ceil(crop.growthDays * speedBonus - 1e-9)
  return Math.max(1, crop.growthDays - daysRemoved)
}

/**
 * Last day (counted from day 1 of the planting season) the crop can still be harvested.
 *
 * Crops that grow in back-to-back seasons (Corn: summer + fall) survive the season change.
 */
export function lastHarvestDay(crop: Crop, season: Season): number {
  let seasonsInARow = 0
  for (let i = SEASON_ORDER.indexOf(season); i < SEASON_ORDER.length; i++) {
    if (!crop.seasons.includes(SEASON_ORDER[i])) break
    seasonsInARow++
  }
  return seasonsInARow * DAYS_PER_SEASON
}

/**
 * Number of harvests per plot. Single-harvest crops are assumed to be replanted on harvest day.
 */
export function harvestCount(planting: Planting): number {
  const { crop, season, plantDay, modifiers } = planting
  const daysAvailable = lastHarvestDay(crop, season) - plantDay
  const days = growthDays(crop, modifiers)

  if (daysAvailable < days) return 0
  if (crop.regrowDays === null) return Math.floor(daysAvailable / days)
  return 1 + Math.floor((daysAvailable - days) / crop.regrowDays)
}

/** Price per seed from the chosen source, falling back to the crop's default (first) source. */
export function seedPrice(crop: Crop, source?: SeedSource): number {
  const option = crop.seedSources.find((o) => o.source === source) ?? crop.seedSources[0]
  return option.price
}

export function calculate(planting: Planting): PlantingResult {
  const { crop, plots, modifiers } = planting
  const pricePerSeed = seedPrice(crop, planting.seedSource)
  const harvests = harvestCount(planting)

  const seedsPerPlot = crop.regrowDays === null ? harvests : Math.min(harvests, 1)
  const seedsBought = seedsPerPlot * plots
  const fertilizerBags = harvests > 0 ? plots : 0
  // Fertilizer stays in the soil between replantings, so one bag per plot is enough.
  const cost = seedsBought * pricePerSeed + fertilizerBags * FERTILIZER_PRICE[modifiers.fertilizer]

  const itemsHarvested = harvests * crop.yieldPerHarvest * plots
  // The game rounds the price down per item.
  const pricePerItem = modifiers.tiller
    ? Math.floor(crop.sellPrice * TILLER_PRICE_BONUS)
    : crop.sellPrice
  const revenue = itemsHarvested * pricePerItem

  return {
    growthDays: growthDays(crop, modifiers),
    seedPrice: pricePerSeed,
    harvests,
    seedsBought,
    itemsHarvested,
    cost,
    revenue,
    profit: revenue - cost,
  }
}
