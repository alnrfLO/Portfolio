import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../context/useLanguage'

const cv = '/assets/CV_Rafael_Antunes_oliveira.pdf'
const langues = ['fr', 'en', 'pt', 'es']
const nomsLangues = { fr: 'langueFr', en: 'langueEn', pt: 'languePt', es: 'langueEs' }
const icones = {
  accueil: <><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /></>,
  apropos: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>,
  skills: <><path d="M16 18l6-6-6-6" /><path d="M8 6l-6 6 6 6" /></>,
  projets: <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.4l2 2h8.6A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" />,
  contact: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  retour: <><path d="M19 12H5" /><path d="M11 6l-6 6 6 6" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c3 3.5 3 14.5 0 18" /><path d="M12 3c-3 3.5-3 14.5 0 18" /></>,
  telecharger: <><path d="M12 4v11" /><path d="M7 10l5 5 5-5" /><path d="M5 20h14" /></>,
}

function Icone({ nom, className = 'h-5 w-5' }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {icones[nom]}
    </svg>
  )
}

const sections = [
  { id: 'Accueil', cle: 'accueil' },
  { id: 'A-Propos', cle: 'apropos' },
  { id: 'Skills', cle: 'skills' },
  { id: 'Projects', cle: 'projets' },
  { id: 'Contact', cle: 'contact' },
]

const focusClasses = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
const lienClasses = `rounded transition-colors hover:text-cyan-400 ${focusClasses}`

function useSectionActive(actif) {
  const [sectionActive, setSectionActive] = useState(sections[0].id)

  useEffect(() => {
    if (!actif) return
    const observer = new IntersectionObserver(
      (entrees) => {
        entrees.forEach(e => { if (e.isIntersecting) setSectionActive(e.target.id) })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [actif])

  return sectionActive
}

function SelecteurLangue({ className = '' }) {
  const { langue, setLangue, t } = useLanguage()
  return (
    <div className={`flex gap-1.5 ${className}`} role="group" aria-label={t.changerLangue}>
      {langues.map(l => (
        <button
          key={l}
          type="button"
          onClick={() => setLangue(l)}
          aria-pressed={langue === l}
          aria-label={t[nomsLangues[l]]}
          className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase transition-colors ${focusClasses} ${
            langue === l
              ? 'bg-cyan-400 text-[#04080f]'
              : 'border border-cyan-400/40 text-white hover:bg-cyan-400/10'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}

function BoutonCV({ className = '' }) {
  const { t } = useLanguage()
  return (
    <a
      href={cv}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-1.5 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-[#04080f] transition-colors hover:bg-cyan-300 ${focusClasses} ${className}`}
    >
      {t.monCV}
      <span aria-hidden="true">↓</span>
      <span className="sr-only"> {t.nouvelleFenetre}</span>
    </a>
  )
}

function LangueMobile() {
  const { langue, setLangue, t } = useLanguage()
  const [ouvert, setOuvert] = useState(false)
  const zone = useRef(null)

  useEffect(() => {
    if (!ouvert) return
    const surClic = (e) => { if (!zone.current?.contains(e.target)) setOuvert(false) }
    const surEchap = (e) => { if (e.key === 'Escape') setOuvert(false) }
    document.addEventListener('pointerdown', surClic)
    document.addEventListener('keydown', surEchap)
    return () => {
      document.removeEventListener('pointerdown', surClic)
      document.removeEventListener('keydown', surEchap)
    }
  }, [ouvert])

  return (
    <div ref={zone} className="relative">
      <button
        type="button"
        onClick={() => setOuvert(o => !o)}
        aria-expanded={ouvert}
        aria-controls="langues-mobile"
        aria-label={`${t.changerLangue} (${t[nomsLangues[langue]]})`}
        className={`flex h-11 items-center gap-1.5 rounded-xl border border-cyan-400/30 px-3 text-[13px] font-bold uppercase text-white transition-colors hover:bg-cyan-400/10 ${focusClasses}`}
      >
        <Icone nom="globe" className="h-4 w-4 text-cyan-400" />
        {langue}
      </button>
      <AnimatePresence>
        {ouvert && (
          <motion.ul
            id="langues-mobile"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="absolute top-full right-0 mt-2 w-44 origin-top-right rounded-2xl border border-cyan-400/20 bg-[#0e1a28] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.5)]"
          >
            {langues.map(l => (
              <li key={l}>
                <button
                  type="button"
                  onClick={() => { setLangue(l); setOuvert(false) }}
                  aria-pressed={langue === l}
                  className={`flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-sm transition-colors ${focusClasses} ${
                    langue === l ? 'bg-cyan-400/12 text-cyan-400' : 'text-gray-200 hover:bg-white/5'
                  }`}
                >
                  {t[nomsLangues[l]]}
                  <span aria-hidden="true" className="text-xs uppercase text-gray-400">{l}</span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

function Dock({ surAccueil, sectionActive }) {
  const { t } = useLanguage()
  const base = `flex h-12 items-center justify-center rounded-full ${focusClasses}`

  return (
    <nav
      aria-label={t.menuPrincipal}
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+16px)] left-1/2 z-40 -translate-x-1/2 lg:hidden"
    >
      <ul className="flex items-center gap-0.5 rounded-full border border-cyan-400/20 bg-[#0e1a28]/90 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl">
        {surAccueil ? sections.map(({ id, cle }) => {
          const estActif = sectionActive === id
          return (
            <li key={id} className="relative">
              {estActif && (
                <motion.span
                  layoutId="dock-actif"
                  aria-hidden="true"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-cyan-400"
                />
              )}
              <a
                href={`#${id}`}
                aria-current={estActif ? 'true' : undefined}
                aria-label={estActif ? undefined : t[cle]}
                className={`${base} relative gap-2 transition-colors ${estActif ? 'px-4 text-[#04121a]' : 'w-12 text-gray-300 hover:text-white'}`}
              >
                <Icone nom={cle} />
                {estActif && <span className="text-sm font-semibold whitespace-nowrap">{t[cle]}</span>}
              </a>
            </li>
          )
        }) : (
          <li>
            <Link to="/" className={`${base} gap-2 bg-cyan-400 px-4 text-sm font-semibold text-[#04121a]`}>
              <Icone nom="retour" />
              {t.retourAccueil}
            </Link>
          </li>
        )}
      </ul>
    </nav>
  )
}

function NavBar() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const surAccueil = pathname === '/'
  const sectionActive = useSectionActive(surAccueil)

  const liens = () => sections.map(({ id, cle }) => {
    const estActif = sectionActive === id
    return (
      <li key={id}>
        <a
          href={`#${id}`}
          aria-current={estActif ? 'true' : undefined}
          className={`${lienClasses} ${estActif ? 'text-cyan-400' : 'text-white'}`}
        >
          {t[cle]}
        </a>
      </li>
    )
  })

  const logo = (
    <>
      <img src="/assets/rose.svg" alt="" width="34" height="28" className="h-7 w-auto" />
      <span className="font-display text-lg font-bold tracking-wide text-white">RAF</span>
      <span className="sr-only">, {t.accueil}</span>
    </>
  )

  return (
    <>
      <header className="bg-[#0b0f19]/85 shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md">
        <div className="mx-auto flex h-[62px] max-w-[1440px] items-center justify-between gap-6 px-6 lg:px-12">
          {surAccueil ? (
            <a href="#Accueil" className={`flex items-center gap-2 ${lienClasses}`}>{logo}</a>
          ) : (
            <Link to="/" className={`flex items-center gap-2 ${lienClasses}`}>{logo}</Link>
          )}

          <nav aria-label={t.menuPrincipal} className="hidden lg:block">
            {surAccueil ? (
              <ul className="flex gap-8 text-[15px] font-medium">{liens()}</ul>
            ) : (
              <Link to="/" className={`inline-flex items-center gap-2 text-white ${lienClasses}`}>
                <span aria-hidden="true">←</span> {t.retourAccueil}
              </Link>
            )}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <SelecteurLangue />
            <BoutonCV />
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LangueMobile />
            <a
              href={cv}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t.monCV} ${t.nouvelleFenetre}`}
              className={`flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400 text-[#04121a] transition-colors hover:bg-cyan-300 ${focusClasses}`}
            >
              <Icone nom="telecharger" />
            </a>
          </div>
        </div>
      </header>
      <Dock surAccueil={surAccueil} sectionActive={sectionActive} />
    </>
  )
}

export default NavBar
