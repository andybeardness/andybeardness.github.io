<script lang="ts">
  import { STRINGS } from '#lib/i18n.ts'
  import type { Lang, Profile } from '#lib/types.ts'

  let { profile, lang }: { profile: Profile; lang: Lang } = $props()

  const year = new Date().getFullYear()
</script>

<footer class="footer grid">
  <p class="hi">{STRINGS[lang].sayHi}<span class="dot">.</span></p>
  <div class="col">
    <span class="label">{STRINGS[lang].contacts}</span>
    {#each profile.contacts as contact (contact.kind)}
      <a href={contact.url} rel="me noopener">{contact.label[lang]}</a>
    {/each}
  </div>
  <div class="col small">
    <span>© {year} {profile.name}</span>
    <span>{STRINGS[lang].madeWith}</span>
  </div>
</footer>

<style>
  .footer {
    border-top: 2px solid var(--ink);
    padding: 48px 0 56px;
    row-gap: 24px;
  }

  .hi {
    grid-column: span 6;
    font-size: 64px;
    font-weight: 800;
    letter-spacing: -0.04em;
    line-height: 1;
  }

  .col {
    grid-column: span 3;
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 16px;
  }

  .label,
  .small {
    font-size: 13px;
    color: var(--muted);
  }

  .small {
    justify-content: flex-end;
  }

  @media (max-width: 760px) {
    .footer {
      padding: 24px 0 32px;
    }

    .hi {
      grid-column: auto;
      font-size: 36px;
    }

    .col {
      grid-column: auto;
    }
  }
</style>
