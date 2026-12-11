<script lang="ts">
  import { onMount } from 'svelte'
  import { wedding } from './data'
  import { reveal } from './reveal'
  import HandHeart from './HandHeart.svelte'

  const d = new Date(wedding.date)
  const month = d.toLocaleDateString('id-ID', { month: 'long', timeZone: 'Asia/Jakarta' })
  const year = d.toLocaleDateString('id-ID', { year: 'numeric', timeZone: 'Asia/Jakarta' })
  const day = Number(d.toLocaleDateString('en-US', { day: 'numeric', timeZone: 'Asia/Jakarta' }))
  const days = [-2, -1, 0, 1, 2].map((o) => {
    const x = new Date(d)
    x.setDate(x.getDate() + o)
    return { n: Number(x.toLocaleDateString('en-US', { day: 'numeric', timeZone: 'Asia/Jakarta' })), on: o === 0 }
  })

  // ---- Jalur putus-putus berliku ----
  const items = wedding.when.schedule
  const ROW = 150
  const TOP = 40
  let W = $state(360)
  const H = $derived(TOP + items.length * ROW)
  const points = $derived(
    items.map((_, i) => ({ x: (i % 2 === 0 ? 0.76 : 0.24) * W, y: TOP + i * ROW + ROW / 2 })),
  )
  const path = $derived.by(() => {
    let p = `M ${W * 0.5} 0`
    let prev = { x: W * 0.5, y: 0 }
    for (const pt of points) {
      const dy = (pt.y - prev.y) * 0.55
      p += ` C ${prev.x + (pt.x > prev.x ? 60 : -60)} ${prev.y + dy * 0.4}, ${pt.x} ${pt.y - dy}, ${pt.x} ${pt.y}`
      prev = pt
    }
    return p
  })

  // Garis "tergambar" mengikuti scroll
  let wrap: HTMLElement
  let progress = $state(0)
  onMount(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const update = () => {
      if (reduce) return (progress = 1)
      const r = wrap.getBoundingClientRect()
      const vh = innerHeight
      progress = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / r.height))
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  })

  // ---- Hitung mundur ----
  const target = d.getTime()
  let now = $state(Date.now())
  onMount(() => {
    const id = setInterval(() => (now = Date.now()), 1000)
    return () => clearInterval(id)
  })
  const diff = $derived(Math.max(0, target - now))
  const parts = $derived([
    { label: 'hari', value: Math.floor(diff / 86400000) },
    { label: 'jam', value: Math.floor(diff / 3600000) % 24 },
    { label: 'menit', value: Math.floor(diff / 60000) % 60 },
    { label: 'detik', value: Math.floor(diff / 1000) % 60 },
  ])

  function calendarLink() {
    const f = (x: Date) => x.toISOString().replace(/[-:]|\.\d{3}/g, '')
    const q = new URLSearchParams({
      action: 'TEMPLATE',
      text: `Pernikahan ${wedding.groom.nick} & ${wedding.bride.nick}`,
      dates: `${f(d)}/${f(new Date(target + 6 * 3600000))}`,
      location: `${wedding.where.venue}, ${wedding.where.address}`,
    })
    return `https://calendar.google.com/calendar/render?${q}`
  }
</script>

<section id="kapan" class="when">
  <h2 class="h-hand" use:reveal={{ from: 'zoom' }}>Kapan?</h2>
  <p class="intro" use:reveal={{ delay: 100 }}>{wedding.when.intro}</p>

  <div class="cal" use:reveal={{ delay: 150 }}>
    <div class="cal-head"><span>{month}</span><span>{year}</span></div>
    <div class="cal-days">
      {#each days as x}
        <span class="dd" class:on={x.on}>{x.n}</span>
      {/each}
    </div>
  </div>

  <div class="timeline" bind:this={wrap} bind:clientWidth={W} style="height:{H}px">
    <svg width={W} height={H} viewBox="0 0 {W} {H}" aria-hidden="true">
      <defs>
        <mask id="draw-mask" maskUnits="userSpaceOnUse">
          <path d={path} pathLength="1" stroke="#fff" stroke-width="8" fill="none"
            stroke-dasharray="1" stroke-dashoffset={1 - progress} />
        </mask>
      </defs>
      <path d={path} class="trail" mask="url(#draw-mask)" />
    </svg>

    {#each items as it, i}
      {@const pt = points[i]}
      {@const right = i % 2 === 0}
      <div class="badge" style="left:{pt.x}px; top:{pt.y}px" class:show={progress * H >= pt.y - 30}>
        <HandHeart filled />
        <span>{it.time}</span>
      </div>
      <div class="item" class:left={right} class:right={!right} style="top:{pt.y}px" use:reveal={{ from: right ? 'left' : 'right' }}>
        <h3>{it.title}</h3>
        <p>{it.text}</p>
      </div>
    {/each}
  </div>

  <p class="day-label" use:reveal>{wedding.dateLabel}</p>
  <div class="count" use:reveal={{ delay: 100 }}>
    {#each parts as p}
      <div><b>{String(p.value).padStart(2, '0')}</b><small>{p.label}</small></div>
    {/each}
  </div>
  <div class="center" use:reveal={{ delay: 200 }}>
    <a class="btn btn-outline" href={calendarLink()} target="_blank" rel="noreferrer">Simpan ke Kalender</a>
  </div>
</section>

<style>
  .when {
    padding: clamp(3rem, 12vw, 4.5rem) 1.25rem;
    text-align: center;
  }
  .intro {
    max-width: 20rem;
    margin: 0 auto 2rem;
  }
  .cal {
    width: min(100%, 22rem);
    margin: 0 auto;
    font-family: var(--hand);
    font-weight: 800;
    color: var(--mahogany);
  }
  .cal-head {
    display: flex;
    justify-content: space-between;
    font-size: clamp(1.6rem, 7vw, 2rem);
    text-transform: capitalize;
    margin-bottom: 0.6rem;
  }
  .cal-days {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: clamp(1.4rem, 6vw, 1.75rem);
  }
  .dd {
    width: 2.6em;
    text-align: center;
  }
  .dd.on {
    background: var(--mahogany);
    color: var(--cream);
    border-radius: 0.35em;
    padding: 0.35em 0;
    font-size: 1.35em;
    width: 2.2em;
    animation: pop 2.4s ease-in-out infinite;
  }
  .timeline {
    position: relative;
    width: min(100%, 24rem);
    margin: 0 auto;
  }
  .timeline svg {
    position: absolute;
    inset: 0;
    overflow: visible;
  }
  .trail {
    fill: none;
    stroke: var(--mahogany);
    stroke-width: 2;
    stroke-dasharray: 7 6;
    stroke-linecap: round;
  }
  .badge {
    position: absolute;
    width: 92px;
    height: 84px;
    transform: translate(-50%, -50%) scale(0) rotate(-20deg);
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
    color: var(--mahogany);
    display: grid;
    place-items: center;
  }
  .badge.show {
    transform: translate(-50%, -50%) scale(1) rotate(var(--r, -6deg));
  }
  .badge :global(svg) {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .badge span {
    position: relative;
    font-family: var(--hand);
    font-weight: 800;
    font-size: 1.3rem;
    color: var(--cream);
    margin-top: -8px;
  }
  .item {
    position: absolute;
    width: 56%;
    transform: translateY(-50%);
    text-align: left;
  }
  .item.left {
    left: 0;
  }
  .item.right {
    right: 0;
  }
  .item:global(.is-visible) {
    transform: translateY(-50%);
  }
  .item h3 {
    font-family: var(--hand);
    font-weight: 800;
    font-size: clamp(1.35rem, 6vw, 1.6rem);
    color: var(--mahogany);
    margin: 0 0 0.2rem;
    line-height: 1.1;
  }
  .item p {
    margin: 0;
    font-size: 0.9rem;
    line-height: 1.45;
  }
  .day-label {
    font-family: var(--hand);
    font-weight: 700;
    font-size: 1.4rem;
    color: var(--mahogany);
    margin: 2.5rem 0 0.75rem;
  }
  .count {
    display: flex;
    justify-content: center;
    gap: clamp(0.5rem, 3vw, 1rem);
    margin-bottom: 1.5rem;
  }
  .count div {
    display: grid;
    min-width: 4rem;
    padding: 0.5rem 0.25rem;
    border: 2px dashed var(--mahogany-soft);
    border-radius: 0.9rem;
  }
  .count b {
    font-family: var(--hand);
    font-size: 1.7rem;
    color: var(--mahogany);
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }
  .count small {
    font-size: 0.75rem;
  }
  @keyframes pop {
    50% { transform: scale(1.06) rotate(-2deg); }
  }
</style>
