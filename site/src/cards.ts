import { SCORE_DIMS, type ToolSpec } from './types'

/** The seven use-case dimensions. `overall` is a card's headline number, not a bar. */
export const STAT_DIMS = SCORE_DIMS.filter((d) => d.key !== 'overall')

/** The dimension(s) a tool scores highest on. Ties keep heatmap order. */
export function strongest(spec: ToolSpec) {
  const top = Math.max(...STAT_DIMS.map((d) => spec.scores[d.key]))
  return STAT_DIMS.filter((d) => spec.scores[d.key] === top)
}

export interface Round {
  key: string
  label: string
  help: string
  a: number
  b: number
}

/** One round per dimension, plus the tally. A tie counts for neither side. */
export function tally(a: ToolSpec, b: ToolSpec) {
  const rounds: Round[] = STAT_DIMS.map((d) => ({ key: d.key, label: d.label, help: d.help, a: a.scores[d.key], b: b.scores[d.key] }))
  const aWins = rounds.filter((r) => r.a > r.b).length
  const bWins = rounds.filter((r) => r.b > r.a).length
  return { rounds, aWins, bWins, ties: rounds.length - aWins - bWins }
}

/** The round where one side's lead is widest, or undefined when it wins none. */
function widestLead(rounds: Round[], side: 'a' | 'b') {
  const other = side === 'a' ? 'b' : 'a'
  const won = rounds.filter((r) => r[side] > r[other])
  return won.sort((x, y) => y[side] - y[other] - (x[side] - x[other]))[0]
}

/** Two sentences: who wins, then where each side is the one to reach for. */
export function verdict(a: ToolSpec, b: ToolSpec): string {
  const { rounds, aWins, bWins, ties } = tally(a, b)
  const tieNote = ties === 0 ? '' : ties === 1 ? ', 1 tie' : `, ${ties} ties`
  const lead =
    aWins === bWins
      ? `Dead even at ${aWins} round${aWins === 1 ? '' : 's'} each${tieNote}.`
      : `${aWins > bWins ? a.displayName : b.displayName} takes it ${Math.max(aWins, bWins)} to ${Math.min(aWins, bWins)}${tieNote}.`
  const aEdge = widestLead(rounds, 'a')
  const bEdge = widestLead(rounds, 'b')
  if (aEdge && bEdge)
    return `${lead} Reach for ${a.displayName} on ${aEdge.label.toLowerCase()} work and ${b.displayName} on ${bEdge.label.toLowerCase()} work.`
  if (aEdge || bEdge) {
    const [winner, loser] = aEdge ? [a, b] : [b, a]
    return `${lead} ${winner.displayName} matches or beats ${loser.displayName} on every kind of work.`
  }
  return `${lead} They score the same on every kind of work.`
}
