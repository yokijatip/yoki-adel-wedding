<script lang="ts">
  // Hati gambar tangan (garis) atau penuh (badge).
  let { filled = false, class: cls = '' }: { filled?: boolean; class?: string } = $props()
</script>

<svg class="hh {cls}" class:filled viewBox="0 0 64 58" aria-hidden="true">
  <path
    d="M32 54 C22 46 6 36 4 21 C2.5 10 10 3 19 3.5 C25.5 4 29.5 8.5 32 14 C34.8 7.5 39.5 3.2 46.5 3.3 C55.5 3.5 62 11 60 22 C57.5 36 42 46 32 54 Z"
  />
</svg>

<style>
  .hh {
    width: 1em;
    height: 0.9em;
    fill: none;
    stroke: currentColor;
    stroke-width: 3.2;
    stroke-linejoin: round;
    overflow: visible;
  }
  .filled {
    fill: currentColor;
    stroke: none;
  }
</style>
