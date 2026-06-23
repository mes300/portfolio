import { motion } from 'motion/react'
import { projects } from '../data/projects'

const ease = [0.16, 1, 0.3, 1] as const

const liveCount = projects.filter((p) => p.url).length

export function Hero() {
  return (
    <section id="top" className="shell relative pt-32 pb-16 sm:pt-40 sm:pb-24">
      <motion.p
        className="label"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        Selected work · {new Date().getFullYear()}
      </motion.p>

      <h1 className="mt-6 max-w-[18ch] font-display text-[clamp(2.6rem,9vw,6rem)] font-medium leading-[0.96] tracking-[-0.02em] text-balance">
        {['Websites for', 'local', <em key="i" className="italic font-normal">businesses.</em>].map(
          (line, i) => (
            <motion.span
              key={i}
              className="block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.1 + i * 0.08 }}
            >
              {line}
            </motion.span>
          ),
        )}
      </h1>

      <motion.p
        className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted text-pretty sm:text-xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease, delay: 0.36 }}
      >
        Real, working sites I've designed and built for local businesses — salons, studios,
        trades and eateries. Every one is live: click any project and see it for yourself.
      </motion.p>

      <motion.div
        className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease, delay: 0.5 }}
      >
        <a
          href="#work"
          className="group inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.14em] text-paper"
        >
          <span className="border-b border-paper/40 pb-0.5 transition-colors group-hover:border-paper">
            See the work
          </span>
          <span className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
        </a>
        <span className="label">
          {liveCount} live builds · hair · beauty · hospitality · auto
        </span>
      </motion.div>
    </section>
  )
}
