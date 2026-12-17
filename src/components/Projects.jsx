import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { useState, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { useLanguage } from '../context/useLanguage'
import { useModale } from '../hooks/useModale'

const img = (chemin) => `/assets/projets/${chemin}`

const projects = [
  { id: "proj1", titre: "Snake", tech: "Python", type: "scolaire", github: "https://github.com/alnrfLO/snake", live: "https://github.com/alnrfLO/snake", photos: [img("python/snake/partie.webp"), img("python/snake/game-over.webp")] },
  { id: "proj2", titre: "Tetris", tech: "Python", type: "scolaire", github: "https://github.com/alnrfLO/tetris", live: "https://github.com/alnrfLO/tetris", photos: [img("python/tetris/partie.webp"), img("python/tetris/accueil.webp")] },
  { id: "proj3", titre: "Pong", tech: "Python", type: "scolaire", github: "https://github.com/alnrfLO/pong", live: "https://github.com/alnrfLO/pong", photos: [img("python/pong/partie.webp"), img("python/pong/echange.webp")] },
  { id: "proj4", titre: "TicTacToe", tech: "Python", type: "scolaire", github: "https://github.com/alnrfLO/tictactoe", live: "https://github.com/alnrfLO/tictactoe", photos: [img("python/tictactoe/partie.webp"), img("python/tictactoe/debut.webp")] },
  { id: "proj5", titre: "SAE 203", tech: "HTML/CSS/PHP", type: "scolaire", github: "https://github.com/alnrfLO/SAE203", live: "https://github.com/alnrfLO/SAE203", photos: [img("203/4.png")], enTravaux: true },
  { id: "proj6", titre: "SAE 303", tech: "JS/HTML/CSS", type: "scolaire", github: "https://github.com/alnrfLO/SAE303", live: "https://github.com/alnrfLO/SAE303", photos: [img("303/departement.webp"), img("303/carte.webp")] },
  { id: "proj8", titre: "Que regarder ce soir ?", tech: "React", type: "perso", github: "https://github.com/alnrfLO/que-regarder-ce-soir", live: "https://que-regarder-ce-soir.vercel.app", photos: [img("Que-regarder-ce-soir/suggestion.webp"), img("Que-regarder-ce-soir/fiche.webp")] },
  { id: "proj9", titre: "Wiki Yofukashi no uta", tech: "React", type: "perso", github: "https://github.com/alnrfLO/yofukashi-no-uta", live: "https://yofukashi-wiki.vercel.app", photos: [img("yofukashi-no-uta/accueil.webp"), img("yofukashi-no-uta/personnages.webp"), img("yofukashi-no-uta/chronologie.webp")] },
  { id: "proj10", titre: "Poker Game", tech: "React", type: "perso", github: "https://github.com/alnrfLO/poker/", live: "https://poker-murex-seven.vercel.app", photos: [img("poker/accueil.webp"), img("poker/2.png"), img("poker/regles.webp"), img("poker/familles.webp")] },
  { id: "proj11", titre: "Blackjack", tech: "Python", type: "perso", github: "https://github.com/alnrfLO/blackjack", live: "https://github.com/alnrfLO/blackjack", photos: [img("blackjack/mise.webp"), img("blackjack/main.webp"), img("blackjack/resultat.webp")] },
  { id: "proj12", titre: "Wiki Porto", tech: "Python", type: "perso", github: "https://github.com/alnrfLO/fc_porto_wiki", live: "https://fc-porto-wiki.vercel.app", photos: [img("porto/accueil.webp"), img("porto/fiche-match.webp"), img("porto/classements.webp")] },
  { id: "proj13", titre: "Visual Novel", tech: "Ren'Py", type: "perso", github: "https://github.com/alnrfLO/visual-novel", live: "https://github.com/alnrfLO/visual-novel", photos: [], enTravaux: true },
  { id: "proj14", titre: "SAE 401", tech: "HTML/CSS/PHP", type: "scolaire", github: "https://github.com/alnrfLO/SAE401", live: "https://github.com/alnrfLO/SAE401", photos: [img("sae401/accueil.webp"), img("sae401/actualites.webp")] },
  { id: "proj15", titre: "Mathdle", tech: "React", type: "perso", github: "https://github.com/alnrfLO/mathdle", live: "https://mathdlee.vercel.app", photos: [img("mathdle/partie.webp"), img("mathdle/menu.webp")] },
  { id: "proj16", titre: "Codex du Voyageur (Dashboard gaming)", tech: "JS/HTML/CSS", type: "perso", github: "https://github.com/alnrfLO/alnrflo-dashboard", live: "https://github.com/alnrfLO/alnrflo-dashboard", photos: [img("dashboard/accueil.webp"), img("dashboard/league-of-legends.webp"), img("dashboard/genshin.webp")] },
  { id: "proj17", titre: "MCU Watchlist", tech: "React", type: "perso", github: "https://github.com/alnrfLO/mcu-watchlist", live: "https://mcu-watchlist-nu.vercel.app", photos: [img("mcu-watchlist/accueil.webp"), img("mcu-watchlist/calendrier.webp"), img("mcu-watchlist/stats.webp")] },
  { id: "proj18", titre: "Chaos (mod Minecraft)", tech: "Java", type: "perso", github: "https://github.com/alnrfLO/chaos_mode", live: "https://github.com/alnrfLO/chaos_mode", photos: [img("chaos/portail.webp"), img("chaos/dimension.webp"), img("chaos/campfire.webp"), img("chaos/campfire-interface.webp"), img("chaos/onglet-creatif.webp"), img("chaos/epee.webp")] },
]

// Couleur de chaque langage : classes du badge et teinte (hex) de son dossier
const couleurs = {
  "Python": { badge: "bg-blue-500/20 text-blue-300 border-blue-500/30", teinte: "#3b82f6" },
  "HTML/CSS/PHP": { badge: "bg-orange-500/20 text-orange-300 border-orange-500/30", teinte: "#f97316" },
  "JS/HTML/CSS": { badge: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30", teinte: "#eab308" },
  "React": { badge: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30", teinte: "#06b6d4" },
  "Java": { badge: "bg-red-500/20 text-red-300 border-red-500/30", teinte: "#ef4444" },
  "Ren'Py": { badge: "bg-violet-500/20 text-violet-300 border-violet-500/30", teinte: "#8b5cf6" },
}
const couleurParDefaut = { badge: "bg-gray-500/20 text-gray-300 border-gray-500/30", teinte: "#6b7280" }
const couleurDe = (tech) => couleurs[tech] ?? couleurParDefaut

// Un dossier par langage, tiré des données : un nouveau projet tombe tout seul
// dans le bon dossier, et un langage absent de cet ordre s'ajoute à la fin.
const ordreDossiers = ["Python", "React", "JS/HTML/CSS", "HTML/CSS/PHP", "Java", "Ren'Py"]
const rang = (tech) => {
  const i = ordreDossiers.indexOf(tech)
  return i === -1 ? ordreDossiers.length : i
}
const dossiers = [...new Set(projects.map(p => p.tech))].sort((a, b) => rang(a) - rang(b))
const nomDossier = (tech) => tech.split('/').join(' / ')

const couleursType = {
  perso: "text-pink-400 bg-pink-400/10",
  scolaire: "text-green-400 bg-green-400/10",
}

const focusClasses = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"

// « 1 projet », « 4 projets »… selon les règles de pluriel de la langue
function compterProjets(n, langue, t) {
  const forme = new Intl.PluralRules(langue).select(n)
  return `${n} ${t.projetsCompteur[forme] ?? t.projetsCompteur.other}`
}

function IconeDossier({ className = '' }) {
  return (
    <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.38a1.5 1.5 0 0 1 1.06.44L11.5 7h8A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" />
      <path d="M3 10h18" />
    </svg>
  )
}

function BoutonFermer({ ref, onClick }) {
  const { t } = useLanguage()
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={t.fermer}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-gray-300 transition-colors hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-white ${focusClasses}`}
    >
      <svg aria-hidden="true" focusable="false" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
    </button>
  )
}

const boutonPhoto = "absolute top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#0a1628]/75 text-white hover:bg-[#0a1628] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 transition-colors"

function Galerie({ project }) {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)
  const total = project.photos.length
  const precedente = () => setIndex(i => (i === 0 ? total - 1 : i - 1))
  const suivante = () => setIndex(i => (i === total - 1 ? 0 : i + 1))

  return (
    <div className="mb-8">
      <div className="relative overflow-hidden rounded-xl border border-cyan-400/20 bg-white">
        <img
          src={project.photos[index]}
          alt={`${project.titre}, ${t.captureEcran} ${index + 1}/${total}`}
          width="1920"
          height="1080"
          className="block aspect-video w-full object-contain"
        />
        {total > 1 && (
          <>
            <span aria-hidden="true" className="absolute bottom-2 right-2 rounded-full bg-[#0a1628]/75 px-2 py-1 text-xs text-white">{index + 1}/{total}</span>
            <button onClick={precedente} aria-label={t.photoPrecedente} className={`${boutonPhoto} left-2`}>
              <span aria-hidden="true" className="text-xl leading-none">‹</span>
            </button>
            <button onClick={suivante} aria-label={t.photoSuivante} className={`${boutonPhoto} right-2`}>
              <span aria-hidden="true" className="text-xl leading-none">›</span>
            </button>
          </>
        )}
      </div>
      {total > 1 && (
        <div className="mt-3 flex justify-center gap-2">
          {project.photos.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`${t.voirPhoto} ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${i === index ? 'w-5 bg-cyan-400' : 'w-2 bg-white/30 hover:bg-white/50'}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function Modal({ project, onClose, returnFocusRef }) {
  const { t } = useLanguage()
  const overlayRef = useRef(null)
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const titleId = `modal-title-${project.id}`
  const couleurTech = couleurDe(project.tech).badge
  const aUnSite = project.live && project.live !== project.github

  useModale({ overlayRef, dialogRef, initialFocusRef: closeButtonRef, onClose, returnFocusRef })

  return createPortal(
    <motion.div
      ref={overlayRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
        className="relative flex w-full max-w-3xl max-h-[92dvh] flex-col overflow-hidden rounded-t-2xl border border-b-0 border-cyan-400/20 bg-[#0a1628] bg-[image:radial-gradient(ellipse_at_top,rgba(34,211,238,0.12),transparent_60%)] shadow-[0_0_80px_-20px_rgba(34,211,238,0.45)] sm:max-h-[88dvh] sm:rounded-2xl sm:border-b [@media(max-height:500px)]:overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-400/70 to-transparent" />

        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-5 sm:px-8 sm:pt-8">
          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className={`text-xs px-2 py-1 rounded-full ${couleursType[project.type]}`}>
                {project.type === 'perso' ? t.perso : t.scolaire}
              </span>
              {project.enTravaux && (
                <span className="text-xs px-2 py-1 rounded-full border border-cyan-400/60 bg-cyan-400/20 text-cyan-300 uppercase tracking-wider font-semibold">
                  {t.enTravaux}
                </span>
              )}
            </div>
            <h3 id={titleId} className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl">{project.titre}</h3>
          </div>
          <BoutonFermer ref={closeButtonRef} onClick={onClose} />
        </div>

        <div className="overflow-y-auto px-6 pb-6 sm:px-8 sm:pb-8 [@media(max-height:500px)]:shrink-0 [@media(max-height:500px)]:overflow-visible">
          {project.photos.length > 0 ? (
            <Galerie project={project} />
          ) : (
            <div className="relative mb-8 flex min-h-56 flex-col overflow-hidden rounded-xl border border-amber-400/40 bg-black/30 sm:min-h-72">
              <div aria-hidden="true" className="h-3 shrink-0 bg-[repeating-linear-gradient(-45deg,#fbbf24_0_14px,#0a1628_14px_28px)]" />
              <div className="flex flex-1 flex-col items-center justify-center gap-2 px-6 py-4 text-center">
                <span aria-hidden="true" className="text-4xl">🚧</span>
                <p className="font-display text-lg font-bold uppercase tracking-widest text-amber-300">{t.videosTitre}</p>
                <p className="max-w-md text-sm leading-relaxed text-gray-300">{t.videosTexte}</p>
              </div>
              <div aria-hidden="true" className="h-3 shrink-0 bg-[repeating-linear-gradient(-45deg,#fbbf24_0_14px,#0a1628_14px_28px)]" />
            </div>
          )}

          <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-cyan-400">{t.labelProjet}</h4>
              <p className="leading-relaxed text-gray-300">
                {t[project.id + 'desc'] || t.descAVenir}
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-cyan-400">{t.labelTechnos}</h4>
              <ul className="flex flex-wrap gap-2">
                {project.tech.split('/').map(techno => (
                  <li key={techno} className={`text-xs px-3 py-1.5 rounded-full border ${couleurTech}`}>{techno}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-white/10 bg-black/20 px-6 py-4 sm:flex-row sm:justify-end sm:px-8">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className={`flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 transition-all ${
              aUnSite
                ? 'border border-white/15 text-white hover:border-cyan-400/60 hover:bg-cyan-400/10'
                : 'bg-cyan-400 font-semibold text-[#04080f] hover:bg-cyan-300'
            }`}
          >
            <svg aria-hidden="true" focusable="false" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.084-.729.084-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.81 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.930 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.230 3.285-1.230.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.920.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
            {t.voirCode}<span className="sr-only"> {t.nouvelleFenetre}</span>
          </a>
          {aUnSite && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#04080f] hover:bg-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 transition-all"
            >
              {t.voirProjet}
              <svg aria-hidden="true" focusable="false" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg>
              <span className="sr-only"> {t.nouvelleFenetre}</span>
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body
  )
}

const ecranMockup = { width: '153.23%', height: '133%', left: '-26.74%', top: '-12.07%' }

function Capture({ project, className = '', fallback }) {
  const photo = project.photos[0]
  return (
    <span className={`relative block aspect-[1253/812] overflow-hidden bg-[#0a1628] ${className}`}>
      {photo ? (
        <img
          src={photo}
          alt=""
          width="1920"
          height="1080"
          loading="lazy"
          decoding="async"
          draggable="false"
          className="absolute max-w-none select-none"
          style={ecranMockup}
        />
      ) : fallback}
    </span>
  )
}

function variablesDossier(tech) {
  const { teinte } = couleurDe(tech)
  return {
    '--teinte': teinte,
    '--dossier-icone': `color-mix(in srgb, ${teinte} 70%, white)`,
    '--dossier-onglet': `color-mix(in srgb, ${teinte} 55%, #0f2430)`,
    '--dossier-dos': `color-mix(in srgb, ${teinte} 5%, #0b1a22)`,
    '--dossier-rabat': `color-mix(in srgb, ${teinte} 7%, #112630)`,
    '--dossier-lisere': `color-mix(in srgb, ${teinte} 60%, transparent)`,
    '--dossier-halo': `color-mix(in srgb, ${teinte} 45%, transparent)`,
  }
}

const feuillesDe = (projets) => projets.slice(0, 3)

const ressort = { type: 'spring', stiffness: 260, damping: 26 }
const transitionPartagee = { layout: { type: 'spring', stiffness: 210, damping: 28 } }

const poseFeuilles = [
  { repos: { x: '-32%', y: 12, rotate: -7 }, survol: { x: '-50%', y: -22, rotate: -12 } },
  { repos: { x: '0%', y: 4, rotate: 1 }, survol: { x: '0%', y: -40, rotate: 0 } },
  { repos: { x: '32%', y: 16, rotate: 7 }, survol: { x: '50%', y: -18, rotate: 12 } },
]

function FeuillePlaceholder({ project }) {
  return (
    <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_50%_30%,var(--dossier-halo),transparent_70%)] px-3 text-center">
      <IconeDossier className="h-8 w-8 text-(--dossier-icone)" />
      <span className="font-display text-xs font-bold text-white/85">{project.titre}</span>
    </span>
  )
}

function Dossier({ tech, projets, onOpen, index, ouvert }) {
  const { t, langue } = useLanguage()
  const vide = projets.length === 0
  const feuilles = feuillesDe(projets)
  const etat = vide ? 'repos' : undefined

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
    >
      <motion.button
        type="button"
        onClick={onOpen}
        disabled={vide}
        aria-haspopup="dialog"
        initial="repos"
        animate={etat ?? 'repos'}
        whileHover={vide ? undefined : 'survol'}
        whileFocus={vide ? undefined : 'survol'}
        whileTap={vide ? undefined : { scale: 0.985 }}
        style={{ ...variablesDossier(tech), perspective: 1100 }}
        className={`group relative block h-64 w-full rounded-2xl text-left disabled:cursor-not-allowed disabled:opacity-40 ${focusClasses}`}
      >
        <motion.span
          aria-hidden="true"
          variants={{ repos: { opacity: 0 }, survol: { opacity: 1 } }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute inset-x-6 -bottom-2 top-10 rounded-3xl bg-(--dossier-halo) blur-2xl"
        />

        <svg aria-hidden="true" focusable="false" className="absolute top-0 left-0 h-[26px] w-[150px]" viewBox="0 0 150 26" preserveAspectRatio="none">
          <path d="M0 26V10Q0 0 12 0H96Q104 0 109 6L118 20Q122 26 131 26Z" fill="var(--dossier-onglet)" />
        </svg>

        <span aria-hidden="true" className="absolute inset-x-0 top-[25px] bottom-0 rounded-2xl rounded-tl-none border border-white/[0.07] bg-(--dossier-dos) shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]" />

        <span aria-hidden="true" className="absolute inset-x-0 top-[38px] bottom-14 isolate z-0 flex justify-center">
          {!ouvert && feuilles.map((p, i) => {
            const pose = poseFeuilles[feuilles.length === 1 ? 1 : feuilles.length === 2 ? [0, 2][i] : i]
            return (
              <motion.span
                key={p.id}
                layoutId={`feuille-${p.id}`}
                variants={{ repos: pose.repos, survol: pose.survol }}
                transition={{ ...ressort, ...transitionPartagee }}
                className="absolute top-0 w-[54%] overflow-hidden rounded-lg shadow-[0_10px_30px_-8px_rgba(0,0,0,0.7)] ring-1 ring-white/15"
                style={{ zIndex: i === 1 ? 3 : 2 }}
              >
                <Capture project={p} fallback={<FeuillePlaceholder project={p} />} />
              </motion.span>
            )
          })}
        </span>

        <motion.span
          variants={{ repos: { rotateX: 0, y: 0 }, survol: { rotateX: -16, y: 4 } }}
          transition={ressort}
          style={{ transformOrigin: '50% 100%' }}
          className="absolute inset-x-0 bottom-0 z-10 flex h-[58%] flex-col justify-end overflow-hidden rounded-2xl border border-white/10 bg-(--dossier-rabat)/95 p-5 shadow-[0_-12px_30px_-12px_rgba(0,0,0,0.6)] backdrop-blur-md"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-(--dossier-lisere) to-transparent" />
          <span aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-white/[0.06] to-transparent" />

          <span className="relative flex items-center gap-4">
            <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-(--dossier-lisere) bg-white/[0.04]">
              <IconeDossier className="h-6 w-6 text-(--dossier-icone)" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-display text-xl font-bold text-white">{nomDossier(tech)}</span>
              <span className="block text-sm text-gray-300">{compterProjets(projets.length, langue, t)}</span>
            </span>
            <motion.span
              aria-hidden="true"
              variants={{ repos: { opacity: 0, x: -8 }, survol: { opacity: 1, x: 0 } }}
              transition={{ duration: 0.25 }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-(--teinte) text-[#04080f]"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </motion.span>
          </span>
        </motion.span>
      </motion.button>
    </motion.li>
  )
}

const bandeTravaux = "h-2 shrink-0 bg-[repeating-linear-gradient(-45deg,#fbbf24_0_10px,#0a1628_10px_20px)]"

function CarteProjet({ project, onOpen, index, depuisFeuille }) {
  const { t } = useLanguage()
  const delai = 0.12 + index * 0.06
  const apparition = depuisFeuille
    ? {}
    : { initial: { opacity: 0, y: 24, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 12, transition: { duration: 0.15 } }, transition: { delay: delai, ...ressort } }

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      {...apparition}
      className={`group relative flex h-full w-full flex-col rounded-2xl text-left transition-transform duration-300 hover:-translate-y-1 ${focusClasses}`}
    >
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.12 } }}
        transition={{ delay: depuisFeuille ? 0.25 : 0 }}
        className="absolute inset-0 rounded-2xl border border-white/10 bg-white/[0.03] transition-colors group-hover:border-cyan-400/60 group-hover:bg-white/[0.05]"
      />
      <motion.span
        layoutId={depuisFeuille ? `feuille-${project.id}` : undefined}
        transition={transitionPartagee}
        className="relative z-10 block overflow-hidden rounded-t-2xl"
      >
        <Capture
          project={project}
          className="transition-transform duration-500 group-hover:scale-[1.04]"
          fallback={
            <span aria-hidden="true" className="absolute inset-0 flex flex-col">
              <span className={bandeTravaux} />
              <span className="flex flex-1 items-center justify-center text-4xl">🚧</span>
              <span className={bandeTravaux} />
            </span>
          }
        />
        {project.enTravaux && (
          <span className="absolute top-3 left-3 rounded-full border border-cyan-400/60 bg-[#0a1628] px-2.5 py-1 text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
            {t.enTravaux}
          </span>
        )}
      </motion.span>

      <motion.span
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
        transition={{ delay: depuisFeuille ? 0.28 : 0 }}
        className="relative flex flex-1 flex-col gap-3 p-4"
      >
        <span className="font-display leading-snug font-bold text-white">{project.titre}</span>
        <span className="mt-auto flex flex-wrap gap-2">
          <span className={`rounded-full border px-2.5 py-1 text-xs ${couleurDe(project.tech).badge}`}>{nomDossier(project.tech)}</span>
          <span className={`rounded-full px-2.5 py-1 text-xs ${couleursType[project.type]}`}>
            {project.type === 'perso' ? t.perso : t.scolaire}
          </span>
        </span>
        <span className="sr-only">{t.voirDetails}</span>
      </motion.span>
    </motion.button>
  )
}

function ModaleDossier({ tech, projets, onClose, onOpenProject, returnFocusRef }) {
  const { t, langue } = useLanguage()
  const overlayRef = useRef(null)
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const titreId = 'modale-dossier-titre'
  const idsFeuilles = feuillesDe(projets).map(p => p.id)

  useModale({ overlayRef, dialogRef, initialFocusRef: closeButtonRef, onClose, returnFocusRef })

  return createPortal(
    <div ref={overlayRef} className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.1 } }}
        className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titreId}
        style={variablesDossier(tech)}
        className="relative flex max-h-[92dvh] w-full max-w-[1380px] flex-col"
      >
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.22, delay: 0.08 } }}
          transition={ressort}
          className="absolute inset-0 rounded-[20px] border border-cyan-400/25 bg-[#0A1628] bg-[image:radial-gradient(ellipse_at_top_left,var(--dossier-halo),transparent_55%)] shadow-[0_0_80px_-20px_rgba(34,211,238,0.35)]"
        />

        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.12 } }}
          transition={{ delay: 0.08 }}
          className="relative flex items-center gap-4 p-5 sm:p-8 sm:pb-6"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-(--dossier-lisere) bg-white/[0.04]">
            <IconeDossier className="h-7 w-7 text-(--dossier-icone)" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id={titreId} className="font-display text-2xl leading-tight font-bold text-white sm:text-3xl">{nomDossier(tech)}</h2>
            <p className="text-sm text-gray-300">{compterProjets(projets.length, langue, t)}</p>
          </div>
          <BoutonFermer ref={closeButtonRef} onClick={onClose} />
        </motion.div>

        <div className="relative overflow-y-auto px-5 pt-1 pb-5 sm:px-8 sm:pb-8">
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {projets.map((p, i) => (
              <li key={p.id}>
                <CarteProjet project={p} index={i} depuisFeuille={idsFeuilles.includes(p.id)} onOpen={(e) => onOpenProject(p, e)} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>,
    document.body
  )
}

function Projects() {
  const { t, langue } = useLanguage()
  const [filtre, setFiltre] = useState("tous")
  const [dossierOuvert, setDossierOuvert] = useState(null)
  const [selected, setSelected] = useState(null)
  const dossierTriggerRef = useRef(null)
  const projetTriggerRef = useRef(null)

  const visibles = projects.filter(p => filtre === "tous" || p.type === filtre)
  const projetsDe = (tech) => visibles.filter(p => p.tech === tech)

  const ouvrirDossier = (tech, e) => {
    dossierTriggerRef.current = e.currentTarget
    setDossierOuvert(tech)
  }
  const fermerDossier = useCallback(() => setDossierOuvert(null), [])

  const ouvrirProjet = useCallback((p, e) => {
    projetTriggerRef.current = e.currentTarget
    setSelected(p)
  }, [])
  const fermerProjet = useCallback(() => setSelected(null), [])

  return (
    <MotionConfig reducedMotion="user">
    <section id="Projects" className="mx-auto w-full max-w-[1440px] scroll-mt-(--hauteur-header) px-6 py-16 text-white lg:px-12">
      <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-white"
        >
          {t.projetsTitle}
        </motion.h2>

        {/* Filtre statut : il agit sur le contenu et les compteurs des dossiers */}
        <div className="flex flex-wrap gap-3" role="group" aria-label={t.filtrerParStatutLabel}>
          {[
            { key: "tous", label: t.tous },
            { key: "scolaire", label: t.scolaire },
            { key: "perso", label: t.perso },
          ].map(f => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFiltre(f.key)}
              aria-pressed={filtre === f.key}
              className={`rounded-full border px-5 py-2 transition-colors ${focusClasses} ${
                filtre === f.key
                  ? 'border-cyan-400 bg-cyan-400 font-semibold text-[#04080f]'
                  : 'border-cyan-400/40 text-white hover:bg-cyan-400/10'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{compterProjets(visibles.length, langue, t)}</p>

      {/* Dossiers par langage */}
      <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {dossiers.map((tech, i) => (
          <Dossier key={tech} tech={tech} projets={projetsDe(tech)} index={i} ouvert={dossierOuvert === tech} onOpen={(e) => ouvrirDossier(tech, e)} />
        ))}
      </ul>

      <AnimatePresence>
        {dossierOuvert && (
          <ModaleDossier
            key={dossierOuvert}
            tech={dossierOuvert}
            projets={projetsDe(dossierOuvert)}
            onClose={fermerDossier}
            onOpenProject={ouvrirProjet}
            returnFocusRef={dossierTriggerRef}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selected && <Modal key={selected.id} project={selected} onClose={fermerProjet} returnFocusRef={projetTriggerRef} />}
      </AnimatePresence>
    </section>
    </MotionConfig>
  )
}

export default Projects
