<script lang="ts">
  import { fruitTrees } from '../data/fruitTrees'
  import Gold from './Gold.svelte'
  import PixelIcon from './PixelIcon.svelte'
  import { DAYS_PER_SEASON } from './calc'
  import { clampWhole } from './customTables'
  import { capitalize, count } from './format'
  import { TREE_PALETTES, TREE_ROWS } from './pixelArt'
  import { calculateTree, dateAfter, fruitPrice, paybackDays, seasonBefore } from './trees'
  import type { GrowingSeason, TreePlanting } from './types'

  let { season }: { season: GrowingSeason } = $props()

  /** Long enough for the fruit to reach gold quality, short enough to be a real plan. */
  const YEARS = 3

  let everySeason = $state(false)
  let plantDay = $state(1)
  // Outdoors, planting in the season before gives a full first season of fruit.
  // In the greenhouse there's no off-season, so plant in this season.
  let plantSeason = $derived(everySeason ? season : seasonBefore(season))

  let rows = $derived(
    fruitTrees
      .filter((tree) => tree.season === season)
      .map((tree) => {
        const planting: TreePlanting = {
          tree,
          plantSeason,
          plantDay,
          trees: 1,
          everySeason,
          tiller: false,
          years: YEARS,
        }
        const payback = paybackDays(planting)
        return {
          tree,
          result: calculateTree(planting),
          perSeason: DAYS_PER_SEASON * fruitPrice(tree, 0, false),
          payback,
          paybackDate: payback === null ? null : dateAfter(planting, payback),
        }
      })
      .toSorted((a, b) => b.result.profit - a.result.profit),
  )

  let treeIcon = $derived({ rows: TREE_ROWS, palette: TREE_PALETTES[season] })
</script>

<section>
  <h2><PixelIcon art={treeIcon} size={28} /> Fruit trees</h2>

  <div class="controls">
    <label>
      Plant on day
      <input
        type="number"
        min="1"
        max={DAYS_PER_SEASON}
        value={plantDay}
        onchange={(event) =>
          (plantDay = clampWhole(event.currentTarget.valueAsNumber, 1, DAYS_PER_SEASON))}
      />
      of {capitalize(plantSeason)}
    </label>
    <label>
      <input type="checkbox" bind:checked={everySeason} />
      Greenhouse / Ginger Island (fruits all year)
    </label>
  </div>

  <p class="caption">
    One tree, normal quality to start; fruit improves each year. Saplings take 28 days to grow.
  </p>

  <div class="scroll">
    <table class="ledger">
      <thead>
        <tr>
          <th>Tree</th>
          <th class="number">{YEARS}-year profit</th>
          <th class="number">Sapling</th>
          <th class="number">Fruit</th>
          <th class="number">Per season</th>
          <th class="number">First season</th>
          <th>Pays off</th>
        </tr>
      </thead>
      <tbody>
        {#each rows as row (row.tree.id)}
          <tr>
            <th scope="row">
              {row.tree.name}
              {#if row.tree.note}<small>{row.tree.note}</small>{/if}
            </th>
            <td
              class="number"
              class:gain={row.result.profit > 0}
              class:loss={row.result.profit < 0}
            >
              <Gold amount={row.result.profit} />
            </td>
            <td class="number">
              {#if row.tree.saplingSource === 'islandTrader'}
                Island Trader
              {:else}
                <Gold amount={row.tree.saplingPrice} />
              {/if}
            </td>
            <td class="number"><Gold amount={row.tree.fruitPrice} /></td>
            <td class="number"><Gold amount={row.perSeason} /></td>
            <td class="number">{count(row.result.firstSeasonFruit)} fruit</td>
            <td>
              {#if row.payback === 0}
                Free sapling
              {:else if row.paybackDate}
                {capitalize(row.paybackDate.season)} {row.paybackDate.day}
                <small>{row.payback} days</small>
              {:else}
                Over 10 years
              {/if}
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</section>

<style>
  section {
    margin-top: 28px;
    padding-top: 20px;
    border-top: 3px dashed var(--parchment-dark);
  }

  h2 {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0 0 12px;
    font-family: var(--font-display);
    font-weight: normal;
    font-size: 1.6rem;
    letter-spacing: 0.03em;
  }

  .controls {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 24px;
    margin-bottom: 8px;
  }

  .controls label {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  input[type='number'] {
    width: 3.2em;
  }

  .caption {
    color: var(--muted);
    margin: 0 0 12px;
  }

  td small,
  tbody th small {
    display: block;
    font-size: 0.8em;
    color: var(--muted);
  }
</style>
