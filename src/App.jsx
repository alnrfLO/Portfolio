import { Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { useLanguage } from './context/useLanguage'
import NavBar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AccessibilitePage from './pages/AccessibilitePage'
import MentionsLegalesPage from './pages/MentionsLegalesPage'

function App() {
  const { t } = useLanguage()
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-[#04080f] focus:font-semibold"
      >
        {t.skipToContent}
      </a>
      <div className="min-h-screen text-white pt-[62px]" style={{ background: 'linear-gradient(160deg, #0b0f19 0%, #101a2c 50%, #0b0f19 100%)' }}>
        <div className="fixed inset-x-0 top-0 z-50">
          <NavBar />
        </div>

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
