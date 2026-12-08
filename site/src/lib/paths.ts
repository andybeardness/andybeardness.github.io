import { resolve } from '$app/paths'
import { localePath } from '#lib/feed.ts'
import type { Lang } from '#lib/types.ts'

/**
 * Ссылка на страницу сайта на нужном языке. path – без языкового префикса и со слэшем в конце: "/", "/projects/mathix/".
 * resolve() делает путь относительным при сборке – сайт открывается и из подпапки
 */
export function siteHref(lang: Lang, path: string): string {
  return resolve(localePath(lang, path) as '/')
}

export function projectPath(slug: string): string {
  return `/projects/${slug}/`
}
