import { motion } from 'framer-motion'
import { MapPin, Briefcase, GraduationCap, Languages } from 'lucide-react'
import { profile, stats, languages, education } from '../data/portfolio'
import photo from '../assets/profile.jpg'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
}

const info = [
  { icon: MapPin, label: 'Location', value: profile.location },
  { icon: Briefcase, label: 'Availability', value: profile.availability },
  { icon: GraduationCap, label: 'Education', value: `B.Tech CSE, KTU (${education.years})` },
  { icon: Languages, label: 'Languages', value: languages.join(', ') },
]

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-5">
        {/* Photo */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="relative mx-auto w-64 sm:w-80 md:col-span-2"
        >
          <motion.div
            className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-purple-500 via-fuchsia-500 to-blue-500 opacity-60 blur-2xl"
            animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.04, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="relative rounded-[2rem] bg-gradient-to-br from-purple-500 to-blue-500 p-[2px]">
            <div className="aspect-[4/5] overflow-hidden rounded-[calc(2rem-2px)] bg-black">
              <img
                src={photo}
                alt={profile.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <motion.div
            className="absolute -bottom-5 right-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm backdrop-blur-xl sm:-right-8"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <p className="font-display font-semibold text-white">B.Tech CSE</p>
            <p className="text-xs text-gray-400">Class of 2026</p>
          </motion.div>
        </motion.div>

        {/* Text */}
        <div className="md:col-span-3">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-sm font-medium uppercase tracking-widest text-purple-400"
          >
            Professional Summary
          </motion.p>

          <motion.h2
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl"
          >
            Full-Stack Developer with a focus on{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Generative AI
            </span>
          </motion.h2>

          <div className="mt-6 space-y-4 text-gray-400">
            {profile.about.map((p, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                custom={i + 2}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="leading-relaxed"
              >
                {p}
              </motion.p>
            ))}
          </div>

          {/* Info cards */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {info.map((it, i) => (
              <motion.div
                key={it.label}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl transition-colors hover:border-purple-400/40"
              >
                <it.icon className="mt-0.5 h-5 w-5 shrink-0 text-purple-400" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-500">{it.label}</p>
                  <p className="text-sm text-gray-200">{it.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-3 gap-3">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-xl"
              >
                <p className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text font-display text-3xl font-bold text-transparent">
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-gray-400">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
