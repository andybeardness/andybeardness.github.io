<script lang="ts">
  import { STRINGS } from '#lib/i18n.ts'
  import { PROJECT_TYPES, type Lang, type ProjectType } from '#lib/types.ts'

  let {
    lang,
    current,
    available,
    onselect,
    variant,
  }: {
    lang: Lang
    current: ProjectType | null
    /** Типы, у которых есть хотя бы один проект: пустой фильтр не показываем */
    available: ProjectType[]
    onselect: (tag: ProjectType | null) => void
    variant: 'line' | 'chips'
  } = $props()

  let options = $derived<(ProjectType | null)[]>([null, ...PROJECT_TYPES.filter((type) => available.includes(type))])
</script>

<div class={['filters', variant]} role="group" aria-label={STRINGS[lang].filtersLabel}>
  {#each options as option (option ?? 'all')}
    <button type="button" aria-pressed={option === current} onclick={() => onselect(option)}>
      {option === null ? STRINGS[lang].all : STRINGS[lang].types[option]}
    </button>
  {/each}
</div>

<style>
  .filters {
    display: flex;
  }

  .line {
    gap: 36px;
    border-top: 2px solid var(--ink);
    border-bottom: 1px solid var(--ink);
  }

  .line button {
    padding: 16px 0;
    font-size: 16px;
    font-weight: 600;
  }

  .line button[aria-pressed='true'] {
    color: var(--red);
    box-shadow: inset 0 -3px 0 var(--red);
  }

  .line button:hover {
    color: var(--red);
  }

  /* На телефоне чипы листаются пальцем внутри полосы, страница вбок не едет */
  .chips {
    gap: 8px;
    overflow-x: auto;
    scrollbar-width: none;
    margin-right: calc(-1 * var(--side));
    padding-right: var(--side);
  }

  .chips button {
    flex: 0 0 auto;
    min-height: 44px;
    padding: 0 14px;
    font-size: 14px;
    font-weight: 600;
    border: 1px solid var(--ink);
  }

  .chips button[aria-pressed='true'] {
    background: var(--ink);
    color: var(--bg);
  }
</style>
