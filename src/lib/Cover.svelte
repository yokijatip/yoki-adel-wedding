<script lang="ts">
  import { wedding } from './data'

  let { onOpen }: { onOpen: () => void } = $props()

  // Nama tamu dari link, contoh: ?to=Budi+Santoso
  const guest = new URLSearchParams(location.search).get('to')?.trim() || 'Tamu Undangan'
  const initials = `${wedding.groom.nick[0]}&${wedding.bride.nick[0]}`

  // Urutan: amplop terbuka -> surat naik -> sampul memudar. Harus sama dengan App.svelte.
  const LEAVE_AFTER = 1900
  let opening = $state(false)
  let leaving = $state(false)

  function open() {
    if (opening) return
    opening = true
    onOpen()
    setTimeout(() => (leaving = true), LEAVE_AFTER)
  }
</script>

<section class="cover" class:leaving aria-label="Sampul undangan">
  <!-- Dua sisi kertas: menutup halaman, lalu terbuka ke kiri & kanan -->
  <div class="doors" aria-hidden="true">
    <div class="panel left"></div>
    <div class="panel right"></div>
  </div>

  <div class="inner">
    <p class="small">Undangan pernikahan</p>
    <h1 class="names">{wedding.groom.nick} <span>&amp;</span> {wedding.bride.nick}</h1>

    <div class="stage" class:open={opening}>
      <div class="envelope">
        <div class="back"></div>

        <div class="letter">
          <p class="l-small">Undangan Pernikahan</p>
          <p class="l-names">{wedding.groom.nick} &amp; {wedding.bride.nick}</p>
          <p class="l-date">{wedding.dateLabel}</p>
        </div>

        <div class="pocket"></div>
        <div class="flap"></div>
        <div class="seal" aria-hidden="true">{initials}</div>
      </div>
    </div>

    <div class="guest">
      <p>Kepada Yth. Bapak/Ibu/Saudara/i</p>
      <p class="guest-name">{guest}</p>
    </div>
    <button class="btn" onclick={open} disabled={opening}>Buka Undangan</button>
  </div>
</section>

<style>
  .cover {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: flex;
    justify-content: center;
    padding: 1.5rem 1.25rem 2rem;
    text-align: center;
    overflow-y: auto;
  }
  .cover.leaving {
    pointer-events: none;
  }
  .inner {
    position: relative;
    z-index: 1;
    margin: auto 0;
    width: min(100%, 26rem);
    transition: opacity 0.35s ease;
  }
  .leaving .inner {
    opacity: 0;
  }

  /* ---- Kertas terbuka ---- */
  .doors {
    position: fixed;
    inset: 0;
    z-index: 0;
    perspective: 1800px;
    overflow: hidden;
    pointer-events: none;
  }
  .panel {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 50.2%;
    background: var(--cream);
    backface-visibility: hidden;
    will-change: transform;
    transition: transform 1.4s cubic-bezier(0.65, 0, 0.25, 1) 0.35s;
  }
  .panel::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(58, 26, 18, 0.5);
    opacity: 0;
    transition: opacity 1.4s ease 0.35s;
  }
  .panel.left {
    left: 0;
    transform-origin: left center;
    box-shadow: inset -1px 0 0 rgba(110, 44, 31, 0.12);
  }
  .panel.right {
    right: 0;
    transform-origin: right center;
    box-shadow: inset 1px 0 0 rgba(110, 44, 31, 0.12);
  }
  .leaving .panel.left {
    transform: rotateY(100deg);
  }
  .leaving .panel.right {
    transform: rotateY(-100deg);
  }
  .leaving .panel::after {
    opacity: 1;
  }
  .inner > * {
    animation: fade-up 0.9s ease both;
  }
  .inner > :nth-child(2) { animation-delay: 0.1s; }
  .inner > :nth-child(3) { animation-delay: 0.25s; }
  .inner > :nth-child(4) { animation-delay: 0.4s; }
  .inner > :nth-child(5) { animation-delay: 0.5s; }
  .small {
    font-size: 0.8rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    margin: 0 0 0.25rem;
  }
  .names {
    font-family: var(--hand);
    font-weight: 800;
    font-size: clamp(2.1rem, 10vw, 2.8rem);
    color: var(--mahogany);
    margin: 0;
    line-height: 1.15;
  }

  /* ---- Amplop ---- */
  .stage {
    --w: min(80vw, 20rem);
    perspective: 1200px;
    /* ruang untuk tutup amplop & surat yang naik */
    padding: calc(var(--w) * 0.5) 0 1rem;
    display: flex;
    justify-content: center;
  }
  .envelope {
    position: relative;
    width: var(--w);
    aspect-ratio: 3 / 2;
  }
  .back,
  .pocket,
  .flap,
  .letter {
    position: absolute;
  }
  .back {
    inset: 0;
    background: var(--mahogany-dark);
    border-radius: 4px;
    z-index: 0;
    box-shadow: 0 18px 24px -12px rgba(58, 26, 18, 0.45);
  }
  .letter {
    left: 7%;
    right: 7%;
    top: 10%;
    height: 82%;
    z-index: 2;
    background: var(--paper);
    border-radius: 4px;
    padding: 1.1rem 0.5rem 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.35rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    will-change: transform;
    transition: transform 1.3s cubic-bezier(0.22, 1, 0.36, 1) 0.55s;
  }
  .l-small {
    margin: 0;
    font-size: 0.6rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }
  .l-names {
    margin: 0;
    font-family: var(--hand);
    font-weight: 800;
    font-size: 1.5rem;
    color: var(--mahogany);
    line-height: 1.1;
  }
  .l-date {
    margin: 0;
    font-family: var(--hand);
    font-weight: 700;
    font-size: 0.85rem;
    color: var(--ink);
  }
  .pocket {
    inset: 0;
    z-index: 3;
    background: var(--mahogany);
    clip-path: polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%);
    border-radius: 4px;
  }
  .flap {
    left: 0;
    right: 0;
    top: 0;
    height: 58%;
    z-index: 4;
    background: #7d3526;
    clip-path: polygon(0 0, 100% 0, 50% 100%);
    transform-origin: top center;
    will-change: transform;
    transition: transform 0.9s cubic-bezier(0.65, 0, 0.35, 1), z-index 0s 0.45s;
  }
  .seal {
    position: absolute;
    left: 50%;
    top: 58%;
    z-index: 5;
    translate: -50% -50%;
    width: 2.6rem;
    aspect-ratio: 1;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--cream);
    color: var(--mahogany);
    font-family: var(--hand);
    font-weight: 800;
    font-size: 0.8rem;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
    transition: opacity 0.3s ease;
  }

  .open .flap {
    transform: rotateX(180deg);
    z-index: 1;
  }
  .open .seal {
    opacity: 0;
  }
  .open .letter {
    transform: translate3d(0, -62%, 0);
  }

  .guest {
    margin-top: 0.5rem;
  }
  .guest p {
    margin: 0;
    font-size: 0.85rem;
  }
  .guest-name {
    font-family: var(--hand);
    font-weight: 700;
    font-size: 1.35rem !important;
    color: var(--ink);
    margin: 0.2rem 0 1.25rem !important;
  }
  .btn:disabled {
    opacity: 0.6;
    cursor: default;
  }
</style>
