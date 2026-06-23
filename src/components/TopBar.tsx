import { site } from '../data/site'

export function TopBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-ink/85 via-ink/45 to-transparent"
        aria-hidden
      />
      <div className="shell flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-2.5 group">
          <img src="/mark.svg" alt="" className="h-6 w-6 rounded-md" />
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-paper">
            {site.brand}
          </span>
        </a>
        <div className="flex items-center gap-5">
          <span className="hidden items-center gap-2 sm:flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="label">Available for work</span>
          </span>
          <a
            href="#contact"
            className="rounded-full border border-line-strong px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-paper hover:text-ink"
          >
            Get in touch
          </a>
        </div>
      </div>
    </header>
  )
}
