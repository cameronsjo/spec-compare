import { describe, expect, it } from 'vitest'
import { parseHash, routeResolves, tabFor, toHash, type Route } from './route'
import { tools } from './data'

const ROUTES: Route[] = [
  { view: 'deck' },
  { view: 'scores' },
  { view: 'matrix' },
  { view: 'guide' },
  { view: 'about' },
  { view: 'disclosure' },
  { view: 'tool', slug: 'openspec' },
  { view: 'vs', a: 'openspec', b: 'spec-kit' },
]

describe('hash routes', () => {
  it('round-trips every route through its hash', () => {
    for (const r of ROUTES) expect(parseHash(toHash(r))).toEqual(r)
  })

  it('treats an empty hash as the deck', () => {
    expect(parseHash('')).toEqual({ view: 'deck' })
    expect(parseHash('#')).toEqual({ view: 'deck' })
    expect(parseHash('#/')).toEqual({ view: 'deck' })
  })

  it('falls back to the deck on malformed hashes instead of a dead end', () => {
    for (const h of ['#/nope', '#/tool', '#/tool/a/b', '#/vs/a', '#/vs/a/a', '#/scores/extra', '#main', '#/tool/%E0', '#/vs/a/%']) {
      expect(parseHash(h)).toEqual({ view: 'deck' })
    }
  })

  it('resolves only tools that exist', () => {
    expect(routeResolves({ view: 'tool', slug: tools[0].tool })).toBe(true)
    expect(routeResolves({ view: 'tool', slug: 'not-a-tool' })).toBe(false)
    expect(routeResolves({ view: 'vs', a: tools[0].tool, b: 'not-a-tool' })).toBe(false)
    expect(routeResolves({ view: 'scores' })).toBe(true)
  })

  it('keeps profiles and face-offs under the deck tab', () => {
    expect(tabFor({ view: 'tool', slug: 'x' })).toBe('deck')
    expect(tabFor({ view: 'vs', a: 'x', b: 'y' })).toBe('deck')
    expect(tabFor({ view: 'matrix' })).toBe('scores')
    expect(tabFor({ view: 'about' })).toBeNull()
  })

  it('never lets a tool slug collide with a top-level view', () => {
    const views = ['scores', 'matrix', 'guide', 'about', 'disclosure', 'tool', 'vs']
    for (const t of tools) expect(views).not.toContain(t.tool)
  })
})
