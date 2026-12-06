'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import type { ComponentType, CSSProperties } from 'react'

type LanyardProps = {
  frontImage?: string
  backImage?: string
  imageFit?: 'cover' | 'contain'
  cardColor?: string
  orientation?: 'portrait' | 'landscape'
  finish?: 'glossy' | 'matte' | 'holographic' | 'metallic'
  cornerRadius?: number
  size?: number
  anchor?: 'left' | 'center' | 'right'
  strapLength?: number
  strapImage?: string
  strapColor?: string
  strapWidth?: number
  metal?: 'graphite' | 'silver' | 'gold'
  gravity?: number
  damping?: number
  elasticity?: number
  breeze?: number
  interactive?: boolean
  intro?: boolean
  className?: string
  style?: CSSProperties
}

const loadingState = (
  <div className="flex h-full w-full items-center justify-center font-mono text-xs text-muted">
    Loading…
  </div>
)

// Both views load three.js only when they are opened
const Lanyard = dynamic(() => import('@/components/common/Lanyard'), {
  ssr: false,
  loading: () => loadingState,
}) as unknown as ComponentType<LanyardProps>

const PortfolioCharacter = dynamic(
  () => import('@/components/common/PortfolioCharacter'),
  { ssr: false, loading: () => loadingState },
)

type Mode = 'card' | '3d'

export default function AboutPortrait({ name }: { name: string }) {
  const [mode, setMode] = useState<Mode>('card')

  const tab = (value: Mode, label: string) => (
    <button
      type="button"
      onClick={() => setMode(value)}
      aria-pressed={mode === value}
      className={`rounded-md px-3 py-1.5 transition-colors ${
        mode === value ? 'bg-ice text-bg' : 'text-muted hover:text-ink'
      }`}
    >
      {label}
    </button>
  )

  return (
    <div className="mx-auto w-full max-w-sm">
      {mode === 'card' ? (
        <div
          className="relative h-[480px] w-full sm:h-[540px]"
          role="group"
          aria-label={`${name} ID card, drag to swing and click to flip`}
        >
          <Lanyard
            frontImage="/me.png"
            imageFit="cover"
            orientation="portrait"
            finish="glossy"
            cornerRadius={0.3}
            size={0.62}
            anchor="center"
            strapLength={0.5}
            strapColor="#26241e"
            metal="gold"
          />
        </div>
      ) : (
        <div className="relative">
          <div className="absolute inset-0 rounded-2xl bg-ice opacity-10 blur-2xl" />
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-line-2 bg-bg-2">
            <PortfolioCharacter />
          </div>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Portrait view"
          className="inline-flex rounded-lg border border-line bg-card p-1 font-mono text-xs"
        >
          {tab('card', 'Card')}
          {tab('3d', '3D')}
        </div>
        <p className="text-right font-mono text-[11px] text-muted">
          {mode === 'card'
            ? 'Drag it · click to flip'
            : 'Live render · follows your cursor'}
        </p>
      </div>
    </div>
  )
}
