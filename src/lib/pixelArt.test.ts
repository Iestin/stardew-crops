import { describe, expect, it } from 'vitest'
import * as art from './pixelArt'

const icons = Object.entries(art).filter(
  (entry): entry is [string, art.PixelArt] => typeof entry[1] === 'object' && 'rows' in entry[1],
)
const trees = Object.entries(art.TREE_PALETTES).map(
  ([season, palette]): [string, art.PixelArt] => [`TREE (${season})`, { rows: art.TREE_ROWS, palette }],
)

describe('pixel art', () => {
  for (const [name, icon] of [...icons, ...trees]) {
    it(`${name} is a rectangle with every color in its palette`, () => {
      const width = icon.rows[0].length
      for (const row of icon.rows) {
        expect(row.length).toBe(width)
        for (const char of row) if (char !== '.') expect(icon.palette, char).toHaveProperty(char)
      }
    })
  }
})
