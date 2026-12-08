import { error } from '@sveltejs/kit'
import { projects } from '#lib/data/projects.ts'

/** Все страницы проектов для сборки заранее */
export function projectEntries(): { slug: string }[] {
  return projects.map((project) => ({ slug: project.slug }))
}

export function loadProject(slug: string) {
  const project = projects.find((item) => item.slug === slug)
  if (!project) error(404, 'Project not found')
  return { project }
}
