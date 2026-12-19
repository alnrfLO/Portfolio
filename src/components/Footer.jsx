import { Link } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { useLanguage } from '../context/useLanguage'
import { useHalloween } from '../hooks/useHalloween'

const Cimetiere = lazy(() => import('./halloween/Cimetiere'))

function Footer() {
  const { t } = useLanguage()
  const halloween = useHalloween()
  const lienClasses = "underline hover:text-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 rounded"

  return (
    <footer className={halloween ? 'relative isolate pt-[200px] text-sm text-gray-300 sm:pt-[290px]' : 'border-t border-cyan-400/10 text-sm text-gray-300'}>
      {halloween && (
        <Suspense fallback={null}>
          <Cimetiere />
        </Suspense>
      )}
      {halloween && (
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-[#03070d] lg:hidden" />
      )}
      <p className="mx-auto max-w-[1440px] px-6 pt-8 pb-28 text-center lg:px-12 lg:pb-8">
        © {new Date().getFullYear()} Rafael Antunes Oliveira ·{' '}
        <Link to="/accessibilite" className={lienClasses}>{t.accessibiliteTitle}</Link>
        {' · '}
        <Link to="/mentions-legales" className={lienClasses}>{t.mentionsLegales}</Link>
      </p>
    </footer>
  )
}

export default Footer
