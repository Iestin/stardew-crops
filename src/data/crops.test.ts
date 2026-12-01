import { describe, expect, it } from 'vitest'
import { crops } from './crops'

describe('crop data', () => {
  it('has unique ids', () => {
    const ids = crops.map((crop) => crop.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has positive numbers everywhere', () => {
    for (const crop of crops) {
      expect(crop.growthDays, crop.id).toBeGreaterThan(0)
      expect(crop.seedPrice, crop.id).toBeGreaterThan(0)
      expect(crop.sellPrice, crop.id).toBeGreaterThan(0)
      expect(crop.yieldPerHarvest, crop.id).toBeGreaterThan(0)
      if (crop.regrowDays !== null) expect(crop.regrowDays, crop.id).toBeGreaterThan(0)
    }
  })
})
