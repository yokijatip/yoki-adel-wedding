<script lang="ts">
  import { wedding } from './data'
  import { reveal } from './reveal'
  import TornEdge from './TornEdge.svelte'

  // Putar saat terlihat, jeda saat keluar layar.
  function autoplayInView(node: HTMLVideoElement) {
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? node.play().catch(() => {}) : node.pause()),
      { threshold: 0.4 },
    )
    io.observe(node)
    return { destroy: () => io.disconnect() }
  }
</script>

<section id="cerita" class="story">
  <TornEdge position="top" />
  <div class="body">
    <h2 class="h-hand light" use:reveal={{ from: 'zoom' }}>{wedding.story.title}</h2>
    {#each wedding.story.paragraphs as p, i}
      <p use:reveal={{ delay: 100 + i * 100 }}>{p}</p>
    {/each}

    <div class="photo-wrap" use:reveal={{ from: 'zoom', delay: 200 }}>
      <div class="photo">
        {#if wedding.story.video}
          <video
            use:autoplayInView
            src={encodeURI(wedding.story.video)}
            muted
            loop
            playsinline
            preload="metadata"
            aria-label="Video {wedding.groom.nick} dan {wedding.bride.nick}"
          ></video>
        {:else if wedding.story.photo}
          <img src={wedding.story.photo} alt="Foto {wedding.groom.nick} dan {wedding.bride.nick}" loading="lazy" />
        {:else}
          <div class="ph">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h3l2-2h6l2 2h3a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm8 3a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z" /></svg>
            Foto berdua di sini
          </div>
        {/if}
      </div>
    </div>
  </div>
  <TornEdge position="bottom" />
</section>

<style>
  .story {
    margin-top: -2px;
  }
  .body {
    background: var(--mahogany);
    color: var(--cream);
    text-align: center;
    padding: 1.5rem clamp(1.5rem, 7vw, 2.5rem) clamp(2.5rem, 9vw, 3.5rem);
  }
  .body p {
    max-width: 22rem;
    margin: 0 auto 1rem;
    font-size: 1rem;
  }
  .photo-wrap {
    margin: 2rem auto 0;
    width: min(88%, 20rem);
  }
  .photo {
    transform: rotate(-5deg);
    border-radius: 1rem;
    overflow: hidden;
    border: 6px solid var(--cream);
    box-shadow: 0 18px 30px -18px rgba(0, 0, 0, 0.6);
    aspect-ratio: 4 / 3.4;
    background: var(--cream);
    animation: tilt 7s ease-in-out infinite;
  }
  .photo video,
  .photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .ph {
    height: 100%;
    display: grid;
    place-content: center;
    gap: 0.4rem;
    justify-items: center;
    color: var(--mahogany);
    font-family: var(--hand);
    font-weight: 600;
    font-size: 1.1rem;
    background: repeating-linear-gradient(45deg, transparent 0 12px, rgba(110, 44, 32, 0.06) 12px 24px);
  }
  .ph svg {
    width: 40px;
    fill: currentColor;
    opacity: 0.6;
  }
  @keyframes tilt {
    50% { transform: rotate(-3deg) translateY(-4px); }
  }
</style>
