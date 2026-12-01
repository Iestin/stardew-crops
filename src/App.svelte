<script lang="ts">
  import CustomTables from './lib/CustomTables.svelte'
  import SeasonTable from './lib/SeasonTable.svelte'
  import { GROWING_SEASONS } from './lib/calc'
  import { capitalize } from './lib/format'
  import type { Season } from './lib/types'

  const seasons = GROWING_SEASONS
  type View = Season | 'custom'
  let activeView: View = $state('spring')
</script>

<main>
  <h1>Stardew Crop Margins</h1>

  <div class="tabs" role="tablist">
    {#each seasons as season}
      <button
        role="tab"
        aria-selected={activeView === season}
        class:active={activeView === season}
        onclick={() => (activeView = season)}
      >
        {capitalize(season)}
      </button>
    {/each}
    <button
      role="tab"
      class="custom"
      aria-selected={activeView === 'custom'}
      class:active={activeView === 'custom'}
      onclick={() => (activeView = 'custom')}
    >
      My tables
    </button>
  </div>

  {#if activeView === 'custom'}
    <CustomTables />
  {:else}
    <SeasonTable season={activeView} />
  {/if}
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

  .tabs .custom {
    margin-left: auto;
  }

  .tabs button.active {
    background: var(--accent);
    border-color: var(--accent);
    color: white;
  }
</style>
