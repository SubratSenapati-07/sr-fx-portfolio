import { motion } from 'framer-motion'

export default function LoadingScreen({ progress }) {
  return (
    <motion.div
      className="loading-screen"
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: 'blur(16px)',
      }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,100,20,0.06) 0%, transparent 70%)',
        }}
      />

      {/* Central composition */}
      <div className="relative flex flex-col items-center gap-12">

        {/* Film frame loader */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Rotating ring */}
          <motion.div
            className="absolute inset-[-18px] rounded-full"
            style={{
              border: '1px solid transparent',
              borderTopColor: 'rgba(255,140,60,0.55)',
              borderRightColor: 'rgba(232,201,106,0.25)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
          />
          {/* Outer static ring */}
          <div
            className="absolute inset-[-8px] rounded-full"
            style={{ border: '1px solid rgba(255,255,255,0.05)' }}
          />
          {/* Inner orb */}
          <div
            className="relative w-16 h-16 rounded-full flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle at 35% 35%, rgba(255,180,80,0.9) 0%, rgba(255,100,20,0.7) 50%, rgba(180,60,0,0.5) 100%)',
              boxShadow: '0 0 60px rgba(255,140,60,0.35), 0 0 120px rgba(255,140,60,0.12)',
            }}
          >
            {/* Film icon */}
            <div className="grid grid-cols-2 gap-1 p-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-sm"
                  style={{ background: 'rgba(0,0,0,0.5)' }}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Brand text */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="text-center"
        >
          <h1
            className="font-display text-3xl mb-2"
            style={{
              background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.55) 60%, #ff8c3c 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontWeight: 300,
              fontStyle: 'italic',
              letterSpacing: '-0.01em',
            }}
          >
            SR-Fx
          </h1>
          <p
            className="font-mono text-[10px] tracking-[0.35em] uppercase"
            style={{ color: '#5a5870' }}
          >
            Loading Experience
          </p>
        </motion.div>

        {/* Progress */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col items-center gap-3 w-48"
        >
          {/* Progress bar */}
          <div
            className="w-full h-[1px] relative"
            style={{ background: 'rgba(255,255,255,0.05)' }}
          >
            <motion.div
              className="absolute inset-y-0 left-0 origin-left"
              style={{
                background: 'linear-gradient(90deg, #ff8c3c, #e8c96a)',
                boxShadow: '0 0 12px rgba(255,140,60,0.5)',
              }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: progress / 100 }}
              transition={{ duration: 0.15, ease: 'linear' }}
            />
          </div>

          {/* Percentage */}
          <motion.span
            className="font-mono text-[11px] tabular-nums"
            style={{ color: '#5a5870' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            {String(progress).padStart(3, '0')}
          </motion.span>
        </motion.div>
      </div>

      {/* Corner frame decorations */}
      {[
        { top: '10%', left: '8%' },
        { top: '10%', right: '8%' },
        { bottom: '10%', left: '8%' },
        { bottom: '10%', right: '8%' },
      ].map((pos, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 + i * 0.05, duration: 0.6 }}
          className="absolute w-6 h-6"
          style={pos}
        >
          <div
            className="absolute w-full h-[1px]"
            style={{ background: 'rgba(255,140,60,0.25)', top: 0 }}
          />
          <div
            className="absolute h-full w-[1px]"
            style={{
              background: 'rgba(255,140,60,0.25)',
              left: i % 2 === 0 ? 0 : 'auto',
              right: i % 2 === 1 ? 0 : 'auto',
            }}
          />
        </motion.div>
      ))}
    </motion.div>
  )
}
