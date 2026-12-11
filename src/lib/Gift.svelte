<script lang="ts">
  import { wedding } from './data'
  import { reveal } from './reveal'

  let copied = $state<string | null>(null)
  async function copy(num: string) {
    try {
      await navigator.clipboard.writeText(num)
    } catch {
      /* browser lama: abaikan */
    }
    copied = num
    setTimeout(() => (copied = null), 2000)
  }
</script>

<section id="hadiah" class="section">
  <h2 class="h-hand" use:reveal>Tanda Kasih</h2>
  <p class="section-sub" use:reveal={{ delay: 100 }}>
    Doa restu Anda adalah karunia yang sangat berarti bagi kami. Jika ingin memberi tanda kasih,
    dapat melalui:
  </p>
  <div class="gifts">
    {#each wedding.gifts as g, i}
      <div class="card gift" use:reveal={{ delay: i * 120 }}>
        <p class="bank">{g.bank}</p>
        <p class="num">{g.number}</p>
        <p class="name">a.n. {g.name}</p>
        <button class="btn btn-outline btn-sm" onclick={() => copy(g.number)}>
          {copied === g.number ? 'Tersalin ✓' : 'Salin Nomor'}
        </button>
      </div>
    {/each}
  </div>
</section>

<style>
  .gifts {
    display: grid;
    gap: 1rem;
  }
  .gift {
    text-align: center;
  }
  .gift p {
    margin: 0;
  }
  .bank {
    font-weight: 600;
    letter-spacing: 0.15em;
    color: var(--mahogany);
  }
  .num {
    font-family: var(--hand);
    font-weight: 700;
    font-size: 1.6rem;
    color: var(--ink);
    margin: 0.3rem 0 !important;
    letter-spacing: 0.05em;
  }
  .name {
    margin-bottom: 1rem !important;
    font-size: 0.9rem;
  }
</style>
