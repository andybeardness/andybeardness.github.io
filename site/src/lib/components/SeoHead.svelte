<script lang="ts">
  import { localePath } from '#lib/feed.ts'
  import { LANGS, type Lang } from '#lib/types.ts'

  /** path – без языкового префикса: "/", "/projects/mathix/" */
  let { lang, path, title, description }: { lang: Lang; path: string; title: string; description: string } = $props()

  const ORIGIN = 'https://andybeardness.github.io'
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={ORIGIN + localePath(lang, path)} />
  {#each LANGS as option (option)}
    <link rel="alternate" hreflang={option} href={ORIGIN + localePath(option, path)} />
  {/each}
  <link rel="alternate" hreflang="x-default" href={ORIGIN + localePath('en', path)} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={ORIGIN + localePath(lang, path)} />
</svelte:head>
