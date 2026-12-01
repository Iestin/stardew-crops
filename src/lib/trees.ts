import { DAYS_PER_SEASON, SEASON_ORDER } from './calc'
import type { FruitTree, Season, TreePlanting, TreeResult } from './types'

export const DAYS_TO_MATURE = 28
export const DAYS_PER_YEAR = 4 * DAYS_PER_SEASON

/** Fruit gets better as the tree ages: silver after 1 year of fruiting age, gold after 2, iridium after 3. */
const QUALITY_BY_AGE = [
  { daysMature: 3 * DAYS_PER_YEAR, multiplier: 2 }, // iridium
  { daysMature: 2 * DAYS_PER_YEAR, multiplier: 1.5 }, // gold
  { daysMature: 1 * DAYS_PER_YEAR, multiplier: 1.25 }, // silver
]

const TILLER_PRICE_BONUS = 1.1

/** The season before, e.g. winter for spring. Planting then gives a full first season of fruit. */
export function seasonBefore(season: Season): Season {
  return SEASON_ORDER[(SEASON_ORDER.indexOf(season) + 3) % 4]
}

/** Sell price of one fruit from a tree that has been mature for `daysMature` days. */
export function fruitPrice(tree: FruitTree, daysMature: number, tiller: boolean): number {
  const quality = QUALITY_BY_AGE.find((level) => daysMature >= level.daysMature)
  const multiplier = (quality?.multiplier ?? 1) * (tiller ? TILLER_PRICE_BONUS : 1)
  // The game rounds down once, after all multipliers.
  return Math.floor(tree.fruitPrice * multiplier)
}

/**
 * Walks day by day from planting. Every day the tree is mature and in season, it gives one fruit.
 *
 * Days are counted on one running calendar: day 0 = Spring 1, day 28 = Summer 1, day 112 = next Spring 1.
 */
/** Running-calendar day of planting: Spring 1 = 0, Winter 28 = 111. */
export function plantedOn(planting: TreePlanting): number {
  return SEASON_ORDER.indexOf(planting.plantSeason) * DAYS_PER_SEASON + (planting.plantDay - 1)
}

function eachFruitDay(
  planting: TreePlanting,
  days: number,
  onFruit: (daysSincePlanting: number, price: number) => void,
) {
  const { tree, everySeason, tiller } = planting
  const planted = plantedOn(planting)
  const mature = planted + DAYS_TO_MATURE

  for (let day = mature; day < planted + days; day++) {
    const season = SEASON_ORDER[Math.floor(day / DAYS_PER_SEASON) % 4]
    if (everySeason || season === tree.season) {
      onFruit(day - planted, fruitPrice(tree, day - mature, tiller))
    }
  }
}

export function calculateTree(planting: TreePlanting): TreeResult {
  let fruit = 0
  let revenuePerTree = 0
  let firstSeasonFruit = 0
  let firstSeasonIndex: number | null = null
  const planted = plantedOn(planting)

  eachFruitDay(planting, planting.years * DAYS_PER_YEAR, (daysSincePlanting, price) => {
    fruit++
    revenuePerTree += price
    // "Season" here is a 28-day block of the running calendar, so a greenhouse tree's
    // first season ends at the next season change, just like outdoors.
    const seasonIndex = Math.floor((planted + daysSincePlanting) / DAYS_PER_SEASON)
    firstSeasonIndex ??= seasonIndex
    if (seasonIndex === firstSeasonIndex) firstSeasonFruit++
  })

  const cost = planting.tree.saplingPrice * planting.trees
  const revenue = revenuePerTree * planting.trees
  return {
    fruit: fruit * planting.trees,
    firstSeasonFruit: firstSeasonFruit * planting.trees,
    cost,
    revenue,
    profit: revenue - cost,
  }
}

/** Days from planting until the fruit has paid for the sapling, or null if it takes over 10 years. */
export function paybackDays(planting: TreePlanting): number | null {
  const cost = planting.tree.saplingPrice
  if (cost === 0) return 0
  let earned = 0
  let payback: number | null = null
  eachFruitDay(planting, 10 * DAYS_PER_YEAR, (daysSincePlanting, price) => {
    earned += price
    if (payback === null && earned >= cost) payback = daysSincePlanting
  })
  return payback
}

/** Calendar date `daysSincePlanting` after planting, e.g. "Spring 10". */
export function dateAfter(planting: TreePlanting, daysSincePlanting: number): { season: Season; day: number } {
  const day = plantedOn(planting) + daysSincePlanting
  return {
    season: SEASON_ORDER[Math.floor(day / DAYS_PER_SEASON) % 4],
    day: (day % DAYS_PER_SEASON) + 1,
  }
}
