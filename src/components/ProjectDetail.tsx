import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import type { Project } from '../data/projects'
import { shot } from '../data/projects'
import { BrowserFrame } from './BrowserFrame'
import { PhoneFrame } from './PhoneFrame'

type Props = {
  project: Project | null
  onClose: () => void
}

const ease = [0.16, 1, 0.3, 1] as const

export function ProjectDetail({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [project, onClose])

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-ink/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} case study`}
        >
          <motion.article
            className="relative mx-auto my-0 min-h-full w-full max-w-4xl bg-ink-soft sm:my-10 sm:min-h-0 sm:rounded-2xl sm:border sm:border-line"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.45, ease }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* accent top rule */}
            <span
              className="absolute inset-x-0 top-0 h-0.5 sm:rounded-t-2xl"
              style={{ background: project.accent }}
            />

            <CloseButton onClose={onClose} />

            <div className="px-6 pb-16 pt-14 sm:px-12">
              <p className="label">
                {project.category} · {project.year}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.2rem,6vw,3.6rem)] font-medium leading-[1] tracking-[-0.02em]">
                {project.name}
              </h2>
              <p className="mt-3 font-display text-xl italic text-muted">{project.tagline}</p>

              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-7 inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03]"
                  style={{ background: project.accent }}
                >
                  Visit live site
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              )}

              {/* screenshots */}
              <div className="mt-12 grid items-start gap-6 sm:grid-cols-[1.6fr_1fr]">
                <Screens project={project} />
              </div>

              {/* brief + built */}
              <div className="mt-14 grid gap-10 sm:grid-cols-2 sm:gap-14">
                <div>
                  <p className="label">The brief</p>
                  <p className="mt-4 text-lg leading-relaxed text-muted text-pretty">
                    {project.brief}
                  </p>
                </div>
                <div>
                  <p className="label">What I built</p>
                  <ul className="mt-4 space-y-3">
                    {project.built.map((item) => (
                      <li key={item} className="flex gap-3 text-[0.97rem] leading-snug text-paper">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: project.accent }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* tech */}
              <div className="mt-12">
                <p className="label">Built with</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-14 flex items-center justify-between rounded-xl border border-line px-5 py-4 transition-colors duration-300 hover:border-line-strong"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                    Open {project.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </span>
                  <span className="text-paper">↗</span>
                </a>
              )}
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

function Screens({ project }: { project: Project }) {
  const desktop = shot(project, 'desktop')
  const mobile = shot(project, 'mobile')
  if (!desktop) {
    return (
      <div className="sm:col-span-2 rounded-xl border border-dashed border-line px-6 py-12 text-center">
        <p className="label">Screenshots arrive once this site is live</p>
      </div>
    )
  }
  return (
    <>
      <BrowserFrame src={desktop} alt={`${project.name} desktop view`} url={project.url} />
      {mobile && <PhoneFrame src={mobile} alt={`${project.name} mobile view`} />}
    </>
  )
}

function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Close"
      className="fixed right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-ink/70 text-paper backdrop-blur transition-colors hover:bg-paper hover:text-ink sm:absolute sm:right-5 sm:top-5"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </button>
  )
}
