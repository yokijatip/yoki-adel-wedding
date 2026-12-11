<script lang="ts">
  import { wedding } from './data'
  import { reveal } from './reveal'
  import HandHeart from './HandHeart.svelte'
</script>

<section id="home" class="hero">
  <h1 class="title">
    <span class="w1" use:reveal={{ from: 'zoom' }}>Kami</span>
    <span class="w2" use:reveal={{ from: 'zoom', delay: 150 }}>Menikah!</span>
  </h1>

  <p class="equation" use:reveal={{ delay: 300 }}>
    {wedding.groom.nick} + {wedding.bride.nick} = <HandHeart class="beat" />
  </p>

  <div class="labels" aria-hidden="true">
    <span class="lbl l1" use:reveal={{ delay: 400 }}>
      pria
      <svg viewBox="0 0 30 46"><path d="M14 2 C17 14 12 26 15 42 M6 32 L15 43 L24 33" /></svg>
    </span>
    <span class="lbl l2" use:reveal={{ delay: 550 }}>
      wanita
      <svg viewBox="0 0 30 46"><path d="M16 2 C12 14 18 26 15 42 M6 32 L15 43 L24 33" /></svg>
    </span>
  </div>

  <div class="art" use:reveal={{ delay: 250 }}>
    <img src={wedding.coupleImage} alt="Ilustrasi {wedding.groom.nick} dan {wedding.bride.nick} memegang foto masa kecil" />
  </div>
</section>

<style>
  .hero {
    padding: clamp(3rem, 12vw, 4.5rem) 1.25rem 0;
    text-align: center;
  }
  .title {
    font-family: var(--hand);
    font-weight: 800;
    color: var(--mahogany);
    line-height: 0.95;
    margin: 0 0 clamp(1.5rem, 6vw, 2.5rem);
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .w1 {
    font-size: clamp(3.4rem, 17vw, 5rem);
    transform: rotate(-3deg);
  }
  .w2 {
    font-size: clamp(3rem, 15vw, 4.4rem);
    transform: rotate(-4deg);
    margin-left: 0.35em;
  }
  .w1:global(.is-visible) {
    transform: rotate(-3deg);
  }
  .w2:global(.is-visible) {
    transform: rotate(-4deg);
  }
  .equation {
    font-family: var(--hand);
    font-weight: 700;
    font-size: clamp(1.7rem, 8vw, 2.3rem);
    color: var(--mahogany);
    margin: 0 0 clamp(1.5rem, 6vw, 2.25rem);
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.35em;
  }
  .equation :global(.beat) {
    font-size: 1.6em;
    animation: beat 1.6s ease-in-out infinite;
  }
  .labels {
    display: flex;
    justify-content: space-between;
    width: min(100%, 24rem);
    margin: 0 auto -0.4rem;
    padding: 0 9%;
  }
  .lbl {
    font-family: var(--hand);
    font-weight: 700;
    font-size: clamp(1.15rem, 5.5vw, 1.45rem);
    color: var(--mahogany);
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .l1 {
    transform: rotate(-6deg);
  }
  .l2 {
    transform: rotate(5deg);
  }
  .l1:global(.is-visible) {
    transform: rotate(-6deg);
  }
  .l2:global(.is-visible) {
    transform: rotate(5deg);
  }
  .lbl svg {
    width: 26px;
    height: 40px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.6;
    stroke-linecap: round;
    stroke-linejoin: round;
    animation: nudge 1.8s ease-in-out infinite;
  }
  .l2 svg {
    animation-delay: -0.9s;
  }
  .art {
    width: min(100%, 26rem);
    margin: 0 auto;
  }
  .art img {
    display: block;
    width: 100%;
    height: auto;
    transform-origin: 50% 100%;
    animation: sway 6s ease-in-out infinite;
  }
  @keyframes beat {
    0%, 100% { transform: scale(1); }
    15% { transform: scale(1.18); }
    30% { transform: scale(1); }
    45% { transform: scale(1.12); }
  }
  @keyframes nudge {
    50% { transform: translateY(5px); }
  }
  @keyframes sway {
    50% { transform: rotate(0.8deg) translateY(-3px); }
  }
</style>
