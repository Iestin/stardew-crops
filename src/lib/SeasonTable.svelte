<script lang="ts">
  import { crops } from '../data/crops'
  import { calculate, DAYS_PER_SEASON, lastHarvestDay } from './calc'
  import Gold from './Gold.svelte'
  import { capitalize, count, gold } from './format'
  import { SEED_SOURCE_LABELS } from './labels'
  import type { Crop, Modifiers, PlantingResult, Season, SeedSource } from './types'

  let { season }: { season: Season } = $props()

  // Same defaults as the original sheet: 10 plots, planted on day 1, no bonuses.
  const PLOTS = 10
  const NO_MODIFIERS: Modifiers = { fertilizer: 'none', agriculturist: false, tiller: false }

  type Row = { crop: Crop; result: PlantingResult }
  type Column = { label: string; value: (row: Row) => number | string; money?: boolean }

  // Chosen seed source per crop id; crops missing here use their default (first) source.
  let chosenSources: Record<string, SeedSource> = $state({})

  const columns: Column[] = [
    { label: 'Crop', value: (row) => row.crop.name },
    // Right after Crop, so the number that matters most is visible without scrolling sideways.
    { label: 'Profit', value: (row) => row.result.profit, money: true },
    { label: 'Growth', value: (row) => row.result.growthDays },
    { label: 'Regrowth', value: (row) => row.crop.regrowDays ?? '–' },
    { label: 'Harvests', value: (row) => row.result.harvests },
    { label: 'Seed price', value: (row) => row.result.seedPrice, money: true },
    { label: 'Seeds', value: (row) => row.result.seedsBought },
    { label: 'Cost', value: (row) => row.result.cost, money: true },
    { label: 'Sell price', value: (row) => row.crop.sellPrice, money: true },
    { label: 'Items', value: (row) => row.result.itemsHarvested },
    { label: 'Revenue', value: (row) => row.result.revenue, money: true },
  ]

  const PROFIT_COLUMN = 1
  let sortColumn = $state(PROFIT_COLUMN)
  let sortDescending = $state(true)

  let rows: Row[] = $derived(
    crops
      .filter((crop) => crop.seasons.includes(season))
      .map((crop) => ({
        crop,
        result: calculate({
          crop,
          season,
          plantDay: 1,
          plots: PLOTS,
          modifiers: NO_MODIFIERS,
          seedSource: chosenSources[crop.id],
        }),
      })),
  )

  let sortedRows = $derived(
    rows.toSorted((a, b) => {
      const valueA = columns[sortColumn].value(a)
      const valueB = columns[sortColumn].value(b)
      // '–' (no regrowth) is a string, so compare as text when either side isn't a number.
      const order =
        typeof valueA === 'number' && typeof valueB === 'number'
          ? valueA - valueB
          : String(valueA).localeCompare(String(valueB))
      return sortDescending ? -order : order
    }),
  )

  function sortBy(index: number) {
    if (sortColumn === index) {
      sortDescending = !sortDescending
    } else {
      sortColumn = index
      sortDescending = index !== 0 // names A→Z first, numbers biggest first
    }
  }

  /** e.g. "Grows through Fall" for Corn planted in Summer; null for one-season crops. */
  function growsThrough(crop: Crop): string | null {
    const extraSeasons = lastHarvestDay(crop, season) / DAYS_PER_SEASON - 1
    if (extraSeasons === 0) return null
    return `Grows through ${capitalize(crop.seasons[crop.seasons.indexOf(season) + extraSeasons])}`
  }
</script>

<p class="caption">{PLOTS} plots, planted on {capitalize(season)} 1, no fertilizer or professions.</p>

<div class="scroll">
  <table class="ledger">
    <thead>
      <tr>
        {#each columns as column, index}
          <th class:number={index > 0}>
            <button onclick={() => sortBy(index)}>
              {column.label}
              {#if sortColumn === index}{sortDescending ? '▼' : '▲'}{/if}
            </button>
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each sortedRows as row (row.crop.id)}
        <tr>
          {#each columns as column, index}
            {@const value = column.value(row)}
            {#if index === 0}
              <th scope="row">
                {value}
                {#if row.crop.note}<small>{row.crop.note}</small>{/if}
                {#if growsThrough(row.crop)}<small>{growsThrough(row.crop)}</small>{/if}
              </th>
            {:else if column.label === 'Seed price' && row.crop.seedSources.length > 1}
              <td class="number">
                <select
                  aria-label="Where {row.crop.name} seeds come from"
                  value={chosenSources[row.crop.id] ?? row.crop.seedSources[0].source}
                  onchange={(event) =>
                    (chosenSources[row.crop.id] = event.currentTarget.value as SeedSource)}
                >
                  {#each row.crop.seedSources as option}
                    <option value={option.source}>
                      {gold(option.price)} · {SEED_SOURCE_LABELS[option.source]}
                    </option>
                  {/each}
                </select>
              </td>
            {:else}
              <td
                class="number"
                class:loss={column === columns[PROFIT_COLUMN] && row.result.profit < 0}
                class:gain={column === columns[PROFIT_COLUMN] && row.result.profit > 0}
              >
                {#if column.money && typeof value === 'number'}
                  <Gold amount={value} />
                {:else if typeof value === 'number'}
                  {count(value)}
                {:else}
                  {value}
                {/if}
              </td>
            {/if}
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  .caption {
    color: var(--muted);
    margin: 0 0 12px;
  }

  /* Sort buttons look like plain header text, not wooden buttons. */
  thead button {
    all: unset;
    cursor: pointer;
  }

  thead button:focus-visible {
    outline: 3px solid var(--focus);
  }

  /* Keep the crop name visible while scrolling sideways. */
  th:first-child {
    position: sticky;
    left: 0;
    z-index: 1;
  }

  tbody th {
    background: inherit;
  }

  tbody th small {
    display: block;
    font-size: 0.8em;
    color: var(--muted);
  }

  /* On phones, let names and notes wrap so the number columns get the space. */
  @media (max-width: 600px) {
    tbody th {
      white-space: normal;
      min-width: 6rem;
      max-width: 8rem;
    }
  }
</style>
