<script lang="ts">
  import { onMount } from 'svelte'
  import { music, registerAudio, toggleMusic, pauseMusic, startMusic, seekToStart } from './music.svelte'

  // startAt = detik awal lagu (juga dipakai saat lagu mengulang)
  let {
    src = '/music/lagu.mp3',
    startAt = 0,
    visible = true,
  }: { src?: string; startAt?: number; visible?: boolean } = $props()

  let audioEl: HTMLAudioElement
  let resumeOnReturn = false

  function onEnded() {
    seekToStart()
    audioEl.play().catch(() => {})
  }

  onMount(() => {
    registerAudio(audioEl, startAt)
    // Pause when the tab is hidden (saves battery on phones), resume on return.
    const onVis = () => {
      if (document.hidden) {
        resumeOnReturn = music.playing
        if (music.playing) pauseMusic()
      } else if (resumeOnReturn) {
        startMusic()
      }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      registerAudio(null)
    }
  })
</script>

<audio bind:this={audioEl} src={encodeURI(src)} onended={onEnded} preload="auto"></audio>

{#if visible}
  <button
    class="music-btn"
    class:playing={music.playing}
    onclick={toggleMusic}
    aria-label={music.playing ? 'Jeda musik' : 'Putar musik'}
    title={music.playing ? 'Jeda musik' : 'Putar musik'}
  >
    <svg class="disc" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.15" />
      <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 4" />
    </svg>
    {#if music.playing}
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
        <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
      </svg>
    {:else}
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor" />
      </svg>
    {/if}
  </button>
{/if}

<style>
  .music-btn {
    position: fixed;
    right: max(16px, env(safe-area-inset-right));
    bottom: max(16px, env(safe-area-inset-bottom));
    z-index: 90;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: none;
    padding: 0;
    display: grid;
    place-items: center;
    cursor: pointer;
    color: var(--music-color, var(--gold, #b8894d));
    background: var(--music-bg, rgba(255, 253, 248, 0.92));
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(6px);
    -webkit-tap-highlight-color: transparent;
    transition: transform 0.2s ease;
  }
  .music-btn:hover { transform: scale(1.06); }
  .music-btn:active { transform: scale(0.95); }
  .music-btn:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }

  .disc, .icon { grid-area: 1 / 1; }
  .disc { width: 100%; height: 100%; }
  .icon { width: 20px; height: 20px; }

  .playing .disc { animation: spin 6s linear infinite; }

  @keyframes spin { to { transform: rotate(360deg); } }

  @media (max-width: 480px) {
    .music-btn { width: 44px; height: 44px; }
    .icon { width: 17px; height: 17px; }
  }

  @media (prefers-reduced-motion: reduce) {
    .playing .disc { animation: none; }
  }
</style>
