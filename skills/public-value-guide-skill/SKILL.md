---
name: public-value-guide-skill
description: Help someone read, apply, and navigate the Public Value Guide, a 33-topic handbook on creating public value in government and the social sector (Mark Moore's strategic triangle, evaluation and evidence, governance and priorities, global issues, digital and technology). Use when a user asks about public value, public administration, public policy, public finance, nonprofit or social-sector management, wants a team workshop on a topic, wants to assess their organization against a topic's maturity model, or wants a topic in another language. Not for editing the repository's content, see public-value-guide-maintainer-skill for that.
---

# public-value-guide-skill — using the Public Value Guide

The Public Value Guide is a book-in-a-repo: a Markdown handbook, not software.
There is nothing to install or run. It has a preface plus 33 topics in five parts,
written for leaders of public and social-sector organizations worldwide
(national, regional and local government, nonprofits, social enterprises,
multilateral bodies). If the user wants to change the book itself, use
`public-value-guide-maintainer-skill`.

## Where things are

| Path | What it holds |
|---|---|
| `README.md` | Table of contents with a link to every topic. Start here. |
| `INDEX.md` | Concepts and frameworks mapped to topic numbers. |
| `GLOSSARY.md` | A-Z definitions, each pointing to its home topic. |
| `locales/en-gb-oxendict/topics/<NN-NN-slug>/index.md` | One topic in the canonical locale (Oxford English). |
| `locales/<locale>/topics/...` | The same topics translated or adapted (94 locale directories). |
| `spec/maturity-model.md` | The shared five-level maturity scale. |
| `llms.txt`, `llms.json` | Machine-readable inventory of topics and locales with raw links. |

Parts: 1 Foundations (1.1-1.5), 2 Evaluation and Evidence (2.1-2.6),
3 Systems, Governance and Priorities (3.x), 4 Global and Societal Issues (4.x),
5 Digital, Software, and Technology (5.x), plus `00-01-preface`.

## Routing a question

1. Look the concept up in `INDEX.md` or `GLOSSARY.md`, or scan the `README.md` table of contents.
2. Open the topic's `index.md` under `locales/en-gb-oxendict/topics/` (or the user's locale; list `locales/` to see what exists, and fall back to `en-001` or `en-gb-oxendict` if theirs is missing).
3. Answer from that topic's text and name the topic ("Topic 2.2 - Social Cost-Benefit and Cost-Effectiveness Analysis"). If a question spans topics, read each.
4. If the book does not cover it, say so rather than presenting general knowledge as the book's position.

Every topic has the same 13-part shape: bold thesis, why it matters, core concepts,
best practices (8-12), exactly six discussion questions, a fictional worked example,
four sector lenses (local government, national government, social sector and nonprofit,
multilateral and international), common failure modes, a five-column maturity table,
a checklist (6-12 items), key sources, and references. Use the part that fits the ask.

## Common tasks

- **Run a team workshop.** Use a topic's `## Questions to discuss with your team`: walk through all six in order, or pick the two or three that fit the user's situation. Each has a briefing.
- **Assess maturity.** Use the topic's `## Maturity model` (Initiate, Develop, Standardize, Manage, Orchestrate; see `spec/maturity-model.md`). Ask which row matches current practice, then offer the `## Checklist` as next steps.
- **Apply a sector lens.** Lead with the `## Four sector lenses` entry matching the user's organization; ask if unknown.
- **Find a source.** Each topic lists Wikipedia-based references and key sources; cite those, and do not invent others.
- **Cite the book.** `CITATION.cff` at the repo root gives the citation metadata.

## Troubleshooting

- Topic path not found: slugs are number-prefixed (`02-02-...`); copy them from `README.md`, not from memory.
- A translation reads differently from the English: the canonical text is `en-gb-oxendict`; other locales are derived, so check it when precision matters.
- Wikipedia links in a topic may rot over time; that is a maintainer concern (`bin/check --links`).
