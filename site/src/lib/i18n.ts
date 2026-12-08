import type { Lang, ProjectType } from '#lib/types.ts'

/** Все строки интерфейса. Каждый язык обязан заполнить каждый ключ – это проверяет тип */
export interface Strings {
  all: string
  types: Record<ProjectType, string>
  open: string
  showMore: string
  shown: (visible: number, total: number) => string
  empty: string
  experience: string
  skills: string
  sayHi: string
  contacts: string
  madeWith: string
  backHome: string
  backShort: string
  about: string
  details: string
  nextProject: string
  filtersHint: string
  filtersLabel: string
  langLabel: string
  homeTitle: string
  homeDescription: string
}

const en: Strings = {
  all: 'All',
  types: { app: 'Apps', code: 'Code', writing: 'Writing', embedded: 'Embedded', diy: 'DIY' },
  open: 'Open project',
  showMore: 'Show more',
  shown: (visible, total) => `Showing ${visible} of ${total}`,
  empty: 'Nothing here yet.',
  experience: 'Experience',
  skills: 'Skills',
  sayHi: 'Say hi',
  contacts: 'Contacts',
  madeWith: 'Built with Svelte · Hosted on GitHub Pages',
  backHome: 'Andy Beardness',
  backShort: 'All projects',
  about: 'About',
  details: 'Details',
  nextProject: 'Next project',
  filtersHint: 'Filters',
  filtersLabel: 'Filter projects',
  langLabel: 'Language',
  homeTitle: 'Andy Beardness – apps, code, writing, embedded & DIY',
  homeDescription: 'Independent developer. Apps, code, writing, embedded & DIY projects.',
}

const ru: Strings = {
  all: 'Все',
  types: { app: 'Приложения', code: 'Код', writing: 'Статьи', embedded: 'Электроника', diy: 'DIY' },
  open: 'Открыть проект',
  showMore: 'Показать ещё',
  shown: (visible, total) => `Показано ${visible} из ${total}`,
  empty: 'Здесь пока пусто.',
  experience: 'Опыт',
  skills: 'Навыки',
  sayHi: 'Напишите',
  contacts: 'Контакты',
  madeWith: 'Сделано на Svelte · Хостинг GitHub Pages',
  backHome: 'Andy Beardness',
  backShort: 'Все проекты',
  about: 'О проекте',
  details: 'Детали',
  nextProject: 'Следующий проект',
  filtersHint: 'Фильтры',
  filtersLabel: 'Фильтр проектов',
  langLabel: 'Язык',
  homeTitle: 'Andy Beardness – приложения, код, статьи, электроника и DIY',
  homeDescription: 'Независимый разработчик. Приложения, код, статьи, электроника и DIY.',
}

export const STRINGS: Record<Lang, Strings> = { en, ru }

/** Однострочное название типа для подписи проекта: «App», «Приложение» */
export const TYPE_SINGULAR: Record<Lang, Record<ProjectType, string>> = {
  en: { app: 'App', code: 'Code', writing: 'Writing', embedded: 'Embedded', diy: 'DIY' },
  ru: { app: 'Приложение', code: 'Код', writing: 'Статья', embedded: 'Электроника', diy: 'DIY' },
}
