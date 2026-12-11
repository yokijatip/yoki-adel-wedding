<script lang="ts">
  import { wedding } from './data'
  import { reveal } from './reveal'
</script>

<section id="dimana" class="where">
  <h2 class="h-hand" use:reveal={{ from: 'zoom' }}>Di mana?</h2>
  <p class="intro" use:reveal={{ delay: 100 }}>
    {wedding.where.intro}<br /><strong>{wedding.where.venue}</strong><br />{wedding.where.address}
  </p>

  <div class="map" use:reveal={{ delay: 150 }}>
    <!-- Peta kota bergaya siluet (dekoratif) -->
    <svg class="city" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="300" class="land" />
      <path class="river" d="M-10 70 C60 40 110 120 170 95 S280 30 330 80 S400 120 420 100" />
      <g class="roads">
        <path d="M0 180 L400 150" />
        <path d="M0 250 L400 235" />
        <path d="M90 0 L120 300" />
        <path d="M240 0 L215 300" />
        <path d="M330 120 L360 300" />
        <path d="M0 120 C80 130 150 200 240 190" />
      </g>
      <g class="small-roads">
        <path d="M30 0 L50 300 M160 110 L170 300 M290 110 L285 300 M0 215 L400 195 M0 280 L400 272 M120 140 L400 120" />
      </g>
      <g class="parks">
        <circle cx="60" cy="215" r="18" />
        <rect x="255" y="245" width="50" height="35" rx="8" />
        <circle cx="370" cy="40" r="22" />
      </g>
      <path class="arrow" d="M120 150 C140 110 175 110 190 140" />
      <path class="arrow-head" d="M182 132 L191 142 L194 129" />
      <g class="pin" transform="translate(100 162)">
        <path d="M0 0 C-14 -18 -14 -34 0 -34 C14 -34 14 -18 0 0 Z" />
        <circle cx="0" cy="-23" r="5" />
      </g>
    </svg>

    <a
      class="venue"
      href={wedding.where.maps}
      target="_blank"
      rel="noreferrer"
      aria-label="Buka peta {wedding.where.venue}"
      use:reveal={{ from: 'zoom', delay: 300 }}
    >
      {#if wedding.where.photo}
        <img src={wedding.where.photo} alt="Foto {wedding.where.venue}" loading="lazy" />
      {:else}
        <!-- Stempel ajakan: teks berputar mengelilingi pin, seluruh lingkaran = tautan peta -->
        <svg class="stamp" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <path id="ring" d="M100 100 m-76 0 a76 76 0 1 1 152 0 a76 76 0 1 1 -152 0" />
          </defs>
          <g class="spin">
            <text>
              <textPath href="#ring" textLength="470" lengthAdjust="spacing">
                Buka peta • Ketuk di sini • Buka peta • Ketuk di sini •
              </textPath>
            </text>
          </g>
          <circle class="dash" cx="100" cy="100" r="54" />
          <g class="pin2" transform="translate(100 118) scale(1.35)">
            <path d="M0 0 C-14 -18 -14 -34 0 -34 C14 -34 14 -18 0 0 Z" />
            <circle cx="0" cy="-23" r="5" />
          </g>
        </svg>
      {/if}
    </a>
  </div>
</section>

<style>
  .where {
    padding: clamp(3rem, 12vw, 4.5rem) 0;
    text-align: center;
  }
  .intro {
    max-width: 21rem;
    margin: 0 auto 2rem;
    padding: 0 1.25rem;
  }
  .intro strong {
    color: var(--mahogany);
    font-weight: 600;
  }
  .map {
    position: relative;
    margin-bottom: 2.25rem;
  }
  .city {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
  }
  .land {
    fill: var(--mahogany);
  }
  .river {
    fill: none;
    stroke: var(--cream);
    stroke-width: 14;
    opacity: 0.25;
  }
  .roads path {
    fill: none;
    stroke: var(--cream);
    stroke-width: 5;
    opacity: 0.55;
  }
  .small-roads path {
    fill: none;
    stroke: var(--cream);
    stroke-width: 1.6;
    opacity: 0.3;
  }
  .parks * {
    fill: var(--cream);
    opacity: 0.14;
  }
  .arrow,
  .arrow-head {
    fill: none;
    stroke: var(--cream);
    stroke-width: 2.4;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .arrow {
    stroke-dasharray: 6 6;
    animation: march 1.2s linear infinite;
  }
  .pin path {
    fill: var(--cream);
  }
  .pin circle {
    fill: var(--mahogany);
  }
  .pin {
    animation: drop 2.4s ease-in-out infinite;
  }
  .venue {
    display: block;
    cursor: pointer;
    transition: scale 0.2s ease;
    position: absolute;
    right: 6%;
    bottom: -8%;
    width: 52%;
    aspect-ratio: 1;
    border-radius: 50%;
    overflow: hidden;
    border: 5px solid var(--cream);
    box-shadow: 0 16px 30px -16px rgba(0, 0, 0, 0.6);
    background: var(--cream);
  }
  .venue:hover {
    scale: 1.05;
  }
  .venue:focus-visible {
    outline: 3px solid var(--mahogany);
    outline-offset: 3px;
  }
  .venue img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .stamp {
    display: block;
    width: 100%;
    height: 100%;
  }
  .spin {
    transform-origin: 100px 100px;
    animation: spin 22s linear infinite;
  }
  .stamp text {
    font-family: var(--hand);
    font-weight: 700;
    font-size: 17px;
    fill: var(--mahogany);
  }
  .dash {
    fill: none;
    stroke: var(--mahogany);
    stroke-width: 1.5;
    stroke-dasharray: 3 5;
    opacity: 0.5;
  }
  .pin2 path {
    fill: var(--mahogany);
  }
  .pin2 circle {
    fill: var(--cream);
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  @media (prefers-reduced-motion: reduce) {
    .spin { animation: none; }
  }
  @keyframes march {
    to { stroke-dashoffset: -12; }
  }
  @keyframes drop {
    0%, 100% { transform: translate(100px, 162px); }
    50% { transform: translate(100px, 154px); }
  }
</style>
