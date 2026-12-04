import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Mail, MapPin, Sparkles } from 'lucide-react'
import { profile } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './icons'

function useTyping(words, speed = 80, pause = 1500) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index % words.length]
    let delay = deleting ? speed / 2 : speed
    if (!deleting && text === word) delay = pause

    const t = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true)
      } else if (deleting && text === '') {
        setDeleting(false)
        setIndex((i) => i + 1)
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)))
      }
    }, delay)

    return () => clearTimeout(t)
  }, [text, deleting, index, words, speed, pause])

  return text
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

export default function Hero() {
  const typed = useTyping(profile.typedRoles)

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pb-24 pt-28"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />

      {/* Floating gradient blobs */}
      <motion.div
        className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-purple-600/30 blur-[100px] sm:h-96 sm:w-96"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-blue-600/30 blur-[100px] sm:h-96 sm:w-96"
        animate={{ x: [0, -60, 0], y: [0, -40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-3xl text-center"
      >
        <motion.div
          variants={item}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-gray-300 backdrop-blur-xl sm:text-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
          </span>
          {profile.status}
        </motion.div>

        <motion.p variants={item} className="mb-2 text-lg text-gray-400">
          Hi, I'm
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display text-4xl font-bold tracking-tight text-white min-[400px]:text-5xl sm:text-7xl"

        >
          <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
            {profile.name}
          </span>
        </motion.h1>

        <motion.div
          variants={item}
          className="mt-5 flex min-h-[3.5rem] items-center justify-center gap-2 font-display text-lg text-gray-200 min-[400px]:text-xl sm:min-h-[2.5rem] sm:text-3xl"

        >
          <Sparkles className="h-5 w-5 shrink-0 text-purple-400 sm:h-6 sm:w-6" />
          <span>{typed}</span>
          <motion.span
            className="inline-block h-6 w-0.5 bg-purple-400 sm:h-8"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.div>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 font-medium text-white shadow-lg shadow-purple-500/25 transition-transform hover:scale-105"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white backdrop-blur-xl transition-colors hover:bg-white/10"
          >
            Contact Me
          </a>
          <a
            href={profile.cv}
            download="Fasna_Fathima_CV.pdf"
            className="inline-flex items-center gap-2 rounded-xl border border-purple-400/40 bg-purple-500/10 px-6 py-3 font-medium text-purple-200 backdrop-blur-xl transition-colors hover:bg-purple-500/20"
          >
            <Download className="h-4 w-4" />
            Download CV
          </a>

        </motion.div>

        <motion.div variants={item} className="mt-8 flex items-center justify-center gap-3">
          {[
            { href: profile.github, icon: <GithubIcon />, label: 'GitHub' },
            { href: profile.linkedin, icon: <LinkedinIcon />, label: 'LinkedIn' },
            { href: `mailto:${profile.email}`, icon: <Mail className="h-5 w-5" />, label: 'Email' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-purple-400/50 hover:text-white"
            >
              {s.icon}
            </a>
          ))}
        </motion.div>

        <motion.p
          variants={item}
          className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500"
        >
          <MapPin className="h-4 w-4" />
          {profile.location}
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 hover:text-white"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        <ArrowDown />
      </motion.a>
    </section>
  )
}
