# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **nTra watch entry** (`docs/gaps.md`) — Marginal watch-list entry for nTra (#87, vendor-submitted with the affiliation disclosed), a closed-source hosted service where business and product people sign off the brief, design, and plan, the team's own coding agent builds each task against Given/When/Then acceptance criteria, and an engineer approves the merge. Claims trace only to the vendor site (fetched 2026-11-30); no adoption numbers, changelog, or release dates are published, so the request's November 2026 update date could not be confirmed. No heatmap scores, per the scoring policy; the entry names its revisit trigger

- **Loom landscape row** (`docs/landscape.md`) — Adds ClickHouse's Loom (Apache-2.0, ~253★, self-hosted shared agent memory over MCP) to the Context & Memory table, suggested in #85 by someone who works on it, with the connection disclosed in the row's note and the README's independence note. The suggested row's claims held against Loom's docs and launch post (namespaces with separate read and write roles; code-linked lessons with a link state per indexed commit, where `changed` asks for a check rather than marking the lesson false). No scores, no tier, and no change to the tracked-tool count

- **RPAC profile** (`site/src/data/tools/rpac.json`, `docs/gaps.md`) — Emerging-tier profile for the Refine → Plan → Act → Consolidate task workflow from `eai-org/agent-toolkit` (unversioned, assessed at `a0719f6`, MIT, ~108★), submitted in #80 by an agent-toolkit contributor with the connection disclosed in the README, the site's Disclosure section, and the profile. Ten user-invoked skills where each phase runs in a fresh session and hands over a file. Profiled as an adjacent skill collection, like Pocock's skills and gstack. The submission's skill, installer, skip-phase, and no-commit claims held against the source. Its proposed core tier and scores (3.6 overall) were replaced with this repository's (3.3 overall; context management 4, since each fresh session is opened by hand). Heatmap and matrices now span **24 tools, 8 core**; `data.test.ts` count invariant updated

- **gstack and SpecWeave profiles** (`site/src/data/tools/gstack.json`, `site/src/data/tools/specweave.json`, `docs/gaps.md`) — Emerging-tier profiles, both assessed 2026-11-20 from their repositories, not hands-on use. gstack (`garrytan/gstack`, v1.102.0.0, MIT, ~142K★, requested in #60) is profiled as an adjacent role-based workflow bundle: its README never calls it spec-driven, and it keeps no in-repo spec or task list. SpecWeave (`anton-abyzov/specweave`, 3.2.2, MIT, 173★, requested in #57 by its maintainer, conflict disclosed) keeps one `spec.md` per task, an append-only evidence ledger, and a handoff between agents and accounts; the request's claims held against the CLI source except the auto-handoff default (95%, not 90%) and the AGENTS.md token figure (describes the 3.0 template). Heatmap and matrices now span **23 tools, 8 core**; `data.test.ts` count invariant updated, and the README's stale emerging count and heatmap tool count corrected

- **Consort, Enso Method, and Speclr watch entries** (`docs/gaps.md`) — Marginal watch-list entries for three author-submitted requests, verified 2026-11-20. Consort (#58, a Databricks Solutions project) pairs each git branch with a live Lakebase database branch inside a gated TDD loop, but its license limits use to Databricks Services and it runs only on Lakebase (38★). Enso Method (#70) adds a stakeholder-confirmation loop over an assumptions register with confidence levels (8★, no releases). Speclr (#73) is a closed-source discovery-interview service upstream of SDD that emits Gherkin specs; its claims trace only to the vendor site. No heatmap scores, per the scoring policy; each entry names its revisit trigger

- **SpecDD profile** (`site/src/data/tools/specdd.json`, `docs/gaps.md`) — Emerging-tier profile for `specdd/specdd` (1.6, Apache-2.0, 40★), requested in #59: colocated `.sdd` specs resolved by path from the project root down to the target, with `Owns` / `Can modify` write authority and a gradual adoption path for existing code. Scores come from reading the repository and docs, not hands-on use; the project's own productivity figures are private internal tests and are flagged unverified. Heatmap and matrices now span **21 tools, 8 core**; `data.test.ts` count invariant updated

- **Memex review** (`docs/memex-review.md`, `site/src/data/tools/memex.json`) — **Solicited** review (Mindset AI reached out via LinkedIn; disclosure in the doc, conducted independently from public sources) of the fair-code Specify & Verify platform: specs as a typed Postgres-backed decision database with per-criterion CI-verified acceptance criteria, Standards drift detection, and a knowledge graph, edited concurrently via web UI and MCP. Enters at **emerging tier** (2.9 overall) as the earliest-stage commercial entrant tracked — no tagged releases, 29★/0 forks — with promotion triggers attached. Heatmap and matrices now span **19 tools, 8 core**; `data.test.ts` count invariant updated

- **Matt Pocock's Skills profile** (`site/src/data/tools/mattpocock-skills.json`, `docs/gaps.md`) — Emerging-tier profile for `mattpocock/skills` (v1.2.3, MIT, ~268K stars), requested in #51: a composable skill collection (grill → spec → tickets → TDD, plus `/wayfinder` for multi-session work) that positions itself against process-owning frameworks. Scores come from reading the repository; it stays emerging, with no hands-on evaluation planned. Heatmap and matrices now span **20 tools, 8 core**; `data.test.ts` count invariant updated

- **SpecBuddy watch entry** (`docs/gaps.md`) — Marginal watch-list entry for SpecBuddy, a JetBrains/VS Code plugin pair that gates agent execution step by step: Markdown spec → approved plan → one step at a time in an isolated git worktree, with a per-step diff to accept, refine, or roll back (author-submitted inclusion PR #50, below the adoption bar per the #46 / #12 precedent). Numbers re-verified 2026-09-22: usage grew since submission (448 JetBrains downloads, 16 VS Code installs), and the Open VSX listing cited at submission no longer resolves. Closed source, so the claims trace to the marketplace listings rather than to inspectable source; revisit for an emerging-tier profile when adoption clears the bar

- **reqlan watch entry** (`docs/gaps.md`) — Marginal watch-list entry for reqlan, a requirements-graph DSL with PKM-style linking (author-submitted inclusion PR #46, closed below the adoption bar per the PR #12 precedent). Claims verified clean — license, package versions, schema shape — unlike archiet's; revisit for an emerging-tier profile when adoption clears the bar

### Changed

- **Artificer 2.0 look** — Larger titles, body text out of the code font, lines instead of boxes, and no colored left edges. Needs the Artificer 2.0 release.

- **Trading-card redesign** (`site/`) — The site opens on a deck of cards, one per tool, each showing its seven use-case scores as stat bars and its overall score. Tap two cards to open a face-off: round-by-round bars, a one-line verdict, and, for two core tools, the same change run through both. Face-offs, profiles, and views now have shareable hash links (`#/vs/<a>/<b>`, `#/tool/<slug>`, `#/scores`, `#/guide`). The hamburger drawer, the desktop sidebar, and the theme button are gone: three sections sit in a tab bar (fixed to the bottom on phones), About and Disclosure move to the footer, and the theme follows the OS without writing the shared `artificer.theme` key. The eight-tool Compare carousel is retired, which also retires its mobile over-scroll (draft #88).

- **OpenSpec v1.11.0 → v2.4.1** (`site/src/data/tools/openspec.json`, `docs/tools/openspec.md`) — Version pin checked against OpenSpec's CHANGELOG and tags on 2026-12-15. 2.0 dropped the `/opsx:*` command files for skills (`/openspec-propose`, `/openspec-apply-change`, `/openspec-archive-change`), so the phase commands are renamed and the slash-command count goes 10 → 0. Key features add the `/openspec` router skill, lifecycle actions and presets, and stores with per-worktree checkouts (beta); the worktree limitation is reworded to match. The proposal → delta → apply → archive shape is unchanged, so scores, feature flags, and `ASSESSED_AS_OF` stay as they are. The comparison tables are regenerated, the README quick-comparison row is updated, and the scoring heatmap label is updated.

- The README's independence note lists each entry where a tool's own people were involved, as bullets: Memex (vendor-initiated review), SpecWeave (requested by its maintainer, #57), RPAC (first draft by an agent-toolkit contributor, #80), and the author-submitted watch-list entries in `docs/gaps.md`. The site's Disclosure fine print names the same set instead of RPAC alone.

- **Visualizer layout refresh** (`site/`) — The masthead (lede and badges) now opens the Compare view only; it used to repeat above every view and pushed each table and profile about 170px down. Feature matrix, Scoring heatmap, and Decision guide gain an `h2` title, and the first two a one-line purpose. Core tool pages use the same profile as emerging ones, with the workflow player between the header and the facts, so they now show the fact grid, use-case scores, key features, and limitations that only emerging pages had. The fact grid settles into even rows (4 + 4 beside the rail) instead of 5 + 3. The footer sits at the bottom of the window on short views. `index.html` descriptions no longer say "Eleven" tools. README gains a screenshot and the Superpowers star count now matches its profile (~279K).

- **Assessed date** (`site/src/types.ts`) — `ASSESSED_AS_OF` moves `2026-08-28 → 2026-11-21`, the date of the newest profile (RPAC). It now means the most recent assessment, not the last full sweep; the August sweep is still the last time every version pin was checked. Labels now read "latest assessment", About and the heatmap footer also give the sweep date (`SWEPT_AS_OF`), and the heatmap detail sheet no longer stamps each tool with the set-wide date.

- **Tool-suggestion policy** (`CONTRIBUTING.md`) — Publishes how a suggestion is assessed: disclosure, scope, openness, the adoption bar for an emerging profile versus a watch-list entry, what core tier takes, verification of every claim against the tool's own source, scores set by this project, and a reply that names a return trigger. It adds what a tool pull request should contain, and drops the "review within 7 days" promise, which the record did not meet. The policy was previously applied case by case in issue and PR replies (#12, #46, #50, #80)

- Dropped the MoAI-ADK core-promotion trigger (#21). No hands-on evaluation is planned, so it stays at emerging tier on scores read from its repository, the same call made for Matt Pocock's Skills in #55.
- The SpecDD, gstack, and SpecWeave entries in `docs/gaps.md` and the Memex promotion triggers in `docs/memex-review.md` no longer name a hands-on trial or eval; each now names an adoption, source, or feature signal instead. The `docs/landscape.md` link to the gaps analysis drops its stale "Five additional" count (#76).

- **Artificer 0.28.0** (`site/`) — Pin bumped `0.27.0 → 0.28.0`. The release swaps the body and interface faces from iA Writer Quattro to Bricolage Grotesque and Recursive and adds a JetBrains Mono block-glyph face. The three new font files are now tracked under `site/public/artificer/assets/fonts/`, and the ten iA Writer Quattro files are removed. No class or custom property the site uses was removed or renamed. `scripts/revendor-artificer.sh` now fails the build when the vendored CSS names a `url()` asset that is missing from `public/artificer/`, and it fails closed when it cannot read that CSS. Before this, a font swap fell back to system fonts with no error. The favicon and social card keep their tracked copies.

- Marked the February Conductor snapshot in `docs/gaps.md` as superseded by the August reassessment and tracked profile.

- **Visualizer face-lift** (`site/`) — Artificer `0.25.0 → 0.27.0`. Content no longer sits double-indented: `.app-shell__content`'s own bleed-grid gutter stacked on `.app`'s, so phones showed content at 48px under a 24px lede and desktop content stopped 24px short of the appbar. The compare filmstrip sizes cards and the strip to the diagrams in view (no dead space), shows its dot pager at every width as the "more tools" cue, and is a keyboard-reachable labelled scroll region. The page gains its one `h1`. The footer drops a second `.container` that indented it. The theme bootstrap matches the root site and blog: first visit dark, and a stored `auto` resolves against the OS instead of being written raw into `data-theme`

- **Smaller initial download** (`site/scripts/minify-artificer.mjs`) — Production builds now minify Artificer CSS and classic scripts copied through Vite's public directory. Their combined gzip size drops from 62.4 KB to 22.0 KB; development sources and the existing design stay intact.

- **Artificer 0.25.0 + shim retirement** (`site/`) — Pin bumped `0.24.2 → 0.25.0`; the fenced ARTIFICER SHIMS block in `styles.css` (five verbatim mirrors carried since the mobile redesign) is deleted now that the release ships every rule: tabs phantom-scrollbar fix, `.table--sticky-col` row-header coverage, `.table--responsive` hardening, `.scroll-x--fade`, `.badge--steel`. Each selector verified byte-identical upstream before deletion; app CSS bundle shrank ~1.7 kB; retirement was tracked in #35

- **August 2026 reassessment** (`docs/reassessment-2026-08-28.md`) — Version-refresh sweep closing the issue-#22 drift: 11 of 18 pins bumped (headliners: Kiro IDE `v0.12.263 → v1.0.395` with the 1.0 GA, Spec-Kit `v0.8.18 → v1.0.1`, Superpowers `v5.1.0 → v6.3.0`, OpenSpec `v1.3.1 → v1.11.0`, Conductor `v0.36.3 → v0.83.0`). Deep passes confirmed all three flagged core tools kept their tracked workflow shape — no re-scoring, no tier moves. Spec-Kit's brownfield limitation softened to "new and opt-in" (v0.15.2 constitution-sync preset) and its command count corrected 8 → 10; `ASSESSED_AS_OF` → 2026-08-28. Prose synced to match: README's stale-versions caveat retired (the July sweep's deferral is now resolved), Superpowers traction ~214K → ~279K stars, Spec-Kit's command list expanded to 10, and the BMad/Kiro/OpenSpec version lines in `docs/tools/` and `docs/use-case-scoring.md` brought current. New method ruling: pre-release tags (canary/rc) never displace a stable pin

### Security

- **Dependency refresh** (`site/package-lock.json`) — Cleared all 7 open dependabot alerts (transitive `esbuild`, `postcss`, `fast-uri`, `nanoid`, `vite`) via an in-range lockfile refresh; no direct dependency changed. Supersedes dependabot #19

### Fixed

- **Compact desktop navigation** (`site/src/DesktopNav.tsx`, `site/src/styles.css`) — Overview stays visible; Core, Emerging, and About collapse inside one navigation landmark, open on navigation, and remain reachable in a height-capped rail.
- **Scenario tab focus** (`site/src/controls.tsx`) — Keyboard focus scrolls the whole tab into view at either horizontal edge on desktop and phones; Artificer's existing inset ring needs no extra padding.
- **Workflow readability and interaction polish** (`site/src/`) — Single-tool diagrams retain readable label sizes and stack above their inspectors when the content area is narrow, instead of shrinking into tall empty cards. Playback controls sit above the graph; profiles show the tool name/version and inspector dots use the shared phase colors. Mobile feature cards gain visible sorting controls without invisible keyboard stops. The scoring map adds an Inspect tool selector so tools sharing a point remain individually accessible, and hides unreadable tool labels on phones.

- **Mobile workflow carousel** (`site/src/WorkflowCompare.tsx`, `site/src/styles.css`) — The carousel follows the selected card's height, removing the large blank gap caused by taller off-screen diagrams. Pager buttons have separate touch targets, fixing taps that selected the neighboring tool; reduced-motion preferences are respected when jumping between cards.

- **Heatmap detail sheet on touch** (`site/src/ScoringHeatmap.tsx`, `site/src/styles.css`) — The tap-detail bottom sheet was effectively unusable on phones, for two stacked reasons: a capture-phase scroll listener dismissed it the instant it opened (on iOS the opening tap itself nudges a scroll), and the full-screen scrim swallowed every subsequent tap, so tapping another dot dismissed instead of switching. Scroll/resize dismissal is now desktop-float-only (the sheet is `position: fixed` and cannot drift), the scrim is visual-only (`pointer-events: none`; the window capture listener owns dismissal in both layouts), and the sheet gained home-indicator safe-area padding

- **Heatmap tool column at phone width** (`site/src/styles.css`) — The sticky tool column was content-sized to ~310px (longest name), leaving the score dots past the fold with only a sliver peeking after a swipe. At ≤640px the header's inner name/version spans now cap at 104px with ellipsis (heatmap only — the matrix card view keeps full names), so ~2 score columns are visible before any swipe

- **Mobile redesign of the data views** (`site/`) — At phone width the feature matrix now reflows to one card per tool (Artificer `.table--responsive` + `data-label`, tool name as card header) instead of ~3–4 screens of sideways scroll; the scoring heatmap stays a grid but scrolls inside a keyboard-reachable `.scroll-x` wrapper with an edge-fade "there's more" cue and the tool column pinned via `.table--sticky-col` (the hand-rolled sticky `.th-tool` pin is retired). The scenario tab strip no longer paints a phantom vertical scrollbar (upstream `.tabs` fix). Badges clear WCAG AA: maturity + emerging-tier badges moved to the new `.badge--steel` (fg-on-steel measured 3.4:1), and the core tier badge's text switched to `--on-accent` (was 1.7:1). The transport's Play button gained its missing `btn--primary` (rendered as native UA chrome). Upstream-first per the uniformity doctrine: five Artificer changes shimmed verbatim in `styles.css` until the first release > 0.24.2 (retirement tracked in #35; upstream artificer-design-system#424–#429)

### Added

- **Analytics disclosure** (`site/src/Disclosure.tsx`) — Fine-print note in the Disclosure view: Cloudflare Web Analytics is cookieless and aggregate-only; GitHub Pages logs visitor IPs per GitHub's privacy statement. No consent banner needed (no device storage), added for transparency
- **July 2026 reassessment** (`docs/reassessment-2026-07-23.md`) — Sweep doc covering five new entrants, the Spec Kitty refresh, and a version-drift spot-check of every tracked tool
- **Five emerging tool profiles** (`site/src/data/tools/`) — **MoAI-ADK** (Go CLI wrapping Claude Code in a SPEC-First Plan→Run→Sync lifecycle with TDD gates and per-SPEC worktrees, Apache-2.0, ~1.1K stars), **Frame** (Electron agentic development environment; a conductor agent runs multiple specs at once, each worker in its own worktree, Apache-2.0), **GRACE** (contract-first Graph-RAG methodology shipped as installable agent skills, MIT), **GAAI** (governed Discovery → backlog → autonomous Delivery daemon in tmux-isolated sessions; source-available under Elastic License 2.0, *not* OSI open source), and **Smart Ralph** (spec phases layered on the Ralph autonomous loop, MIT). All enter at emerging tier — card + heatmap row, no workflow treatment
- **Superpowers tool profile** (`site/`, `docs/tools/superpowers.md`) — New **core** tool: MIT agentic skills framework + methodology by Jesse Vincent (obra), ~214K stars; auto-triggered skills enforce brainstorm → plan → subagent TDD → review → finish across many harnesses
- **Traycer tool profile** (`site/`, `docs/tools/traycer.md`) — New **core** tool: commercial VS Code Plan → Execute → Verify layer (100K+ users) with Epic Mode (PRDs/specs/wireframes) over your choice of agent
- **MUSUBI gap entry** (`docs/gaps.md`) — Maximally-rigorous SDD framework noted as marginal (~57 stars, no commits since Jan 2026)
- **Doc-table generator** (`site/scripts/gen-doc-tables.mjs`, `npm run gen:tables` / `gen:check`) — Regenerates the mechanical `comparison.md` tables (quick comparison, feature matrix, agent config) from the tool JSONs between `<!-- GEN:* -->` sentinels, so the docs can't drift from the data. `gen:check` is wired into `npm run build` to fail on staleness; tables now scale to all tools automatically (tool-per-row)
- **Interactive comparison site** (`site/`) — Artificer-themed React + Vite single-page app that turns the research docs into four live views: lockstep workflow comparison (every core tool steps the same scenario in parallel), a sortable/filterable feature matrix, a single-hue scoring heatmap, and a decision guide, plus per-tool profiles. Data is one auto-discovered, AJV-validated JSON per tool — the matrix and heatmap are derived by aggregation, so the JSONs are the single source of truth. Deployed to GitHub Pages at <https://cameronsjo.github.io/spec-compare/>
- **Heatmap detail popover + graphical modes** (`site/`) — The scoring heatmap gained a mobile-friendly detail popover (hover/focus on desktop, tap → bottom sheet on touch) and a live mode toggle: numbers (default), a size-encoded punchcard, and a Map — an x/y scatter plotting every tool by computed quick-change vs large-scale fitness
- **Interactive decision flowchart** (`site/`) — The decision guide now renders as a re-routable flow: answered questions persist as nodes with the chosen branch lit and the road-not-taken dimmed, connected by labeled edges, with any earlier answer re-selectable
- **Opinion + version-pinning surfacing** (`site/`) — An explicit "considered opinion, not a benchmark, not affiliated" caveat across masthead/footer/views, an `assessed 2026-02-24` stamp, and each tool's pinned version shown in the heatmap and profiles (`version` is now a required field)
- **Honest footer** (`site/`) — Restructured the footer to the four-tier disclosure pattern (provenance · attribution · bias disclosure · affiliation fine print) in a two-column grid: states it's independent/unofficial and can be out of date, discloses the author's spec-driven-development/OpenSpec bias with an "open an issue" correction link, and carries the no-affiliation + trademarks line full-width
- **Artificer adaptations log** (`docs/artificer-adaptations.md`) — Record of how the site bends the Artificer design system, mirroring the feedback issues filed upstream (single-hue heatmap scale, tier-dot placement, scrollbar padding, wordmark fix, dissolve flourish)
- **Beads research** (`docs/beads.md`) — Deep analysis of Steve Yegge's distributed graph issue tracker, MCP Agent Mail, and Gas Town agent village
- **Orchestration landscape** (`docs/landscape.md`) — Comprehensive survey of 30+ multi-agent orchestration tools across 13 categories
- **Gaps analysis** (`docs/gaps.md`) — Five newly discovered SDD frameworks (GSD, Ralph Loop, Zencoder/Zenflow, Kilo Code, Conductor) plus updates to BMad v6 and OpenSpec v1.0
- **Beads + OpenSpec cheatsheet** (`docs/cheatsheet-beads-openspec.md`) — Practical setup and daily workflow guide for combining Beads with OpenSpec, including multi-agent worktree setup
- **Agent Configuration Support table** (`docs/comparison.md`) — New comparison of AGENTS.md, CLAUDE.md, SKILL.md, and slash command support across all tools
- **Expanded heatmap** (`docs/use-case-scoring.md`) — 11-tool scoring matrix across 7 dimensions including context management
- **Claude Code Agent Teams** (`docs/landscape.md`) — Full documentation of Anthropic's experimental preview (formerly hidden TeammateTool): 11 operations, 5 orchestration patterns, sub-agent comparison table
- **Git worktree ecosystem update** (`docs/git-worktree-support.md`) — Beads worktree architecture, Conductor, known challenges, three-layer model
- **ArXiv paper reference** (`docs/gaps.md`) — Academic coverage of SDD from February 2026

### Changed

- **README restructured for the 19-tool set** — The dated tool sections (Original / May 2026 / July 2026 / August 2026 additions) collapse into a single roster: Core (8) and Emerging (11) plus the two unscored gap entries, with entry dates delegated to this changelog and the reassessment docs. Adds "The Enforcement Gap" as a headline finding (Traycer / MoAI-ADK / GRACE / Memex attack it from different angles), extends the worktree-automation list with MoAI-ADK and Frame, scopes the Quick Comparison table as core-only with a pointer to the generated 19-tool table, date-stamps the Market Context claims as early-2025 signals, and rewrites the intro as an independence-first summary. The GitHub repo description ("…comparing 6 spec-driven development tools…") is superseded by matching About text proposed alongside this change
- **July 2026 sweep** — Re-verified the five new candidates and Spec Kitty against source repos on 2026-07-23; bumped `ASSESSED_AS_OF` → 2026-07-23:
  - **Spec Kitty** v3.1.9 → **v3.2.5**: charter consolidation (a single `charter.yaml` replaces four governance files), append-only event log for work-package state, coordination-topology/split-brain fixes, new CLI surfaces (`review --check-residual`, `orchestrator-api resolve-workspace`, `doctor shim-registry`); limitations now flag the breaking-change cadence. Scores/phases/scenarios unchanged — no hands-on re-eval this pass
  - Heatmap and feature matrix now span **18 tools, 8 core** (was 13/8); `data.test.ts` count invariant updated
  - Feature flags for the new entries were resolved against each README rather than assumed, which moved six of them in both directions (detailed in the sweep doc)
  - **Version drift left unbumped on purpose:** Kiro (v0.12.263 → 1.0), Spec-Kit (v0.8.18 → v0.14.1), and Superpowers (v5.1.0 → v6.1.1) each need more than a version-string edit, so they are filed as follow-up work
- **May 2026 version + status reassessment** — Re-verified all tools against source repos on 2026-05-31; bumped `ASSESSED_AS_OF` → 2026-05-31:
  - **Kiro corrected Preview → GA** (general availability since 2025-11-17): paid tiers (Pro $20 / Pro+ $40 / Power $200) + free tier, Kiro CLI, checkpointing, property-based tests; v0.9.40 → v0.12.x (Parallel Task Execution, Requirements Analysis); `parallel: true`
  - **Tessl corrected closed-beta → public** Framework + Registry; $125M Series A; repositioned as an Agent Enablement Platform; spec-as-source kept with a "shipping Framework behaves spec-anchored today" caveat
  - Spec-Kit v0.1.5 → **v0.8.18** (107K★, 30+ agents); Spec Kitty v0.13.5 → **v3.1.9** (acceptance matrix, negative invariants); BMad v6.0.2 → **v6.8.0**; OpenSpec v1.2.0 → **v1.3.1**; GSD v1.20.6 → **v1.42.3** (11.9K → 63.8K★); Kilo Code v4.148.1 → **v7.3.16**; Zencoder/Zenflow refreshed (free desktop app, control plane, auto-worktrees)
  - Heatmap/lockstep now span **13 tools, 8 core** (was 11/6); `data.test.ts` invariants updated
  - Conductor (v0.36.3) not re-verified — no public version scheme
- **`comparison.md` mechanical tables are now generated** from the tool JSONs (see Added); the hand-curated Capability Matrix is scope-noted to the original six, and the architectural-philosophy prose now folds in Superpowers + Traycer
- **`git-worktree-support.md` corrected** — dropped the now-false "Spec Kitty is the only tool with worktree support" claim; added Superpowers, Conductor, and Zencoder/Zenflow as worktree-capable
- **Bias disclosure expanded** (footer + Superpowers profile) — discloses that the author keeps a personal, unreleased rig (cadence) filed down from Superpowers after it felt too rigid, so the Superpowers assessment leans toward lighter-weight gating
- **Site toolchain bump** (`site/`) — Upgraded vite `5.4` → `6.4.2` and vitest `2.1` → `3.2.4`, pulling in esbuild `0.25.12`. Clears two medium Dependabot advisories (vite optimized-deps path traversal, esbuild dev-server SSRF) at the source; both were dev-server/build-time only and never present in the deployed static artifact. Build + 6 tests green; CI Node 20 unchanged (compatible)
- **Latest version sweep (February 24, 2026)** — Updated all tool profiles and cross-references with current versions:
  - Spec-Kit v0.1.5, Spec Kitty v0.13.5, BMad v6.0.2 (now stable), OpenSpec v1.2.0, Kiro v0.9.40, Tessl registry updates
  - GSD v1.20.6, Kilo Code v4.148.1 + CLI launch, Conductor v0.36.3
  - BMad agent count corrected from 19 → 21 across all docs
  - BMad Production Ready status updated from ⚠️ to ✅ in capability matrix
  - Kiro AI Models updated with Claude Sonnet 4.6 support
  - Heatmap updated to OpenSpec v1.2
- **OpenSpec v1.0 rewrite** (`docs/tools/openspec.md`) — Documented action-based workflow, three-layer dynamic instructions, semantic spec syncing, and unified skills directory
- **Execution layer recommendations** (`docs/recommendations.md`) — New section for Beads, Agent Teams, GSD, Conductor; four recommended stacks by team type
- **Sources expanded** (`docs/sources.md`) — 40+ new citations across Agent Teams, Beads, Agent Mail, Gas Town, GSD, Ralph Loop, Zencoder, Kilo Code, Conductor, AGENTS.md, and ArXiv paper
- **README restructured** (`README.md`) — New tools section, orchestration & execution layer docs section, updated date
- Updated TeammateTool section to Agent Teams experimental preview with full architecture documentation
- Added AGENTS.md/CLAUDE.md/SKILL.md support rows to detailed feature matrix
- Expanded use-case scoring heatmap from 6 to 11 tools with "Context Management" dimension
- Updated git worktree analysis with Beads shared database model and Conductor
- Fixed emoji table Overall scores (were inflated by 0.2–0.6)
- Updated CONTRIBUTING.md file tree to reflect actual repo structure
- Updated stale "six tools" reference in critical-analysis.md
- Added cross-references across all existing docs

## [1.0.0] - 2025-11-23

### Added

- Initial comprehensive comparison of six spec-driven development tools
- Detailed analysis of GitHub Spec-Kit
- Detailed analysis of Spec Kitty (Priivacy-ai)
- Detailed analysis of BMad Method
- Detailed analysis of OpenSpec (Fission-AI)
- Detailed analysis of Kiro
- Detailed analysis of Tessl
- Git worktree support analysis across all tools
- Comparison matrices for features, licensing, and use cases
- Architectural approaches documentation (Spec-First, Spec-Anchored, Spec-as-Source)
- Critical analysis section covering waterfall concerns, AI adherence issues, and scalability
- Decision framework for choosing appropriate tools
- Recommendations by use case (solo developers, teams, enterprise, brownfield, greenfield)
- Industry trends and future outlook
- Comprehensive source citations
- Project documentation (README, CONTRIBUTING, CHANGELOG, LICENSE)
- Git repository initialization

### Research Sources

- GitHub Spec-Kit official repository and documentation
- Spec Kitty repository and documentation
- BMad Method repository and website
- OpenSpec repository and website
- Kiro official website and documentation
- Tessl official website and blog posts
- Martin Fowler comparative analysis
- GitHub blog posts on spec-driven development
- Microsoft developer blog
- Industry articles from RedMonk, Thoughtworks, The New Stack
- Critical perspectives from Marmelab and others

[Unreleased]: https://github.com/USERNAME/spec-compare/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/USERNAME/spec-compare/releases/tag/v1.0.0
