import { describe, expect, it } from 'vitest'
import {
  clampWhole,
  exportFileName,
  mergeImported,
  newRow,
  newTable,
  newTreeRow,
  parseTables,
  serializeTables,
} from './customTables'
import type { CustomTable } from './types'

function sampleTable(): CustomTable {
  const table = newTable('Year 1')
  table.tiller = true
  table.rows.push(
    { ...newRow('spring'), cropId: 'parsnip', plantDay: 5, plots: 30, fertilizer: 'speedGro' },
    { ...newRow('spring'), cropId: 'coffee-bean', seedSource: 'found' },
  )
  return table
}

function savedWith(tables: unknown[]): string {
  return JSON.stringify({ version: 1, tables })
}

describe('saving and loading', () => {
  it('round-trips tables', () => {
    const tables = [sampleTable()]
    expect(parseTables(serializeTables(tables))).toEqual(tables)
  })

  it('returns nothing for empty, broken or wrong-version saves', () => {
    expect(parseTables(null)).toEqual([])
    expect(parseTables('{not json')).toEqual([])
    expect(parseTables(JSON.stringify({ version: 99, tables: [sampleTable()] }))).toEqual([])
  })

  it('drops rows whose crop no longer exists or is in the wrong season', () => {
    const table = sampleTable()
    table.rows.push({ ...newRow('spring'), cropId: 'deleted-crop' })
    table.rows.push({ ...newRow('spring'), cropId: 'pumpkin' }) // pumpkin is fall-only
    expect(parseTables(savedWith([table]))[0].rows).toHaveLength(2)
  })

  it('clamps out-of-range numbers and forgets unknown seed sources', () => {
    const table = sampleTable()
    table.rows = [{ ...newRow('spring'), plantDay: 40, plots: -3, seedSource: 'joja' }]
    const [row] = parseTables(savedWith([table]))[0].rows
    expect(row.plantDay).toBe(28)
    expect(row.plots).toBe(1)
    expect(row.seedSource).toBeUndefined() // parsnips aren't sold at Joja here
  })
})

describe('clampWhole', () => {
  it('rounds, limits and treats an empty box as the minimum', () => {
    expect(clampWhole(3.6, 1, 28)).toBe(4)
    expect(clampWhole(99, 1, 28)).toBe(28)
    expect(clampWhole(Number.NaN, 1, 28)).toBe(1)
  })
})

describe('importing', () => {
  it('adds imported tables after the existing ones', () => {
    const existing = [sampleTable()]
    const imported = [newTable('From phone')]
    const merged = mergeImported(existing, imported)
    expect(merged.map((t) => t.name)).toEqual(['Year 1', 'From phone'])
  })

  it('keeps both copies when the same backup is imported twice', () => {
    const existing = [sampleTable()]
    const merged = mergeImported(existing, structuredClone(existing))
    expect(merged).toHaveLength(2)
    expect(merged[0].id).not.toBe(merged[1].id)
    expect(merged[1].rows).toEqual(existing[0].rows)
  })

  it('names export files by date', () => {
    expect(exportFileName(new Date(2026, 10, 30))).toBe('stardew-crops-2026-11-30.json')
  })
})

describe('fruit tree rows', () => {
  it('start a season early so the first season is full', () => {
    expect(newTreeRow('apple').plantSeason).toBe('summer')
    expect(newTreeRow('apricot').plantSeason).toBe('winter')
  })

  it('round-trip, including winter planting and greenhouse', () => {
    const table = sampleTable()
    table.treeYears = 5
    table.treeRows.push({ ...newTreeRow('cherry'), trees: 4, everySeason: true })
    expect(parseTables(serializeTables([table]))).toEqual([table])
  })

  it('load old saves without tree fields', () => {
    const { treeRows: _rows, treeYears: _years, ...oldTable } = sampleTable()
    const [loaded] = parseTables(savedWith([oldTable]))
    expect(loaded.treeRows).toEqual([])
    expect(loaded.treeYears).toBe(3)
  })

  it('drop unknown trees and clamp numbers', () => {
    const table = sampleTable()
    table.treeYears = 50
    table.treeRows = [
      { ...newTreeRow('peach'), trees: 5000, plantDay: 0 },
      { ...newTreeRow(), treeId: 'money-tree' },
    ]
    const [loaded] = parseTables(savedWith([table]))
    expect(loaded.treeYears).toBe(10)
    expect(loaded.treeRows).toHaveLength(1)
    expect(loaded.treeRows[0]).toMatchObject({ trees: 999, plantDay: 1 })
  })
})
