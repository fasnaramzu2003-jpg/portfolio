import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, ChevronDown, CheckCircle2, FlaskConical, Play} from 'lucide-react'
import { projects } from '../data/portfolio'
import { GithubIcon } from './icons'

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}
const cardAnim = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

function ProjectCard({ p, index }) {
  const [open, setOpen] = useState(false)

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <motion.article
      variants={cardAnim}
      whileHover={{ y: -8 }}
      onMouseMove={onMove}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-colors hover:border-purple-400/40 sm:p-8"
    >
      {/* Mouse spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(400px circle at var(--x, 50%) var(--y, 50%), rgba(139,92,246,0.18), transparent 60%)',
        }}
      />

      <div className="relative flex flex-1 flex-col">
        {/* Top row */}
        <div className="flex items-center justify-between">
          <span className="font-display text-5xl font-bold text-white/10">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
              {p.category}
            </span>
            <span className="text-xs text-gray-500">{p.year}</span>
          </div>
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold text-white">{p.title}</h3>
        <p className="mt-1 text-sm font-medium text-blue-300">{p.subtitle}</p>
        <p className="mt-4 text-sm leading-relaxed text-gray-400">{p.description}</p>

        {/* Expandable highlights */}
        <button
          onClick={() => setOpen(!open)}
          className="mt-5 flex w-fit items-center gap-2 text-sm font-medium text-purple-300 transition-colors hover:text-white"
        >
          {open ? 'Hide highlights' : 'Key highlights'}
          <motion.span animate={{ rotate: open ? 180 : 0 }}>
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden"
            >
              {p.highlights.map((h) => (
                <li key={h} className="mt-3 flex items-start gap-2 text-sm text-gray-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                  {h}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        {/* Tech chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span
              key={t}
              className="rounded-lg border border-white/10 bg-black/30 px-2.5 py-1 text-xs text-gray-300"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-purple-500/20 transition-transform hover:scale-105"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          )}
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
          )}
          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-purple-400/40 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-200 transition-colors hover:bg-purple-500/20"
            >
              <Play className="h-4 w-4" />
              Demo Video
            </a>
          )}

          {!p.live && (
            <span className="inline-flex items-center gap-2 text-sm text-gray-500">
              <FlaskConical className="h-4 w-4" />
              Academic project
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-purple-400">
            Projects
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
            Things I've{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              built
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            Generative AI and full-stack projects, deployed and ready to try.
          </p>
        </motion.div>

        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 grid gap-6 lg:grid-cols-2"
        >
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
