import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/* ═══════ Section Heading ═══════ */
export function SectionHeading({ label, title, subtitle, align = 'center' }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  const alignClass = align === 'left' ? 'text-left' : 'text-center mx-auto'

  return (
    <div ref={ref} className={`mb-16 md:mb-20 ${alignClass}`} style={{ maxWidth: align === 'center' ? '640px' : undefined }}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`cinema-label mb-5 ${align === 'center' ? 'justify-center' : ''}`}
      >
        {label}
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-cinema"
        style={{
          fontSize: 'clamp(2.4rem, 5vw, 4.5rem)',
          fontWeight: 300,
          fontStyle: 'italic',
          lineHeight: 1.05,
          marginBottom: subtitle ? '1rem' : 0,
        }}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="font-body text-base md:text-lg leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}

/* ═══════ Glass Card ═══════ */
export function GlassCard({ children, className = '', delay = 0, ...props }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-card p-6 md:p-8 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/* ═══════ Magnetic Button ═══════ */
export function MagneticButton({ children, className = '', onClick, strength = 0.25 }) {
  const handleMouseMove = (e) => {
    const btn  = e.currentTarget
    const rect = btn.getBoundingClientRect()
    const x    = (e.clientX - rect.left - rect.width  / 2) * strength
    const y    = (e.clientY - rect.top  - rect.height / 2) * strength
    btn.style.transform = `translate(${x}px, ${y}px)`
  }

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'translate(0px, 0px)'
  }

  return (
    <button
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`magnetic-wrap ${className}`}
      style={{ transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)' }}
    >
      {children}
    </button>
  )
}

/* ═══════ Cinematic Tilt Card ═══════ */
export function TiltCard({ children, className = '', delay = 0 }) {
  const { ref: inViewRef, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const handleMouseMove = (e) => {
    const card  = e.currentTarget
    const rect  = card.getBoundingClientRect()
    const x     = e.clientX - rect.left
    const y     = e.clientY - rect.top
    const cx    = rect.width  / 2
    const cy    = rect.height / 2
    const rotX  = ((y - cy) / cy) * -5
    const rotY  = ((x - cx) / cx) * 5
    card.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.018, 1.018, 1.018)`
    card.style.boxShadow = `0 20px 60px rgba(0,0,0,0.5), 0 0 60px rgba(255,140,60,0.06)`
  }

  const handleMouseLeave = (e) => {
    const card  = e.currentTarget
    card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    card.style.boxShadow = ''
  }

  return (
    <motion.div
      ref={inViewRef}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-card p-6 md:p-8 transition-all duration-300 ease-out ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </motion.div>
  )
}

/* ═══════ Floating Particles ═══════ */
export function FloatingParticles({ count = 24, color = 'rgba(255,140,60,0.25)' }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x:        Math.random() * 100,
    y:        Math.random() * 100,
    size:     Math.random() * 2.5 + 0.5,
    duration: Math.random() * 18 + 10,
    delay:    Math.random() * 6,
    opacity:  Math.random() * 0.35 + 0.05,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left:    `${p.x}%`,
            top:     `${p.y}%`,
            width:   p.size,
            height:  p.size,
            opacity: p.opacity,
            background: color,
          }}
          animate={{
            y:       [0, -60, 0],
            x:       [0, 18, -12, 0],
            opacity: [p.opacity, p.opacity * 2.5, p.opacity],
          }}
          transition={{
            duration:   p.duration,
            repeat:     Infinity,
            ease:       'easeInOut',
            delay:      p.delay,
          }}
        />
      ))}
    </div>
  )
}
