import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { SectionHeading } from '../components/ui'
import { gsap } from 'gsap'
import profileImg from '../assets/images/profile.png.png'
import iconPremiere  from '../assets/icons/premiere-pro.png'
import iconAE        from '../assets/icons/after-effects.png'
import iconDavinci   from '../assets/icons/davinci-resolve.png'
import iconAudacity  from '../assets/icons/audacity.png'

const stats = [
  { value: '2+',   label: 'Years Experience',   sub: 'In film & motion' },
  { value: '100+', label: 'Projects Completed', sub: 'Edits & motion work' },
  { value: '35+',  label: 'Happy Clients',      sub: 'Brands & creators' },
]

const tools = [
  { name: 'Premiere Pro',    icon: iconPremiere, category: 'Editing'  },
  { name: 'After Effects',   icon: iconAE,       category: 'Motion'   },
  { name: 'DaVinci Resolve', icon: iconDavinci,  category: 'Color'    },
  { name: 'Audacity',        icon: iconAudacity, category: 'Audio'    },
]

function CounterStat({ stat, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  const numRef = useRef(null)

  useEffect(() => {
    if (!inView || !numRef.current) return
    const rawNum = parseFloat(stat.value.replace(/[^0-9.]/g, ''))
    const suffix = stat.value.replace(/[0-9.]/g, '')
    gsap.fromTo(
      numRef.current,
      { innerText: '0' },
      {
        innerText: rawNum,
        duration: 1.8,
        delay: index * 0.15,
        ease: 'power3.out',
        snap: { innerText: rawNum < 10 ? 0.5 : 1 },
        onUpdate() {
          const val = parseFloat(this.targets()[0].innerText)
          numRef.current.innerText = (rawNum < 10 ? val.toFixed(1) : Math.round(val)) + suffix
        },
      }
    )
  }, [inView, stat.value, index])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="text-center"
    >
      <div
        ref={numRef}
        className="stat-number mb-1"
      >
        {stat.value}
      </div>
      <div
        className="font-heading text-sm font-medium mb-0.5"
        style={{ color: 'rgba(255,255,255,0.65)' }}
      >
        {stat.label}
      </div>
      <div
        className="font-mono text-[10px] tracking-wide"
        style={{ color: 'var(--text-faint)' }}
      >
        {stat.sub}
      </div>
    </motion.div>
  )
}

function ToolBadge({ tool, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85, y: 12 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.34, 1.56, 0.64, 1] }}
      whileHover={{
        y: -5,
        scale: 1.06,
        transition: { type: 'spring', stiffness: 400, damping: 18 },
      }}
      className="glass-card p-4 flex flex-col items-center gap-2 cursor-default"
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden"
        style={{
          background: 'rgba(255,140,60,0.07)',
          border: '1px solid rgba(255,140,60,0.12)',
        }}
      >
        <img
          src={tool.icon}
          alt={tool.name}
          style={{ width: '26px', height: '26px', objectFit: 'contain', display: 'block' }}
        />
      </div>
      <span className="font-heading text-xs font-medium text-white/60">{tool.name}</span>
      <span className="font-mono text-[9px]" style={{ color: 'var(--text-faint)' }}>{tool.category}</span>
    </motion.div>
  )
}

export default function About() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })
  const portraitY = useTransform(scrollYProgress, [0, 1], [20, -20])

  return (
    <section id="about" ref={containerRef} className="relative z-10" style={{ padding: 'var(--section-pad) 0' }}>
      <div className="container-cinema">
        <SectionHeading
          label="About"
          title="The Editor's Eye"
          subtitle="Passionate about motion, storytelling, and the art of the cut — every frame is a creative decision."
        />

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-8 mb-20">
          {stats.map((stat, i) => (
            <CounterStat key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* Story block */}
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 mb-20">

          {/* Visual portrait block */}
          <motion.div
            className="lg:col-span-2 flex justify-center lg:justify-start"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="relative"
              style={{ y: portraitY }}
            >
              {/* Outer glow ring */}
              <div
                className="absolute -inset-3 rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, rgba(255,140,60,0.18) 0%, transparent 70%)',
                  filter: 'blur(16px)',
                }}
              />
              {/* Portrait frame */}
              <motion.div
                className="relative overflow-hidden rounded-full"
                style={{
                  width: '260px',
                  height: '260px',
                  border: '2px solid rgba(255,140,60,0.28)',
                  boxShadow: '0 0 40px rgba(255,140,60,0.18), 0 0 80px rgba(255,140,60,0.08), inset 0 1px 0 rgba(255,255,255,0.06)',
                }}
                whileHover={{
                  scale: 1.04,
                  boxShadow: '0 0 60px rgba(255,140,60,0.3), 0 0 120px rgba(255,140,60,0.12), inset 0 1px 0 rgba(255,255,255,0.08)',
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                animate={{ y: [0, -8, 0] }}
              >
                <img
                  src={profileImg}
                  alt="Subrat — Video Editor & Motion Designer"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: 'center top' }}
                />
                {/* Cinematic overlay */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to bottom, transparent 55%, rgba(8,8,16,0.55) 100%)',
                  }}
                />
              </motion.div>

              {/* Floating detail */}
              <motion.div
                className="absolute -bottom-4 -right-8 glass-card"
                style={{ padding: '0.75rem 1rem' }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <div className="font-mono text-[9px] tracking-wide mb-1" style={{ color: 'var(--text-faint)' }}>
                  Signature Style
                </div>
                <div className="font-body text-xs font-medium text-white/70">
                  Kinetic cuts · Amber grading
                </div>
              </motion.div>

              {/* Decorative glow */}
              <div
                className="absolute -top-6 -left-6 w-28 h-28 rounded-full pointer-events-none"
                style={{ background: 'rgba(255,140,60,0.08)', filter: 'blur(24px)' }}
              />
            </motion.div>
          </motion.div>

          {/* Bio text */}
          <motion.div
            className="lg:col-span-3 flex flex-col justify-center"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3
              className="font-display text-3xl md:text-4xl mb-6"
              style={{
                fontWeight: 300,
                fontStyle: 'italic',
                lineHeight: 1.1,
              }}
            >
              <span style={{ color: 'rgba(255,255,255,0.85)' }}>
                Hi, I'm{' '}
              </span>
              <span
                style={{
                  background: 'linear-gradient(135deg, #ffb060 0%, #ff8c3c 60%, #e8c96a 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Subrat.
              </span>
            </h3>

            <div className="space-y-4 font-body text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <p>
                I'm a Video Editor and Motion Designer with 2+ years of hands-on experience crafting
                visual stories. My work spans social media content, brand reels, motion graphics, and
                cinematic edits — always driven by a love for timing, rhythm, and visual impact.
              </p>
              <p>
                From punchy fast-cut edits to clean minimal sequences, I bring a filmmaker's mindset to
                every project. Every cut, every transition, every motion graphic is a deliberate creative
                choice — designed to make the audience feel something.
              </p>
            </div>

            {/* Highlight pills */}
            <div className="flex flex-wrap gap-2.5 mt-7">
              {['Color Grading', 'Sound Design', 'Motion Graphics', 'Kinetic Typography', 'Reel Editing', 'Visual Storytelling'].map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-[10px] tracking-wide px-3.5 py-1.5 rounded-full"
                  style={{
                    background: 'rgba(255,140,60,0.06)',
                    border: '1px solid rgba(255,140,60,0.14)',
                    color: 'rgba(255,180,100,0.65)',
                    letterSpacing: '0.04em',
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tools Grid */}
        <div className="mb-4">
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-heading text-base font-medium mb-6 flex items-center gap-3"
            style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.05em' }}
          >
            <div className="w-4 h-px" style={{ background: 'rgba(255,140,60,0.5)' }} />
            Creative Toolkit
          </motion.h3>
          <div className="grid grid-cols-4 gap-3">
            {tools.map((tool, i) => (
              <ToolBadge key={tool.name} tool={tool} index={i} />
            ))}
          </div>
        </div>
      </div>

      <div className="section-divider mt-24 md:mt-28" />
    </section>
  )
}
