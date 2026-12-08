export const LANGS = ['en', 'ru'] as const
export type Lang = (typeof LANGS)[number]

/** Текст на всех языках сайта */
export type Localized = Record<Lang, string>

export const PROJECT_TYPES = ['app', 'code', 'writing', 'embedded', 'diy'] as const
export type ProjectType = (typeof PROJECT_TYPES)[number]

/** Фото проекта. src – путь в static/ без слэша в начале: projects/mathix/1.webp. Без src на его месте стоит заглушка с подписью alt */
export interface Photo {
  src?: string
  alt: Localized
}

export interface ProjectLink {
  label: Localized
  url: string
}

export interface ProjectDetail {
  label: Localized
  value: Localized
}

export interface Project {
  /** Адрес страницы: /projects/<slug>/ */
  slug: string
  type: ProjectType
  year: string
  title: Localized
  summary: Localized
  about: Record<Lang, string[]>
  /** Первое фото – главное. Пустой список – вместо фото текстовая обложка */
  photos: Photo[]
  /** Первая ссылка – главная кнопка */
  links: ProjectLink[]
  details: ProjectDetail[]
}

export const CONTACT_KINDS = ['telegram', 'instagram', 'github', 'email'] as const
export type ContactKind = (typeof CONTACT_KINDS)[number]

export interface Contact {
  kind: ContactKind
  label: Localized
  url: string
}

export interface Job {
  years: Localized
  role: Localized
  company: Localized
  what: Localized
}

export interface SkillGroup {
  group: Localized
  items: Localized
}

export interface Profile {
  name: string
  tagline: Localized
  portrait?: Photo
  contacts: Contact[]
  jobs: Job[]
  skills: SkillGroup[]
}
