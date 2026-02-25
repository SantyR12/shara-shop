// ─────────────────────────────────────────────
//  components/ui/CustomCursor.tsx
// ─────────────────────────────────────────────
'use client'
import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let ringX = 0, ringY = 0

    const onMove = (e: MouseEvent) => {
      dot.style.left = e.clientX + 'px'
      dot.style.top  = e.clientY + 'px'
    }

    // Smooth ring follow
    let raf: number
    const animateRing = () => {
      raf = requestAnimationFrame(animateRing)
    }
    animateRing()

    let lastX = 0, lastY = 0
    const followRing = (e: MouseEvent) => {
      lastX = e.clientX; lastY = e.clientY
      ring.style.left = lastX + 'px'
      ring.style.top  = lastY + 'px'
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousemove', followRing)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousemove', followRing)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef}  className="cursor" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
