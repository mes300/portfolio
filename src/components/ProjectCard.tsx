import { motion } from 'motion/react'
import type { Project } from '../data/projects'
import { shot } from '../data/projects'
import { BrowserFrame } from './BrowserFrame'

type Props = {
  project: Project
  index: number
  onOpen: (project: Project) => void
}

export function ProjectCard({ project, index, onOpen }: Props) {
  const desktop = shot(project, 'desktop')
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(project)}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group block w-full text-left"
      aria-label={`Open ${project.name} case study`}
    >
      <div className="relative transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5">
        {desktop ? (
          <BrowserFrame src={desktop} alt={`${project.name} website`} url={project.url} clip />
        ) : (
          <PlaceholderTile project={project} />
        )}
        {/* accent wash on hover */}
        <span
          className="pointer-events-none absolute inset-x-0 -bottom-px h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: project.accent }}
        />
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs text-faint">{num}</span>
          <h3 className="font-display text-2xl font-medium tracking-tight text-paper">
            {project.name}
          </h3>
        </div>
        <span
          className="hidden shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-faint transition-colors duration-300 group-hover:text-paper sm:inline"
          aria-hidden
        >
          View →
        </span>
      </div>
      <p className="label mt-2">
        {project.category} · {project.location} · {project.year}
      </p>
    </motion.button>
  )
}

function PlaceholderTile({ project }: { project: Project }) {
  return (
    <div className="browser">
      <div className="browser-bar">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </span>
      </div>
      <div
        className="flex aspect-[16/10] flex-col items-center justify-center gap-3"
        style={{
          background: `radial-gradient(120% 120% at 50% 0%, ${project.accent}22, transparent 60%), #121216`,
        }}
      >
        <span
          className="font-display text-3xl font-medium tracking-tight"
          style={{ color: project.accent }}
        >
          {project.name}
        </span>
        <span className="label">Live link coming soon</span>
      </div>
    </div>
  )
}
