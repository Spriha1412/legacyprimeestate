import { motion, useReducedMotion } from 'framer-motion'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/layout/Footer.tsx'
import { Header } from './components/layout/Header.tsx'
import { ScrollManager } from './components/layout/ScrollManager.tsx'
import { ContactBanner } from './components/sections/ContactBanner.tsx'
import { categories } from './data/site.ts'
import { AboutPage } from './pages/AboutPage.tsx'
import { ContactPage } from './pages/ContactPage.tsx'
import { DeveloperNetworkPage } from './pages/DeveloperNetworkPage.tsx'
import { HomePage } from './pages/HomePage.tsx'
import { MissionPage } from './pages/MissionPage.tsx'
import { NotFoundPage } from './pages/NotFoundPage.tsx'
import { PrivacyPage } from './pages/PrivacyPage.tsx'
import { PropertiesPage } from './pages/PropertiesPage.tsx'
import { PropertyCategoryPage } from './pages/PropertyCategoryPage.tsx'
import { PropertyDetailPage } from './pages/PropertyDetailPage.tsx'
import { TermsPage } from './pages/TermsPage.tsx'

function AnimatedRoutes() {
  const location = useLocation()
  const reduce = useReducedMotion()

  return (
    <motion.div
      key={`${location.pathname}${location.search}${location.hash}`}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/mission-vision" element={<MissionPage />} />
        <Route path="/properties" element={<PropertiesPage />} />
        {categories.map((category) => (
          <Route key={category.id} path={category.path} element={<PropertyCategoryPage category={category.id} />} />
        ))}
        <Route path="/properties/:category/:slug" element={<PropertyDetailPage />} />
        <Route path="/developer-network" element={<DeveloperNetworkPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </motion.div>
  )
}

function PageShell() {
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main" className="flex-1">
        <AnimatedRoutes />
        {pathname === '/contact' ? null : <ContactBanner />}
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <PageShell />
    </BrowserRouter>
  )
}
