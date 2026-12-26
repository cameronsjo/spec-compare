import { tools, coreTools } from './data'
import { ASSESSED_AS_OF, SWEPT_AS_OF } from './types'

/**
 * What the site is + how the numbers are derived. Absorbs the masthead badges and
 * the old footer's "Sourced" provenance paragraph — the bias/affiliation copy lives
 * separately in Disclosure.
 */
export function About() {
  return (
    <section className="about stack stack--md">
      <h2 className="profile-name t-display">About this build</h2>
      <p className="lede t-body-lg">
        {tools.length} spec-driven-development tools, one <b className="anchor">workflow</b> apiece. Step the same
        change through every core tool in lockstep and watch where the loops diverge — then compare them{' '}
        <b className="anchor">feature-for-feature</b> and <b className="anchor">across use cases</b>.
      </p>
      {/* Plain words, not badges: a badge marks an exception. */}
      <p className="masthead-meta">
        {tools.length} tools · {coreTools.length} full workflows · 7-dimension scoring · latest assessment {ASSESSED_AS_OF}
      </p>

      <h3 className="profile-list-head">How the scores are derived</h3>
      <p className="prose">
        <b className="anchor">Independent &amp; unofficial.</b> Profiles, feature matrices and use-case scores are
        extracted from the spec-compare research docs — no fabricated attributes — pinned to each tool's version.
        The most recent assessment was {ASSESSED_AS_OF}; the last sweep of every tool's version pin was{' '}
        {SWEPT_AS_OF}. They can be incomplete, simplified, or out of date, and may not match current behaviour.
      </p>
    </section>
  )
}
