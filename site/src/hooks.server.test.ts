import { describe, expect, it } from 'vitest'
import { handle } from './hooks.server.ts'

type HandleInput = Parameters<typeof handle>[0]

/** Прогоняет handle для пути и возвращает, во что превратился <html lang="%lang%"> */
async function htmlFor(pathname: string): Promise<string> {
  const event = { url: new URL(`https://andybeardness.github.io${pathname}`) } as HandleInput['event']
  let transformed = ''
  const resolve: HandleInput['resolve'] = async (_event, options) => {
    transformed = (await options?.transformPageChunk?.({ html: '<html lang="%lang%">', done: true })) ?? ''
    return new Response(transformed)
  }
  await handle({ event, resolve })
  return transformed
}

describe('handle: язык страницы', () => {
  it('русские страницы под /ru получают lang="ru"', async () => {
    expect(await htmlFor('/ru')).toBe('<html lang="ru">')
    expect(await htmlFor('/ru/')).toBe('<html lang="ru">')
    expect(await htmlFor('/ru/projects/mathix/')).toBe('<html lang="ru">')
  })

  it('остальные страницы – lang="en"', async () => {
    expect(await htmlFor('/')).toBe('<html lang="en">')
    expect(await htmlFor('/projects/mathix/')).toBe('<html lang="en">')
    expect(await htmlFor('/rust-notes/')).toBe('<html lang="en">')
  })
})
