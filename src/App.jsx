import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Leadership from './components/Leadership'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Achievements from './components/Achievements'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import { useTheme } from './hooks/useTheme'
import { useActiveSection } from './hooks/useActiveSection'

const sectionIds = ['home', 'about', 'experience', 'leadership', 'projects', 'skills', 'achievements', 'contact']

function LoadingScreen() {
  return <div className="loading-screen" aria-label="Loading portfolio"><span className="loading-logo">GJ<span>.</span></span><span className="loading-line" /></div>
}

function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">404 · Page not found</span>
      <h1>This page took a wrong turn.</h1>
      <p>The portfolio is still here. Head back home and explore.</p>
      <a className="button button-primary" href="/">Back home <span aria-hidden="true">↗</span></a>
    </main>
  )
}

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const activeSection = useActiveSection(sectionIds)
  const [loading, setLoading] = useState(true)
  const isPortfolioPath = window.location.pathname === '/' || window.location.pathname === '/index.html'

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 350)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const clearFragment = () => {
      window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname}${window.location.search}`,
      )
    }

    const initialHash = window.location.hash.slice(1)
    if (initialHash) {
      const target = document.getElementById(initialHash)
      clearFragment()
      if (target) window.requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth' }))
    }

    const handleInternalLink = (event) => {
      if (!(event.target instanceof Element)) return
      const link = event.target.closest('a[href^="#"]')
      if (!link) return

      const target = document.getElementById(link.getAttribute('href').slice(1))
      if (!target) return

      event.preventDefault()
      clearFragment()
      target.scrollIntoView({ behavior: 'smooth' })
    }

    document.addEventListener('click', handleInternalLink)
    return () => document.removeEventListener('click', handleInternalLink)
  }, [])

  if (!isPortfolioPath) return <NotFound />

  return (
    <MotionConfig reducedMotion="user">
      {loading && <LoadingScreen />}
      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Leadership />
        <Projects />
        <Skills />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}
