import { useState, useCallback } from 'react'

export function useMusicToggle() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)

  const toggleMusic = useCallback(() => {
    setIsMusicPlaying((prev) => !prev)
    // In a real implementation, this would control an AudioContext
    // For now it's a visual toggle
  }, [])

  return { isMusicPlaying, toggleMusic }
}
