/**
 * Bias + affiliation sign-off (statements about a person), plus the no-affiliation
 * legal fine print. Pulled out of the footer so it reads as a deliberate disclosure,
 * not a wall of text down one edge. Pattern: agentic-harnesses/docs/disclaimer-footer-pattern.md.
 */
export function Disclosure() {
  return (
    <section className="disclosure stack stack--md">
      <h2 className="profile-name t-display">Disclosure</h2>
      <p className="prose">
        Built with the{' '}
        <a className="repo-link" href="https://cameronsjo.github.io/artificer/" target="_blank" rel="noreferrer">
          <b className="anchor">Artificer design system</b>
        </a>
        , React + Vite. Written by — and with — a spec-driven-development practitioner who uses OpenSpec (which scores
        well here) and keeps a personal, unreleased rig of their own — cadence — filed down from Superpowers after it
        felt too rigid. So read the Superpowers assessment with that grain of salt; the scoring still aims to treat
        every tool on equal terms. Spot a bias or an error?{' '}
        <a className="repo-link" href="https://github.com/cameronsjo/spec-compare/issues" target="_blank" rel="noreferrer">
          Open an issue
        </a>
        .
      </p>
      <p className="footer-fine">
        Analytics: this site uses{' '}
        <a className="repo-link" href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noreferrer">
          Cloudflare Web Analytics
        </a>{' '}
        — cookieless, aggregate page-view counts only; no cookies are set and no visitor profiles are built. Hosting is
        GitHub Pages, which logs visitor IP addresses per{' '}
        <a
          className="repo-link"
          href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement"
          target="_blank"
          rel="noreferrer"
        >
          GitHub&apos;s privacy statement
        </a>
        .
      </p>
      <p className="footer-fine">
        No affiliation with, sponsorship by, or endorsement from any tool shown. Where a tool&apos;s own people were
        involved in its entry (Memex, SpecWeave, RPAC, and author-submitted watch-list entries), the entry says so.
        Project names and marks belong to their respective owners.
      </p>
    </section>
  )
}
