import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { SectionHeading } from '../components/ui'
import { Film, Zap, Eye } from 'lucide-react'

// This section replaces Skills — motion philosophy / creative approach cards
const pillars = [
  {
    icon:        Film,
    title:       'Cinematic First',
    body:        "Every project starts with a filmmaker's question: what do we want the audience to *feel*? Technique serves story — always.",
    accent:      '#ff8c3c',
    gradient:    'linear-gradient(135deg, rgba(255,140,60,0.12) 0%, rgba(255,80,20,0.04) 100%)',
    decoration:  '24fps',
  },
  {
    icon:        Zap,
    title:       'Rhythm & Energy',
    body:        'The cut is musical. Edits land on beats, breaths, and emotional peaks — creating a subconscious sense of inevitability in the viewer.',
    accent:      '#e8c96a',
    gradient:    'linear-gradient(135deg, rgba(232,201,106,0.10) 0%, rgba(200,160,60,0.04) 100%)',
    decoration:  'BPM',
  },
  {
    icon:        Eye,
    title:       'Visual Precision',
    body:        "Color is emotion. Motion is meaning. Every gradient, every keyframe, every grade is a deliberate choice that tells part of the story.",
    accent:      '#a78bfa',
    gradient:    'linear-gradient(135deg, rgba(167,139,250,0.10) 0%, rgba(120,80,220,0.04) 100%)',
    decoration:  'RAW',
  },
]

function PillarCard({ pillar, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      className="glass-card relative overflow-hidden group"
      style={{ padding: '2rem' }}
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: pillar.gradient }}
      />

      {/* Decorative text */}
      <div
        className="absolute top-4 right-4 font-mono text-[10px] tracking-[0.2em] font-bold"
        style={{ color: `${pillar.accent}30` }}
      >
        {pillar.decoration}
      </div>

      <div className="relative z-10">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
          style={{
            background: `${pillar.accent}12`,
            border: `1px solid ${pillar.accent}22`,
          }}
        >
          <pillar.icon size={22} style={{ color: pillar.accent }} />
        </div>

        {/* Title */}
        <h3
          className="font-heading text-lg font-semibold mb-3"
          style={{ color: 'rgba(255,255,255,0.88)', letterSpacing: '-0.01em' }}
        >
          {pillar.title}
        </h3>

        {/* Body */}
        <p
          className="font-body text-sm leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {pillar.body}
        </p>
      </div>
    </motion.div>
  )
}

// Film strip visual element
function FilmStrip() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card overflow-hidden"
      style={{ padding: '1.5rem 2rem' }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading text-base font-medium" style={{ color: 'rgba(255,255,255,0.65)' }}>
          Software Proficiency
        </h3>
        <span className="font-mono text-[10px] tracking-wide" style={{ color: 'var(--text-faint)' }}>
          Expert Level
        </span>
      </div>

      <div className="space-y-4">
        {[
          { name: 'Adobe Premiere Pro', level: 90, color: '#ff8c3c' },
          { name: 'After Effects',      level: 85, color: '#e8c96a' },
          { name: 'DaVinci Resolve',    level: 80, color: '#a78bfa' },
          { name: 'Audacity',           level: 75, color: '#ff8c3c' },
        ].map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
            className="group"
          >
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-body text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                {item.name}
              </span>
              <span className="font-mono text-[10px]" style={{ color: 'var(--text-faint)' }}>
                {item.level}%
              </span>
            </div>
            <div
              className="h-[3px] rounded-full overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.05)' }}
            >
              <motion.div
                className="h-full rounded-full origin-left"
                style={{
                  background: `linear-gradient(90deg, ${item.color}80, ${item.color})`,
                  boxShadow: `0 0 10px ${item.color}40`,
                }}
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: item.level / 100 } : {}}
                transition={{
                  duration: 1.3,
                  delay: i * 0.09 + 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative z-10" style={{ padding: 'var(--section-pad) 0' }}>
      <div className="container-cinema">
        <SectionHeading
          label="Philosophy"
          title="How I Think About Motion"
          subtitle="Three guiding principles that define every project — from a 15-second social cut to a 30-minute documentary."
        />

        <div className="grid md:grid-cols-3 gap-5 md:gap-6 mb-12">
          {pillars.map((pillar, i) => (
            <PillarCard key={pillar.title} pillar={pillar} index={i} />
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          <FilmStrip />
        </div>
      </div>

      <div className="section-divider mt-24 md:mt-28" />
    </section>
  )
}
