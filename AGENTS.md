# AI contributor guide

Use this guide when inspecting or modifying this presentation system.

## Output selection

- Use the local HTML/PDF pipeline for deterministic Markdown-to-PDF decks.
- Use `vendor/ppt-master` only when the requested deliverable is a natively editable `.pptx`, a source document must be interpreted by an agent, or PowerPoint-native features are needed.
- Before any work inside `vendor/ppt-master`, read `vendor/ppt-master/AGENTS.md` and follow its routed workflow. The vendor workflow owns its own quality gates and template-creation confirmation gate.
- Signal is the governing visual language for both outputs. Do not copy the existing CSS into PPT Master; create a dedicated reusable PPT Master Deck template from Signal’s tokens, grid, template grammar, and curated icon policy.

1. Read `docs/DESIGN_SYSTEM.md`, `docs/UX_WRITING_SYSTEM.md`, `tokens.json`, `themes/light.tokens.json`, `src/styles.css`, and `src/render-deck.mjs` before making visual or content changes.
2. Treat `tokens.json` and `themes/light.tokens.json` as the color source of truth. Do not introduce one-off colors, typefaces, or spacing values unless the change is also documented as a token decision.
3. Keep the template contract narrow: change a template only when the information pattern cannot be expressed by `cover`, `statement`, `cards`, `process`, or `image`.
4. After a visual change, run `npm run check:system`, `npm run gallery`, and `npm run build -- --input decks/example`. Inspect the dark and light gallery images before committing.
5. When changing the system—not a specific deck—update `docs/DESIGN_SYSTEM.md` and the README gallery so people can see and review the decision.
6. Use only the curated Lucide set in `assets/icons/`. Run `npm run build:icons` after changing it, document the semantic reason, and keep icon use subordinate to the slide’s primary claim.
7. Apply `docs/UX_WRITING_SYSTEM.md` to every deck brief. Product-specific terminology and policy wording take precedence over the shared writing rules.
8. For hand-built HTML decks, follow `docs/HTML_DECK_PATTERNS.md` for layout variation, motion timing, and internal-sharing tone.

## Useful request format

Tell an AI agent: “Read `AGENTS.md` and `docs/DESIGN_SYSTEM.md`. Update [token/template] for [reason]. Preserve dark and light mode, regenerate the gallery, run the checks, and summarize changed visual rules.”
