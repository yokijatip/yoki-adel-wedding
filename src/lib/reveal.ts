// Svelte action: elemen muncul halus saat masuk layar.
// Pakai: <div use:reveal> atau <div use:reveal={{ delay: 200, from: 'left' }}>
type Opts = { delay?: number; from?: 'up' | 'left' | 'right' | 'zoom' }

let observer: IntersectionObserver | null = null
// Selama sampul masih menutup halaman, animasi ditahan (released = false).
let released = true
const tracked = new Set<HTMLElement>()

export function holdReveals() {
  released = false
}

// Lepas tahanan: semua elemen yang sudah terlihat langsung dianimasikan.
export function releaseReveals() {
  released = true
  for (const n of tracked) {
    observer?.unobserve(n)
    observer?.observe(n)
  }
}

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        if (!released) return
        for (const e of entries) {
          if (e.isIntersecting) {
            tracked.delete(e.target as HTMLElement)
            e.target.classList.add('is-visible')
            observer!.unobserve(e.target)
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
  }
  return observer
}

export function reveal(node: HTMLElement, opts: Opts = {}) {
  node.classList.add('reveal', `reveal-${opts.from ?? 'up'}`)
  if (opts.delay) node.style.transitionDelay = `${opts.delay}ms`
  tracked.add(node)
  getObserver().observe(node)
  return {
    destroy() {
      tracked.delete(node)
      observer?.unobserve(node)
    },
  }
}
