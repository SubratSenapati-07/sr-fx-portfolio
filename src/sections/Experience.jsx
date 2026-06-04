import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { SectionHeading } from '../components/ui'

const processSteps = [
  {
    number: '01',
    title:  'Discovery & Brief',
    body:   'Deep-diving into your vision, brand voice, reference material, and audience to build a creative foundation that informs every edit decision.',
    accent: '#ff8c3c',
    tags:   ['Strategy', 'Research', 'Mood Board'],
  },
  {
    number: '02',
    title:  'Script & Storyboard',
    body:   'Mapping the narrative arc — structuring the story flow, pacing rhythm, and visual tone before a single clip is touched.',
    accent: '#e8c96a',
    tags:   ['Narrative', 'Timing', 'Shot List'],
  },
  {
    number: '03',
    title:  'Rough Cut',
    body:   'Assembling the raw story — finding the emotion in the footage, building the backbone of the edit with precise timing and energy.',
    accent: '#a78bfa',
    tags:   ['Assembly', 'Pacing', 'Structure'],
  },
  {
    number: '04',
    title:  'Motion & Effects',
    body:   'Layering motion graphics, kinetic text, transitions, and visual effects — adding the cinematic language that elevates the piece.',
    accent: '#ff8c3c',
    tags:   ['After Effects', 'Compositing', 'VFX'],
  },
  {
    number: '05',
    title:  'Color & Sound',
    body:   'Color grading to set the emotional palette, sound design to deepen immersion — turning good footage into a cinematic experience.',
    accent: '#e8c96a',
    tags:   ['Color Grade', 'LUTs', 'Audio Mix'],
  },
  {
    number: '06',
    title:  'Delivery & Export',
    body:   'Master files, platform-optimized exports, and revision rounds — ensuring your project is pixel-perfect across every screen.',
    accent: '#a78bfa',
    tags:   ['Mastering', 'Export', 'Delivery'],
  },
]

function ProcessStep({ step, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })
  const isEven = index % 2 === 1

  return (
    <div ref={ref} className="relative flex gap-8 md:gap-12">
      {/* Timeline column */}
      <div className="flex flex-col items-center flex-shrink-0">
        {/* Node */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{
            duration: 0.5,
            delay: index * 0.12,
            type: 'spring',
            stiffness: 300,
            damping: 18,
          }}
          className="relative z-10"
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-[11px] font-bold"
            style={{
              background: `linear-gradient(135deg, ${step.accent}22 0%, ${step.accent}08 100%)`,
              border: `1px solid ${step.accent}35`,
              color: step.accent,
              boxShadow: `0 0 24px ${step.accent}20`,
            }}
          >
            {step.number}
          </div>
        </motion.div>

        {/* Track */}
        {index < processSteps.length - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{
              duration: 0.9,
              delay: index * 0.12 + 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="timeline-track flex-grow mt-2 origin-top"
            style={{ width: '1px' }}
          />
        )}
      </div>

      {/* Content card */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: 8 }}
        animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{
          duration: 0.75,
          delay: index * 0.12 + 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="glass-card flex-grow mb-6 group"
        style={{ padding: '1.5rem 1.75rem' }}
      >
        <div className="flex items-start justify-between mb-3">
          <h3
            className="font-heading text-lg font-semibold text-white/85"
            style={{ letterSpacing: '-0.01em' }}
          >
            {step.title}
          </h3>
        </div>
        <p
          className="font-body text-sm leading-relaxed mb-4"
          style={{ color: 'var(--text-secondary)' }}
        >
          {step.body}
        </p>
        <div className="flex flex-wrap gap-2">
          {step.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] px-2.5 py-1 rounded-md tracking-wide"
              style={{
                background: `${step.accent}09`,
                border: `1px solid ${step.accent}22`,
                color: `${step.accent}b0`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default function Process() {
  return (
    <section id="process" className="relative z-10" style={{ padding: 'var(--section-pad) 0' }}>
      <div className="container-cinema">
        <SectionHeading
          label="Process"
          title="From Concept to Cut"
          subtitle="A refined creative workflow built over years of working across every scale of production — always focused on storytelling first."
        />

        <div className="max-w-2xl mx-auto">
          {processSteps.map((step, i) => (
            <ProcessStep key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>

      <div className="section-divider mt-24 md:mt-28" />
    </section>
  )
}
