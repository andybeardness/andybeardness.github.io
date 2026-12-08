<script lang="ts">
  import { onMount } from 'svelte'
  import { replaceState } from '$app/navigation'
  import { page } from '$app/state'
  import ContactIcons from '#lib/components/ContactIcons.svelte'
  import ExperienceSkills from '#lib/components/ExperienceSkills.svelte'
  import FeedItem from '#lib/components/FeedItem.svelte'
  import Filters from '#lib/components/Filters.svelte'
  import LangSwitch from '#lib/components/LangSwitch.svelte'
  import PhotoBox from '#lib/components/PhotoBox.svelte'
  import SeoHead from '#lib/components/SeoHead.svelte'
  import SiteFooter from '#lib/components/SiteFooter.svelte'
  import { profile } from '#lib/data/profile.ts'
  import { projects } from '#lib/data/projects.ts'
  import { Feed } from '#lib/feed.svelte.ts'
  import { parseTag, projectNumber, searchWithTag } from '#lib/feed.ts'
  import { STRINGS } from '#lib/i18n.ts'
  import { PROJECT_TYPES, type Lang, type ProjectType } from '#lib/types.ts'

  let { lang }: { lang: Lang } = $props()

  let t = $derived(STRINGS[lang])
  // Имя в две строки: «Andy» над «Beardness»
  const nameParts = profile.name.split(' ')

  const feed = new Feed(projects)
  const available = PROJECT_TYPES.filter((type) => projects.some((project) => project.type === type))

  // Страница собрана заранее без фильтра. Фильтр из адреса – после монтирования, чтобы гидрация совпала со сборкой
  onMount(() => {
    const fromUrl = parseTag(location.search)
    if (fromUrl !== null) feed.select(fromUrl)
  })

  function select(next: ProjectType | null) {
    feed.select(next)
    // Фильтр в адресе: ссылку можно переслать, назад браузер не листает каждый клик
    void replaceState(`${page.url.pathname}${searchWithTag(page.url.search, next)}`, {})
  }
</script>

<SeoHead {lang} path="/" title={t.homeTitle} description={t.homeDescription} />

<div class="wrap">
  <header class="top">
    <span class="brand only-desktop">{profile.name}<span class="dot">.</span></span>
    {#if profile.portrait}
      <div class="portrait-small only-mobile"><PhotoBox photo={profile.portrait} {lang} ratio="1 / 1" eager /></div>
    {/if}
    <div class="top-right">
      <ContactIcons contacts={profile.contacts} {lang} />
      <span class="only-desktop"><LangSwitch {lang} path="/" /></span>
    </div>
  </header>

  <section class="hero grid">
    <h1>{#each nameParts as part, index (part)}{#if index > 0}<br />{/if}{part}{/each}<span class="dot">.</span></h1>
    <div class="side">
      {#if profile.portrait}
        <div class="portrait only-desktop"><PhotoBox photo={profile.portrait} {lang} ratio="1 / 1" eager /></div>
      {/if}
      <p class="tagline">{profile.tagline[lang]}</p>
    </div>
  </section>

  <div class="only-desktop">
    <Filters {lang} current={feed.tag} {available} onselect={select} variant="line" />
  </div>

  <main>
    {#each feed.visible as project (project.slug)}
      <FeedItem {project} {lang} number={projectNumber(projects, project.slug)} />
    {:else}
      <p class="empty">{t.empty}</p>
    {/each}

    <div class="more">
      <span class="count" aria-live="polite">{t.shown(feed.visible.length, feed.filtered.length)}</span>
      {#if feed.hasMore}
        <button type="button" class="more-button" onclick={() => feed.showMore()}>{t.showMore} <span class="dot">↓</span></button>
      {/if}
    </div>
  </main>

  <ExperienceSkills {profile} {lang} />
  <SiteFooter {profile} {lang} />
</div>

<!-- Телефон: фильтры и язык внизу, под большим пальцем -->
<div class="bar only-mobile">
  <div class="bar-inner">
    <Filters {lang} current={feed.tag} {available} onselect={select} variant="chips" />
    <div class="bar-row">
      <span class="hint">{t.filtersHint} →</span>
      <LangSwitch {lang} path="/" />
    </div>
  </div>
</div>

<style>
  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 80px;
  }

  .brand {
    font-size: 14px;
    font-weight: 800;
  }

  .top-right {
    display: flex;
    align-items: center;
    gap: 32px;
  }

  .hero {
    align-items: end;
    padding: 72px 0 64px;
  }

  h1 {
    grid-column: span 8;
    font-size: clamp(56px, 10.6vw, 136px);
    font-weight: 800;
    line-height: 0.9;
    letter-spacing: -0.045em;
  }

  .side {
    grid-column: span 4;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .tagline {
    font-size: 18px;
    line-height: 1.45;
    white-space: pre-line;
  }

  .empty {
    padding: 40px 0;
    color: var(--muted);
  }

  .more {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 40px 0 80px;
  }

  .count {
    font-size: 14px;
    color: var(--muted);
  }

  .more-button {
    display: inline-flex;
    gap: 14px;
    align-items: center;
    min-height: 56px;
    padding: 0 36px;
    background: var(--ink);
    color: var(--bg);
    font-size: 17px;
    font-weight: 600;
  }

  .more-button:hover {
    background: #333;
  }

  .bar {
    position: sticky;
    bottom: 0;
    z-index: 1;
    background: var(--bg);
    border-top: 2px solid var(--ink);
  }

  .bar-inner {
    padding: 10px var(--side) calc(12px + env(safe-area-inset-bottom));
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .bar-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .hint {
    font-size: 13px;
    color: var(--muted);
  }

  @media (max-width: 760px) {
    .top {
      min-height: 0;
      padding-top: 20px;
      align-items: flex-start;
    }

    .portrait-small {
      width: 88px;
    }

    .hero {
      padding: 16px 0 20px;
      row-gap: 14px;
    }

    h1,
    .side {
      grid-column: auto;
    }

    .tagline {
      font-size: 15px;
    }

    .more {
      flex-direction: column-reverse;
      align-items: stretch;
      padding: 20px 0 28px;
      text-align: center;
    }

    .more-button {
      justify-content: center;
    }
  }
</style>
