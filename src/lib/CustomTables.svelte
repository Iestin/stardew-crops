<script lang="ts">
  import CustomTableEditor from './CustomTableEditor.svelte'
  import {
    exportFileName,
    loadTables,
    mergeImported,
    newRow,
    newTable,
    parseTables,
    saveTables,
    serializeTables,
  } from './customTables'

  /** Real backups are a few KB; anything this big isn't one of ours. */
  const MAX_IMPORT_BYTES = 1_000_000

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

  let importMessage: { text: string; isError: boolean } | null = $state(null)

  function exportTables() {
    const blob = new Blob([serializeTables(tables)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    // A temporary <a download> link is the standard way to make the browser save a file.
    const link = document.createElement('a')
    link.href = url
    link.download = exportFileName(new Date())
    link.click()
    URL.revokeObjectURL(url)
  }

  async function importTables(event: Event & { currentTarget: HTMLInputElement }) {
    const input = event.currentTarget
    const file = input.files?.[0]
    input.value = '' // so picking the same file again still fires onchange
    if (!file) return

    if (file.size > MAX_IMPORT_BYTES) {
      importMessage = { text: `${file.name} is too big to be a backup.`, isError: true }
      return
    }
    const imported = parseTables(await file.text())
    if (imported.length === 0) {
      importMessage = { text: `No tables found in ${file.name}.`, isError: true }
      return
    }
    tables = mergeImported(tables, imported)
    selectedId = tables[tables.length - imported.length].id
    const count = imported.length === 1 ? '1 table' : `${imported.length} tables`
    importMessage = { text: `Imported ${count} from ${file.name}.`, isError: false }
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

  <div class="file-actions">
    <button onclick={exportTables} disabled={tables.length === 0}>Export</button>
    <!-- A styled label opens the hidden file picker, since file inputs can't be styled directly. -->
    <label class="button">
      Import
      <input type="file" accept=".json,application/json" onchange={importTables} />
    </label>
  </div>
</div>

{#if importMessage}
  <p class="message" class:error={importMessage.isError} role="status">{importMessage.text}</p>
{/if}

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
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;
    padding-bottom: 16px;
    border-bottom: 3px dashed var(--parchment-dark);
  }

  /* The selected table takes the season-style accent, like the main tabs. */
  .picker button.active {
    background: var(--accent);
    color: var(--wood-darkest);
    text-shadow: 1px 1px 0 rgb(255 255 255 / 0.4);
    box-shadow:
      inset -3px -3px 0 rgb(0 0 0 / 0.2),
      inset 3px 3px 0 rgb(255 255 255 / 0.4);
  }

  .new {
    background: var(--field);
    color: var(--wood-dark);
    text-shadow: none;
    border-style: dashed;
    box-shadow: none;
  }

  .file-actions {
    display: flex;
    gap: 8px;
    margin-left: auto;
  }

  .button input {
    display: none;
  }

  .message {
    margin: 0 0 16px;
    font-weight: 600;
    color: var(--gain);
  }

  .message.error {
    color: var(--loss);
  }

  .empty {
    color: var(--muted);
    text-align: center;
    padding: 24px 0;
  }
</style>
