import { useEffect, useRef, useState } from 'react'

export default function CursorGlow() {
  const spotlightRef = useRef(null)
  const ringRef      = useRef(null)
  const dotRef       = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let rafId
    let ringX = 0, ringY = 0
    let dotX = 0, dotY = 0
    let mouseX = 0, mouseY = 0

    const lerp = (a, b, t) => a + (b - a) * t

    const tick = () => {
      // Spotlight follows mouse directly
      if (spotlightRef.current) {
        spotlightRef.current.style.left = `${mouseX}px`
        spotlightRef.current.style.top  = `${mouseY}px`
      }
      // Dot follows quickly
      dotX = lerp(dotX, mouseX, 0.22)
      dotY = lerp(dotY, mouseY, 0.22)
      if (dotRef.current) {
        dotRef.current.style.left = `${dotX}px`
        dotRef.current.style.top  = `${dotY}px`
      }
      // Ring follows lazily
      ringX = lerp(ringX, mouseX, 0.10)
      ringY = lerp(ringY, mouseY, 0.10)
      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`
        ringRef.current.style.top  = `${ringY}px`
      }
      rafId = requestAnimationFrame(tick)
    }

    const handleMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (!visible) setVisible(true)
    }

    const handleMouseLeave = () => setVisible(false)
    const handleMouseEnter = () => setVisible(true)

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [visible])

  // Hide on touch devices
  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null

  const opacity = visible ? 1 : 0

  return (
    <>
      {/* Large ambient spotlight */}
      <div
        ref={spotlightRef}
        className="cursor-spotlight"
        style={{ opacity }}
      />
      {/* Trailing ring */}
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{ opacity }}
      />
      {/* Precise dot */}
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{ opacity }}
      />
    </>
  )
}
