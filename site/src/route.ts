import { useEffect, useState } from 'react'
import { toolBySlug } from './data'

/**
 * Hash routes, so every view (a face-off above all) has a link people can share.
 * GitHub Pages serves one index.html, so the hash is the only part of the URL the
 * app owns.
 *
 *   #/                  deck (home)
 *   #/scores            heatmap        #/matrix    feature matrix
 *   #/guide             decision guide
 *   #/about  #/disclosure
 *   #/tool/<slug>       one tool's profile
 *   #/vs/<a>/<b>        face-off between two tools
 */
export type Route =
  | { view: 'deck' }
  | { view: 'scores' }
  | { view: 'matrix' }
  | { view: 'guide' }
  | { view: 'about' }
  | { view: 'disclosure' }
  | { view: 'tool'; slug: string }
  | { view: 'vs'; a: string; b: string }

const SIMPLE = ['scores', 'matrix', 'guide', 'about', 'disclosure'] as const
type SimpleView = (typeof SIMPLE)[number]

/** Unknown or malformed hashes fall back to the deck rather than a dead end. */
export function parseHash(hash: string): Route {
  let parts: string[]
  try {
    parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent)
  } catch {
    // A stray '%' (a hand-typed or truncated link) makes decodeURIComponent throw.
    return { view: 'deck' }
  }
  const [head, ...rest] = parts
  if (!head) return { view: 'deck' }
  if ((SIMPLE as readonly string[]).includes(head) && rest.length === 0) return { view: head as SimpleView }
  if (head === 'tool' && rest.length === 1) return { view: 'tool', slug: rest[0] }
  if (head === 'vs' && rest.length === 2 && rest[0] !== rest[1]) return { view: 'vs', a: rest[0], b: rest[1] }
  return { view: 'deck' }
}

export function toHash(route: Route): string {
  switch (route.view) {
    case 'deck':
      return '#/'
    case 'tool':
      return `#/tool/${encodeURIComponent(route.slug)}`
    case 'vs':
      return `#/vs/${encodeURIComponent(route.a)}/${encodeURIComponent(route.b)}`
    default:
      return `#/${route.view}`
  }
}

/** True when every tool the route names exists. */
export function routeResolves(route: Route): boolean {
  if (route.view === 'tool') return Boolean(toolBySlug(route.slug))
  if (route.view === 'vs') return Boolean(toolBySlug(route.a) && toolBySlug(route.b))
  return true
}

/** The bottom-bar tab a route belongs to. Profiles and face-offs live under the deck. */
export type Tab = 'deck' | 'scores' | 'guide'
export function tabFor(route: Route): Tab | null {
  if (route.view === 'deck' || route.view === 'tool' || route.view === 'vs') return 'deck'
  if (route.view === 'scores' || route.view === 'matrix') return 'scores'
  if (route.view === 'guide') return 'guide'
  return null
}

export function useRoute(): [Route, (next: Route) => void] {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash(window.location.hash))
      // A new view starts at its top, like a page load would.
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const go = (next: Route) => {
    const hash = toHash(next)
    if (hash === window.location.hash || (hash === '#/' && !window.location.hash)) return
    window.location.hash = hash
  }
  return [route, go]
}
