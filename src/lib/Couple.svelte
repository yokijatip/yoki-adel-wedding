<script lang="ts">
  import { wedding } from './data'
  import { reveal } from './reveal'

  const people = [
    { ...wedding.groom, role: 'Putra dari' },
    { ...wedding.bride, role: 'Putri dari' },
  ]
</script>

<section id="mempelai" class="couple">
  <h2 class="h-hand" use:reveal={{ from: 'zoom' }}>Mempelai</h2>

  {#each people as p, i}
    <article class="person" use:reveal={{ delay: 100 }}>
      <h3 class="name">{p.full}{#if p.title}<span class="gelar">, {p.title}</span>{/if}</h3>
      <p class="role">{p.role}</p>
      <p class="parents">
        {#if p.father}Bapak {p.father}<br />&amp;<br />{/if}Ibu {p.mother}
      </p>
    </article>
    {#if i === 0}
      <div class="and h-hand" use:reveal={{ from: 'zoom' }} aria-hidden="true">&amp;</div>
    {/if}
  {/each}
</section>

<style>
  .couple {
    padding: clamp(3rem, 12vw, 4.5rem) 1.25rem;
    text-align: center;
  }
  .person {
    margin: 2rem auto 0;
    max-width: 100%;
  }
  .name {
    font-family: var(--hand);
    font-weight: 700;
    font-size: clamp(1.25rem, 6vw, 1.7rem);
    line-height: 1.2;
    color: var(--mahogany);
    margin: 0 0 0.5rem;
  }
  .gelar {
    font-size: 0.75em;
    font-weight: 600;
    white-space: nowrap;
  }
  .role {
    margin: 0 0 0.25rem;
    font-size: 0.9rem;
    opacity: 0.8;
  }
  .parents {
    margin: 0;
    font-weight: 600;
    color: var(--ink);
    line-height: 1.6;
  }
  .and {
    margin: 1.5rem 0 0;
    font-size: 2.4rem;
    color: var(--mahogany);
  }
</style>
