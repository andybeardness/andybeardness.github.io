import { loadProject, projectEntries } from '#lib/data/projectLoad.ts'
import type { EntryGenerator, PageLoad } from './$types'

export const entries: EntryGenerator = projectEntries

export const load: PageLoad = ({ params }) => loadProject(params.slug)
