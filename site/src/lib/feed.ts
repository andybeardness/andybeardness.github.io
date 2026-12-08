import { PROJECT_TYPES, type Lang, type Project, type ProjectType } from '#lib/types.ts'

/** Сколько проектов лента показывает сразу и добавляет по «Показать ещё» */
export const PAGE_SIZE = 5

export function filterProjects(projects: readonly Project[], tag: ProjectType | null): Project[] {
  if (tag === null) return [...projects]
  return projects.filter((project) => project.type === tag)
}

/** Фильтр из адреса `?tag=embedded`. Неизвестное значение – без фильтра */
export function parseTag(search: string): ProjectType | null {
  const value = new URLSearchParams(search).get('tag')
  return PROJECT_TYPES.find((type) => type === value) ?? null
}

/** Адрес с выбранным фильтром: прочие параметры остаются, без фильтра `tag` убирается */
export function searchWithTag(search: string, tag: ProjectType | null): string {
  const params = new URLSearchParams(search)
  if (tag === null) params.delete('tag')
  else params.set('tag', tag)
  const query = params.toString()
  return query === '' ? '' : `?${query}`
}

/** Номер проекта в общей ленте: 01, 02… Не зависит от фильтра */
export function projectNumber(projects: readonly Project[], slug: string): string {
  const index = projects.findIndex((project) => project.slug === slug)
  return String(index + 1).padStart(2, '0')
}

/** Следующий проект для ссылки внизу страницы, после последнего – первый */
export function nextProject(projects: readonly Project[], slug: string): Project | undefined {
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1 || projects.length < 2) return undefined
  return projects[(index + 1) % projects.length]
}

/** Путь страницы на нужном языке: английский без префикса, русский – с /ru */
export function localePath(lang: Lang, path: string): string {
  return lang === 'en' ? path : `/ru${path}`
}
