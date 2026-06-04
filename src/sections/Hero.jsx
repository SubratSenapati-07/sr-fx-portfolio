import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { FloatingParticles } from '../components/ui'

const roles = [
  'Video Editor',
  'Motion Designer',
  'Visual Storyteller',
  'Creative Director',
]

function AnimatedRole() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length)
    }, 3200)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="h-[1.1em] overflow-hidden relative inline-block">
      {roles.map((role, i) => (
        <motion.span
          key={role}
          className="absolute inset-0 whitespace-nowrap"
          style={{
            background: 'linear-gradient(135deg, #ffb060 0%, #ff8c3c 50%, #e8c96a 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
          initial={{ y: '110%', opacity: 0 }}
          animate={{
            y: i === index ? '0%' : i === (index - 1 + roles.length) % roles.length ? '-110%' : '110%',
            opacity: i === index ? 1 : 0,
          }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {role}
        </motion.span>
      ))}
    </div>
  )
}

// Mouse-reactive light orb
function MouseLight({ mouseX, mouseY }) {
  const x = useSpring(mouseX, { stiffness: 40, damping: 20 })
  const y = useSpring(mouseY, { stiffness: 40, damping: 20 })

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        x, y,
        width: '900px',
        height: '900px',
        borderRadius: '50%',
        marginLeft: '-450px',
        marginTop: '-450px',
        background: 'radial-gradient(circle, rgba(255,120,30,0.07) 0%, rgba(255,140,60,0.03) 35%, transparent 65%)',
        filter: 'blur(30px)',
      }}
    />
  )
}

// Floating glass panel
function GlassPanel({ children, className, delay, style }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-card absolute hidden lg:block ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  )
}

export default function Hero() {
  const containerRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  const scrollToWork = () =>
    document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })
  const scrollToContact = () =>
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ paddingTop: '6rem', paddingBottom: '4rem' }}
    >
      <FloatingParticles count={30} color="rgba(255,140,60,0.2)" />
      <MouseLight mouseX={mouseX} mouseY={mouseY} />

      {/* Floating glass panels — left */}
      <GlassPanel
        className="top-[22%] left-[6%] w-44"
        style={{ padding: '1rem 1.25rem' }}
        delay={1.3}
      >
        <div className="flex items-center gap-2 mb-2.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ boxShadow: '0 0 6px rgba(52,211,153,0.6)' }} />
          <span className="font-mono text-[10px] tracking-[0.15em] text-white/40">AVAILABLE</span>
        </div>
        <div className="font-heading text-sm text-white/70 font-medium">Open to Projects</div>
        <div className="font-mono text-[9px] text-white/30 mt-1 tracking-wide">Worldwide · Remote</div>
      </GlassPanel>

      <GlassPanel
        className="top-[30%] right-[5%] w-52"
        style={{ padding: '1rem 1.25rem' }}
        delay={1.5}
      >
        <div className="font-mono text-[9px] text-white/30 mb-2 tracking-[0.15em] uppercase">Current Focus</div>
        <div className="font-body text-sm text-white/65 leading-snug">
          Crafting emotion through motion — one frame at a time.
        </div>
      </GlassPanel>

      <GlassPanel
        className="bottom-[25%] left-[10%] w-44"
        style={{ padding: '0.875rem 1.125rem' }}
        delay={1.7}
      >
        <div className="flex items-center gap-2.5 mb-1">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(255,140,60,0.12)', border: '1px solid rgba(255,140,60,0.18)' }}
          >
            <span style={{ color: '#ff8c3c', fontSize: '1rem' }}>🎬</span>
          </div>
          <div>
            <div className="font-heading text-xs text-white/65 font-medium">2+ Years</div>
            <div className="font-mono text-[9px] text-white/30">Film &amp; Motion</div>
          </div>
        </div>
      </GlassPanel>

      <GlassPanel
        className="bottom-[30%] right-[8%] w-48"
        style={{ padding: '0.875rem 1.125rem' }}
        delay={1.9}
      >
        <div className="font-mono text-[9px] text-white/30 mb-2 tracking-[0.1em] uppercase">Expertise</div>
        <div className="flex flex-wrap gap-1.5">
          {['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Audacity'].map((t) => (
            <span
              key={t}
              className="text-[9px] px-2 py-0.5 rounded-md font-mono"
              style={{
                background: 'rgba(255,140,60,0.07)',
                color: 'rgba(255,160,80,0.65)',
                border: '1px solid rgba(255,140,60,0.12)',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </GlassPanel>

      {/* Main Content */}
      <div className="relative z-10 container-cinema text-center" style={{ maxWidth: '900px' }}>

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-3 mb-10"
        >
          <div className="flex items-center gap-2 px-5 py-2.5 rounded-full"
            style={{
              background: 'rgba(255,140,60,0.06)',
              border: '1px solid rgba(255,140,60,0.15)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: '#ff8c3c', boxShadow: '0 0 8px rgba(255,140,60,0.7)', animation: 'preloaderPulse 2s ease-in-out infinite' }}
            />
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase" style={{ color: 'rgba(255,180,100,0.65)' }}>
              Available for hire · 2026
            </span>
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(3.2rem, 10vw, 9.5rem)',
              fontWeight: 300,
              fontStyle: 'italic',
              lineHeight: 0.95,
              letterSpacing: '-0.015em',
            }}
          >
            <span
              style={{
                display: 'block',
                background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.75) 50%, rgba(240,230,215,0.6) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '0.05em',
              }}
            >
              Frames that
            </span>
            <AnimatedRole />
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-body text-base md:text-xl leading-relaxed mx-auto mb-12"
          style={{ color: 'var(--text-secondary)', maxWidth: '540px' }}
        >
          Turning raw footage into cinematic narratives — blending rhythm,
          light, and motion into unforgettable visual experiences.
        </motion.p>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            onClick={scrollToWork}
            className="btn-cinema text-sm"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="relative z-10">View Showreel</span>
          </motion.button>
          <motion.button
            onClick={scrollToContact}
            className="btn-ghost text-sm"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Start a Project
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="font-mono text-[9px] tracking-[0.3em] uppercase"
          style={{ color: 'var(--text-faint)' }}
        >
          Scroll
        </span>
        <div
          className="scroll-indicator w-px h-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(255,140,60,0.4), transparent)',
          }}
        />
      </motion.div>

      {/* Bottom glow line */}
      <div className="absolute bottom-0 left-0 right-0 glow-line" />
    </section>
  )
}
