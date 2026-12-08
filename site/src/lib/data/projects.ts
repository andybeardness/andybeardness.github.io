import type { Localized, Photo, Project } from '#lib/types.ts'

/** Заглушка фото: подпись на месте снимка, пока нет src */
function placeholders(count: number): Photo[] {
  return Array.from({ length: count }, (_, index) => ({
    alt: { en: `Photo ${index + 1}`, ru: `Фото ${index + 1}` },
  }))
}

const ABOUT_STUB: Record<'en' | 'ru', string[]> = {
  en: ['[What the project is and who it is for.]', '[What is interesting inside: the hard part, the trick, the result.]'],
  ru: ['[Что это за проект и для кого.]', '[Что внутри интересного: трудное место, находка, результат.]'],
}

function detail(label: Localized, value: Localized) {
  return { label, value }
}

const STACK = { en: 'Stack', ru: 'Стек' }
const PLATFORMS = { en: 'Platforms', ru: 'Платформы' }
const STATUS = { en: 'Status', ru: 'Статус' }

/** Лента главной в этом порядке. Значения в квадратных скобках и адреса example.com – заглушки */
export const projects: Project[] = [
  {
    slug: 'mathix',
    type: 'app',
    year: '2026',
    title: { en: 'Mathix', ru: 'Mathix' },
    summary: {
      en: 'A unique math test for every student. Each student gets their own variant from a single template.',
      ru: 'Уникальная контрольная по математике для каждого ученика. Каждый получает свой вариант из одного шаблона.',
    },
    about: ABOUT_STUB,
    photos: placeholders(7),
    links: [{ label: { en: 'Open web app', ru: 'Открыть приложение' }, url: 'https://example.com/mathix' }],
    details: [
      detail(STACK, { en: '[stack]', ru: '[стек]' }),
      detail(PLATFORMS, { en: 'Web', ru: 'Веб' }),
      detail(STATUS, { en: '[Live]', ru: '[Работает]' }),
    ],
  },
  {
    slug: 'embedded-device',
    type: 'embedded',
    year: '[year]',
    title: { en: '[Embedded device]', ru: '[Устройство]' },
    summary: {
      en: '[Two lines about the device: what it does and what it is built on.]',
      ru: '[Две строки об устройстве: что делает и на чём собрано.]',
    },
    about: ABOUT_STUB,
    photos: placeholders(5),
    links: [],
    details: [detail(STACK, { en: '[MCU · firmware]', ru: '[МК · прошивка]' })],
  },
  {
    slug: 'korobochka',
    type: 'app',
    year: '[year]',
    title: { en: 'Korobochka', ru: 'Коробочка' },
    summary: { en: '[Two lines about the app.]', ru: '[Две строки о приложении.]' },
    about: ABOUT_STUB,
    photos: placeholders(4),
    links: [{ label: { en: '[App Store]', ru: '[App Store]' }, url: 'https://example.com/korobochka' }],
    details: [detail(STACK, { en: '[stack]', ru: '[стек]' })],
  },
  {
    slug: 'article',
    type: 'writing',
    year: '[year]',
    title: { en: '[Article title]', ru: '[Название статьи]' },
    summary: { en: '[Lede of the article in one or two lines.]', ru: '[Лид статьи в одну-две строки.]' },
    about: ABOUT_STUB,
    photos: [],
    links: [{ label: { en: 'Read the article', ru: 'Читать статью' }, url: 'https://example.com/article' }],
    details: [],
  },
  {
    slug: 'diy-build',
    type: 'diy',
    year: '[year]',
    title: { en: '[DIY build]', ru: '[Самоделка]' },
    summary: { en: '[Two lines about the build.]', ru: '[Две строки о самоделке.]' },
    about: ABOUT_STUB,
    photos: placeholders(6),
    links: [],
    details: [detail({ en: 'Materials', ru: 'Материалы' }, { en: '[materials]', ru: '[материалы]' })],
  },
  {
    slug: 'formular',
    type: 'app',
    year: '[year]',
    title: { en: 'Formular', ru: 'Formular' },
    summary: { en: '[Two lines about the app.]', ru: '[Две строки о приложении.]' },
    about: ABOUT_STUB,
    photos: placeholders(3),
    links: [],
    details: [detail(STACK, { en: '[stack]', ru: '[стек]' })],
  },
  {
    slug: 'aab-feedback',
    type: 'code',
    year: '2026',
    title: { en: 'aab-feedback', ru: 'aab-feedback' },
    summary: {
      en: '[One line about the tool.]',
      ru: '[Строка об утилите.]',
    },
    about: ABOUT_STUB,
    photos: [],
    links: [{ label: { en: 'GitHub', ru: 'GitHub' }, url: 'https://example.com/aab-feedback' }],
    details: [detail(STACK, { en: 'Rust', ru: 'Rust' })],
  },
]
