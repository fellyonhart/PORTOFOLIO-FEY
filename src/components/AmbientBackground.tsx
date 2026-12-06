'use client'

import { useEffect, useRef } from 'react'

export default function AmbientBackground() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let targetX = window.innerWidth * 0.7
    let targetY = window.innerHeight * 0.28
    let x = targetX
    let y = targetY
    let frame = 0

    const render = () => {
      x += (targetX - x) * 0.12
      y += (targetY - y) * 0.12
      el.style.setProperty('--mx', `${x}px`)
      el.style.setProperty('--my', `${y}px`)
      if (Math.abs(targetX - x) > 0.5 || Math.abs(targetY - y) > 0.5) {
        frame = requestAnimationFrame(render)
      } else {
        frame = 0
      }
    }

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      if (!frame) frame = requestAnimationFrame(render)
    }

    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} className="ambient-background" aria-hidden="true">
      <span className="ambient-rays" />
      <span className="ambient-blob ambient-ice" />
      <span className="ambient-blob ambient-lembayung" />
      <span className="ambient-blob ambient-pearl" />
      <span className="ambient-spotlight" />
    </div>
  )
}
