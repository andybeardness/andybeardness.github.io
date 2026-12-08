<script lang="ts">
  import PhotoBox from '#lib/components/PhotoBox.svelte'
  import { STRINGS, TYPE_SINGULAR } from '#lib/i18n.ts'
  import { projectPath, siteHref } from '#lib/paths.ts'
  import type { Lang, Project } from '#lib/types.ts'

  let { project, number, lang }: { project: Project; number: string; lang: Lang } = $props()

  let href = $derived(siteHref(lang, projectPath(project.slug)))
  let main = $derived(project.photos[0])
  let side = $derived(project.photos.slice(1, 3))
  // На телефоне под главным фото три квадрата, на последнем – сколько фото ещё
  let mobileThumbs = $derived(project.photos.slice(1, 4))
  let hidden = $derived(Math.max(0, project.photos.length - 4))
</script>

<article class="item grid">
  <div class="text">
    <span class="num">{number}</span>
    <h2><a {href}>{project.title[lang]}</a></h2>
    <span class="meta">{TYPE_SINGULAR[lang][project.type]} · {project.year}</span>
    <p class="summary">{project.summary[lang]}</p>
    <a class="open" {href}>{STRINGS[lang].open} <span class="dot">→</span></a>
  </div>

  {#if main}
    <a class="media" {href} tabindex="-1" aria-hidden="true">
      <!-- Главное фото тянется на высоту двух малых: пропорцию задают они -->
      <div class="big"><PhotoBox photo={main} {lang} ratio="auto" eager={number === '01'} /></div>
      {#each side as photo (photo)}
        <PhotoBox {photo} {lang} />
      {/each}
    </a>
    <a class="media-mobile" {href} tabindex="-1" aria-hidden="true">
      <div class="big"><PhotoBox photo={main} {lang} /></div>
      {#each mobileThumbs as photo, index (photo)}
        <PhotoBox
          {photo}
          {lang}
          ratio="1 / 1"
          caption={index === mobileThumbs.length - 1 && hidden > 0 ? `+${hidden}` : undefined} />
      {/each}
    </a>
  {:else}
    <a class="cover" {href} tabindex="-1" aria-hidden="true">
      <span class="cover-type">{TYPE_SINGULAR[lang][project.type]}</span>
      <span class="cover-title">{project.title[lang]}</span>
    </a>
  {/if}
</article>

<style>
  .item {
    padding: 40px 0;
    border-bottom: 1px solid var(--ink);
  }

  .text {
    grid-column: span 4;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    padding-right: 16px;
  }

  .num {
    font-size: 16px;
    font-weight: 600;
    color: var(--red);
  }

  h2 {
    font-size: 40px;
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.02;
  }

  .meta {
    font-size: 14px;
    color: var(--muted);
  }

  .summary {
    font-size: 16px;
    line-height: 1.5;
    color: #333;
  }

  .open {
    margin-top: 8px;
    font-size: 15px;
    font-weight: 600;
  }

  .media {
    grid-column: span 8;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }

  .media-mobile {
    display: none;
  }

  .big {
    grid-column: span 2;
    grid-row: span 2;
  }

  .cover {
    grid-column: span 8;
    aspect-ratio: 2 / 1;
    background: #f4f4f2;
    padding: 48px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .cover-type {
    font-size: 13px;
    font-weight: 600;
    color: var(--red);
    text-transform: uppercase;
  }

  .cover-title {
    font-size: 48px;
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1;
  }

  @media (max-width: 760px) {
    .item {
      padding: 16px 0 24px;
      row-gap: 12px;
    }

    .text {
      grid-column: auto;
      gap: 8px;
      padding: 0;
    }

    h2 {
      font-size: 28px;
    }

    .summary {
      font-size: 15px;
    }

    .media {
      display: none;
    }

    .media-mobile {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }

    .media-mobile .big {
      grid-column: span 3;
      grid-row: auto;
    }

    .cover {
      grid-column: auto;
      aspect-ratio: 4 / 3;
      padding: 20px;
    }

    .cover-title {
      font-size: 32px;
    }
  }
</style>
