import { motion } from 'framer-motion'
import { Instagram, Youtube, Twitter, ArrowUpRight } from 'lucide-react'

const footerLinks = [
  { label: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/subrat.aep' },
  { label: 'YouTube',   icon: Youtube,   href: 'https://youtube.com'  },
  { label: 'Twitter',   icon: Twitter,   href: 'https://twitter.com'  },
]

const navLinks = [
  { label: 'Work',    href: '#work'    },
  { label: 'About',  href: '#about'   },
  { label: 'Process',href: '#process' },
  { label: 'Contact',href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative z-10"
      style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
    >
      {/* Top glow line */}
      <div className="glow-line" />

      <div className="container-cinema py-16 md:py-20">
        {/* Main footer grid */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">

          {/* Brand column */}
          <div className="space-y-4">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div
                  className="absolute inset-0 rounded-lg"
                  style={{ background: 'linear-gradient(135deg, #ff8c3c, #e8c96a)', opacity: 0.85 }}
                />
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
                className="font-display text-xl"
                style={{
                  background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.65) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontWeight: 300,
                  fontStyle: 'italic',
                }}
              >
               SR-Fx
              </span>
            </div>
            <p
              className="font-body text-sm leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              Video Editor &amp; Motion Designer — crafting cinematic edits, motion graphics, and visual stories.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2 pt-1">
              {footerLinks.map(({ label, icon: Icon, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.07)',
                  }}
                  whileHover={{ y: -3, scale: 1.1 }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255,140,60,0.1)'
                    e.currentTarget.style.borderColor = 'rgba(255,140,60,0.2)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                  }}
                >
                  <Icon size={15} style={{ color: 'rgba(255,255,255,0.4)' }} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Nav column */}
          <div>
            <h4
              className="font-mono text-[10px] tracking-[0.22em] uppercase mb-5"
              style={{ color: 'var(--text-faint)' }}
            >
              Navigation
            </h4>
            <div className="space-y-2.5">
              {navLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-2 font-body text-sm group transition-colors duration-300"
                  style={{ color: 'var(--text-muted)' }}
                  whileHover={{ x: 3 }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#ff9a42')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </div>

          {/* CTA column */}
          <div>
            <h4
              className="font-mono text-[10px] tracking-[0.22em] uppercase mb-5"
              style={{ color: 'var(--text-faint)' }}
            >
              Start a Project
            </h4>
            <p
              className="font-body text-sm leading-relaxed mb-5"
              style={{ color: 'var(--text-muted)' }}
            >
              Have a creative vision? Let's discuss how motion design can bring it to life.
            </p>
            <motion.a
              href="mailto:subratsenapati777@gmail.com"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors duration-300"
              style={{ color: '#ff8c3c', opacity: 0.75 }}
              whileHover={{ opacity: 1, gap: '10px' }}
            >
              subratsenapati777@gmail.com <ArrowUpRight size={12} />
            </motion.a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
        >
          <p
            className="font-mono text-[10px] tracking-wider"
            style={{ color: 'var(--text-faint)' }}
          >
          &copy; {year} SR-Fx. Crafted with obsession.
          </p>
          <div className="flex items-center gap-1.5">
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: '#ff8c3c', boxShadow: '0 0 6px rgba(255,140,60,0.6)' }}
            />
            <span
              className="font-mono text-[10px] tracking-wide"
              style={{ color: 'var(--text-faint)' }}
            >
              Available for work
            </span>
          </div>
        </div>
      </div>

      {/* Bottom ambient line */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px"
        style={{
          width: '40%',
          background: 'linear-gradient(90deg, transparent, rgba(255,140,60,0.18), transparent)',
        }}
      />
    </footer>
  )
}
