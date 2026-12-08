import type { Profile } from '#lib/types.ts'

/** Данные Бро. Значения в квадратных скобках и адреса example.com – заглушки, их заменит Бро */
export const profile: Profile = {
  name: 'Andy Beardness',
  tagline: {
    en: 'Independent developer.\nApps, code, writing, embedded & DIY.',
    ru: 'Независимый разработчик.\nПриложения, код, статьи, электроника и DIY.',
  },
  portrait: { alt: { en: 'Portrait', ru: 'Портрет' } },
  contacts: [
    { kind: 'telegram', label: { en: 'Telegram (blog)', ru: 'Telegram (блог)' }, url: 'https://example.com/telegram' },
    { kind: 'instagram', label: { en: 'Instagram', ru: 'Instagram' }, url: 'https://example.com/instagram' },
    { kind: 'github', label: { en: 'GitHub', ru: 'GitHub' }, url: 'https://github.com/andybeardness' },
    { kind: 'email', label: { en: 'Email', ru: 'Почта' }, url: 'mailto:beardness.andy.dev@gmail.com' },
  ],
  jobs: [
    {
      years: { en: '[2020 – now]', ru: '[2020 – сейчас]' },
      role: { en: '[Role]', ru: '[Должность]' },
      company: { en: '[Company]', ru: '[Компания]' },
      what: { en: '[One line about what you did there.]', ru: '[Строка о том, что делал.]' },
    },
    {
      years: { en: '[2017 – 2020]', ru: '[2017 – 2020]' },
      role: { en: '[Role]', ru: '[Должность]' },
      company: { en: '[Company]', ru: '[Компания]' },
      what: { en: '[One line about what you did there.]', ru: '[Строка о том, что делал.]' },
    },
  ],
  skills: [
    {
      group: { en: 'Mobile', ru: 'Мобильные' },
      items: { en: 'Kotlin · Kotlin Multiplatform · Compose · Android', ru: 'Kotlin · Kotlin Multiplatform · Compose · Android' },
    },
    { group: { en: 'Web', ru: 'Веб' }, items: { en: 'TypeScript · Svelte · PWA', ru: 'TypeScript · Svelte · PWA' } },
    { group: { en: 'Backend', ru: 'Бэкенд' }, items: { en: 'Rust · [other]', ru: 'Rust · [другое]' } },
    { group: { en: 'Hardware', ru: 'Железо' }, items: { en: '[MCU] · [tools]', ru: '[МК] · [инструменты]' } },
  ],
}
