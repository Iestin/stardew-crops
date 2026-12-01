import { crops } from '../data/crops'
import { fruitTrees } from '../data/fruitTrees'
import { DAYS_PER_SEASON, FERTILIZER_SPEED, SEASON_ORDER } from './calc'
import { seasonBefore } from './trees'
import type {
  Crop,
  CustomRow,
  CustomTable,
  CustomTreeRow,
  Fertilizer,
  FruitTree,
  Planting,
  Season,
  TreePlanting,
} from './types'

export const STORAGE_KEY = 'stardew-crops/custom-tables'
/** Bump this if the saved shape changes, so old saves can be migrated instead of misread. */
const STORAGE_VERSION = 1

export const MAX_PLOTS = 9999
export const MAX_TREES = 999
export const MAX_TREE_YEARS = 10
const DEFAULT_TREE_YEARS = 3

export function cropById(id: string): Crop | undefined {
  return crops.find((crop) => crop.id === id)
}

export function treeById(id: string): FruitTree | undefined {
  return fruitTrees.find((tree) => tree.id === id)
}

export function newTable(name: string): CustomTable {
  return {
    id: crypto.randomUUID(),
    name,
    agriculturist: false,
    tiller: false,
    rows: [],
    treeRows: [],
    treeYears: DEFAULT_TREE_YEARS,
  }
}

/** Starts on day 1 of the season before the tree's, which gives a full first season of fruit. */
export function newTreeRow(treeId = fruitTrees[0].id): CustomTreeRow {
  const tree = treeById(treeId) ?? fruitTrees[0]
  return {
    id: crypto.randomUUID(),
    treeId: tree.id,
    plantSeason: seasonBefore(tree.season),
    plantDay: 1,
    trees: 1,
    everySeason: false,
  }
}

/** Turns a saved tree row into the input `calculateTree` expects. Null if the tree no longer exists. */
export function toTreePlanting(row: CustomTreeRow, table: CustomTable): TreePlanting | null {
  const tree = treeById(row.treeId)
  if (!tree) return null
  return {
    tree,
    plantSeason: row.plantSeason,
    plantDay: row.plantDay,
    trees: row.trees,
    everySeason: row.everySeason,
    tiller: table.tiller,
    years: table.treeYears,
  }
}

export function newRow(season: CustomRow['season'] = 'spring'): CustomRow {
  const crop = crops.find((c) => c.seasons.includes(season)) ?? crops[0]
  return { id: crypto.randomUUID(), cropId: crop.id, season, plantDay: 1, plots: 10, fertilizer: 'none' }
}

/** Turns a saved row into the input `calculate` expects. Returns null if the crop no longer exists. */
export function toPlanting(row: CustomRow, table: CustomTable): Planting | null {
  const crop = cropById(row.cropId)
  if (!crop) return null
  return {
    crop,
    season: row.season,
    plantDay: row.plantDay,
    plots: row.plots,
    seedSource: row.seedSource,
    modifiers: { fertilizer: row.fertilizer, agriculturist: table.agriculturist, tiller: table.tiller },
  }
}

/** Rounds and limits a number typed into an input; NaN (empty box) becomes `min`. */
export function clampWhole(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min
  return Math.min(max, Math.max(min, Math.round(value)))
}

export function serializeTables(tables: CustomTable[]): string {
  return JSON.stringify({ version: STORAGE_VERSION, tables })
}

/**
 * Reads saved tables back, dropping anything that doesn't fit the current data.
 *
 * localStorage can hold anything (old versions, hand edits, a crop that was removed),
 * so every field is checked instead of trusted.
 */
export function parseTables(json: string | null): CustomTable[] {
  if (!json) return []
  let data: unknown
  try {
    data = JSON.parse(json)
  } catch {
    return []
  }
  if (!isObject(data) || data.version !== STORAGE_VERSION || !Array.isArray(data.tables)) return []

  return data.tables.filter(isObject).flatMap((table) => {
    if (typeof table.id !== 'string' || typeof table.name !== 'string' || !Array.isArray(table.rows)) {
      return []
    }
    return [
      {
        id: table.id,
        name: table.name,
        agriculturist: table.agriculturist === true,
        tiller: table.tiller === true,
        rows: table.rows.filter(isObject).flatMap(parseRow),
        // Saves from before fruit trees existed have no tree fields; they get the defaults.
        treeRows: Array.isArray(table.treeRows) ? table.treeRows.filter(isObject).flatMap(parseTreeRow) : [],
        treeYears:
          typeof table.treeYears === 'number'
            ? clampWhole(table.treeYears, 1, MAX_TREE_YEARS)
            : DEFAULT_TREE_YEARS,
      },
    ]
  })
}

function parseRow(row: Record<string, unknown>): CustomRow[] {
  const crop = typeof row.cropId === 'string' ? cropById(row.cropId) : undefined
  if (!crop || typeof row.id !== 'string') return []
  if (!crop.seasons.includes(row.season as CustomRow['season'])) return []
  if (typeof row.plantDay !== 'number' || typeof row.plots !== 'number') return []
  if (!(typeof row.fertilizer === 'string' && row.fertilizer in FERTILIZER_SPEED)) return []

  const parsed: CustomRow = {
    id: row.id,
    cropId: crop.id,
    season: row.season as CustomRow['season'],
    plantDay: clampWhole(row.plantDay, 1, DAYS_PER_SEASON),
    plots: clampWhole(row.plots, 1, MAX_PLOTS),
    fertilizer: row.fertilizer as Fertilizer,
  }
  const source = crop.seedSources.find((option) => option.source === row.seedSource)
  if (source) parsed.seedSource = source.source
  return [parsed]
}

function parseTreeRow(row: Record<string, unknown>): CustomTreeRow[] {
  const tree = typeof row.treeId === 'string' ? treeById(row.treeId) : undefined
  if (!tree || typeof row.id !== 'string') return []
  if (!SEASON_ORDER.includes(row.plantSeason as Season)) return []
  if (typeof row.plantDay !== 'number' || typeof row.trees !== 'number') return []
  return [
    {
      id: row.id,
      treeId: tree.id,
      plantSeason: row.plantSeason as Season,
      plantDay: clampWhole(row.plantDay, 1, DAYS_PER_SEASON),
      trees: clampWhole(row.trees, 1, MAX_TREES),
      everySeason: row.everySeason === true,
    },
  ]
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

/**
 * Adds imported tables after the existing ones. Never overwrites: if an imported table has the
 * same id as one already here (importing the same backup twice), it gets a new id and is kept.
 */
export function mergeImported(existing: CustomTable[], imported: CustomTable[]): CustomTable[] {
  const usedIds = new Set(existing.map((table) => table.id))
  const added = imported.map((table) => {
    const id = usedIds.has(table.id) ? crypto.randomUUID() : table.id
    usedIds.add(id)
    return { ...table, id }
  })
  return [...existing, ...added]
}

/** e.g. "stardew-crops-2026-11-30.json" */
export function exportFileName(date: Date): string {
  const yyyy = date.getFullYear()
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  return `stardew-crops-${yyyy}-${mm}-${dd}.json`
}

export function loadTables(): CustomTable[] {
  try {
    return parseTables(localStorage.getItem(STORAGE_KEY))
  } catch {
    return [] // storage blocked (private mode, disabled cookies)
  }
}

export function saveTables(tables: CustomTable[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, serializeTables(tables))
  } catch {
    // Storage full or blocked: the app still works, it just won't remember.
  }
}
