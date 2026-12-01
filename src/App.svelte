<script lang="ts">
  import CustomTables from './lib/CustomTables.svelte'
  import PixelIcon from './lib/PixelIcon.svelte'
  import SeasonTable from './lib/SeasonTable.svelte'
  import { FLOWER, LEAF, NOTEBOOK, SUN, TREE_PALETTES, TREE_ROWS, type PixelArt } from './lib/pixelArt'
  import FruitTreeTable from './lib/FruitTreeTable.svelte'
  import type { GrowingSeason } from './lib/types'

  type View = GrowingSeason | 'custom'

  const views: { id: View; label: string; icon: PixelArt; accent: string }[] = [
    { id: 'spring', label: 'Spring', icon: FLOWER, accent: '#78c043' },
    { id: 'summer', label: 'Summer', icon: SUN, accent: '#f5c53a' },
    { id: 'fall', label: 'Fall', icon: LEAF, accent: '#e8853a' },
    { id: 'custom', label: 'My tables', icon: NOTEBOOK, accent: '#9cc6e6' },
  ]

  let activeView = $state<View>('spring')
  let accent = $derived(views.find((view) => view.id === activeView)!.accent)
  // Trees follow the season tab; on "My tables" they stay summer green.
  let tree: PixelArt = $derived({
    rows: TREE_ROWS,
    palette: TREE_PALETTES[activeView === 'custom' ? 'summer' : activeView],
  })
</script>

<main style:--accent={accent}>
  <header class="sign">
    <h1>Stardew Crop Margins</h1>
    <p>Which crops are worth the seeds?</p>
  </header>

  <div class="tabs" role="tablist">
    {#each views as view}
      <button
        role="tab"
        aria-selected={activeView === view.id}
        class:active={activeView === view.id}
        class:custom={view.id === 'custom'}
        onclick={() => (activeView = view.id)}
      >
        <PixelIcon art={view.icon} size={20} />
        {view.label}
      </button>
    {/each}
  </div>

  <section class="panel">
    {#if activeView === 'custom'}
      <CustomTables />
    {:else}
      <SeasonTable season={activeView} />
      <FruitTreeTable season={activeView} />
    {/if}
  </section>
</main>

<footer class="ground">
  <!-- Decorative trees standing on the grass. -->
  <div class="trees" aria-hidden="true">
    <span class="tree left-1"><PixelIcon art={tree} size={96} /></span>
    <span class="tree left-2"><PixelIcon art={tree} size={64} /></span>
    <span class="tree right-1"><PixelIcon art={tree} size={112} /></span>
    <span class="tree right-2"><PixelIcon art={tree} size={72} /></span>
  </div>
  <p>
    Fan-made. Not affiliated with ConcernedApe. ·
    <a href="https://github.com/Iestin/stardew-crops">Source</a>
  </p>
</footer>

<style>
  main {
    flex: 1; /* pushes the grass footer to the bottom on short pages */
    width: 100%;
    max-width: 1320px;
    margin: 0 auto;
    padding: 24px 16px 0;
  }

  /* A wooden plank sign: horizontal boards drawn with a repeating gradient. */
  .sign {
    width: fit-content;
    max-width: 100%;
    margin: 0 auto 24px;
    padding: 14px 28px 12px;
    text-align: center;
    background: repeating-linear-gradient(
      180deg,
      var(--wood-light) 0 22px,
      var(--wood) 22px 25px
    );
    border: 4px solid var(--wood-darkest);
    box-shadow:
      inset 0 3px 0 var(--wood-highlight),
      0 6px 0 rgb(0 0 0 / 0.25);
  }

  h1 {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(2.2rem, 8vw, 3.4rem);
    letter-spacing: 0.04em;
    line-height: 1.1;
    color: var(--cream);
    text-shadow:
      3px 3px 0 var(--wood-darkest),
      -1px -1px 0 var(--wood-dark);
  }

  .sign p {
    margin: 4px 0 0;
    color: var(--cream);
    text-shadow: 2px 2px 0 var(--wood-dark);
  }

  .tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 10px;
  }

  .tabs button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
  }

  .tabs .custom {
    margin-left: auto;
  }

  /* The active tab takes the season's color and lifts up. */
  .tabs button.active {
    background: var(--accent);
    color: var(--wood-darkest);
    text-shadow: 1px 1px 0 rgb(255 255 255 / 0.4);
    box-shadow:
      inset -3px -3px 0 rgb(0 0 0 / 0.2),
      inset 3px 3px 0 rgb(255 255 255 / 0.4);
    transform: translateY(-3px);
  }

  .ground {
    margin-top: 130px; /* room for the trees to stand in the sky above the grass */
    padding: 22px 16px 18px;
    text-align: center;
    color: var(--cream);
    text-shadow: 2px 2px 0 rgb(0 0 0 / 0.4);
    /* Grass on top of dirt; the jagged strip above is pixel grass tufts. */
    background: linear-gradient(var(--grass) 0 14px, var(--grass-dark) 14px 20px, var(--dirt) 20px);
    position: relative;
  }

  .ground::before {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: -6px;
    height: 6px;
    background: repeating-linear-gradient(
      90deg,
      var(--grass) 0 6px,
      transparent 6px 10px,
      var(--grass) 10px 14px,
      transparent 14px 22px
    );
  }

  .ground p {
    margin: 0;
  }

  .tree {
    position: absolute;
    bottom: calc(100% - 12px); /* trunks sink into the grass */
    display: flex;
  }

  .left-1 {
    left: 3%;
  }

  .left-2 {
    left: calc(3% + 84px);
  }

  .right-1 {
    right: 4%;
  }

  .right-2 {
    right: calc(4% + 100px);
  }

  @media (max-width: 600px) {
    .ground {
      margin-top: 100px;
    }

    .left-2,
    .right-2 {
      display: none;
    }

    /* Smaller trees so they don't bump into the table frame. */
    .tree :global(svg) {
      width: 64px;
      height: auto;
    }
  }

  .ground a {
    color: var(--cream);
  }

  @media (max-width: 600px) {
    .tabs .custom {
      margin-left: 0;
    }
  }
</style>
