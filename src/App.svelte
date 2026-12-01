<script lang="ts">
  import SeasonTable from './lib/SeasonTable.svelte'
  import { capitalize } from './lib/format'
  import type { Season } from './lib/types'

  // No crops grow outdoors in winter, so it gets no table.
  const seasons: Season[] = ['spring', 'summer', 'fall']
  let activeSeason: Season = $state('spring')
</script>

<main>
  <h1>Stardew Crop Margins</h1>

  <div class="tabs" role="tablist">
    {#each seasons as season}
      <button
        role="tab"
        aria-selected={activeSeason === season}
        class:active={activeSeason === season}
        onclick={() => (activeSeason = season)}
      >
        {capitalize(season)}
      </button>
    {/each}
  </div>

  <SeasonTable season={activeSeason} />
</main>

<style>
  main {
    max-width: 1100px;
    margin: 0 auto;
  }

  .tabs {
    display: flex;
    gap: 4px;
    margin-bottom: 12px;
  }

  .tabs button {
    padding: 8px 16px;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--surface);
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  .tabs button.active {
    background: var(--accent);
    border-color: var(--accent);
    color: white;
  }
</style>
