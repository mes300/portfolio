import { useState } from 'react'
import type { Project } from './data/projects'
import { site } from './data/site'
import { TopBar } from './components/TopBar'
import { Hero } from './components/Hero'
import { Work } from './components/Work'
import { Tools } from './components/Tools'
import { Contact } from './components/Contact'
import { ProjectDetail } from './components/ProjectDetail'

function App() {
  const [active, setActive] = useState<Project | null>(null)

  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <Work onOpen={setActive} />
        <Tools />
        <Contact />
      </main>

      <footer className="shell flex flex-col gap-2 border-t border-line py-10 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
          {site.brand}
        </span>
        <span className="font-mono text-xs text-faint">
          © {new Date().getFullYear()} · Designed &amp; built in-house
        </span>
      </footer>

      <ProjectDetail project={active} onClose={() => setActive(null)} />
    </>
  )
}

export default App
