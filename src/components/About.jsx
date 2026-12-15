import { motion } from 'framer-motion'
import { useLanguage } from '../context/useLanguage'

const apparition = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { delay },
  viewport: { once: true },
})

function TimelineItem({ date, titre, detail, index }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.15 }}
      viewport={{ once: true }}
      className="relative border-l-2 border-cyan-400/30 pb-8 pl-8 last:border-transparent last:pb-0"
    >
      <span aria-hidden="true" className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
      <span className="font-mono text-sm text-cyan-400">{date}</span>
      <h4 className="mt-1 font-bold text-white">{titre}</h4>
      <p className="mt-1 text-sm leading-relaxed text-gray-300">{detail}</p>
    </motion.li>
  )
}

function Timeline({ titre, items, delay }) {
  return (
    <motion.div {...apparition(delay)}>
      <h3 className="mb-8 text-xl font-semibold text-white">{titre}</h3>
      <ol>
        {items.map((item, i) => <TimelineItem key={i} {...item} index={i} />)}
      </ol>
    </motion.div>
  )
}

function About() {
  const { t } = useLanguage()

  return (
    <section id="A-Propos" className="mx-auto w-full max-w-[1440px] scroll-mt-(--hauteur-header) px-6 py-16 text-white lg:px-12">
      <motion.h2 {...apparition()} className="mb-12 text-4xl font-bold text-white">
        {t.apropos}
      </motion.h2>

      {/* Introduction + sport */}
      <div className="mb-20 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
        <motion.div {...apparition(0.1)} className="border-l-2 border-cyan-400/30 pl-6">
          <h3 className="mb-3 text-xl font-semibold text-white">{t.introTitle}</h3>
          <p className="leading-relaxed text-gray-300">{t.introText}</p>
        </motion.div>

        <motion.div {...apparition(0.2)} className="border-l-2 border-cyan-400/30 pl-6">
          <h3 className="mb-3 text-xl font-semibold text-white">{t.sportTitle}</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            {t.sportAchievements.map((a, i) => (
              <li key={i}><span aria-hidden="true">{a.medal}</span> {a.text}</li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Formation + expérience */}
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
        <Timeline titre={t.formationTitle} items={t.formationItems} delay={0.3} />
        <Timeline titre={t.experienceTitle} items={t.experienceItems} delay={0.4} />
      </div>
    </section>
  )
}

export default About
