import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { SectionHeading } from '../components/ui'
import { Send, Mail, User, MessageSquare, CheckCircle, Loader2, Instagram, Youtube, Twitter } from 'lucide-react'
import profileImg from '../assets/images/profile.png.png'

const socialLinks = [
  { icon: Instagram, label: 'Instagram', handle: '@subrat.aep',   href: 'https://www.instagram.com/subrat.aep' },
  { icon: Youtube,   label: 'YouTube',   handle: '/SR-Fx',        href: 'https://youtube.com'  },
  { icon: Twitter,   label: 'Twitter',   handle: '@srfx_edits',   href: 'https://twitter.com'  },
]

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', project: '', message: '' })
  const [status,       setStatus]       = useState('idle')
  const [focusedField, setFocusedField] = useState(null)

  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    await new Promise((res) => setTimeout(res, 2200))
    setStatus('sent')
    setTimeout(() => {
      setStatus('idle')
      setFormState({ name: '', email: '', project: '', message: '' })
    }, 3500)
  }

  const handleChange = (e) =>
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const inputFields = [
    { name: 'name',    label: 'Your Name',     type: 'text',  icon: User, placeholder: 'Your Name' },
    { name: 'email',   label: 'Email Address', type: 'email', icon: Mail, placeholder: 'you@example.com' },
  ]

  const projectTypes = [
    'Brand Reel', 'Social Content', 'Motion Graphics', 'Music Video',
    'Documentary', 'Typography Edit', 'Other',
  ]

  return (
    <section id="contact" className="relative z-10" style={{ padding: 'var(--section-pad) 0' }}>
      <div className="container-cinema">
        <SectionHeading
          label="Contact"
          title="Let's Make Something Unforgettable"
          subtitle="Have a project in mind? I'd love to hear about it — let's create something great together."
        />

        <div ref={ref} className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">

          {/* Left — Info */}
          <motion.div
            className="lg:col-span-2 flex flex-col gap-7"
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Profile Card */}
            <div
              className="glass-card"
              style={{ padding: '1.75rem' }}
            >
              <div className="flex items-center gap-4 mb-4">
                {/* Profile image */}
                <div
                  className="relative flex-shrink-0"
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '50%',
                    border: '2px solid rgba(255,140,60,0.35)',
                    boxShadow: '0 0 20px rgba(255,140,60,0.2)',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={profileImg}
                    alt="Subrat"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                  />
                </div>
                <div>
                  <div className="font-heading text-sm font-semibold text-white/80">Subrat</div>
                  <div className="font-mono text-[10px] tracking-wide" style={{ color: 'var(--text-faint)' }}>
                    Video Editor &amp; Motion Designer
                  </div>
                </div>
              </div>
              <p
                className="font-display text-xl"
                style={{
                  fontStyle: 'italic',
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.75)',
                  lineHeight: 1.4,
                }}
              >
                "Every great story deserves to be told beautifully."
              </p>
            </div>

            {/* Email */}
            <div className="space-y-1">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase mb-2" style={{ color: 'var(--text-faint)' }}>Direct Contact</div>
              <a
                href="mailto:subratsenapati777@gmail.com"
                className="flex items-center gap-2.5 font-body text-sm transition-colors duration-300 group"
                style={{ color: 'rgba(255,255,255,0.5)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#ff9a42')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
              >
                <Mail size={14} style={{ color: '#ff8c3c' }} />
                subratsenapati777@gmail.com
              </a>
            </div>

            {/* Response time */}
            <div
              className="glass-card"
              style={{ padding: '1rem 1.25rem' }}
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-emerald-400" style={{ boxShadow: '0 0 6px rgba(52,211,153,0.6)' }} />
                <span className="font-mono text-[10px] tracking-wide text-white/40">TYPICALLY RESPONDS IN</span>
              </div>
              <span className="font-heading text-base font-medium text-white/70">Under 24 hours</span>
            </div>

            {/* Social links */}
            <div className="space-y-3">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: 'var(--text-faint)' }}>Follow the Work</div>
              {socialLinks.map(({ icon: Icon, label, handle, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255,140,60,0.1)'
                      e.currentTarget.style.borderColor = 'rgba(255,140,60,0.25)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                    }}
                  >
                    <Icon size={15} style={{ color: 'rgba(255,255,255,0.45)' }} />
                  </div>
                  <div>
                    <div className="font-heading text-xs font-medium text-white/55">{label}</div>
                    <div className="font-mono text-[10px]" style={{ color: 'var(--text-faint)' }}>{handle}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="glass-card relative overflow-hidden"
              style={{ padding: '2.5rem' }}
            >
              {/* Decorative corner glow */}
              <div
                className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none"
                style={{ background: 'rgba(255,140,60,0.05)', filter: 'blur(40px)' }}
              />

              <AnimatePresence mode="wait">
                {status === 'sent' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    className="flex flex-col items-center justify-center py-16 gap-5 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 16, delay: 0.15 }}
                    >
                      <CheckCircle size={52} style={{ color: '#34d399' }} />
                    </motion.div>
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-white/90 mb-2">
                        Message Received!
                      </h3>
                      <p className="font-body text-sm" style={{ color: 'var(--text-secondary)' }}>
                        I'll review your project details and get back to you within 24 hours.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Name + Email */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      {inputFields.map((field, i) => (
                        <motion.div
                          key={field.name}
                          initial={{ opacity: 0, y: 12 }}
                          animate={inView ? { opacity: 1, y: 0 } : {}}
                          transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                        >
                          <label
                            className="block font-mono text-[10px] tracking-[0.18em] uppercase mb-2"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {field.label}
                          </label>
                          <div className="relative">
                            <field.icon
                              size={14}
                              className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300"
                              style={{ color: focusedField === field.name ? '#ff8c3c' : 'var(--text-faint)' }}
                            />
                            <input
                              type={field.type}
                              name={field.name}
                              value={formState[field.name]}
                              onChange={handleChange}
                              onFocus={() => setFocusedField(field.name)}
                              onBlur={() => setFocusedField(null)}
                              placeholder={field.placeholder}
                              required
                              className="cinema-input w-full py-3.5 pl-11 pr-4 text-sm"
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Project type */}
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.36 }}
                    >
                      <label
                        className="block font-mono text-[10px] tracking-[0.18em] uppercase mb-2"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Project Type
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {projectTypes.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setFormState((p) => ({ ...p, project: type }))}
                            className="font-mono text-[10px] px-3.5 py-1.5 rounded-full tracking-wide transition-all duration-300"
                            style={{
                              background: formState.project === type ? 'rgba(255,140,60,0.14)' : 'rgba(255,255,255,0.03)',
                              border: formState.project === type ? '1px solid rgba(255,140,60,0.35)' : '1px solid rgba(255,255,255,0.07)',
                              color: formState.project === type ? '#ff9a42' : 'rgba(255,255,255,0.35)',
                            }}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </motion.div>

                    {/* Message */}
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.44 }}
                    >
                      <label
                        className="block font-mono text-[10px] tracking-[0.18em] uppercase mb-2"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Tell Me About Your Project
                      </label>
                      <div className="relative">
                        <MessageSquare
                          size={14}
                          className="absolute left-4 top-4 transition-colors duration-300"
                          style={{ color: focusedField === 'message' ? '#ff8c3c' : 'var(--text-faint)' }}
                        />
                        <textarea
                          name="message"
                          value={formState.message}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('message')}
                          onBlur={() => setFocusedField(null)}
                          placeholder="Tell me about your vision — timeline, style references, goals..."
                          required
                          rows={4}
                          className="cinema-input w-full py-3.5 pl-11 pr-4 text-sm resize-none"
                        />
                      </div>
                    </motion.div>

                    {/* Submit */}
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.52 }}
                    >
                      <motion.button
                        type="submit"
                        disabled={status === 'sending'}
                        className="btn-cinema w-full py-4 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        whileHover={status !== 'sending' ? { scale: 1.02 } : {}}
                        whileTap={status !== 'sending' ? { scale: 0.98 } : {}}
                      >
                        <span className="flex items-center justify-center gap-2.5 relative z-10">
                          {status === 'sending' ? (
                            <>
                              <Loader2 size={16} className="animate-spin" />
                              Sending...
                            </>
                          ) : (
                            <>
                              Send Message
                              <Send size={15} />
                            </>
                          )}
                        </span>
                      </motion.button>
                    </motion.div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
