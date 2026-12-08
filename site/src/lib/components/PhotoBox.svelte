<script lang="ts">
  import { asset } from '$app/paths'
  import type { AssetPath } from '$app/types'
  import type { Lang, Photo } from '#lib/types.ts'

  let {
    photo,
    lang,
    ratio = '4 / 3',
    caption,
    eager = false,
  }: { photo: Photo; lang: Lang; ratio?: string; caption?: string; eager?: boolean } = $props()
</script>

{#if photo.src}
  <img
    src={asset(photo.src as AssetPath)}
    alt={photo.alt[lang]}
    style:aspect-ratio={ratio}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async" />
{:else}
  <div class="stub" style:aspect-ratio={ratio} role="img" aria-label={photo.alt[lang]}>
    <span>{caption ?? photo.alt[lang]}</span>
  </div>
{/if}

<style>
  img,
  .stub {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    background: var(--stub);
  }

  .stub {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    color: var(--muted);
  }
</style>
