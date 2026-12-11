<script lang="ts">
  // Hand-drawn line-art sprig for a corner (sketch style, brown ink, no fill).
  // The lines "draw themselves" once, then the sprig sways gently.
  // corner: tl | tr | bl | br. size: CSS length (responsive by default).
  let {
    corner = 'tl',
    size = 'clamp(100px, 26vw, 240px)',
    ink = 'var(--ink-line, var(--brown, #6b4a32))',
  }: { corner?: 'tl' | 'tr' | 'bl' | 'br'; size?: string; ink?: string } = $props()
</script>

<svg
  class="corner {corner}"
  style="--size:{size}; --ink-c:{ink}"
  viewBox="0 0 200 200"
  aria-hidden="true"
>
  <g class="sprig" fill="none" stroke="var(--ink-c)" stroke-linecap="round" stroke-linejoin="round">
    <path class="draw" pathLength="1" d="M4 6 C38 34 66 62 86 106 C97 132 103 160 106 196" stroke-width="1.8" />
    <path class="draw" pathLength="1" d="M6 4 C37 36 68 60 87 108 C99 134 101 158 108 194" stroke-width="0.8" opacity="0.5" />
    <path class="draw d2" pathLength="1" d="M6 4 C54 12 100 30 138 58 C164 78 182 94 196 106" stroke-width="1.8" />

    <g class="leaf l1"><path class="draw d3" pathLength="1" d="M40 32 q18 -20 42 -8 q-20 20 -42 8z M42 31 q18 -6 38 -6" stroke-width="1.4" /></g>
    <g class="leaf l2"><path class="draw d3" pathLength="1" d="M62 64 q-26 -6 -32 18 q26 4 32 -18z M60 66 q-14 6 -28 15" stroke-width="1.4" /></g>
    <g class="leaf l3"><path class="draw d4" pathLength="1" d="M88 104 q22 -12 36 8 q-24 10 -36 -8z M90 105 q16 2 32 6" stroke-width="1.4" /></g>
    <g class="leaf l4"><path class="draw d4" pathLength="1" d="M102 150 q-24 -2 -28 22 q24 2 28 -22z M100 152 q-12 8 -24 18" stroke-width="1.4" /></g>
    <g class="leaf l5"><path class="draw d3" pathLength="1" d="M98 34 q4 -26 28 -26 q-4 26 -28 26z M100 32 q10 -12 24 -22" stroke-width="1.4" /></g>
    <g class="leaf l6"><path class="draw d4" pathLength="1" d="M150 68 q2 24 28 28 q-4 -24 -28 -28z M152 70 q10 10 24 24" stroke-width="1.4" /></g>

    <g class="bloom">
      <path class="draw d5" pathLength="1" d="M30 26 c-6 -12 6 -16 6 -6 c6 -10 16 0 6 6 c10 2 6 14 -4 8 c0 10 -12 10 -10 0 c-10 2 -12 -10 -2 -8z" stroke-width="1.5" />
      <circle class="draw d5" pathLength="1" cx="34" cy="28" r="2.5" stroke-width="1.2" />
    </g>

    <circle class="dot" cx="168" cy="92" r="2.2" fill="var(--ink-c)" stroke="none" />
    <circle class="dot k2" cx="114" cy="182" r="2.2" fill="var(--ink-c)" stroke="none" />
    <circle class="dot k3" cx="128" cy="42" r="1.6" fill="var(--ink-c)" stroke="none" />
  </g>
</svg>

<style>
  .corner {
    position: absolute;
    width: var(--size);
    height: var(--size);
    pointer-events: none;
    overflow: visible;
    opacity: 0.85;
  }
  .tl { top: 0; left: 0; }
  .tr { top: 0; right: 0; transform: scaleX(-1); }
  .bl { bottom: 0; left: 0; transform: scaleY(-1); }
  .br { bottom: 0; right: 0; transform: scale(-1, -1); }

  .draw {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    animation: draw 2.2s ease-out forwards;
  }
  .d2 { animation-delay: 0.3s; }
  .d3 { animation-delay: 0.8s; }
  .d4 { animation-delay: 1.2s; }
  .d5 { animation-delay: 1.6s; }

  .sprig { transform-origin: 0 0; animation: sway 7s ease-in-out infinite; }
  .leaf { transform-box: fill-box; transform-origin: 0% 50%; animation: leaf 4.5s ease-in-out infinite; }
  .l2 { animation-delay: -0.8s; }
  .l3 { animation-delay: -1.6s; }
  .l4 { animation-delay: -2.4s; }
  .l5 { animation-delay: -3.2s; }
  .l6 { animation-delay: -4s; }
  .bloom { transform-box: fill-box; transform-origin: center; animation: bloom 6s ease-in-out infinite; }
  .dot { transform-box: fill-box; transform-origin: center; animation: pulse 3s ease-in-out infinite; }
  .k2 { animation-delay: -1s; }
  .k3 { animation-delay: -2s; }

  @keyframes draw { to { stroke-dashoffset: 0; } }
  @keyframes sway { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(2.5deg); } }
  @keyframes leaf { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-8deg); } }
  @keyframes bloom { 0%, 100% { transform: rotate(0deg) scale(1); } 50% { transform: rotate(14deg) scale(1.08); } }
  @keyframes pulse { 0%, 100% { transform: scale(1); opacity: 0.6; } 50% { transform: scale(1.5); opacity: 1; } }

  @media (prefers-reduced-motion: reduce) {
    .draw { animation: none; stroke-dashoffset: 0; }
    .sprig, .leaf, .bloom, .dot { animation: none; }
  }
</style>
