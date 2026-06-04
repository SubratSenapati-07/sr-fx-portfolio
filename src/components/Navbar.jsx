import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Work',    href: '#work' },
  { label: 'About',   href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isScrolled,    setIsScrolled]    = useState(false)
  const [isMobileOpen,  setIsMobileOpen]  = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Active section tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id)
        })
      },
      { threshold: 0.4 }
    )
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (href) => {
    setIsMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{ paddingTop: isScrolled ? '0.75rem' : '1.25rem', transition: 'padding 0.5s ease' }}
      >
        <div className="container-cinema">
          <div
            className={`flex items-center justify-between rounded-2xl px-6 py-3.5 transition-all duration-700 ${
              isScrolled
                ? 'glass-panel border border-white/[0.055]'
                : ''
            }`}
          >
            {/* Logo */}
            <motion.a
              href="#"
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.02 }}
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              {/* Film frame icon */}
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div
                  className="absolute inset-0 rounded-lg"
                  style={{
                    background: 'linear-gradient(135deg, #ff8c3c 0%, #e8c96a 100%)',
                    opacity: 0.9,
                  }}
                />
                {/* Film holes */}
                <div className="absolute inset-0 flex flex-col justify-between py-1 px-0.5">
                  <div className="flex justify-between">
                    <div className="w-1 h-1 rounded-sm bg-cinema-void/60" />
                    <div className="w-1 h-1 rounded-sm bg-cinema-void/60" />
                  </div>
                  <div className="flex justify-between">
                    <div className="w-1 h-1 rounded-sm bg-cinema-void/60" />
                    <div className="w-1 h-1 rounded-sm bg-cinema-void/60" />
                  </div>
                </div>
                <div className="relative w-2 h-2.5 rounded-sm bg-cinema-void/70" />
              </div>
              <span
                className="font-display text-xl tracking-tight"
                style={{
                  background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.75) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontWeight: 400,
                  fontStyle: 'italic',
                }}
              >
                SR-Fx
              </span>
            </motion.a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const sectionId = link.href.slice(1)
                const isActive  = activeSection === sectionId
                return (
                  <motion.button
                    key={link.label}
                    onClick={() => scrollTo(link.href)}
                    className="relative px-4 py-2 text-sm font-heading font-medium transition-colors duration-300 rounded-xl"
                    style={{
                      color: isActive ? '#ff9a42' : 'rgba(255,255,255,0.45)',
                      letterSpacing: '0.04em',
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                        style={{ background: '#ff8c3c' }}
                      />
                    )}
                  </motion.button>
                )
              })}
            </div>

            {/* CTA + Mobile */}
            <div className="flex items-center gap-3">
              <motion.button
                onClick={() => scrollTo('#contact')}
                className="hidden md:flex btn-cinema !py-2.5 !px-5 !text-xs"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Hire Me
              </motion.button>

              <motion.button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl transition-all"
                style={{ color: 'rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                whileTap={{ scale: 0.9 }}
              >
                {isMobileOpen ? <X size={18} /> : <Menu size={18} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="absolute right-0 top-0 h-full w-72 flex flex-col gap-2 pt-24 p-8"
              style={{
                background: 'rgba(12,12,24,0.95)',
                backdropFilter: 'blur(40px)',
                borderLeft: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.06 }}
                  onClick={() => scrollTo(link.href)}
                  className="text-left py-3 px-4 rounded-xl transition-all font-heading text-base"
                  style={{
                    color: 'rgba(255,255,255,0.55)',
                    letterSpacing: '0.04em',
                  }}
                  whileHover={{ x: 4, color: '#ff9a42' }}
                >
                  {link.label}
                </motion.button>
              ))}
              <div className="mt-auto pb-8">
                <button
                  onClick={() => scrollTo('#contact')}
                  className="btn-cinema w-full"
                >
                  Hire Me
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
