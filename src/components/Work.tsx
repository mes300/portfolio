import type { Project } from '../data/projects'
import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'

type Props = {
  onOpen: (project: Project) => void
}

export function Work({ onOpen }: Props) {
  return (
    <section id="work" className="shell scroll-mt-24 py-12 sm:py-20">
      <div className="flex items-end justify-between border-b border-line pb-5">
        <h2 className="font-display text-xl font-medium tracking-tight text-paper">The work</h2>
        <span className="label">{String(projects.length).padStart(2, '0')} projects</span>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 sm:mt-14 md:grid-cols-2 md:gap-y-20">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} onOpen={onOpen} />
        ))}
      </div>
    </section>
  )
}
