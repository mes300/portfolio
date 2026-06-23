import raw from '../../projects.json'

export type Project = {
  slug: string
  name: string
  category: string
  location: string
  year: string
  /** Live deployment URL, or null when not yet deployed. */
  url: string | null
  /** Brand accent, used to tint the project's detail view. */
  accent: string
  tagline: string
  brief: string
  built: string[]
  tech: string[]
}

export const projects: Project[] = raw as Project[]

/** Path to a captured screenshot in /public/shots, or null when none exists yet. */
export function shot(project: Project, view: 'mobile' | 'desktop'): string | null {
  // Screenshots are only generated for deployed (url-bearing) sites.
  if (!project.url) return null
  return `/shots/${project.slug}-${view}.webp`
}

export function hasShots(project: Project): boolean {
  return Boolean(project.url)
}
