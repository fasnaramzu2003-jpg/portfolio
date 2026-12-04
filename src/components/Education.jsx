import { motion } from 'framer-motion'
import { GraduationCap, Award, Calendar, BadgeCheck } from 'lucide-react'
import { education, certifications } from '../data/portfolio'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
}

export default function Education() {
  return (
    <section id="education" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-purple-400">
            Education
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
            Learning &{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              certifications
            </span>
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Education timeline */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold text-white">
              <GraduationCap className="h-5 w-5 text-purple-400" />
              Education
            </h3>

            <div className="relative border-l border-white/10 pl-8">
              <span className="absolute -left-[9px] top-2 flex h-4 w-4 items-center justify-center">
                <span className="absolute h-4 w-4 animate-ping rounded-full bg-purple-500/50" />
                <span className="relative h-3 w-3 rounded-full bg-gradient-to-br from-purple-500 to-blue-500" />
              </span>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-colors hover:border-purple-400/40"
              >
                <p className="flex items-center gap-2 text-xs text-gray-500">
                  <Calendar className="h-3.5 w-3.5" />
                  {education.years}
                </p>
                <h4 className="mt-2 font-display text-lg font-semibold text-white">
                  {education.degree}
                </h4>
                <p className="mt-1 text-sm text-blue-300">{education.college}</p>
                <p className="text-sm text-gray-400">{education.university}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
                    CGPA: {education.cgpa}
                  </span>
                  <span className="rounded-full border border-green-400/30 bg-green-500/10 px-3 py-1 text-xs text-green-300">
                    {education.note}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 font-display text-xl font-semibold text-white">
              <Award className="h-5 w-5 text-purple-400" />
              Certifications
            </h3>

            <div className="space-y-4">
              {certifications.map((c, i) => (
                <motion.div
                  key={c.title}
                  variants={fadeUp}
                  custom={i}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  whileHover={{ x: 6 }}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-colors hover:border-purple-400/40"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 text-white">
                    <BadgeCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="text-sm font-medium text-white sm:text-base">{c.title}</h4>
                    <p className="mt-1 text-xs text-gray-400">
                      {c.issuer} · {c.date}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
