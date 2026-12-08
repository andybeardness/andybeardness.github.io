<script lang="ts">
  import type { Contact, ContactKind, Lang } from '#lib/types.ts'

  let { contacts, lang }: { contacts: Contact[]; lang: Lang } = $props()

  // Иконки штрихом 24×24, цвет берут от текста
  const PATHS: Record<ContactKind, string> = {
    telegram: 'M21 4 3 11l6 2 2 6 3-4 5 4zM9 13l12-9',
    instagram: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17.5 6.5h.01',
    github: 'M6 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM6 15.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM18 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM6 8.5v7M18 10.5c0 4-6 3-11 5.5',
    email: 'M3 5h18v14H3zM3 7l9 6 9-6',
  }
</script>

<ul class="icons">
  {#each contacts as contact (contact.kind)}
    <li>
      <a href={contact.url} aria-label={contact.label[lang]} title={contact.label[lang]} rel="me noopener" target={contact.kind === 'email' ? undefined : '_blank'}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round">
          <path d={PATHS[contact.kind]} />
        </svg>
      </a>
    </li>
  {/each}
</ul>

<style>
  .icons {
    display: flex;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  a {
    width: 44px;
    height: 44px;
    border: 1px solid var(--ink);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  a:hover {
    background: var(--ink);
    color: var(--bg);
  }
</style>
