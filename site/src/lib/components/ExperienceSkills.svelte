<script lang="ts">
  import { STRINGS } from '#lib/i18n.ts'
  import type { Lang, Profile } from '#lib/types.ts'

  let { profile, lang }: { profile: Profile; lang: Lang } = $props()
</script>

<section class="block grid" aria-labelledby="experience">
  <h2 id="experience" class="title">{STRINGS[lang].experience}<span class="dot">.</span></h2>
  <ul class="rows">
    {#each profile.jobs as job (job)}
      <li class="row">
        <span class="key">{job.years[lang]}</span>
        <span class="value">
          <b>{job.role[lang]} · {job.company[lang]}</b>
          <span class="what">{job.what[lang]}</span>
        </span>
      </li>
    {/each}
  </ul>
</section>

<section class="block grid skills" aria-labelledby="skills">
  <h2 id="skills" class="title">{STRINGS[lang].skills}<span class="dot">.</span></h2>
  <ul class="rows">
    {#each profile.skills as skill (skill)}
      <li class="row">
        <span class="key group">{skill.group[lang]}</span>
        <span class="value"><b class="items">{skill.items[lang]}</b></span>
      </li>
    {/each}
  </ul>
</section>

<style>
  .block {
    padding: 48px 0;
    border-top: 2px solid var(--ink);
  }

  .skills {
    border-top: 0;
    padding-top: 8px;
  }

  .title {
    grid-column: span 4;
    font-size: 48px;
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1;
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
    padding: 20px 0;
    border-bottom: 1px solid var(--ink);
  }

  .key {
    width: 200px;
    flex-shrink: 0;
    font-size: 15px;
    color: var(--muted);
  }

  .group {
    color: var(--red);
    font-weight: 600;
  }

  .value {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  b {
    font-size: 22px;
    letter-spacing: -0.01em;
  }

  .items {
    font-size: 20px;
  }

  .what {
    font-size: 16px;
    color: #333;
  }

  @media (max-width: 760px) {
    .block {
      padding: 24px 0;
      row-gap: 12px;
    }

    .title {
      grid-column: auto;
      font-size: 32px;
    }

    .rows {
      grid-column: auto;
    }

    .row {
      flex-direction: column;
      gap: 4px;
      padding: 14px 0;
    }

    .key {
      width: auto;
      font-size: 13px;
    }

    b {
      font-size: 18px;
    }

    .items {
      font-size: 16px;
    }

    .what {
      font-size: 14px;
    }
  }
</style>
