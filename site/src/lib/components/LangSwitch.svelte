<script lang="ts">
  import { STRINGS } from '#lib/i18n.ts'
  import { siteHref } from '#lib/paths.ts'
  import { LANGS, type Lang } from '#lib/types.ts'

  /** path – страница без языкового префикса: "/", "/projects/mathix/" */
  let { lang, path }: { lang: Lang; path: string } = $props()
</script>

<nav class="lang" aria-label={STRINGS[lang].langLabel}>
  {#each LANGS as option (option)}
    <a
      href={siteHref(option, path)}
      hreflang={option}
      aria-current={option === lang ? 'true' : undefined}
      class={{ current: option === lang }}>{option.toUpperCase()}</a>
  {/each}
</nav>

<style>
  .lang {
    display: flex;
    gap: 4px;
    font-size: 14px;
  }

  a {
    min-width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--muted);
  }

  a.current {
    color: var(--ink);
    font-weight: 800;
  }
</style>
