import { motion } from 'framer-motion'
import { useLanguage } from '../context/useLanguage'
import { useHalloween } from '../hooks/useHalloween'
import Toile from './halloween/Toile'

const techItems = {
  Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Angular"],
  Backend: ["Node.js", "PHP", "Python", "C++", "C#"],
  BDD: ["MySQL", "Postgres", "MongoDB"],
  Outils: ["GitLab", "GitHub", "Agile / Scrum", "Git"],
}

const certifFichiers = {
  DIF: "/assets/certif/DIF.png",
  PSC1: "/assets/certif/PSC-ANTUNES-Rafael.pdf",
  PSSM: "/assets/certif/PSSM.png",
}

const carte = "rounded-2xl border border-cyan-400/15 bg-white/[0.03] p-6"
const chip = "rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-1 text-sm text-gray-200"

function Skills() {
  const { t } = useLanguage()
  const halloween = useHalloween()

  const skills = [
    { categorie: t.skillsCategorieFrontend, items: techItems.Frontend },
    { categorie: t.skillsCategorieBackend, items: techItems.Backend },
    { categorie: t.skillsCategorieBDD, items: techItems.BDD },
    { categorie: t.skillsCategorieOutils, items: techItems.Outils },
    { categorie: t.skillsCategorieLangues, items: t.skillsLanguesItems },
    { categorie: t.skillsCategorieSoft, items: t.skillsSoftItems },
  ]

  const certifications = [
    { key: 'DIF', nom: t.certifDIF, fichier: certifFichiers.DIF },
    { key: 'PSC1', nom: t.certifPSC1, fichier: certifFichiers.PSC1 },
    { key: 'PSSM', nom: t.certifPSSM, fichier: certifFichiers.PSSM },
  ]

  return (
    <section id="Skills" className="mx-auto w-full max-w-[1440px] scroll-mt-(--hauteur-header) px-6 py-16 text-white lg:px-12">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 text-4xl font-bold text-white"
      >
        {t.skillsTitle}
      </motion.h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((groupe, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            viewport={{ once: true }}
            className={`${carte} relative overflow-hidden`}
          >
            {halloween && groupe.categorie === t.skillsCategorieBDD && (
              <Toile araignee className="absolute top-0 right-0 w-[130px]" />
            )}
            <h3 className="mb-4 text-lg font-semibold text-white">{groupe.categorie}</h3>
            <ul className="flex flex-wrap gap-2">
              {groupe.items.map(skill => (
                <li key={skill} className={chip}>{skill}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        viewport={{ once: true }}
        className={`${carte} mt-6 flex flex-col gap-4 md:flex-row md:items-center md:gap-8`}
      >
        <h3 className="shrink-0 text-lg font-semibold text-white">{t.skillsCategorieCertifications}</h3>
        <ul className="flex flex-wrap gap-3">
          {certifications.map(cert => (
            <li key={cert.key}>
              <a
                href={cert.fichier}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-cyan-400/30 px-4 py-1.5 text-sm text-white/90 transition-colors hover:border-cyan-400/70 hover:bg-cyan-400/10 hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                {cert.nom}
                <span className="sr-only"> {t.nouvelleFenetre}</span>
                <span aria-hidden="true" className="text-white/40 transition-colors group-hover:text-cyan-300">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}

export default Skills
