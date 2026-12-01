<script lang="ts">
  import { crops } from '../data/crops'
  import { calculate, DAYS_PER_SEASON, FERTILIZER_SPEED, GROWING_SEASONS } from './calc'
  import { clampWhole, cropById, MAX_PLOTS, newRow, toPlanting } from './customTables'
  import Gold from './Gold.svelte'
  import { capitalize, gold } from './format'
  import { FERTILIZER_LABELS, SEED_SOURCE_LABELS } from './labels'
  import type { CustomRow, CustomTable, Fertilizer, Season, SeedSource } from './types'

  let { table = $bindable(), onDelete }: { table: CustomTable; onDelete: () => void } = $props()

  const fertilizers = Object.keys(FERTILIZER_SPEED) as Fertilizer[]

  let results = $derived(
    table.rows.map((row) => {
      const planting = toPlanting(row, table)
      return planting ? calculate(planting) : null
    }),
  )

  let totals = $derived(
    results.reduce(
      (sum, result) => ({
        cost: sum.cost + (result?.cost ?? 0),
        revenue: sum.revenue + (result?.revenue ?? 0),
        profit: sum.profit + (result?.profit ?? 0),
      }),
      { cost: 0, revenue: 0, profit: 0 },
    ),
  )

  function cropsIn(season: Season) {
    return crops.filter((crop) => crop.seasons.includes(season))
  }

  function changeSeason(row: CustomRow, season: Season) {
    row.season = season
    if (!cropById(row.cropId)?.seasons.includes(season)) changeCrop(row, cropsIn(season)[0].id)
  }

  function changeCrop(row: CustomRow, cropId: string) {
    row.cropId = cropId
    delete row.seedSource // the new crop may not have the old source
  }

  function addRow() {
    // New rows start in the same season as the last one, since plans usually go season by season.
    table.rows.push(newRow(table.rows.at(-1)?.season))
  }

  function removeRow(id: string) {
    table.rows = table.rows.filter((row) => row.id !== id)
  }
</script>

<div class="settings">
  <label class="name">
    Name
    <input type="text" bind:value={table.name} />
  </label>
  <label><input type="checkbox" bind:checked={table.agriculturist} /> Agriculturist (10% faster)</label>
  <label><input type="checkbox" bind:checked={table.tiller} /> Tiller (+10% price)</label>
  <button class="danger" onclick={onDelete}>Delete table</button>
</div>

{#if table.rows.length > 0}
  <!-- Totals up top too, so they're visible without scrolling the wide table sideways. -->
  <dl class="summary">
    <div><dt>Cost</dt><dd><Gold amount={totals.cost} /></dd></div>
    <div><dt>Revenue</dt><dd><Gold amount={totals.revenue} /></dd></div>
    <div>
      <dt>Profit</dt>
      <dd class:gain={totals.profit > 0} class:loss={totals.profit < 0}><Gold amount={totals.profit} /></dd>
    </div>
  </dl>
{/if}

<div class="scroll">
  <table class="ledger">
    <thead>
      <tr>
        <th>Season</th>
        <th>Crop</th>
        <th>Plant day</th>
        <th>Plots</th>
        <th>Fertilizer</th>
        <th>Seeds from</th>
        <th class="number">Growth</th>
        <th class="number">Harvests</th>
        <th class="number">Cost</th>
        <th class="number">Revenue</th>
        <th class="number">Profit</th>
        <th><span class="visually-hidden">Remove</span></th>
      </tr>
    </thead>
    <tbody>
      {#each table.rows as row, index (row.id)}
        {@const crop = cropById(row.cropId)}
        {@const result = results[index]}
        <tr>
          <td>
            <select
              aria-label="Season"
              value={row.season}
              onchange={(event) => changeSeason(row, event.currentTarget.value as Season)}
            >
              {#each GROWING_SEASONS as season}
                <option value={season}>{capitalize(season)}</option>
              {/each}
            </select>
          </td>
          <td>
            <select
              aria-label="Crop"
              value={row.cropId}
              onchange={(event) => changeCrop(row, event.currentTarget.value)}
            >
              {#each cropsIn(row.season) as option}
                <option value={option.id}>{option.name}</option>
              {/each}
            </select>
          </td>
          <td>
            <input
              type="number"
              aria-label="Plant day"
              min="1"
              max={DAYS_PER_SEASON}
              value={row.plantDay}
              onchange={(event) =>
                (row.plantDay = clampWhole(event.currentTarget.valueAsNumber, 1, DAYS_PER_SEASON))}
            />
          </td>
          <td>
            <input
              type="number"
              aria-label="Plots"
              min="1"
              max={MAX_PLOTS}
              value={row.plots}
              onchange={(event) =>
                (row.plots = clampWhole(event.currentTarget.valueAsNumber, 1, MAX_PLOTS))}
            />
          </td>
          <td>
            <select aria-label="Fertilizer" bind:value={row.fertilizer}>
              {#each fertilizers as fertilizer}
                <option value={fertilizer}>{FERTILIZER_LABELS[fertilizer]}</option>
              {/each}
            </select>
          </td>
          <td>
            {#if crop && crop.seedSources.length > 1}
              <select
                aria-label="Seeds from"
                value={row.seedSource ?? crop.seedSources[0].source}
                onchange={(event) => (row.seedSource = event.currentTarget.value as SeedSource)}
              >
                {#each crop.seedSources as option}
                  <option value={option.source}>
                    {gold(option.price)} · {SEED_SOURCE_LABELS[option.source]}
                  </option>
                {/each}
              </select>
            {:else if crop}
              {gold(crop.seedSources[0].price)} · {SEED_SOURCE_LABELS[crop.seedSources[0].source]}
            {/if}
          </td>
          <td class="number">{result?.growthDays}</td>
          <td class="number" class:loss={result?.harvests === 0}>{result?.harvests}</td>
          <td class="number"><Gold amount={result?.cost ?? 0} /></td>
          <td class="number"><Gold amount={result?.revenue ?? 0} /></td>
          <td
            class="number profit"
            class:gain={(result?.profit ?? 0) > 0}
            class:loss={(result?.profit ?? 0) < 0}
          >
            <Gold amount={result?.profit ?? 0} />
          </td>
          <td>
            <button class="icon" aria-label="Remove {crop?.name ?? 'row'}" onclick={() => removeRow(row.id)}>
              ×
            </button>
          </td>
        </tr>
      {:else}
        <tr>
          <td colspan="12" class="empty">No crops yet. Add one below.</td>
        </tr>
      {/each}
    </tbody>
    {#if table.rows.length > 0}
      <tfoot>
        <tr>
          <th colspan="8">Total</th>
          <td class="number"><Gold amount={totals.cost} /></td>
          <td class="number"><Gold amount={totals.revenue} /></td>
          <td class="number profit" class:gain={totals.profit > 0} class:loss={totals.profit < 0}>
            <Gold amount={totals.profit} />
          </td>
          <td></td>
        </tr>
      </tfoot>
    {/if}
  </table>
</div>

<button class="add" onclick={addRow}>+ Add crop</button>

<style>
  .settings {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 18px;
    margin-bottom: 16px;
  }

  .settings label {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  /* Totals up top: three wooden-edged tiles. */
  .summary {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 0 0 16px;
  }

  .summary div {
    background: var(--field);
    border: 3px solid var(--wood-dark);
    box-shadow: inset -3px -3px 0 var(--parchment-dark);
    padding: 6px 14px;
    min-width: 8rem;
  }

  .summary dt {
    font-size: 0.85em;
    color: var(--muted);
  }

  .summary dd {
    margin: 0;
    font-size: 1.35em;
    font-weight: 700;
  }

  .empty {
    color: var(--muted);
    text-align: center;
    padding: 20px;
  }

  input[type='number'] {
    width: 3.2em;
  }

  .icon {
    all: unset;
    cursor: pointer;
    font-size: 1.3em;
    line-height: 1;
    color: var(--loss);
    padding: 0 4px;
  }

  .icon:focus-visible {
    outline: 3px solid var(--focus);
  }

  .add {
    margin-top: 12px;
  }

  .danger {
    margin-left: auto;
    background: #c4492f;
    box-shadow:
      inset -3px -3px 0 #8f2e1b,
      inset 3px 3px 0 #e57a5c;
  }
</style>
