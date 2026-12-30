import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Appbar } from '@cameronsjo/artificer/react'
import { tools, toolBySlug } from './data'
import { KIND_COLOR, KIND_LABEL, type PhaseKind } from './types'
import { useRoute, routeResolves, tabFor, type Tab } from './route'
import { Deck } from './Deck'
import { FaceOff } from './FaceOff'
import { WorkflowPlayer } from './WorkflowPlayer'
import { FeatureMatrix } from './FeatureMatrix'
import { ScoringHeatmap } from './ScoringHeatmap'
import { ToolProfile } from './ToolProfile'
import { DecisionGuide } from './DecisionGuide'
import { About } from './About'
import { Disclosure } from './Disclosure'

const KINDS: PhaseKind[] = ['govern', 'specify', 'design', 'tasks', 'implement', 'review', 'archive', 'decision']

/** The three top-level sections. A bottom tab bar on a phone, a row under the appbar on a desktop. */
export const TABS: { id: Tab; label: string; icon: string; hash: string }[] = [
  { id: 'deck', label: 'Deck', icon: 'layers', hash: '#/' },
  { id: 'scores', label: 'Scores', icon: 'activity', hash: '#/scores' },
  { id: 'guide', label: 'Guide', icon: 'git-branch', hash: '#/guide' },
]

export function App() {
  const [route, go] = useRoute()
  const [scenarioId, setScenarioId] = useState('trivial-mod') // persists across views
  // Face-off picks in pick order: [P1, P2]. Held here so they survive a trip to a profile.
  const [picked, setPicked] = useState<string[]>([])

  const toggle = (slug: string) =>
    setPicked((cur) => (cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug].slice(-2)))

  // A shared face-off link seeds the picks, so "Deck" from it shows the same two.
  const vsKey = route.view === 'vs' ? `${route.a}/${route.b}` : ''
  useEffect(() => {
    if (route.view === 'vs' && routeResolves(route)) setPicked([route.a, route.b])
  }, [vsKey])

  const tab = tabFor(route)

  // Wordmark shimmer: three hue-cycles on load, then a glacial drift. Appbar has no
  // ref prop, so find its `.wordmark` span once after mount.
  const appRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = appRef.current?.querySelector<HTMLElement>('.appbar__brand .wordmark') ?? null
    const cancel = window.Whimsy?.run(el, { loops: 3, settle: 'glacial' })
    return () => cancel?.()
  }, [])

  // The icon script hydrates `<i data-icon>` once on DOMContentLoaded, which misses
  // everything React mounts later. observe() re-hydrates and watches new nodes.
  useEffect(() => window.ArtificerIcons?.observe(), [])

  // Whimsy scans [data-whimsy-greeting] on load only; the footer mounts later.
  useEffect(() => {
    window.Whimsy?.greeting()
  }, [])

  let body: ReactNode
  if (tools.length === 0) {
    body = (
      <p className="empty">
        <b className="anchor">No tool specs found.</b> Add files under <code>src/data/tools/</code>.
      </p>
    )
  } else if (!routeResolves(route)) {
    body = (
      <p className="empty">
        <b className="anchor">That tool isn't in the deck.</b> <a href="#/">Back to the deck</a>
      </p>
    )
  } else if (route.view === 'vs') {
    body = (
      <FaceOff
        a={toolBySlug(route.a)!}
        b={toolBySlug(route.b)!}
        scenarioId={scenarioId}
        onScenarioChange={setScenarioId}
        onBack={() => go({ view: 'deck' })}
        onSwap={() => go({ view: 'vs', a: route.b, b: route.a })}
        onOpen={(slug) => go({ view: 'tool', slug })}
      />
    )
  } else if (route.view === 'tool') {
    const spec = toolBySlug(route.slug)!
    body = (
      <>
        <button type="button" className="btn btn--link back-link" onClick={() => go({ view: 'deck' })}>
          <i data-icon="arrow-left" aria-hidden="true" />
          Deck
        </button>
        {spec.tier === 'core' ? (
          // Core tools get the workflow player between the header and the facts.
          <ToolProfile spec={spec}>
            <Legend />
            <WorkflowPlayer spec={spec} scenarioId={scenarioId} onScenarioChange={setScenarioId} />
          </ToolProfile>
        ) : (
          <ToolProfile spec={spec} />
        )}
      </>
    )
  } else if (route.view === 'scores' || route.view === 'matrix') {
    const heat = route.view === 'scores'
    body = (
      <section className="stack stack--md">
        <header className="view-head">
          <h2 className="profile-name t-display">{heat ? 'Scores' : 'Feature matrix'}</h2>
          <p className="profile-tagline">
            {heat
              ? 'Fit for seven kinds of work, scored 1 to 5. Read down a column to find the best tool for a job.'
              : 'Every tool against the same capability columns.'}
          </p>
        </header>
        <div className="cluster" role="group" aria-label="Scores view">
          <button type="button" className="chip" aria-pressed={heat} onClick={() => go({ view: 'scores' })}>
            Heatmap
          </button>
          <button type="button" className="chip" aria-pressed={!heat} onClick={() => go({ view: 'matrix' })}>
            Features
          </button>
        </div>
        {heat ? <ScoringHeatmap /> : <FeatureMatrix />}
      </section>
    )
  } else if (route.view === 'guide') {
    body = (
      <section className="stack stack--md">
        <header className="view-head">
          <h2 className="profile-name t-display">Decision guide</h2>
        </header>
        <DecisionGuide onSelectTool={(slug) => go({ view: 'tool', slug })} />
      </section>
    )
  } else if (route.view === 'about') {
    body = <About />
  } else if (route.view === 'disclosure') {
    body = <Disclosure />
  } else {
    body = (
      <Deck
        picked={picked}
        onToggle={toggle}
        onOpen={(slug) => go({ view: 'tool', slug })}
        onFaceOff={() => picked.length === 2 && go({ view: 'vs', a: picked[0], b: picked[1] })}
        onClear={() => setPicked([])}
      />
    )
  }

  return (
    <div className="app container container--lg" ref={appRef}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* No menu and no theme button: three sections fit in a tab bar, and the theme follows the OS. */}
      <Appbar brand="spec-driven development" brandHref="#/" brandWhimsy contained />

      <nav className="tabbar" aria-label="Sections">
        {TABS.map((t) => (
          <a key={t.id} className="tabbar__tab" href={t.hash} aria-current={tab === t.id ? 'page' : undefined}>
            <i data-icon={t.icon} aria-hidden="true" />
            <span>{t.label}</span>
          </a>
        ))}
      </nav>

      <main id="main" className="app-main" tabIndex={-1}>
        {/* The page's one h1. The brand is a link, and every view starts at h2. */}
        <h1 className="sr-only">Spec-Driven Development Tools</h1>
        {body}
      </main>

      {/* Colophon (Artificer .colophon / .colophon__spine). About and Disclosure live
          here now that there is no side menu. */}
      <footer className="colophon">
        <div className="colophon__spine">
          <b className="anchor">Independent &amp; unofficial</b>
          {/* Seasonal sign-off. The inline text is the off-season line; Whimsy swaps in
              "happy pride" for June, so the markup reads fine with JS off. */}
          <span data-whimsy-greeting="" data-whimsy-greeting-class="whimsy--glacial">
            kindness is a choice.
          </span>
          <nav className="cluster" aria-label="About this site">
            <a className="btn btn--link" href="#/about" aria-current={route.view === 'about' ? 'page' : undefined}>
              About
            </a>
            <a className="btn btn--link" href="#/disclosure" aria-current={route.view === 'disclosure' ? 'page' : undefined}>
              Disclosure
            </a>
          </nav>
        </div>
      </footer>
    </div>
  )
}

function Legend() {
  return (
    <div className="legend cluster" aria-label="Phase kinds">
      {KINDS.map((k) => (
        <span key={k} className="legend-item">
          <span className="dot" style={{ background: KIND_COLOR[k] }} />
          <span className="t-label-sm">{KIND_LABEL[k]}</span>
        </span>
      ))}
    </div>
  )
}
