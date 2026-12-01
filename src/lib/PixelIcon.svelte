<script lang="ts">
  import type { PixelArt } from './pixelArt'

  let { art, size = 18, label }: { art: PixelArt; size?: number; label?: string } = $props()

  let width = $derived(art.rows[0].length)
  let height = $derived(art.rows.length)
  let pixels = $derived(
    art.rows.flatMap((row, y) =>
      [...row].flatMap((char, x) => (char === '.' ? [] : [{ x, y, color: art.palette[char] }])),
    ),
  )
</script>

<!-- crispEdges keeps pixels sharp instead of blurring them when scaled up. -->
<svg
  viewBox="0 0 {width} {height}"
  width={size}
  height={(size * height) / width}
  shape-rendering="crispEdges"
  role={label ? 'img' : undefined}
  aria-label={label}
  aria-hidden={label ? undefined : 'true'}
>
  {#each pixels as pixel}
    <rect x={pixel.x} y={pixel.y} width="1" height="1" fill={pixel.color} />
  {/each}
</svg>

<style>
  svg {
    flex-shrink: 0;
  }
</style>
