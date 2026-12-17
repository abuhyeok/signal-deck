# Signal PPTX upgrade

## What changed

This repository now includes [PPT Master](https://github.com/hugohe3/ppt-master) as the pinned `vendor/ppt-master` submodule. It adds an editable PowerPoint output path without replacing the existing deterministic PDF renderer.

| Need | Use | Result |
| --- | --- | --- |
| Repeatable internal brief from Markdown | Signal renderer | PDF |
| Editable client or stakeholder deck | PPT Master | Native `.pptx` |
| PDF, DOCX, spreadsheet, or mixed sources | PPT Master | Native `.pptx` |
| Branded recurring PowerPoint family | Signal Deck template in PPT Master | Reusable native PPTX structure |

The two paths deliberately remain separate. The CSS renderer is an implementation for HTML/PDF; PPT Master uses SVG and PowerPoint-native objects. The shared source of truth is Signal's visual language, not copied layout code.

## One-time setup

```sh
git submodule update --init --recursive
python3 -m pip install -r vendor/ppt-master/requirements.txt
npm run pptx:verify
```

`pptx:verify` runs PPT Master's attribution-integrity gate. Run it before relying on the bundled workflow.

PDF-source support uses PyMuPDF, which is AGPL-3.0. Review its licensing before redistributing a bundled installation. If you do not need PDF input, omit that dependency from the requirements installation in accordance with PPT Master's dependency notes.

## Signal template migration

The next implementation step is to create one reusable **Deck** template in PPT Master. It should carry these existing rules:

- 16:9 canvas; 120px outer grid and 24px component gap.
- Dark and light Signal themes, near-neutral surfaces, one blue accent, and the existing system/SF-style type hierarchy.
- The five semantic page roles: cover, statement, cards, process, and image.
- The curated Lucide icon policy: icons clarify classification or sequence; they are never decoration.
- Evidence-first composition, high contrast, generous whitespace, and no decorative gradients beyond Signal’s subtle corner glow.

Do not create the template by copying CSS values slide by slide. PPT Master requires a separate template workspace and a confirmed design brief before authoring it. In an agent chat, begin with:

> Read `vendor/ppt-master/AGENTS.md`. Create a project-scoped Deck template from this repository’s Signal design system. Treat `docs/DESIGN_SYSTEM.md`, `tokens.json`, `themes/light.tokens.json`, `src/styles.css`, and `src/render-deck.mjs` as references. Propose the reusable template brief and wait for my confirmation before writing the template.

That confirmation is intentional: it exposes decisions such as PowerPoint font fallback, whether dark/light are distinct template variants, and which Signal page roles become native layouts.

## Operating model

Use the PDF pipeline for predictable, automated artifact production. Use PPT Master where a human must continue editing in PowerPoint or source interpretation is the work. This separation keeps the fast path deterministic while giving the editable path room for richer source analysis, native tables/charts, notes, animation, and narration.

When a Signal template has been confirmed and built, give the agent the exact template workspace path together with sources. Keep each deck’s sources, generated SVGs, and exports inside its PPT Master project directory; do not place generated artifacts into `decks/`, which remains the Markdown/PDF input contract.
