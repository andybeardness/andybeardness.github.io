<script lang="ts">
  import ContactIcons from '#lib/components/ContactIcons.svelte'
  import LangSwitch from '#lib/components/LangSwitch.svelte'
  import PhotoBox from '#lib/components/PhotoBox.svelte'
  import SeoHead from '#lib/components/SeoHead.svelte'
  import { profile } from '#lib/data/profile.ts'
  import { projects } from '#lib/data/projects.ts'
  import { nextProject, projectNumber } from '#lib/feed.ts'
  import { STRINGS, TYPE_SINGULAR } from '#lib/i18n.ts'
  import { projectPath, siteHref } from '#lib/paths.ts'
  import type { Lang, Project } from '#lib/types.ts'

  let { project, lang }: { project: Project; lang: Lang } = $props()

  let t = $derived(STRINGS[lang])
  let path = $derived(projectPath(project.slug))
  let next = $derived(nextProject(projects, project.slug))
  let main = $derived(project.photos[0])
  let rest = $derived(project.photos.slice(1))
  let primary = $derived(project.links[0])
  let secondary = $derived(project.links.slice(1))
  let year = new Date().getFullYear()
</script>

<SeoHead {lang} {path} title={`${project.title[lang]} – ${profile.name}`} description={project.summary[lang]} />

<div class="wrap">
  <header class="top">
    <a class="back" href={siteHref(lang, '/')}>
      ← <span class="only-desktop">{t.backHome}<span class="dot">.</span></span><span class="only-mobile">{t.backShort}</span>
    </a>
    <div class="top-right">
      <ContactIcons contacts={profile.contacts} {lang} />
      <span class="only-desktop"><LangSwitch {lang} {path} /></span>
    </div>
  </header>

  <section class="head grid">
    <div class="title">
      <span class="meta">{projectNumber(projects, project.slug)} · {TYPE_SINGULAR[lang][project.type]} · {project.year}</span>
      <h1>{project.title[lang]}<span class="dot">.</span></h1>
    </div>
    <div class="side">
      <p class="summary">{project.summary[lang]}</p>
      {#if primary}
        <div class="links">
          <a class="button primary" href={primary.url} rel="noopener" target="_blank">{primary.label[lang]} <span class="dot">↗</span></a>
          {#if secondary.length > 0}
            <div class="links-row">
              {#each secondary as link (link.url)}
                <a class="button" href={link.url} rel="noopener" target="_blank">{link.label[lang]}</a>
              {/each}
            </div>
          {/if}
        </div>
      {/if}
    </div>
  </section>

  {#if main}
    <section class="gallery" aria-label={project.title[lang]}>
      <div class="main"><PhotoBox photo={main} {lang} ratio="16 / 9" eager /></div>
      {#if rest.length > 0}
        <div class="rest">
          {#each rest as photo (photo)}
            <PhotoBox {photo} {lang} />
          {/each}
        </div>
      {/if}
    </section>
  {/if}

  <section class="block grid">
    <h2>{t.about}<span class="dot">.</span></h2>
    <div class="about">
      {#each project.about[lang] as paragraph (paragraph)}
        <p>{paragraph}</p>
      {/each}
    </div>
  </section>

  {#if project.details.length > 0}
    <section class="block grid plain">
      <h2>{t.details}<span class="dot">.</span></h2>
      <ul class="rows">
        {#each project.details as detail (detail)}
          <li class="row"><span class="key">{detail.label[lang]}</span><b>{detail.value[lang]}</b></li>
        {/each}
      </ul>
    </section>
  {/if}

  {#if next}
    <a class="next" href={siteHref(lang, projectPath(next.slug))}>
      <span class="next-label">{t.nextProject}</span>
      <span class="next-title"><span class="next-num">{projectNumber(projects, next.slug)}</span> {next.title[lang]} →</span>
    </a>
  {/if}

  <footer class="foot">
    <span>© {year} {profile.name}</span>
    <span>{t.madeWith}</span>
  </footer>
</div>

<!-- Телефон: главное действие и язык внизу, под большим пальцем -->
<div class="bar only-mobile">
  <div class="bar-inner">
    {#if primary}
      <a class="button primary grow" href={primary.url} rel="noopener" target="_blank">{primary.label[lang]} <span class="dot">↗</span></a>
    {:else}
      <span class="grow"></span>
    {/if}
    <LangSwitch {lang} {path} />
  </div>
</div>

<style>
  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 80px;
    gap: 16px;
  }

  .back {
    gap: 6px;
    font-size: 15px;
    font-weight: 800;
    min-height: 44px;
    display: flex;
    align-items: center;
  }

  .top-right {
    display: flex;
    align-items: center;
    gap: 32px;
  }

  .head {
    align-items: end;
    padding: 72px 0 56px;
  }

  .title {
    grid-column: span 8;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .meta {
    font-size: 16px;
    font-weight: 600;
    color: var(--red);
  }

  h1 {
    font-size: clamp(56px, 10.6vw, 136px);
    font-weight: 800;
    line-height: 0.9;
    letter-spacing: -0.045em;
    overflow-wrap: anywhere;
  }

  .side {
    grid-column: span 4;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .summary {
    font-size: 18px;
    line-height: 1.45;
  }

  .links {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .links-row {
    display: flex;
    gap: 8px;
  }

  .button {
    flex: 1;
    min-height: 52px;
    padding: 0 24px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    font-size: 16px;
    font-weight: 600;
    border: 1px solid var(--ink);
  }

  .primary {
    background: var(--ink);
    color: var(--bg);
  }

  .primary:hover {
    background: #333;
    color: var(--bg);
  }

  .rest {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin-top: 16px;
  }

  .block {
    padding: 48px 0;
    margin-top: 64px;
    border-top: 2px solid var(--ink);
  }

  .plain {
    margin-top: 0;
    padding-top: 0;
    border-top: 0;
  }

  h2 {
    grid-column: span 4;
    font-size: 48px;
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1;
  }

  .about {
    grid-column: span 8;
    display: flex;
    flex-direction: column;
    gap: 16px;
    font-size: 20px;
    line-height: 1.55;
  }

  .rows {
    grid-column: span 8;
    margin: 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid var(--ink);
  }

  .row {
    display: flex;
    gap: 24px;
    padding: 16px 0;
    border-bottom: 1px solid var(--ink);
  }

  .key {
    width: 200px;
    flex-shrink: 0;
    font-size: 15px;
    font-weight: 600;
    color: var(--red);
  }

  .row b {
    font-size: 20px;
  }

  .next {
    margin-top: 16px;
    border-top: 2px solid var(--ink);
    border-bottom: 1px solid var(--ink);
    padding: 40px 0;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 24px;
  }

  .next-label {
    font-size: 15px;
    color: var(--muted);
  }

  .next-title {
    font-size: 64px;
    font-weight: 800;
    letter-spacing: -0.04em;
    text-align: right;
  }

  .next-num {
    font-size: 24px;
    color: var(--red);
    vertical-align: top;
  }

  .foot {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    padding: 40px 0;
    font-size: 13px;
    color: var(--muted);
  }

  .bar {
    position: sticky;
    bottom: 0;
    z-index: 1;
    background: var(--bg);
    border-top: 2px solid var(--ink);
  }

  .bar-inner {
    display: flex;
    gap: 8px;
    align-items: center;
    padding: 10px var(--side) calc(12px + env(safe-area-inset-bottom));
  }

  .grow {
    flex: 1;
  }

  @media (max-width: 760px) {
    .top {
      min-height: 0;
      padding-top: 20px;
    }

    .head {
      padding: 20px 0 20px;
      row-gap: 14px;
    }

    .title,
    .side,
    h2,
    .about,
    .rows {
      grid-column: auto;
    }

    .meta {
      font-size: 14px;
    }

    .summary {
      font-size: 15px;
    }

    /* Кнопки проекта на телефоне – в нижней полосе */
    .links {
      display: none;
    }

    .rest {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      scrollbar-width: none;
      margin-top: 8px;
    }

    .rest > :global(*) {
      flex: 0 0 110px;
      aspect-ratio: 1 / 1;
    }

    .block {
      margin-top: 32px;
      padding: 20px 0;
      row-gap: 14px;
    }

    .plain {
      padding-top: 0;
    }

    h2 {
      font-size: 32px;
    }

    .about {
      font-size: 16px;
    }

    .row {
      flex-direction: column;
      gap: 2px;
      padding: 10px 0;
    }

    .key {
      width: auto;
      font-size: 13px;
    }

    .row b {
      font-size: 16px;
    }

    .next {
      flex-direction: column;
      gap: 4px;
      padding: 16px 0;
    }

    .next-title {
      font-size: 24px;
      text-align: left;
    }

    .foot {
      flex-direction: column;
      gap: 4px;
      padding: 20px 0;
    }
  }
</style>
