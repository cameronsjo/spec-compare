import { useState } from 'react'
import { tools } from './data'
import type { ToolSpec } from './types'
import { STAT_DIMS, strongest } from './cards'
import { formatScore } from './score'

type Filter = 'all' | 'core' | 'emerging'

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'core', label: 'Core' },
  { id: 'emerging', label: 'Emerging' },
]

/** Core first, then by overall fit, then by name. */
const byFit = (a: ToolSpec, b: ToolSpec) =>
  (a.tier === b.tier ? 0 : a.tier === 'core' ? -1 : 1) ||
  b.scores.overall - a.scores.overall ||
  a.displayName.localeCompare(b.displayName)

interface DeckProps {
  /** Up to two picked slugs, in pick order: [P1, P2]. */
  picked: string[]
  onToggle: (slug: string) => void
  onOpen: (slug: string) => void
  onFaceOff: () => void
  onClear: () => void
}

export function Deck({ picked, onToggle, onOpen, onFaceOff, onClear }: DeckProps) {
  const [filter, setFilter] = useState<Filter>('all')
  const shown = tools.filter((t) => filter === 'all' || t.tier === filter).sort(byFit)
  const names = picked.map((slug) => tools.find((t) => t.tool === slug)?.displayName ?? slug)
  const ready = picked.length === 2

  return (
    <section className="deck stack stack--md" aria-labelledby="deck-title">
      <header className="deck-head">
        <h2 id="deck-title" className="deck-title t-display">
          The deck
        </h2>
        <p className="deck-lede">
          {tools.length} tools, scored 1 to 5 on seven kinds of work. Tap two cards to face them off.
        </p>
        <div className="cluster deck-filters" role="group" aria-label="Show tools">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className="chip"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </header>

      <ul className="deck-grid" aria-label="Tools">
        {shown.map((spec) => (
          <li key={spec.tool}>
            <ToolCard
              spec={spec}
              seat={picked.indexOf(spec.tool)}
              onToggle={() => onToggle(spec.tool)}
              onOpen={() => onOpen(spec.tool)}
            />
          </li>
        ))}
      </ul>

      {picked.length > 0 && (
        <div className="faceoff-tray" role="region" aria-label="Face-off picks">
          <p className="faceoff-tray__picks" aria-live="polite">
            <b className="seat-1">{names[0]}</b> vs {ready ? <b className="seat-2">{names[1]}</b> : <span className="fg-secondary">pick one more</span>}
          </p>
          <button type="button" className="btn btn--ghost" onClick={onClear}>
            Clear
          </button>
          <button type="button" className="btn btn--primary" onClick={onFaceOff} disabled={!ready}>
            Face off
          </button>
        </div>
      )}
    </section>
  )
}

interface ToolCardProps {
  spec: ToolSpec
  /** -1 unpicked, 0 = P1, 1 = P2. */
  seat: number
  onToggle: () => void
  onOpen: () => void
}

function ToolCard({ spec, seat, onToggle, onOpen }: ToolCardProps) {
  const best = strongest(spec)
  const bestKeys = new Set(best.map((d) => d.key))
  const seatClass = seat === 0 ? 'tool-card--p1' : seat === 1 ? 'tool-card--p2' : ''
  const statsLabel = STAT_DIMS.map((d) => `${d.label} ${spec.scores[d.key]}`).join(', ')

  return (
    <article className={`tool-card ${seatClass}`}>
      <button type="button" className="tool-card__pick" aria-pressed={seat >= 0} onClick={onToggle}>
        <span className="tool-card__top">
          <span className="tool-card__name">{spec.displayName}</span>
          {seat >= 0 ? (
            <span className="tool-card__seat">P{seat + 1}</span>
          ) : (
            <span className={`tool-card__tier tool-card__tier--${spec.tier}`}>{spec.tier}</span>
          )}
        </span>
        <span className="tool-card__tagline">{spec.tagline}</span>
        <span className="tool-card__bars" role="img" aria-label={statsLabel}>
          {STAT_DIMS.map((d) => (
            <span
              key={d.key}
              className={`tool-card__bar ${bestKeys.has(d.key) ? 'tool-card__bar--best' : ''}`}
              style={{ height: `${(spec.scores[d.key] / 5) * 100}%` }}
            />
          ))}
        </span>
        <span className="tool-card__foot">
          <span className="tool-card__best">best: {best[0].label.toLowerCase()}</span>
          <span className="tool-card__overall" aria-label={`Overall ${formatScore(spec.scores.overall)} of 5`}>
            {formatScore(spec.scores.overall)}
          </span>
        </span>
      </button>
      <button type="button" className="btn btn--link tool-card__open" onClick={onOpen} aria-label={`${spec.displayName} profile`}>
        Profile
        <i data-icon="arrow-right" aria-hidden="true" />
      </button>
    </article>
  )
}
