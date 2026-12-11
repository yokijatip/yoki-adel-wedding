// Shared state for the background music.
// Call startMusic() from the "Buka Undangan" button handler (a user gesture,
// so browsers allow autoplay with sound), and toggleMusic() from anywhere.

export const music = $state({ playing: false, ready: false })

let audio: HTMLAudioElement | null = null

export function registerAudio(el: HTMLAudioElement | null) {
  audio = el
  music.ready = !!el
}

export async function startMusic() {
  if (!audio) return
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
