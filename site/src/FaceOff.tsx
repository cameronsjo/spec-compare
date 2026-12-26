import { useState } from 'react'
import type { ToolSpec } from './types'
import { KIND_COLOR, KIND_LABEL, SCENARIO_META } from './types'
import { scenario, sharedScenarios } from './data'
import { formatScore } from './score'
import { TabPicker } from './controls'
import { ScorePip } from './ScorePip'
import { tally, verdict } from './cards'

interface FaceOffProps {
  a: ToolSpec
  b: ToolSpec
  scenarioId: string
  onScenarioChange: (id: string) => void
  onBack: () => void
  onSwap: () => void
  onOpen: (slug: string) => void
}

export function FaceOff({ a, b, scenarioId, onScenarioChange, onBack, onSwap, onOpen }: FaceOffProps) {
  const { rounds, aWins, bWins } = tally(a, b)
  const [copied, setCopied] = useState(false)
  const bothCore = Boolean(a.scenarios?.length && b.scenarios?.length)

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be refused (permissions, insecure origin); the URL bar still has the link.
      setCopied(false)
    }
  }

  return (
    <section className="faceoff stack stack--lg" aria-labelledby="faceoff-title">
      <div className="faceoff-nav cluster">
        <button type="button" className="btn btn--link back-link" onClick={onBack}>
          <i data-icon="arrow-left" aria-hidden="true" />
          Deck
        </button>
        <span className="cluster faceoff-nav__end">
          <button type="button" className="btn btn--ghost" onClick={onSwap}>
            Swap sides
          </button>
          <button type="button" className="btn btn--secondary" onClick={copyLink}>
            <i data-icon={copied ? 'check' : 'copy'} aria-hidden="true" />
            {copied ? 'Link copied' : 'Copy link'}
          </button>
        </span>
      </div>

      <h2 id="faceoff-title" className="sr-only">
        {a.displayName} versus {b.displayName}
      </h2>

      <div className="faceoff-heroes">
        <Hero spec={a} seat={1} wins={aWins} onOpen={onOpen} />
        <span className="faceoff-vs" aria-hidden="true">
          vs
        </span>
        <Hero spec={b} seat={2} wins={bWins} onOpen={onOpen} />
      </div>

      <table className="faceoff-rounds">
        <caption className="sr-only">Fit by kind of work, 1 to 5</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">{a.displayName}</th>
            <th scope="col">Kind of work</th>
            <th scope="col">{b.displayName}</th>
          </tr>
        </thead>
        <tbody>
          {rounds.map((r) => (
            <tr key={r.key}>
              <td className="faceoff-side">
                <span className="faceoff-track faceoff-track--a">
                  <span className="faceoff-num">{formatScore(r.a)}</span>
                  <span className="faceoff-lane">
                    <span className={`faceoff-bar ${r.a >= r.b ? 'faceoff-bar--p1' : ''}`} style={{ width: `${(r.a / 5) * 100}%` }} />
                  </span>
                </span>
              </td>
              <th scope="row" className="faceoff-dim" title={r.help}>
                {r.label}
              </th>
              <td className="faceoff-side">
                <span className="faceoff-track faceoff-track--b">
                  <span className="faceoff-lane">
                    <span className={`faceoff-bar ${r.b >= r.a ? 'faceoff-bar--p2' : ''}`} style={{ width: `${(r.b / 5) * 100}%` }} />
                  </span>
                  <span className="faceoff-num">{formatScore(r.b)}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="faceoff-verdict">{verdict(a, b)}</p>

      {bothCore ? (
        <Workflows a={a} b={b} scenarioId={scenarioId} onScenarioChange={onScenarioChange} />
      ) : (
        <p className="faceoff-note fg-secondary">
          Step-by-step workflows are mapped for core tools only.{' '}
          {[a, b]
            .filter((t) => !t.scenarios?.length)
            .map((t) => t.displayName)
            .join(' and ')}{' '}
          {[a, b].filter((t) => !t.scenarios?.length).length === 1 ? 'is' : 'are'} emerging.
        </p>
      )}
    </section>
  )
}

function Hero({ spec, seat, wins, onOpen }: { spec: ToolSpec; seat: 1 | 2; wins: number; onOpen: (slug: string) => void }) {
  return (
    <div className={`faceoff-hero faceoff-hero--p${seat}`}>
      <span className="faceoff-hero__seat">P{seat}</span>
      <button type="button" className="faceoff-hero__name btn btn--link" onClick={() => onOpen(spec.tool)}>
        {spec.displayName}
      </button>
      <span className="faceoff-hero__overall" aria-label={`Overall ${formatScore(spec.scores.overall)} of 5`}>
        {formatScore(spec.scores.overall)}
      </span>
      <span className="faceoff-hero__wins">
        {wins} round{wins === 1 ? '' : 's'}
      </span>
    </div>
  )
}

/** The same change, run through both tools: two short vertical step lists. */
function Workflows({ a, b, scenarioId, onScenarioChange }: { a: ToolSpec; b: ToolSpec; scenarioId: string; onScenarioChange: (id: string) => void }) {
  const meta = SCENARIO_META[scenarioId]
  return (
    <section className="faceoff-flows stack stack--md" aria-labelledby="flows-title">
      <h3 id="flows-title" className="faceoff-flows__title">
        Same change, both tools
      </h3>
      <TabPicker
        ariaLabel="Scenario"
        items={sharedScenarios.map((s) => ({ id: s.id, label: s.title }))}
        active={scenarioId}
        onSelect={onScenarioChange}
      />
      {meta?.description && <p className="faceoff-flows__desc">{meta.description}</p>}
      <div className="faceoff-flows__cols">
        <FlowColumn spec={a} seat={1} scenarioId={scenarioId} />
        <FlowColumn spec={b} seat={2} scenarioId={scenarioId} />
      </div>
    </section>
  )
}

function FlowColumn({ spec, seat, scenarioId }: { spec: ToolSpec; seat: 1 | 2; scenarioId: string }) {
  const sc = scenario(spec, scenarioId) ?? spec.scenarios![0]
  return (
    <div className={`faceoff-col faceoff-col--p${seat}`}>
      <div className="faceoff-col__head">
        <b>{spec.displayName}</b>
        <ScorePip score={sc.score} />
      </div>
      <ol className="faceoff-col__steps">
        {sc.steps.map((id) => {
          const phase = spec.phases?.find((p) => p.id === id)
          return (
            <li key={id} className="faceoff-step">
              <span className="faceoff-step__kind" style={{ background: phase ? KIND_COLOR[phase.kind] : undefined }} title={phase ? KIND_LABEL[phase.kind] : undefined} />
              <span className="faceoff-step__body">
                <span className="faceoff-step__label">{phase?.label ?? id}</span>
                {phase?.command && <code className="faceoff-step__cmd">{phase.command}</code>}
              </span>
            </li>
          )
        })}
      </ol>
      <span className="faceoff-col__count">
        {sc.steps.length} step{sc.steps.length === 1 ? '' : 's'}
      </span>
    </div>
  )
}
