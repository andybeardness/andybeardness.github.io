import { PAGE_SIZE, filterProjects } from '#lib/feed.ts'
import type { Project, ProjectType } from '#lib/types.ts'

/** Состояние ленты главной: фильтр и сколько проектов показано */
export class Feed {
  tag = $state<ProjectType | null>(null)
  limit = $state(PAGE_SIZE)

  readonly filtered: Project[] = $derived.by(() => filterProjects(this.projects, this.tag))
  readonly visible: Project[] = $derived(this.filtered.slice(0, this.limit))
  readonly hasMore: boolean = $derived(this.visible.length < this.filtered.length)

  constructor(private readonly projects: readonly Project[]) {}

  /** Новый фильтр начинает ленту заново: снова первые PAGE_SIZE */
  select(tag: ProjectType | null): void {
    this.tag = tag
    this.limit = PAGE_SIZE
  }

  showMore(): void {
    this.limit += PAGE_SIZE
  }
}
