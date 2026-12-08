import { isHttpError } from '@sveltejs/kit'
import { describe, expect, it } from 'vitest'
import { loadProject, projectEntries } from '#lib/data/projectLoad.ts'
import { projects } from '#lib/data/projects.ts'

describe('loadProject', () => {
  it('отдаёт проект с запрошенным slug', () => {
    for (const project of projects) expect(loadProject(project.slug).project.slug).toBe(project.slug)
  })

  it('неизвестный slug – 404', () => {
    let thrown: unknown
    try {
      loadProject('no-such-project')
    } catch (error) {
      thrown = error
    }
    expect(isHttpError(thrown, 404)).toBe(true)
  })
})

describe('projectEntries', () => {
  it('собирает страницу каждого проекта', () => {
    expect(projectEntries()).toEqual(projects.map((project) => ({ slug: project.slug })))
  })
})
