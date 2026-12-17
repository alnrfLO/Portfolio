import { Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { useLanguage } from './context/useLanguage'
import NavBar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AccessibilitePage from './pages/AccessibilitePage'
import MentionsLegalesPage from './pages/MentionsLegalesPage'
import Guirlande from './components/noel/Guirlande'
import Neige from './components/noel/Neige'
import { useNoel } from './hooks/useNoel'
import { useHalloween } from './hooks/useHalloween'
import GuirlandeHalloween from './components/halloween/GuirlandeHalloween'

function App() {
  const { t } = useLanguage()
  const noel = useNoel()
  const halloween = useHalloween()
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-[#04080f] focus:font-semibold"
      >
        {t.skipToContent}
      </a>
      <div
        className="isolate min-h-screen pt-(--hauteur-header) text-white"
        style={{
          background: 'linear-gradient(135deg, #10222A 0%, #234755 50%, #070C13 100%)',
          '--hauteur-header': noel || halloween ? '84px' : '62px',
        }}
      >
        <div className="fixed inset-x-0 top-0 z-50">
          <NavBar />
          {noel && <Guirlande />}
          {halloween && <GuirlandeHalloween />}
        </div>
        {noel && <Neige />}

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/accessibilite" element={<AccessibilitePage />} />
          <Route path="/mentions-legales" element={<MentionsLegalesPage />} />
        </Routes>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
