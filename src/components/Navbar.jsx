import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useLanguage } from '../context/useLanguage'

const cv = '/assets/CV_Rafael_Antunes_oliveira.pdf'
const langues = ['fr', 'en', 'pt', 'es']
const nomsLangues = { fr: 'langueFr', en: 'langueEn', pt: 'languePt', es: 'langueEs' }
const sections = [
  { id: 'Accueil', cle: 'accueil' },
  { id: 'A-Propos', cle: 'apropos' },
  { id: 'Skills', cle: 'skills' },
  { id: 'Projects', cle: 'projets' },
  { id: 'Contact', cle: 'contact' },
]

const focusClasses = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
const lienClasses = `rounded transition-colors hover:text-cyan-400 ${focusClasses}`

// Section visible au centre de l'écran, pour colorer le lien actif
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

function NavBar() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const [menuOuvert, setMenuOuvert] = useState(false)
  const surAccueil = pathname === '/'
  const sectionActive = useSectionActive(surAccueil)

  const fermerMenu = () => setMenuOuvert(false)

  useEffect(() => {
    if (!menuOuvert) return
    const surEchap = (e) => { if (e.key === 'Escape') setMenuOuvert(false) }
    document.addEventListener('keydown', surEchap)
    return () => document.removeEventListener('keydown', surEchap)
  }, [menuOuvert])

  const liens = (mobile) => sections.map(({ id, cle }) => {
    const estActif = sectionActive === id
    return (
      <li key={id}>
        <a
          href={`#${id}`}
          onClick={mobile ? fermerMenu : undefined}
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
    <header className="bg-[#0b0f19]/85 shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md">
      <div className="mx-auto flex h-[62px] max-w-[1440px] items-center justify-between gap-6 px-6 lg:px-12">
        {surAccueil ? (
          <a href="#Accueil" className={`flex items-center gap-2 ${lienClasses}`}>{logo}</a>
        ) : (
          <Link to="/" className={`flex items-center gap-2 ${lienClasses}`}>{logo}</Link>
        )}

        <nav aria-label={t.menuPrincipal} className="hidden lg:block">
          {surAccueil ? (
            <ul className="flex gap-8 text-[15px] font-medium">{liens(false)}</ul>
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

        <button
          type="button"
          onClick={() => setMenuOuvert(o => !o)}
          aria-expanded={menuOuvert}
          aria-controls="menu-mobile"
          aria-label={menuOuvert ? t.fermerMenu : t.ouvrirMenu}
          className={`flex h-8 w-8 flex-col justify-center gap-1.5 rounded lg:hidden ${focusClasses}`}
        >
          <span aria-hidden="true" className={`block h-0.5 w-6 bg-white transition-transform ${menuOuvert ? 'translate-y-2 rotate-45' : ''}`} />
          <span aria-hidden="true" className={`block h-0.5 w-6 bg-white transition-opacity ${menuOuvert ? 'opacity-0' : ''}`} />
          <span aria-hidden="true" className={`block h-0.5 w-6 bg-white transition-transform ${menuOuvert ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      <div
        id="menu-mobile"
        inert={!menuOuvert}
        aria-hidden={!menuOuvert}
        className={`overflow-hidden transition-[max-height] duration-300 lg:hidden ${menuOuvert ? 'max-h-[28rem]' : 'max-h-0'}`}
      >
        <nav aria-label={t.menuPrincipal} className="px-6 pt-4">
          {surAccueil ? (
            <ul className="flex flex-col gap-4 text-center">{liens(true)}</ul>
          ) : (
            <p className="text-center">
              <Link to="/" onClick={fermerMenu} className={`inline-flex items-center gap-2 text-white ${lienClasses}`}>
                <span aria-hidden="true">←</span> {t.retourAccueil}
              </Link>
            </p>
          )}
        </nav>
        <div className="flex flex-col items-center gap-4 px-6 pt-6 pb-5">
          <SelecteurLangue />
          <BoutonCV />
        </div>
      </div>
    </header>
  )
}

export default NavBar
