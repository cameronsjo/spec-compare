# Spec-Driven Development Tools Comparison

Independent research comparing **24 spec-driven development (SDD) tools** for AI-assisted coding — 8 with full workflow treatment, 16 emerging — plus the surrounding agent-orchestration and execution layer. Feature matrices, use-case scoring, git-worktree analysis, decision frameworks, and an interactive comparison site, all derived from the research docs in this repo.

> A considered opinion, not a benchmark. This project is independent and unaffiliated with every vendor tracked. Where a tool's own people were involved, the entry says so up front:
>
> - **[Memex](docs/memex-review.md):** the vendor initiated contact and asked for feedback on Memex.
> - **[SpecWeave](docs/gaps.md#specweave-anton-abyzovspecweave):** its maintainer requested the profile ([#57](https://github.com/cameronsjo/spec-compare/issues/57)).
> - **[RPAC](docs/gaps.md#rpac-eai-orgagent-toolkit):** an agent-toolkit contributor wrote the first draft ([#80](https://github.com/cameronsjo/spec-compare/pull/80)). Tier and scores are this project's.
> - **[Loom](docs/landscape.md#10-context--memory):** someone who works on Loom suggested its Context & Memory row ([#85](https://github.com/cameronsjo/spec-compare/issues/85)). Landscape rows carry no scores.
> - **Watch-list entries** in [docs/gaps.md](docs/gaps.md) that their own authors submitted (archiet-microcodegen, reqlan, SpecBuddy, Consort, Enso Method, Speclr, nTra) say so in the entry. They carry no scores.

## Live site

An interactive, Artificer-themed visualizer of this research:
**[cameronsjo.github.io/spec-compare](https://cameronsjo.github.io/spec-compare/)**

[![The deck: every tool as a trading card with its seven use-case scores](docs/assets/deck.png)](https://cameronsjo.github.io/spec-compare/)

- **The deck** — every tool as a trading card: its seven use-case scores as stat bars, its best kind of work, and its overall score. Filter to core or emerging tools.
- **Face-off** — pick any two cards to see who wins each kind of work, a one-line verdict, and (for two core tools) the same change run through both, step by step. Every matchup has its own link, such as `#/vs/openspec/spec-kit`.
- **Scores** — all twenty-four tools across seven use-case dimensions, color-graded 1–5, with the sortable, filterable feature matrix one tap away.
- **Guide** — an interactive flowchart that walks you to a recommended tool.
- **Tool profiles** — per-tool metadata, scores, key features, and limitations. Core tools add a workflow player you can step through.

Every value is extracted from the research docs below — no fabricated attributes.

### Developing the site

The site lives in [`site/`](site/) — a React + Vite + TypeScript app on a vendored copy of the Artificer design system. Each tool is one JSON file under `site/src/data/tools/`, auto-discovered and AJV-validated against `schema.json`; the matrix and heatmap are *derived* by aggregating across those files (single source of truth).

```bash
cd site
npm install
npm run dev        # local dev server
npm run validate   # AJV-validate every tool JSON + cross-tool invariants
npm run build      # validate → tsc → vite build (outputs site/dist/)
npm run preview    # serve the production build locally
npm run check:tab-focus # build, start a temporary preview, check tab focus, stop preview
```

The browser check uses the declared Playwright dependency. Install its browser
once with `npx playwright install chromium`, or reuse system Chrome with
`PLAYWRIGHT_CHROMIUM_CHANNEL=chrome npm run check:tab-focus`. It checks the
first/last scenario tab and the full inset ring at 1280px and 390px; no manually
started server or `NODE_PATH` is needed. Set `PREVIEW_URL` only to check an
already-running production preview instead.

`KNOWN_BAD_NAVIGATION=1 PLAYWRIGHT_CHROMIUM_CHANNEL=chrome npm run check:tab-focus`
is a negative control: it disables the tab keyboard helper and must fail the
Home/End target assertion, not pass by measuring a still-focused first tab.

Pushing to `main` builds and publishes `site/dist/` to GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## The tracked set

**Core** tools get the full treatment — workflow graphs, per-scenario walkthroughs, heatmap scores. **Emerging** tools get a profile card and heatmap row only. When each entered (and every re-verification since) is dated in the [CHANGELOG](CHANGELOG.md) and the reassessment docs.

### Core (8)

- **GitHub Spec-Kit** - Open-source CLI toolkit for greenfield projects
- **Spec Kitty** - Community fork with built-in git worktree orchestration
- **BMad Method** - Enterprise framework with 21 specialized AI agents
- **OpenSpec** - Lightweight change-management for brownfield projects
- **Kiro** - AWS-backed agentic IDE, GA since Nov 2025 (paid tiers + CLI)
- **Tessl** - Spec-as-source platform; public Framework + Registry ($125M raised)
- **Superpowers** - MIT skills framework + methodology; brainstorm → plan → subagent TDD (~279K stars)
- **Traycer** - Commercial VS Code Plan → Execute → Verify layer over your agent (100K+ users)

### Emerging (16)

- **GSD** - Meta-prompting SDD system with wave-based context management (63.8K stars)
- **Ralph Loop** - Stateless iterative execution pattern by Geoffrey Huntley
- **Zencoder/Zenflow** - Commercial SDD control plane; free Zenflow desktop app
- **Kilo Code** - Open-source agentic platform with Memory Bank ($8M seed, 1.5M users)
- **Conductor** - macOS parallel agent runner using git worktrees
- **MoAI-ADK** - Go CLI wrapping Claude Code in a SPEC-First Plan→Run→Sync lifecycle with TDD gates (~1.1K stars)
- **Frame** - Electron "Agentic Development Environment" orchestrating parallel agents in isolated worktrees
- **GRACE** - Contract-first Graph-RAG methodology as installable agent skills (XML artifacts, drift detection)
- **GAAI** - Governed autonomous delivery: Discovery → git-tracked backlog → Delivery daemon (source-available, ELv2)
- **Smart Ralph** - Claude Code/Codex plugin layering spec phases on the Ralph autonomous loop
- **Memex** - Fair-code Specify & Verify platform: specs as a typed decision database with CI-verified acceptance criteria and a knowledge graph (Mindset AI; solicited review, see [disclosure](docs/memex-review.md))
- **Matt Pocock's Skills** - MIT skill collection: grill → spec → tickets → TDD, composable and deliberately not a framework (~268K stars)
- **SpecDD** - Apache-2.0 framework of colocated `.sdd` specs resolved by path, with write-authority boundaries and a gradual adoption path for existing code (40 stars, v1.6; assessed from its docs)
- **gstack** - MIT role-based skill bundle for Claude Code: office hours → plan reviews → review, QA, ship; adjacent to SDD, with no in-repo spec (~142K stars; assessed from its docs)
- **SpecWeave** - MIT CLI: one `spec.md` per task, an append-only evidence ledger, and handoff between agents and accounts (173 stars, v3.2.2; assessed from its source)
- **RPAC (agent-toolkit)** - MIT skill collection: Refine → Plan → Act → Consolidate, a fresh session and a file handoff per phase; adjacent to SDD (~108 stars; submitted by a contributor, see [disclosure](docs/gaps.md#rpac-eai-orgagent-toolkit))

Several **gap entries** are tracked in prose but not scored: **PromptX** (AI agent context platform via MCP), **MUSUBI** (maximally-rigorous SDD framework, ~57 stars, stalled), and a watch list of early or closed-source tools marked *(marginal)*, each with a revisit trigger — see [docs/gaps.md](docs/gaps.md).

## Key Findings

### The Modification Problem

**Critical Gap:** Most SDD tools excel when requirements are clear upfront but struggle with iterative changes like "change button from blue to green."

- **OpenSpec** - Purpose-built for modifications with delta format (ADDED, MODIFIED, REMOVED)
- **Tessl** - Spec-as-source enables edit-and-regenerate (Framework now public)
- **Spec-Kit** - Requires `/speckit.clarify` workaround, not optimized for small changes
- **Kiro/BMad** - "Sledgehammer to crack a nut" problem for trivial changes

See [Iterative Development Analysis](docs/iterative-development.md) and [Use Case Scoring](docs/use-case-scoring.md) for details.

### The Enforcement Gap

**Agents ignore specs.** Writing the spec is the easy half; most tools have nothing that *makes* the implementation honor it. The newest entrants all attack this from different angles — Traycer's Verify phase, MoAI-ADK's TDD gates, GRACE's drift detection, and Memex's per-criterion CI-verified acceptance criteria (the most direct design, and the least proven). See [Critical Analysis](docs/critical-analysis.md) and the [Memex review](docs/memex-review.md).

### Git Worktree Support

**Spec Kitty pioneered built-in git worktree support among SDD tools** (Superpowers, Conductor, Zencoder/Zenflow, MoAI-ADK, and Frame now automate worktrees too), enabling:
- Automatic worktree creation per feature
- Parallel feature isolation without branch switching
- Automated cleanup on merge

### SDD Maturity Levels

1. **Spec-First**: Specs precede coding but are discarded (Spec-Kit, Kiro, BMad)
2. **Spec-Anchored**: Specs persist and evolve (OpenSpec, Spec Kitty)
3. **Spec-as-Source**: Only specs are edited, code auto-generates (Tessl)

## Documentation

The research is organized into focused, digestible documents:

### Individual Tool Profiles
- [GitHub Spec-Kit](docs/tools/spec-kit.md) - Open-source CLI toolkit
- [Spec Kitty](docs/tools/spec-kitty.md) - Community fork with worktree support
- [BMad Method](docs/tools/bmad-method.md) - Enterprise framework with 21 agents
- [OpenSpec](docs/tools/openspec.md) - Lightweight change management
- [Kiro](docs/tools/kiro.md) - AWS-backed agentic IDE (GA)
- [Tessl](docs/tools/tessl.md) - Spec-as-source platform (public Framework + Registry)
- [Superpowers](docs/tools/superpowers.md) - Auto-triggered skills + methodology, any harness
- [Traycer](docs/tools/traycer.md) - Spec-driven Plan → Execute → Verify layer (VS Code)
- [GSD (Get Shit Done)](docs/tools/gsd.md) - Context-engineered SDD for solo developers
- [Ralph Loop](docs/tools/ralph-loop.md) - Stateless iterative execution pattern

### Analysis & Recommendations

- [Comparison Matrices](docs/comparison.md) - Side-by-side feature comparisons (incl. AGENTS.md support)
- [Use Case Scoring](docs/use-case-scoring.md) - 12 real-world scenarios graded + expanded 24-tool heatmap
- [Iterative Development](docs/iterative-development.md) - Spec modification workflows
- [Git Worktree Support](docs/git-worktree-support.md) - Detailed worktree analysis (updated with Beads, Conductor)
- [Recommendations](docs/recommendations.md) - Decision frameworks by use case
- [Critical Analysis](docs/critical-analysis.md) - Concerns, critiques, and future outlook
- [Sources](docs/sources.md) - All citations and references

### Orchestration & Execution Layer
- [Orchestration Landscape](docs/landscape.md) - 30+ multi-agent tools surveyed, including Claude Code Agent Teams
- [Beads, Agent Mail & Gas Town](docs/beads.md) - Agent memory, messaging, and multi-agent villages
- [Gaps: New Frameworks](docs/gaps.md) - Zencoder, Kilo Code, Conductor, PromptX, MUSUBI (GSD, Ralph Loop, Superpowers & Traycer promoted to full profiles)
- [May 2026 Reassessment](docs/reassessment-2026-05-31.md) - Version/status re-verification + new-tool findings
- [July 2026 Reassessment](docs/reassessment-2026-07-23.md) - Five emerging additions + version spot-check
- [August 2026 Reassessment](docs/reassessment-2026-08-28.md) - Version-refresh sweep: 11 pins bumped, workflow shapes confirmed
- [Memex Review](docs/memex-review.md) - August 2026 solicited product review (disclosure inside) — emerging-tier verdict
- [Beads + OpenSpec Cheatsheet](docs/cheatsheet-beads-openspec.md) - Practical setup and daily workflow

## Quick Comparison (core tools)

The full 24-tool version of this table is generated from the tool data in [docs/comparison.md](docs/comparison.md).

| Tool | License | Git Worktrees | Best For | Maturity |
|------|---------|---------------|----------|----------|
| **Spec-Kit** | Open Source | No | Greenfield projects | Production (v1.0.1) |
| **Spec Kitty** | Open Source | **Yes** | Parallel development | Active Dev (v3.2.5) |
| **BMad Method** | Open Source | No | Enterprise workflows | Stable (v6.11.0) |
| **OpenSpec** | MIT | No | Brownfield changes | Production (v2.4.1) |
| **Kiro** | Proprietary | No | IDE experience | GA (v1.0.x) |
| **Tessl** | Proprietary | No | Spec-as-source | Active Dev (public) |
| **Superpowers** | MIT | **Yes** | Disciplined autonomous dev | Active Dev (v6.3.0) |
| **Traycer** | Proprietary | No | Plan-first orchestration | Active Dev |

> **Versions current as of 2026-08-28.** The August sweep resolved the drift the July sweep had deferred — Kiro, Spec-Kit, and Superpowers are all bumped in place, with their workflow shapes re-confirmed rather than assumed — see [the sweep doc](docs/reassessment-2026-08-28.md#part-a--version-drift-tracked-tools).

## Recommendations

### For Git Worktree Users

**Use Spec Kitty** - The most complete built-in worktree management + parallel feature isolation among SDD tools (Superpowers also automates worktrees via its skill).

### For Simplicity
**Use OpenSpec** - Lightweight change management without excessive overhead.

### For Enterprise
**Use BMad Method** - Comprehensive workflows with 21 specialized agents.

### For Greenfield Projects
**Use Spec-Kit** - Battle-tested, constitution-driven development.

### For Experimentation
**Try Kiro or Tessl** - Kiro is GA (free tier + paid); Tessl's Framework + Registry is now public.

## Critical Perspectives

The research includes analysis of:
- **The Waterfall Question**: Does SDD reintroduce waterfall bureaucracy?
- **AI Adherence Issues**: Agents frequently ignore specifications
- **Scalability Concerns**: Unclear when SDD adds value vs. overhead
- **Historical Parallels**: Similarities to failed Model-Driven Development (MDD)

## Market Context

The early-2025 signals that framed this research, kept for provenance:

- 25% of Y Combinator's Winter 2025 cohort reported 95% AI-generated codebases
- Industry leaders predicted developers "won't look at code" by 2027
- Specifications pitched as "the fundamental unit of programming"

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for version history and changes.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Sources

All research is compiled from publicly available sources including:
- Official tool documentation and repositories
- Industry blog posts and articles
- Comparative analyses from Martin Fowler, Medium, and others
- Critical perspectives from Marmelab, RedMonk, and Thoughtworks

Full source citations are available in [docs/sources.md](docs/sources.md).

## Contact

For questions, issues, or suggestions, please open an issue on GitHub.

---

**Last Updated:** 2026-11-20
