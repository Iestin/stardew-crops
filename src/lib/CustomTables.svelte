<script lang="ts">
  import CustomTableEditor from './CustomTableEditor.svelte'
  import { loadTables, newRow, newTable, saveTables } from './customTables'

  const saved = loadTables()
  let tables = $state(saved)
  let selectedId: string | null = $state(saved[0]?.id ?? null)
  let selectedIndex = $derived(tables.findIndex((table) => table.id === selectedId))

  // Runs after every change: JSON.stringify inside saveTables reads every field,
  // so Svelte tracks the whole tree and re-saves on any edit.
  $effect(() => saveTables(tables))

  function addTable() {
    const table = newTable(`Plan ${tables.length + 1}`)
    table.rows.push(newRow())
    tables.push(table)
    selectedId = table.id
  }

  function deleteTable(id: string) {
    const table = tables.find((t) => t.id === id)
    if (!confirm(`Delete "${table?.name}"? This can't be undone.`)) return
    tables = tables.filter((t) => t.id !== id)
    selectedId = tables[0]?.id ?? null
  }
</script>

<div class="picker">
  {#each tables as table (table.id)}
    <button class:active={table.id === selectedId} onclick={() => (selectedId = table.id)}>
      {table.name || 'Untitled'}
    </button>
  {/each}
  <button class="new" onclick={addTable}>+ New table</button>
</div>

{#if selectedIndex >= 0}
  {#key selectedId}
    <CustomTableEditor bind:table={tables[selectedIndex]} onDelete={() => deleteTable(selectedId!)} />
  {/key}
{:else}
  <p class="empty">
    Make your own plan: pick crops, plant days, plot counts and fertilizer. Tables are saved in this
    browser only.
  </p>
{/if}

<style>
  .picker {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 12px;
  }

  button {
    font: inherit;
    color: inherit;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 999px;
    padding: 4px 12px;
    cursor: pointer;
  }

  button.active {
    border-color: var(--accent);
    box-shadow: inset 0 0 0 1px var(--accent);
    font-weight: 600;
  }

  .new {
    border-style: dashed;
  }

  .empty {
    color: var(--muted);
  }
</style>
