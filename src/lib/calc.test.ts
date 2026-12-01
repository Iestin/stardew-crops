import { describe, expect, it } from 'vitest'
import { crops } from '../data/crops'
import { calculate, growthDays, harvestCount, lastHarvestDay } from './calc'
import type { Crop, Modifiers, Planting } from './types'

const NO_MODIFIERS: Modifiers = { fertilizer: 'none', agriculturist: false, tiller: false }

function crop(id: string): Crop {
  const found = crops.find((c) => c.id === id)
  if (!found) throw new Error(`No crop ${id}`)
  return found
}

function planting(id: string, overrides: Partial<Planting> = {}): Planting {
  const c = crop(id)
  return { crop: c, season: c.seasons[0], plantDay: 1, plots: 10, modifiers: NO_MODIFIERS, ...overrides }
}

describe('growthDays', () => {
  it('is unchanged without modifiers', () => {
    expect(growthDays(crop('cauliflower'), NO_MODIFIERS)).toBe(12)
  })

  it('removes ceil(days * bonus) days, with bonuses added together', () => {
    // Deluxe (25%) + Agriculturist (10%) = 35% of 12 = 4.2 -> 5 days removed.
    const modifiers: Modifiers = { ...NO_MODIFIERS, fertilizer: 'deluxeSpeedGro', agriculturist: true }
    expect(growthDays(crop('cauliflower'), modifiers)).toBe(7)
  })

  it('does not lose a day to float rounding', () => {
    const twentyDayCrop = { ...crop('cauliflower'), growthDays: 20 }
    const modifiers: Modifiers = { ...NO_MODIFIERS, fertilizer: 'deluxeSpeedGro', agriculturist: true }
    expect(growthDays(twentyDayCrop, modifiers)).toBe(13) // 20 * 0.35 = 7 exactly
  })
})

describe('lastHarvestDay', () => {
  it('is 28 for a one-season crop', () => {
    expect(lastHarvestDay(crop('parsnip'), 'spring')).toBe(28)
  })

  it('spans back-to-back seasons', () => {
    expect(lastHarvestDay(crop('corn'), 'summer')).toBe(56)
    expect(lastHarvestDay(crop('corn'), 'fall')).toBe(28)
  })
})

describe('harvestCount', () => {
  it('counts replantings for single-harvest crops', () => {
    expect(harvestCount(planting('parsnip'))).toBe(6) // days 5, 9, 13, 17, 21, 25
    expect(harvestCount(planting('blue-jazz'))).toBe(3) // days 8, 15, 22
  })

  it('counts regrowth for regrowing crops', () => {
    expect(harvestCount(planting('strawberry'))).toBe(5) // days 9, 13, 17, 21, 25
    expect(harvestCount(planting('corn'))).toBe(11) // through summer and fall
  })

  it('is 0 when there is not enough time left', () => {
    expect(harvestCount(planting('parsnip', { plantDay: 25 }))).toBe(0)
  })

  it('speeds up with fertilizer', () => {
    const modifiers: Modifiers = { ...NO_MODIFIERS, fertilizer: 'speedGro' }
    expect(harvestCount(planting('parsnip', { modifiers }))).toBe(9) // 3-day growth
  })
})

describe('calculate', () => {
  it('works out parsnip margins on 10 plots', () => {
    expect(calculate(planting('parsnip'))).toEqual({
      growthDays: 4,
      seedPrice: 20,
      harvests: 6,
      seedsBought: 60,
      itemsHarvested: 60,
      cost: 1200,
      revenue: 2100,
      profit: 900,
    })
  })

  it('buys one seed per plot for regrowing crops and counts multi-item harvests', () => {
    const result = calculate(planting('blueberry'))
    expect(result.seedsBought).toBe(10)
    expect(result.itemsHarvested).toBe(result.harvests * 3 * 10)
  })

  it('rounds the Tiller price down per item', () => {
    const modifiers: Modifiers = { ...NO_MODIFIERS, tiller: true }
    expect(calculate(planting('parsnip', { modifiers })).revenue).toBe(60 * 38) // 35 * 1.1 = 38.5
  })

  it('charges one fertilizer bag per plot', () => {
    const modifiers: Modifiers = { ...NO_MODIFIERS, fertilizer: 'speedGro' }
    expect(calculate(planting('parsnip', { modifiers })).cost).toBe(90 * 20 + 10 * 100)
  })

  it('uses the chosen seed source price', () => {
    expect(calculate(planting('coffee-bean')).seedPrice).toBe(2500)
    expect(calculate(planting('coffee-bean', { seedSource: 'found' })).cost).toBe(0)
    expect(calculate(planting('sunflower', { seedSource: 'joja' })).seedPrice).toBe(125)
  })

  it('falls back to the default source when the crop does not have the chosen one', () => {
    expect(calculate(planting('parsnip', { seedSource: 'joja' })).seedPrice).toBe(20)
  })

  it('costs nothing when nothing can be harvested', () => {
    expect(calculate(planting('parsnip', { plantDay: 25 })).profit).toBe(0)
  })
})
