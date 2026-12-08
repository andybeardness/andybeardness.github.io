import { describe, expect, it } from 'vitest'
import { Feed } from '#lib/feed.svelte.ts'
import { PAGE_SIZE } from '#lib/feed.ts'
import type { Project, ProjectType } from '#lib/types.ts'

function project(slug: string, type: ProjectType): Project {
  const text = { en: slug, ru: slug }
  return { slug, type, year: '2026', title: text, summary: text, about: { en: [], ru: [] }, photos: [], links: [], details: [] }
}

// 12 проектов: 8 приложений и 4 самоделки вперемешку
const LIST = Array.from({ length: 12 }, (_, index) => project(`p${index}`, index % 3 === 2 ? 'diy' : 'app'))
const slugs = (items: Project[]) => items.map((item) => item.slug)

describe('Feed', () => {
  it('сначала показывает ровно PAGE_SIZE проектов по порядку', () => {
    const feed = new Feed(LIST)
    expect(PAGE_SIZE).toBe(5)
    expect(slugs(feed.visible)).toEqual(['p0', 'p1', 'p2', 'p3', 'p4'])
    expect(feed.hasMore).toBe(true)
  })

  it('«Показать ещё» продолжает список, на последней странице кнопки нет', () => {
    const feed = new Feed(LIST)
    feed.showMore()
    expect(slugs(feed.visible)).toEqual(['p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9'])
    expect(feed.hasMore).toBe(true)
    feed.showMore()
    expect(feed.visible).toHaveLength(12)
    expect(feed.hasMore).toBe(false)
  })

  it('фильтр оставляет только свой тип и начинает ленту заново', () => {
    const feed = new Feed(LIST)
    feed.showMore()
    feed.select('app')
    expect(feed.filtered).toHaveLength(8)
    expect(slugs(feed.visible)).toEqual(['p0', 'p1', 'p3', 'p4', 'p6'])
    expect(feed.hasMore).toBe(true)
  })

  it('фильтр с проектами меньше страницы – без кнопки', () => {
    const feed = new Feed(LIST)
    feed.select('diy')
    expect(slugs(feed.visible)).toEqual(['p2', 'p5', 'p8', 'p11'])
    expect(feed.hasMore).toBe(false)
  })

  it('сброс фильтра возвращает всю ленту с первой страницы', () => {
    const feed = new Feed(LIST)
    feed.select('diy')
    feed.select(null)
    expect(feed.filtered).toHaveLength(12)
    expect(feed.visible).toHaveLength(PAGE_SIZE)
  })
})
