// Shared state for the background music.
// Call startMusic() from the "Buka Undangan" button handler (a user gesture,
// so browsers allow autoplay with sound), and toggleMusic() from anywhere.

export const music = $state({ playing: false, ready: false })

let audio: HTMLAudioElement | null = null
let startAt = 0
let seeked = false

export function registerAudio(el: HTMLAudioElement | null, from = 0) {
  audio = el
  startAt = from
  seeked = false
  music.ready = !!el
}

// Lompat ke detik startAt: saat pertama diputar dan saat mengulang.
export function seekToStart() {
  if (!audio || !startAt) return
  const go = () => {
    if (audio) audio.currentTime = startAt
  }
  if (audio.readyState >= 1) go()
  else audio.addEventListener('loadedmetadata', go, { once: true })
}

export async function startMusic() {
  if (!audio) return
  if (!seeked) {
    seeked = true
    seekToStart()
  }
  try {
    await audio.play()
    music.playing = true
  } catch {
    // Autoplay blocked or file missing: leave the button in "paused" state.
    music.playing = false
  }
}

export function pauseMusic() {
  audio?.pause()
  music.playing = false
}

export function toggleMusic() {
  if (music.playing) pauseMusic()
  else startMusic()
}
