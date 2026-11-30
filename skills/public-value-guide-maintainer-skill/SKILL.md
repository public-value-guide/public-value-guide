---
name: public-value-guide-maintainer-skill
description: Maintain the Public Value Guide repository itself, a spec-driven Markdown book (33 topics plus preface in 94 locale directories). Use when writing, reviewing, translating, localizing, renumbering, or restructuring topics, updating GLOSSARY/INDEX/README, running the bin/check quality gates, regenerating llms.txt, or publishing the site. Trigger on "write topic", "review topic", "localize", "renumber", "bin/check", or any reference to spec/index.md or AGENTS.md. For simply reading or applying the book, see public-value-guide-skill.
---

# public-value-guide-maintainer-skill

The repo is content plus a thin Python toolchain. `spec/index.md` is the source of
truth; where any other file (including this one) disagrees, the spec wins, so fix
the file or change the spec deliberately in the same commit. Read `AGENTS.md` and
all of `spec/` before editing.

## Layout

| Path | Role |
|---|---|
| `spec/index.md` | Governing spec: layout (s2), topic template (s3), manifest (s4), locales and peer ids (s4a), citation rules (s6), consistency (s7), definition of done (s8), gates (s10), renumbering (s11). |
| `spec/maturity-model.md`, `spec/oxford-spelling.md` | Shared maturity scale; canonical spelling contract. |
| `AGENTS.md`, `CLAUDE.md`, `AGENTS/` | Agent rules (CLAUDE.md is a pointer) and four role cards: researcher, topic-author, reviewer, reference-editor. |
| `STYLE_GUIDE.md`, `GLOSSARY.md`, `INDEX.md`, `README.md` | Style contract and reference matter; README holds the table of contents. |
| `plan.md`, `tasks.md` | Phased plan and live checklist; update tasks.md in the same change as the work. |
| `_sources/research-notes.md` | Research grounding; verify sources before citing. |
| `locales/<locale>/topics/<NN-NN-slug>/{index.md,.locale-peer-id}` | The content. Canonical locale is `en-gb-oxendict`. |
| `bin/` | `check`, `build-llms`, `publish`, plus locale helpers vendored from `sixarm/locale-help` (`locale-peer-id`, `grep-locale-peer-id`, `slug-case`, `markdown-read-to-headline`). |
| `tools/gen_sitemap.py`, `sitemap.xml`, `sitemaps/` | Sitemap and hreflang generation. |
| `public-value-guide.github.io/` | Site folder, pushed to its own repo by `bin/publish`. |
| `skills/` | These two skills. |

## Commands

```sh
bin/check            # offline gates: locale names, completeness, structure, peer ids, cross-ref titles
bin/check --links    # also resolves every Wikipedia slug (network; CI runs it weekly)
bin/build-llms       # regenerate llms.txt and llms.json; commit them, never hand-edit
bin/publish --dry-run   # subtree-split the site folder to the site repo (SITE_REMOTE overrides the target)
```

CI (`.github/workflows/check.yml`) runs `bin/check` and fails if `bin/build-llms`
leaves a diff; `publish-site.yml` deploys the site. Run `bin/check` and
`bin/build-llms` before every commit.

## Hard rules (AGENTS.md, spec s6-s8)

1. Never invent sources, URLs, statistics, or quotations; describe unverifiable figures qualitatively.
2. Verify every Wikipedia link resolves; 5-12 per topic, each also in `## References`.
3. Keep the 13-section template exactly: exactly six discussion questions, four sector lenses in fixed order, 8-12 best practices, 3-5 maturity rows, 6-12 checklist items.
4. One writer per file; work serially (AGENTS.md says no subagents or fan-outs here).
5. Adding or renaming a term or topic updates `README.md`, `GLOSSARY.md`, and `INDEX.md` together.
6. Cross-references carry number and title, never a bare number.
7. `.locale-peer-id` files are immutable; a translation reuses its source topic's id.
8. Fictional worked examples only; no real named institution.
9. About 3,000-3,500 words of substantive prose per topic, reached by depth.

## Workflows

- **New topic:** spec s3-s6, research notes, draft in `en-gb-oxendict`, register terms, tick `tasks.md`, review against the s10 gates, only then localize.
- **Localize:** `en-gb`, `en-us`, `en-001` adapt spelling and formats; other locales translate fully while preserving all 13 sections. Write only `index.md`; never touch `.locale-peer-id`. Flag uncertain terms for human review.
- **Renumber:** highest risk. Follow spec s11: commit first, one old-to-new slug table, two-phase rename, remap every locale, rebuild README, rerun the gate.
- **Add a locale:** follow spec s4a naming (`<lang>-<region>`), scaffold every topic directory with the matching peer id, then register it on the site.

## Pitfalls

- AGENTS.md still says "60 locales" while `locales/` has 94 directories; trust the filesystem and the s4a table, and fix the doc when touching it.
- After parallel work, verify what reached disk before re-running.
- The checkout may be on a non-main branch from another session; check `git branch` before committing.
