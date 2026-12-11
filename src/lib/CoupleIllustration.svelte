<script lang="ts">
  // The couple illustration (Yoki's own artwork) with gentle motion:
  // - fades/rises in when scrolled into view
  // - then floats and sways softly, like it's breathing
  // - hand-drawn hearts and "\ - /" emphasis marks pop and wiggle around it
  // public/images/couple.webp is a trimmed, compressed copy (114 KB) of
  // "public/Framed Memories Wedding Portrait.png" (1.4 MB).
  import { onMount } from 'svelte'

  let {
    src = '/images/couple.webp',
    fallback = '/Framed Memories Wedding Portrait.png',
    alt = 'Ilustrasi mempelai pria dan wanita',
    maxWidth = '520px',
  }: { src?: string; fallback?: string; alt?: string; maxWidth?: string } = $props()

  let root: HTMLElement
  let inView = $state(false)

  onMount(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          inView = true
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(root)
    return () => io.disconnect()
  })
</script>

<figure class="couple" class:in={inView} bind:this={root} style="--max:{maxWidth}">
  <div class="float">
    <picture>
      <source srcset={src} type="image/webp" />
      <img src={fallback} {alt} width="1000" height="821" loading="lazy" decoding="async" />
    </picture>
  </div>

  <svg class="doodles" viewBox="0 0 100 82" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <!-- hearts beside the frames -->
    <g class="pop h1"><path class="wig" d="M6 26 c-3 -2 -4 -4 -3 -6 c1 -2 3 -2 4 0 c1 -2 4 -2 4 0 c0 2 -2 4 -5 6z" stroke-width="0.7" /></g>
    <g class="pop h2"><path class="wig" d="M93 22 c-3 -2 -4 -4 -3 -6 c1 -2 3 -2 4 0 c1 -2 4 -2 4 0 c0 2 -2 4 -5 6z" stroke-width="0.7" /></g>
    <g class="pop h3"><path class="wig" d="M50 6 c-2 -1.5 -3 -3 -2.2 -4.4 c.7 -1.2 2 -1.2 2.6 0 c.6 -1.2 2.2 -1.2 2.6 0 c.4 1.4 -1 3 -3 4.4z" stroke-width="0.6" /></g>
    <!-- emphasis marks -->
    <g class="pop e1"><path class="wig" d="M2 13 l2 2 M7 10 l0 3 M12 13 l-2 2" stroke-width="0.7" /></g>
    <g class="pop e2"><path class="wig" d="M88 7 l2 2 M93 4 l0 3 M98 7 l-2 2" stroke-width="0.7" /></g>
    <!-- sparkles -->
    <g class="pop s1"><path class="twinkle" d="M4 44 q.4 2.6 3 3 q-2.6 .4 -3 3 q-.4 -2.6 -3 -3 q2.6 -.4 3 -3z" stroke-width="0.5" /></g>
    <g class="pop s2"><path class="twinkle" d="M101 40 q.4 2.6 3 3 q-2.6 .4 -3 3 q-.4 -2.6 -3 -3 q2.6 -.4 3 -3z" stroke-width="0.5" /></g>
  </svg>
</figure>

<style>
  .couple {
    position: relative;
    margin: 0 auto;
    width: min(100%, var(--max));
    color: var(--ink-line, var(--brown, #6b4a32));
  }

  .float {
    opacity: 0;
    transform: translateY(40px) scale(0.96);
    transition: opacity 1.1s ease, transform 1.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .in .float {
    opacity: 1;
    transform: none;
  }
  .float picture { display: block; animation: breathe 6s ease-in-out infinite; transform-origin: 50% 100%; }
  img { display: block; width: 100%; height: auto; }

  .doodles {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  .pop {
    transform-box: fill-box;
    transform-origin: center;
    opacity: 0;
    transform: scale(0.2);
    transition: opacity 0.5s ease, transform 0.6s cubic-bezier(0.3, 1.6, 0.5, 1);
  }
  .in .pop { opacity: 1; transform: scale(1); }
  .in .h1 { transition-delay: 0.7s; }
  .in .h2 { transition-delay: 0.85s; }
  .in .h3 { transition-delay: 1s; }
  .in .e1 { transition-delay: 1.1s; }
  .in .e2 { transition-delay: 1.2s; }
  .in .s1 { transition-delay: 1.3s; }
  .in .s2 { transition-delay: 1.4s; }

  .wig { transform-box: fill-box; transform-origin: center; animation: wiggle 2.4s ease-in-out infinite; }
  .h2 .wig { animation-delay: -0.6s; }
  .h3 .wig { animation-delay: -1.2s; }
  .e1 .wig, .e2 .wig { animation-name: flick; animation-duration: 1.8s; }
  .e2 .wig { animation-delay: -0.9s; }
  .twinkle { transform-box: fill-box; transform-origin: center; animation: twinkle 2.8s ease-in-out infinite; }
  .s2 .twinkle { animation-delay: -1.4s; }

  @keyframes breathe {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    25% { transform: translateY(-5px) rotate(-0.6deg); }
    75% { transform: translateY(-3px) rotate(0.6deg); }
  }
  @keyframes wiggle {
    0%, 100% { transform: rotate(-8deg) scale(1); }
    50% { transform: rotate(8deg) scale(1.15); }
  }
  @keyframes flick {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.35; transform: scale(0.85); }
  }
  @keyframes twinkle {
    0%, 100% { transform: scale(0.7) rotate(0deg); opacity: 0.5; }
    50% { transform: scale(1.2) rotate(45deg); opacity: 1; }
  }

  @media (prefers-reduced-motion: reduce) {
    .float, .pop { transition: none; opacity: 1; transform: none; }
    .float picture, .wig, .twinkle { animation: none; }
  }
</style>
