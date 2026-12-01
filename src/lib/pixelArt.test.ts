import { describe, expect, it } from 'vitest'
import * as art from './pixelArt'

describe('pixel art', () => {
  for (const [name, icon] of Object.entries(art)) {
    it(`${name} is a rectangle with every color in its palette`, () => {
      const width = icon.rows[0].length
      for (const row of icon.rows) {
        expect(row.length).toBe(width)
        for (const char of row) if (char !== '.') expect(icon.palette, char).toHaveProperty(char)
      }
    })
  }
})
