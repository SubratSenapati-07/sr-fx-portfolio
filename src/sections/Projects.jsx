import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { SectionHeading } from '../components/ui'
import { Play, X, Volume2, VolumeX, Maximize2 } from 'lucide-react'

import reel1 from '../assets/videos/reel_1.mp4'
import reel2 from '../assets/videos/reel_2.mp4'
import reel3 from '../assets/videos/reel_3.mp4'

const categories = [
  {
    id: 'fast-motion',
    label: '01 — Fast-Paced Motion',
    title: 'High-Energy Motion Graphics',
    description:
      'Kinetic, punchy sequences built for maximum impact — branded reels, promos, and social content that hit hard and linger long.',
    accent: '#ff8c3c',
    accentDim: 'rgba(255,140,60,0.08)',
    gradient: 'linear-gradient(135deg, rgba(255,100,20,0.15) 0%, rgba(255,60,10,0.05) 60%, transparent 100%)',
    video: reel1,
  },
  {
    id: 'clean-motion',
    label: '02 — Clean Minimal',
    title: 'Clean Minimal Motion',
    description:
      'Refined, elegant sequences with purpose-driven restraint — luxury brand storytelling, product showcases, and cinematic brand films.',
    accent: '#e8c96a',
    accentDim: 'rgba(232,201,106,0.08)',
    gradient: 'linear-gradient(135deg, rgba(232,201,106,0.12) 0%, rgba(200,160,60,0.05) 60%, transparent 100%)',
    video: reel2,
  },
  {
    id: 'typography',
    label: '03 — Typography & B-Roll',
    title: 'Typography & B-Roll Editing',
    description:
      'The art of the cut — kinetic text composition, rhythm-based editing, and cinematic B-roll sequences that breathe life into stories.',
    accent: '#a78bfa',
    accentDim: 'rgba(167,139,250,0.08)',
    gradient: 'linear-gradient(135deg, rgba(140,80,240,0.12) 0%, rgba(100,60,200,0.05) 60%, transparent 100%)',
    video: reel3,
  },
]

/* ─── Full-screen Modal Player ─── */
function VideoModal({ cat, onClose }) {
  const videoRef = useRef(null)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const vid = videoRef.current
    if (vid) {
      vid.muted = false
      vid.play().catch(() => {
        vid.muted = true
        vid.play()
      })
    }
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [onClose])

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setMuted(videoRef.current.muted)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(24px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.88, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-5xl mx-4"
        style={{
          borderRadius: '20px',
          overflow: 'hidden',
          border: `1px solid ${cat.accent}25`,
          boxShadow: `0 0 80px ${cat.accent}18, 0 40px 100px rgba(0,0,0,0.8)`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div
          className="flex items-center justify-between px-5 py-3"
          style={{ background: 'rgba(8,8,16,0.9)', borderBottom: `1px solid ${cat.accent}18` }}
        >
          <div className="flex items-center gap-3">
            <span
              className="font-mono text-[10px] tracking-[0.18em] uppercase"
              style={{ color: cat.accent, opacity: 0.8 }}
            >
              {cat.label}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              onClick={toggleMute}
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {muted
                ? <VolumeX size={14} style={{ color: 'rgba(255,255,255,0.5)' }} />
                : <Volume2 size={14} style={{ color: 'rgba(255,255,255,0.5)' }} />
              }
            </motion.button>
            <motion.button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
              whileHover={{ scale: 1.1, background: 'rgba(255,80,60,0.15)' }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={14} style={{ color: 'rgba(255,255,255,0.5)' }} />
            </motion.button>
          </div>
        </div>

        {/* Video */}
        <div className="relative" style={{ background: '#000', aspectRatio: '16/9' }}>
          <video
            ref={videoRef}
            src={cat.video}
            controls
            playsInline
            className="w-full h-full object-contain"
            style={{ display: 'block' }}
          />
        </div>

        {/* Footer bar */}
        <div
          className="px-5 py-3"
          style={{ background: 'rgba(8,8,16,0.9)', borderTop: `1px solid ${cat.accent}12` }}
        >
          <h3 className="font-heading text-sm font-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>
            {cat.title}
          </h3>
          <p className="font-body text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            {cat.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ─── Video Preview Card ─── */
function CategoryCard({ cat, index, onOpenModal }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.12 })
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)
  const [videoReady, setVideoReady] = useState(false)

  // Autoplay muted on hover
  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    if (isHovered) {
      vid.currentTime = 0
      vid.play().catch(() => {})
    } else {
      vid.pause()
      vid.currentTime = 0
    }
  }, [isHovered])

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    cardRef.current.style.setProperty('--mx', `${x}%`)
    cardRef.current.style.setProperty('--my', `${y}%`)
  }, [])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.18, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        ref={cardRef}
        className="portfolio-card group"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ y: -6, scale: 1.008 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        style={{ cursor: 'pointer' }}
        onClick={() => onOpenModal(cat)}
      >
        {/* Video preview area */}
        <div
          className="relative overflow-hidden"
          style={{
            aspectRatio: '9/16',
            borderRadius: '15px 15px 0 0',
            background: cat.gradient,
          }}
        >
          {/* Muted preview video */}
          <video
            ref={videoRef}
            src={cat.video}
            muted
            playsInline
            loop
            preload="metadata"
            onLoadedData={() => setVideoReady(true)}
            className="absolute inset-0 w-full h-full"
            style={{
              objectFit: 'cover',
              objectPosition: 'center center',
              opacity: isHovered && videoReady ? 1 : 0,
              transition: 'opacity 0.6s ease',
            }}
          />

          {/* Gradient background visible when video not playing */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ opacity: isHovered && videoReady ? 0 : 1, transition: 'opacity 0.6s ease' }}
          >
            {/* Orbit rings */}
            <motion.div
              className="absolute rounded-full"
              style={{ width: '280px', height: '280px', border: `1px solid ${cat.accent}15` }}
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute rounded-full"
              style={{ width: '200px', height: '200px', border: `1px solid ${cat.accent}22` }}
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute rounded-full"
              style={{
                width: '120px', height: '120px',
                border: `1px solid ${cat.accent}35`,
                background: `radial-gradient(circle, ${cat.accent}08 0%, transparent 70%)`,
              }}
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          {/* Cinematic overlay on video */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(to bottom, transparent 40%, rgba(8,8,16,0.7) 100%)',
              opacity: isHovered && videoReady ? 1 : 0,
              transition: 'opacity 0.5s ease',
            }}
          />

          {/* Play button — center */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-10"
            animate={{ opacity: isHovered ? 0 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="play-btn"
              whileHover={{ scale: 1.15 }}
              style={{ borderColor: `${cat.accent}30`, background: `${cat.accent}0a` }}
            >
              <Play size={22} style={{ color: cat.accent, marginLeft: '3px' }} />
            </motion.div>
          </motion.div>

          {/* Hover: fullscreen hint */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-10"
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="flex items-center gap-2 px-4 py-2 rounded-full"
              style={{
                background: 'rgba(0,0,0,0.5)',
                backdropFilter: 'blur(12px)',
                border: `1px solid ${cat.accent}30`,
              }}
            >
              <Maximize2 size={13} style={{ color: cat.accent }} />
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase" style={{ color: cat.accent }}>
                Watch Full
              </span>
            </div>
          </motion.div>

          {/* Label overlay */}
          <div className="absolute top-4 left-4 z-10">
            <span
              className="category-badge"
              style={{
                borderColor: `${cat.accent}25`,
                background: `${cat.accent}08`,
                color: cat.accent,
              }}
            >
              {cat.label}
            </span>
          </div>

          {/* Bottom fade */}
          <div
            className="absolute bottom-0 left-0 right-0 h-24"
            style={{ background: 'linear-gradient(to top, rgba(12,12,24,0.9), transparent)' }}
          />
        </div>

        {/* Card content */}
        <div style={{ padding: '1.5rem 1.75rem 1.75rem' }}>
          <h3
            className="font-heading text-xl mb-2 text-white/90"
            style={{ fontWeight: 500 }}
          >
            {cat.title}
          </h3>
          <p
            className="font-body text-sm leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {cat.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Work() {
  const containerRef = useRef(null)
  const [activeModal, setActiveModal] = useState(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [40, -40])

  const openModal = useCallback((cat) => setActiveModal(cat), [])
  const closeModal = useCallback(() => setActiveModal(null), [])

  return (
    <>
      <section id="work" ref={containerRef} className="relative z-10" style={{ padding: 'var(--section-pad) 0' }}>
        <div className="container-cinema">
          <SectionHeading
            label="Selected Work"
            title="Creative Directions"
            subtitle="Three distinct visual languages — each crafted with obsessive attention to rhythm, timing, and emotional resonance."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {categories.map((cat, i) => (
              <CategoryCard
                key={cat.id}
                cat={cat}
                index={i}
                onOpenModal={openModal}
              />
            ))}
          </div>
        </div>

        <div className="section-divider mt-24 md:mt-28" />
      </section>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {activeModal && (
          <VideoModal cat={activeModal} onClose={closeModal} />
        )}
      </AnimatePresence>
    </>
  )
}
