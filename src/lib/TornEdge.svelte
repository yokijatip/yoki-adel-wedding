<script lang="ts">
  // Tepi kertas sobek. position="top" untuk tepi atas blok berwarna, "bottom" untuk bawah.
  let { position = 'top', color = 'var(--mahogany)' }: { position?: 'top' | 'bottom'; color?: string } = $props()
  const d =
    'M0 40 L0 22 L18 26 L34 16 L52 24 L70 14 L88 22 L104 12 L124 20 L140 10 L160 19 L178 13 L196 22 L214 11 L232 18 L250 9 L268 19 L286 14 L304 23 L322 12 L340 20 L358 15 L376 24 L394 13 L400 18 L400 40 Z'
</script>

<svg class="torn {position}" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true" style="color:{color}">
  <path {d} fill="currentColor" />
</svg>

<style>
  .torn {
    display: block;
    width: 100%;
    height: clamp(18px, 5vw, 30px);
    margin: 0;
  }
  .bottom {
    transform: scaleY(-1);
    margin-top: -1px;
  }
  .top {
    margin-bottom: -1px;
  }
</style>
