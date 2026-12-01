import { describe, expect, it } from 'vitest'
import { fruitTrees } from '../data/fruitTrees'
import { calculateTree, dateAfter, fruitPrice, paybackDays, seasonBefore } from './trees'
import type { FruitTree, TreePlanting } from './types'

function tree(id: string): FruitTree {
  const found = fruitTrees.find((t) => t.id === id)
  if (!found) throw new Error(`No tree ${id}`)
  return found
}

function planting(id: string, overrides: Partial<TreePlanting> = {}): TreePlanting {
  return {
    tree: tree(id),
    plantSeason: 'winter',
    plantDay: 1,
    trees: 1,
    everySeason: false,
    tiller: false,
    years: 1,
    ...overrides,
  }
}

describe('tree data', () => {
  it('has unique ids and sensible numbers', () => {
    expect(new Set(fruitTrees.map((t) => t.id)).size).toBe(fruitTrees.length)
    for (const t of fruitTrees) {
      expect(t.fruitPrice, t.id).toBeGreaterThan(0)
      expect(t.saplingPrice, t.id).toBeGreaterThanOrEqual(0)
      expect(t.season, t.id).not.toBe('winter')
    }
  })
})

describe('fruitPrice', () => {
  it('rises with tree age: silver, gold, then iridium', () => {
    const apricot = tree('apricot')
    expect(fruitPrice(apricot, 0, false)).toBe(50)
    expect(fruitPrice(apricot, 112, false)).toBe(62) // 62.5, rounded down
    expect(fruitPrice(apricot, 224, false)).toBe(75)
    expect(fruitPrice(apricot, 336, false)).toBe(100)
  })

  it('adds Tiller on top of quality', () => {
    expect(fruitPrice(tree('apricot'), 0, true)).toBe(55)
    expect(fruitPrice(tree('apricot'), 112, true)).toBe(68) // 50 * 1.25 * 1.1 = 68.75
  })
})

describe('calculateTree', () => {
  it('gives a full first season when planted on day 1 of the season before', () => {
    const result = calculateTree(planting('apricot')) // Winter 1 -> mature Spring 1
    expect(result.fruit).toBe(28)
    expect(result.firstSeasonFruit).toBe(28)
    expect(result.revenue).toBe(28 * 50)
    expect(result.profit).toBe(28 * 50 - 2000)
  })

  it('loses first-season days when planted later', () => {
    // Winter 15 -> mature Spring 15 -> fruit on Spring 15..28.
    expect(calculateTree(planting('apricot', { plantDay: 15 })).firstSeasonFruit).toBe(14)
  })

  it('misses the whole first year when planted in its own season', () => {
    // Spring 1 -> mature Summer 1; within one year it never sees spring again.
    expect(calculateTree(planting('apricot', { plantSeason: 'spring' })).fruit).toBe(0)
  })

  it('counts better-quality fruit in later years', () => {
    const result = calculateTree(planting('apricot', { years: 2 }))
    expect(result.revenue).toBe(28 * 50 + 28 * 62)
  })

  it('fruits every day in the greenhouse once mature', () => {
    const result = calculateTree(planting('apricot', { plantSeason: 'spring', everySeason: true }))
    expect(result.fruit).toBe(112 - 28)
    expect(result.firstSeasonFruit).toBe(28) // all of summer
  })

  it('multiplies by the number of trees', () => {
    const one = calculateTree(planting('peach'))
    const five = calculateTree(planting('peach', { trees: 5 }))
    expect(five.profit).toBe(one.profit * 5)
  })
})

describe('paybackDays', () => {
  it('finds the day the fruit has paid for the sapling', () => {
    // 28 days growing, 28 fruit at 50g (1400g), then next spring silver fruit at 62g:
    // 10 more fruit -> 2020g. That 10th fruit comes 28 + 112 + 9 days after planting.
    expect(paybackDays(planting('apricot'))).toBe(28 + 112 + 9)
  })

  it('is much faster in the greenhouse', () => {
    const outdoors = paybackDays(planting('apricot'))!
    const greenhouse = paybackDays(planting('apricot', { everySeason: true }))!
    expect(greenhouse).toBeLessThan(outdoors)
    expect(greenhouse).toBe(28 + 39) // 40 fruit at 50g = 2000g
  })

  it('is 0 for saplings that cost no gold', () => {
    expect(paybackDays(planting('banana', { plantSeason: 'spring' }))).toBe(0)
  })
})

describe('seasonBefore', () => {
  it('wraps around the year', () => {
    expect(seasonBefore('spring')).toBe('winter')
    expect(seasonBefore('fall')).toBe('summer')
  })
})

describe('dateAfter', () => {
  it('turns days since planting into a calendar date', () => {
    // Apricot planted Winter 1 pays off 149 days later: Spring 10 (of the year after next).
    expect(dateAfter(planting('apricot'), 149)).toEqual({ season: 'spring', day: 10 })
    expect(dateAfter(planting('apricot'), 0)).toEqual({ season: 'winter', day: 1 })
  })
})
