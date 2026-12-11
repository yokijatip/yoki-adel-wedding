<script lang="ts">
  import { wedding } from './data'
  import { reveal } from './reveal'
  import TornEdge from './TornEdge.svelte'
  import HandHeart from './HandHeart.svelte'
</script>

<section id="penutup" class="closing">
  <TornEdge position="top" />
  <div class="body">
    <p use:reveal>
      Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir
      dan memberikan doa restu.
    </p>
    <p class="see" use:reveal={{ delay: 100 }}>Sampai jumpa di hari bahagia kami!</p>
    <h2 class="names" use:reveal={{ from: 'zoom', delay: 200 }}>
      {wedding.groom.nick} + {wedding.bride.nick} = <HandHeart class="beat" />
    </h2>
    <p class="parents" use:reveal={{ delay: 300 }}>
      {wedding.groom.parents}<br />{wedding.bride.parents}
    </p>
  </div>
</section>

<style>
  .body {
    background: var(--mahogany);
    color: var(--cream);
    text-align: center;
    padding: 2rem 1.75rem 6rem;
  }
  .body p {
    max-width: 22rem;
    margin: 0 auto 1rem;
  }
  .see {
    font-family: var(--hand);
    font-weight: 700;
    font-size: 1.3rem;
  }
  .names {
    font-family: var(--hand);
    font-weight: 800;
    font-size: clamp(1.5rem, 7.2vw, 2.1rem);
    white-space: nowrap;
    margin: 1rem 0 1.25rem;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.3em;
  }
  .names :global(.beat) {
    font-size: 1.3em;
    animation: beat 1.6s ease-in-out infinite;
  }
  .parents {
    font-size: 0.8rem;
    opacity: 0.8;
  }
  @keyframes beat {
    0%, 100% { transform: scale(1); }
    15% { transform: scale(1.18); }
    30% { transform: scale(1); }
  }
</style>
