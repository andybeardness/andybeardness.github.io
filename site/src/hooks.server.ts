import type { Handle } from '@sveltejs/kit/hooks'

/** Язык страницы в <html lang>: русская версия живёт под /ru */
export const handle: Handle = ({ event, resolve }) => {
  const lang = event.url.pathname === '/ru' || event.url.pathname.startsWith('/ru/') ? 'ru' : 'en'
  return resolve(event, { transformPageChunk: ({ html }) => html.replace('%lang%', lang) })
}
