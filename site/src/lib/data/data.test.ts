import { readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { profile } from '#lib/data/profile.ts'
import { projects } from '#lib/data/projects.ts'
import { LANGS, PROJECT_TYPES } from '#lib/types.ts'

// Папки старых страниц Support и Privacy в корне репозитория. При выкладке они ложатся рядом со сборкой и не должны совпасть с её папками
const LEGACY_SLUGS = readdirSync(new URL('../../../../', import.meta.url), { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'site')
  .map((entry) => entry.name)

describe('projects', () => {
  it('slug уникален и годится для адреса', () => {
    const slugs = projects.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it('папки старых страниц не совпадают с папками сборки', () => {
    expect(LEGACY_SLUGS).toEqual(expect.arrayContaining(['mathix', 'korobochka', 'formular']))
    for (const reserved of ['projects', 'ru', '_app']) expect(LEGACY_SLUGS).not.toContain(reserved)
  })

  it('тип проекта из списка фильтров', () => {
    for (const project of projects) expect(PROJECT_TYPES).toContain(project.type)
  })

  it('каждый текст заполнен на всех языках', () => {
    for (const project of projects) {
      for (const lang of LANGS) {
        expect(project.title[lang], `${project.slug} title ${lang}`).not.toBe('')
        expect(project.summary[lang], `${project.slug} summary ${lang}`).not.toBe('')
        expect(project.about[lang].length, `${project.slug} about ${lang}`).toBeGreaterThan(0)
        for (const photo of project.photos) expect(photo.alt[lang]).not.toBe('')
        for (const link of project.links) expect(link.label[lang]).not.toBe('')
      }
    }
  })

  it('фото лежат в static/ без слэша в начале пути', () => {
    for (const project of projects) {
      for (const photo of project.photos) if (photo.src !== undefined) expect(photo.src).not.toMatch(/^\//)
    }
  })

  it('ссылки проектов ведут наружу по https', () => {
    for (const project of projects) for (const link of project.links) expect(link.url).toMatch(/^https:\/\//)
  })
})

describe('profile', () => {
  it('у каждого вида связи одна иконка', () => {
    const kinds = profile.contacts.map((contact) => contact.kind)
    expect(new Set(kinds).size).toBe(kinds.length)
    expect(kinds).toEqual(['telegram', 'instagram', 'github', 'email'])
  })

  it('ссылки связи – https или mailto', () => {
    for (const contact of profile.contacts) expect(contact.url).toMatch(/^(https:\/\/|mailto:)/)
  })
})
