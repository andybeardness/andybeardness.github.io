import { describe, expect, it } from 'vitest'
import { filterProjects, localePath, nextProject, parseTag, projectNumber, searchWithTag } from '#lib/feed.ts'
import type { Project, ProjectType } from '#lib/types.ts'

function project(slug: string, type: ProjectType): Project {
  const text = { en: slug, ru: slug }
  return { slug, type, year: '2026', title: text, summary: text, about: { en: [], ru: [] }, photos: [], links: [], details: [] }
}

const LIST = [project('a', 'app'), project('b', 'embedded'), project('c', 'app'), project('d', 'diy')]

describe('filterProjects', () => {
  it('без фильтра отдаёт весь список в исходном порядке', () => {
    expect(filterProjects(LIST, null).map((item) => item.slug)).toEqual(['a', 'b', 'c', 'd'])
  })

  it('оставляет только проекты выбранного типа', () => {
    expect(filterProjects(LIST, 'app').map((item) => item.slug)).toEqual(['a', 'c'])
    expect(filterProjects(LIST, 'embedded').map((item) => item.slug)).toEqual(['b'])
  })

  it('тип без проектов – пустой список', () => {
    expect(filterProjects(LIST, 'writing')).toEqual([])
  })
})

describe('parseTag', () => {
  it('читает известный тип из адреса', () => {
    expect(parseTag('?tag=embedded')).toBe('embedded')
    expect(parseTag('?x=1&tag=diy')).toBe('diy')
  })

  it('неизвестное или пустое значение – без фильтра', () => {
    expect(parseTag('?tag=hack')).toBeNull()
    expect(parseTag('?tag=')).toBeNull()
    expect(parseTag('')).toBeNull()
  })
})

describe('searchWithTag', () => {
  it('ставит и заменяет фильтр, прочие параметры оставляет', () => {
    expect(searchWithTag('', 'app')).toBe('?tag=app')
    expect(searchWithTag('?tag=app&x=1', 'diy')).toBe('?tag=diy&x=1')
  })

  it('без фильтра убирает tag, пустой адрес – без вопроса', () => {
    expect(searchWithTag('?tag=app', null)).toBe('')
    expect(searchWithTag('?tag=app&x=1', null)).toBe('?x=1')
  })
})

describe('projectNumber', () => {
  it('номер по месту в общей ленте, с нулём впереди', () => {
    expect(projectNumber(LIST, 'a')).toBe('01')
    expect(projectNumber(LIST, 'd')).toBe('04')
  })
})

describe('nextProject', () => {
  it('следующий по ленте, после последнего – первый', () => {
    expect(nextProject(LIST, 'b')?.slug).toBe('c')
    expect(nextProject(LIST, 'd')?.slug).toBe('a')
  })

  it('нет проекта или он один – следующего нет', () => {
    expect(nextProject(LIST, 'zzz')).toBeUndefined()
    expect(nextProject([project('a', 'app')], 'a')).toBeUndefined()
  })
})

describe('localePath', () => {
  it('английский без префикса, русский под /ru', () => {
    expect(localePath('en', '/projects/a/')).toBe('/projects/a/')
    expect(localePath('ru', '/')).toBe('/ru/')
    expect(localePath('ru', '/projects/a/')).toBe('/ru/projects/a/')
  })
})
