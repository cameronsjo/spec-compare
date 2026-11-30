import { describe, expect, it } from 'vitest'
import { STAT_DIMS, strongest, tally, verdict } from './cards'
import { tools } from './data'
import type { ToolSpec } from './types'

const spec = (tool: string, scores: Partial<ToolSpec['scores']>): ToolSpec =>
  ({
    ...tools[0],
    tool,
    displayName: tool,
    scores: { ...Object.fromEntries(STAT_DIMS.map((d) => [d.key, 3])), overall: 3, ...scores } as ToolSpec['scores'],
  }) as ToolSpec

describe('trading card stats', () => {
  it('leaves overall out of the per-round stats', () => {
    expect(STAT_DIMS.map((d) => d.key)).not.toContain('overall')
    expect(STAT_DIMS.length).toBe(7)
  })

  it('names every dim tied for the top score', () => {
    const s = spec('a', { trivial: 5, solo: 5 })
    expect(strongest(s).map((d) => d.key).sort()).toEqual(['solo', 'trivial'])
  })

  it('counts wins, losses and ties across all seven rounds', () => {
    const t = tally(spec('a', { trivial: 5, medium: 4 }), spec('b', { large: 5 }))
    expect(t.rounds).toHaveLength(7)
    expect([t.aWins, t.bWins, t.ties]).toEqual([2, 1, 4])
  })

  it('names the winner, or calls it even', () => {
    expect(verdict(spec('a', {}), spec('b', {}))).toMatch(/same on every kind of work/)
    expect(verdict(spec('a', { trivial: 5 }), spec('b', {}))).toMatch(/a matches or beats b/)
    expect(verdict(spec('a', { trivial: 5 }), spec('b', {}))).toMatch(/^a takes it 1 to 0/)
    expect(verdict(spec('a', { trivial: 5 }), spec('b', { large: 5 }))).toMatch(/^Dead even/)
  })

  it('produces a verdict for every real pair without throwing', () => {
    for (const a of tools) for (const b of tools) if (a !== b) expect(verdict(a, b).length).toBeGreaterThan(0)
  })
})
