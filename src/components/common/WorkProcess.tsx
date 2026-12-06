'use client'

import { useState } from 'react'

type WorkStep = {
  verb: string
  text: string
}

export default function WorkProcess({ items }: { items: WorkStep[] }) {
  const [openStep, setOpenStep] = useState<number | null>(null)

  return (
    <ol className="work-folders">
      {items.map(({ verb, text }, index) => {
        const isOpen = openStep === index
        const detailId = `work-step-detail-${index + 1}`

        return (
          <li key={verb} className="work-folder">
            <span className="work-folder-tab" aria-hidden="true" />
            <button
              type="button"
              className="work-folder-button"
              aria-expanded={isOpen}
              aria-controls={detailId}
              onClick={() => setOpenStep(isOpen ? null : index)}
            >
              <span className="work-folder-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="work-folder-title">{verb}</span>
              <span className="work-folder-action" aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            <p id={detailId} className="work-folder-detail" hidden={!isOpen}>
              {text}
            </p>
          </li>
        )
      })}
    </ol>
  )
}
