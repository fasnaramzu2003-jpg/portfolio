import { motion } from 'framer-motion'
import { Brain, Wrench, Code, Layers, Database, GitBranch } from 'lucide-react'
import { skills } from '../data/portfolio'

const icons = {
  'Generative AI': Brain,
  'AI Frameworks & Tools': Wrench,
  Languages: Code,
  'Full-Stack': Layers,
  'Databases & Libraries': Database,
  'Tools & Platforms': GitBranch,
}

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const card = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}
const chipsWrap = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } },
}
const chip = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
}

const allItems = [...new Set(skills.flatMap((g) => g.items))]

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-purple-400">
            Skills
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
            My technical{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              toolkit
            </span>
          </h2>
        </motion.div>

        {/* Scrolling marquee */}
        <div
          className="mt-12 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
          }}
        >
          <motion.div
            className="flex w-max gap-3"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
          >
            {[...allItems, ...allItems].map((name, i) => (
              <span
                key={i}
                className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-gray-300 backdrop-blur-xl"
              >
                {name}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Skill group cards */}
        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skills.map((g) => {
            const Icon = icons[g.group] || Code
            return (
              <motion.div
                key={g.group}
                variants={card}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-colors hover:border-purple-400/40"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/30 to-blue-500/30 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {g.group}
                  </h3>
                </div>

                <motion.div variants={chipsWrap} className="relative mt-5 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <motion.span
                      key={item}
                      variants={chip}
                      whileHover={{ scale: 1.08 }}
                      className="rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-gray-300 transition-colors hover:border-purple-400/50 hover:text-white sm:text-sm"
                    >
                      {item}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
