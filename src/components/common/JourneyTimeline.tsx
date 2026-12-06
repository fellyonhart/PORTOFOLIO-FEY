'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { journey } from '@/data/journey'

const heartPixels = [
  '0110010',
  '1111111',
  '1111111',
  '0111110',
  '0011100',
  '0001000',
  '0000000',
].join('')

export default function JourneyTimeline() {
  const timelineRef = useRef<HTMLOListElement>(null)
  const [openPhases, setOpenPhases] = useState<Set<number>>(() => new Set())

  useEffect(() => {
    const timeline = timelineRef.current
    if (!timeline) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const updateProgress = () => {
      const bounds = timeline.getBoundingClientRect()
      const start = window.innerHeight * 0.8
      const end = -bounds.height + window.innerHeight * 0.2
      const progress = Math.min(
        1,
        Math.max(0, (start - bounds.top) / (start - end)),
      )

      timeline.style.setProperty('--journey-progress', String(progress))
    }

    if (reducedMotion) {
      timeline.style.setProperty('--journey-progress', '1')
      return
    }

    let frame = 0
    const scheduleUpdate = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        updateProgress()
        frame = 0
      })
    }

    updateProgress()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [openPhases])

  return (
    <ol ref={timelineRef} className="journey-sequence">
      {journey.map(({ when, title, text, image, imageAlt }, index) => {
        const isOpen = openPhases.has(index)
        const side = index % 2 === 0 ? 'left' : 'right'
        const detailId = `journey-detail-${index + 1}`

        return (
          <li key={title} className={`journey-node journey-node--${side}`}>
            <div className="journey-folder-slot">
              <div className="journey-folder">
                <span className="journey-folder-tab" aria-hidden="true" />
                <button
                  type="button"
                  className="journey-folder-button"
                  aria-expanded={isOpen}
                  aria-controls={detailId}
                  onClick={() =>
                    setOpenPhases((current) => {
                      const next = new Set(current)
                      if (next.has(index)) next.delete(index)
                      else next.add(index)
                      return next
                    })
                  }
                >
                  <span className="journey-folder-meta">
                    <span>Phase {String(index + 1).padStart(2, '0')}</span>
                    <span>{when}</span>
                  </span>
                  <span className="journey-folder-title">{title}</span>
                  <span className="journey-folder-action">
                    {isOpen ? 'Close folder' : 'Open folder'}
                    <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </span>
                </button>
              </div>
            </div>

            <span className="journey-heart" aria-hidden="true">
              <span className="journey-heart-art">
                {heartPixels.split('').map((pixel, pixelIndex) => (
                  <span
                    key={pixelIndex}
                    className={`journey-heart-pixel${pixel === '1' ? ' is-filled' : ''}`}
                  />
                ))}
              </span>
            </span>

            <div
              id={detailId}
              className={`journey-detail-slot${isOpen ? ' is-open' : ''}`}
              aria-live="polite"
            >
              {isOpen ? (
                <article className="journey-detail">
                  <div className="journey-photo-frame">
                    {image ? (
                      <Image
                        src={image}
                        alt={imageAlt ?? title}
                        width={600}
                        height={600}
                        className="journey-photo"
                      />
                    ) : (
                      <div className="journey-photo-placeholder">
                        <span aria-hidden="true">▧</span>
                        <p>Add this phase&apos;s photo to public/journey</p>
                      </div>
                    )}
                  </div>
                  <div className="journey-detail-copy">
                    <p className="journey-detail-date">
                      {when} · Phase {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ) : (
                <p className="journey-detail-prompt">
                  Click the folder to open this chapter.
                </p>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
