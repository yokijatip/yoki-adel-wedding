<script lang="ts">
  // Fixed decorative layer in a hand-drawn sketch style:
  // line-art corner sprigs + doodle hearts / sparkles drifting slowly upward.
  // pointer-events: none, z-index 40 (below cover 100 and music button 90).
  import FloralCorner from './FloralCorner.svelte'

  let { count = 12, corners = true }: { count?: number; corners?: boolean } = $props()

  // Deterministic pseudo-random so every reload looks the same.
  function rand(i: number, salt: number) {
    const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
    return x - Math.floor(x)
  }

  const kinds = ['heart', 'sparkle', 'heart', 'dash'] as const

  const items = $derived(
    Array.from({ length: count }, (_, i) => ({
      left: 4 + rand(i, 1) * 92,
      delay: -rand(i, 2) * 22,
      duration: 16 + rand(i, 3) * 12,
      size: 12 + rand(i, 4) * 14,
      drift: (rand(i, 5) - 0.5) * 120,
      tilt: (rand(i, 6) - 0.5) * 50,
      kind: kinds[i % kinds.length],
    })),
  )
</script>

<div class="ornaments" aria-hidden="true">
  {#if corners}
    <FloralCorner corner="tl" />
    <FloralCorner corner="tr" size="clamp(80px, 20vw, 190px)" />
    <FloralCorner corner="bl" size="clamp(80px, 20vw, 190px)" />
    <FloralCorner corner="br" />
  {/if}

  {#each items as p}
    <span
      class="doodle"
      style="left:{p.left}%; --d:{p.duration}s; --delay:{p.delay}s; --s:{p.size}px; --drift:{p.drift}px; --tilt:{p.tilt}deg"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        {#if p.kind === 'heart'}
          <path d="M12 20 C5 15 2.5 11.5 3.2 8 C4 4.6 8.4 3.6 11.6 7.4 C13.8 3.8 19.8 3.8 20.8 7.8 C21.6 11.6 17.6 15.6 12 20" />
          <path d="M12.4 19.4 C6 15 3.4 11.8 3.8 8.4" opacity="0.45" stroke-width="0.8" />
        {:else if p.kind === 'sparkle'}
          <path d="M12 3 C12.6 9 15 11.4 21 12 C15 12.6 12.6 15 12 21 C11.4 15 9 12.6 3 12 C9 11.4 11.4 9 12 3z" />
        {:else}
          <!-- the little "\ - /" emphasis strokes from the reference -->
          <path d="M5 8 L8 11 M12 5 L12 9 M19 8 L16 11" />
        {/if}
      </svg>
    </span>
  {/each}
</div>

<style>
  .ornaments {
    position: fixed;
    inset: 0;
    z-index: 40;
    pointer-events: none;
    overflow: hidden;
    color: var(--ink-line, var(--brown, #6b4a32));
  }

  .doodle {
    position: absolute;
    bottom: -40px;
    width: var(--s);
    height: var(--s);
    opacity: 0;
    animation: rise var(--d) linear var(--delay) infinite;
    will-change: transform, opacity;
  }
  .doodle svg {
    width: 100%;
    height: 100%;
    display: block;
    animation: wobble 3.2s ease-in-out infinite alternate;
  }

  @keyframes rise {
    0% { transform: translate3d(0, 0, 0) rotate(0deg); opacity: 0; }
    12% { opacity: 0.55; }
    85% { opacity: 0.55; }
    100% { transform: translate3d(var(--drift), -110vh, 0) rotate(var(--tilt)); opacity: 0; }
  }
  @keyframes wobble {
    from { transform: rotate(-10deg) scale(0.95); }
    to { transform: rotate(10deg) scale(1.05); }
  }

  /* Lighter on phones. */
  @media (max-width: 600px) {
    .doodle:nth-of-type(3n) { display: none; }
  }

  @media (prefers-reduced-motion: reduce) {
    .doodle { display: none; }
  }
</style>
