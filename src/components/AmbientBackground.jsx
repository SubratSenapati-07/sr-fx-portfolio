import { motion } from 'framer-motion'

const orbs = [
  {
    style: { width: '700px', height: '700px', top: '-200px', left: '-180px' },
    bg: 'radial-gradient(circle, rgba(255,100,20,0.18) 0%, rgba(255,140,60,0.08) 40%, transparent 70%)',
    duration: 24, delay: 0,
  },
  {
    style: { width: '550px', height: '550px', top: '35%', right: '-120px' },
    bg: 'radial-gradient(circle, rgba(100,60,200,0.12) 0%, rgba(120,80,220,0.06) 50%, transparent 70%)',
    duration: 30, delay: 3,
  },
  {
    style: { width: '450px', height: '450px', top: '55%', left: '5%' },
    bg: 'radial-gradient(circle, rgba(232,201,106,0.08) 0%, rgba(255,180,80,0.04) 50%, transparent 70%)',
    duration: 26, delay: 6,
  },
  {
    style: { width: '600px', height: '600px', bottom: '5%', right: '15%' },
    bg: 'radial-gradient(circle, rgba(255,80,40,0.07) 0%, rgba(200,60,30,0.03) 50%, transparent 70%)',
    duration: 32, delay: 4,
  },
  {
    style: { width: '350px', height: '350px', top: '42%', left: '42%' },
    bg: 'radial-gradient(circle, rgba(255,140,60,0.06) 0%, transparent 70%)',
    duration: 20, delay: 9,
  },
]

// Film-grain animated lines
function ScanLines() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.006) 2px, rgba(255,255,255,0.006) 4px)',
        backgroundSize: '100% 4px',
      }}
    />
  )
}

export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Deep void gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 120% 80% at 50% 0%, rgba(20,10,30,0.9) 0%, #080810 65%)',
        }}
      />

      {/* Animated orbs */}
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="ambient-orb"
          style={{ ...orb.style, background: orb.bg }}
          animate={{
            x: [0, 35, -25, 15, 0],
            y: [0, -28, 18, -35, 0],
            scale: [1, 1.08, 0.94, 1.04, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: orb.delay,
          }}
        />
      ))}

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 20%, black 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 20%, black 80%)',
        }}
      />

      {/* CRT scan lines */}
      <ScanLines />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(0,0,0,0.55) 100%)',
        }}
      />
    </div>
  )
}
