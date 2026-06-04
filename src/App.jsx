import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import LoadingScreen    from './components/LoadingScreen'
import Navbar           from './components/Navbar'
import CursorGlow       from './components/CursorGlow'
import AmbientBackground from './components/AmbientBackground'
import Hero             from './sections/Hero'
import About            from './sections/About'
import Skills           from './sections/Skills'
import Projects         from './sections/Projects'
import Experience       from './sections/Experience'
import Contact          from './sections/Contact'
import Footer           from './components/Footer'
import { useLenis }     from './hooks/useLenis'

export default function App() {
  const [isLoading,    setIsLoading]    = useState(true)
  const [loadProgress, setLoadProgress] = useState(0)

  useLenis(!isLoading)

  useEffect(() => {
    const duration = 2600
    const interval = 28
    const steps    = duration / interval
    let step = 0

    const timer = setInterval(() => {
      step++
      // Cinematic cubic-ease for progress
      const t        = step / steps
      const progress = Math.min(100, Math.round(100 * (1 - Math.pow(1 - t, 3))))
      setLoadProgress(progress)

      if (step >= steps) {
        clearInterval(timer)
        setTimeout(() => setIsLoading(false), 450)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loader" progress={loadProgress} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          {/* Global overlays */}
          <div className="noise-overlay" />
          <CursorGlow />
          <AmbientBackground />

          {/* Navigation */}
          <Navbar />

          {/* Page content */}
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
          </main>

          <Footer />
        </>
      )}
    </>
  )
}
