<script lang="ts">
  import PixelIcon from './PixelIcon.svelte'
  import { COIN } from './pixelArt'

  let { amount }: { amount: number } = $props()
</script>

<span class="gold">{amount.toLocaleString('en-US')}<PixelIcon art={COIN} size={14} label="gold" /></span>

<style>
  .gold {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
</style>
