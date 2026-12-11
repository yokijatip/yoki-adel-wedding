<script lang="ts">
  import { onMount } from 'svelte'
  import Cover from './lib/Cover.svelte'
  import Hero from './lib/Hero.svelte'
  import Story from './lib/Story.svelte'
  import Couple from './lib/Couple.svelte'
  import When from './lib/When.svelte'
  import Where from './lib/Where.svelte'
  import Gift from './lib/Gift.svelte'
  import Closing from './lib/Closing.svelte'
  import Ornaments from './lib/Ornaments.svelte'
  import MusicPlayer from './lib/MusicPlayer.svelte'
  import { startMusic } from './lib/music.svelte'
  import { initSmoothScroll, lockScroll } from './lib/smoothScroll'
  import { holdReveals, releaseReveals } from './lib/reveal'

  let opened = $state(false)
  let showCover = $state(true)

  onMount(() => {
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    initSmoothScroll()
    lockScroll(true)
  })

  // Musik mulai saat klik (aturan browser). Halaman dipasang di belakang sampul
  // selama amplop terbuka (animasinya ditahan), lalu dilepas saat sampul mulai
  // terbuka (kertas membuka mulai 1900ms = LEAVE_AFTER di Cover.svelte, tertunda
  // 350ms, lalu 1400ms).
  function openInvitation() {
    startMusic()
    holdReveals()
    opened = true
    setTimeout(() => {
      releaseReveals()
      lockScroll(false)
    }, 2250)
    setTimeout(() => (showCover = false), 3800)
  }
</script>

{#if showCover}
  <Cover onOpen={openInvitation} />
{/if}

<Ornaments corners={false} count={10} />
<MusicPlayer src="/song/Evan Jacobson - Sparks (Instrumental).mp3" startAt={7} visible={opened} />

<main class="page" aria-hidden={!opened}>
  {#if opened}
    <Hero />
    <Story />
    <Couple />
    <When />
    <Where />
    <Gift />
    <Closing />
  {/if}
</main>
