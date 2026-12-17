# Presentation Design System

A reusable 1920 × 1080 (16:9) presentation system with two complementary outputs:

- **PDF** — deterministic Markdown → HTML → PDF for repeatable briefing decks.
- **PPTX** — agent-authored, natively editable PowerPoint decks through the bundled [PPT Master](vendor/ppt-master) workflow.

Both outputs use the same Signal design principles: calm surfaces, editorial hierarchy, and evidence-first composition.

## Design system at a glance

The system is governed by two token sets, a fixed 120px presentation grid, and five information templates. Read the [design-system reference](docs/DESIGN_SYSTEM.md) for the visual rules, template selection guide, and source-of-truth files; see [references and adaptation](docs/REFERENCES.md) for the principles that informed Signal.

- **Dark + light tokens:** [dark](tokens.json) / [light](themes/light.tokens.json)
- **UX writing system:** [shared rules and product terminology](docs/UX_WRITING_SYSTEM.md)
- **HTML deck patterns:** [layout variation, motion timing, internal-sharing tone](docs/HTML_DECK_PATTERNS.md)
- **Template engine:** [renderer](src/render-deck.mjs) / [styles](src/styles.css)
- **Curated icons:** [Lucide SVG set](assets/icons) / [attribution](docs/ATTRIBUTIONS.md)
- **AI change guide:** [AGENTS.md](AGENTS.md)
- **Visual regression check:** `npm run check:system && npm run gallery`

### Ask AI to change the system

Use this prompt with Codex or another repository-aware AI agent:

> Read `AGENTS.md` and `docs/DESIGN_SYSTEM.md`. Update [token/template] for [reason]. Preserve dark and light mode, regenerate the gallery, run the checks, and summarize changed visual rules.

## Template gallery

Every template is rendered and tested in both themes. The generated files below are the exact 1920 × 1080 output, not mockups.

| Template | Dark mode | Light mode |
| --- | --- | --- |
| Cover | ![Dark cover](assets/templates/dark-1.png) | ![Light cover](assets/templates/light-1.png) |
| Statement | ![Dark statement](assets/templates/dark-2.png) | ![Light statement](assets/templates/light-2.png) |
| Cards | ![Dark cards](assets/templates/dark-3.png) | ![Light cards](assets/templates/light-3.png) |
| Process | ![Dark process](assets/templates/dark-4.png) | ![Light process](assets/templates/light-4.png) |

Use a template gallery deck locally with `npm run gallery`. Theme selection is controlled by `meta.theme` in the JSON content contract (`dark` is the default; `light` is also supported).

## Create a presentation from a folder

1. Create a folder under `decks/`, such as [`decks/example`](decks/example), and upload every source file for that presentation into it.
2. Add a required `brief.md`: use one `#` title, an optional opening paragraph, then `##` headings. Bullets become card slides and numbered lists become process slides. Put images in `assets/` and reference them with `![caption](assets/image.png)` to create an image slide.
3. Push the folder. On GitHub, open **Actions** → **Generate presentation PDF** → **Run workflow**, then enter the folder path (for example `decks/client-launch`).
4. Download the `presentation-pdf-…` artifact from that run.

No slide layout or CSS needs to be written. The workflow compiles the folder’s Markdown and assets → structured content → deterministic HTML → PDF. Locally, run `npm run build -- --input decks/example`; its output is `dist/example/presentation.pdf`.

## What is governed

- `tokens.json` — visual decisions: color, typography, spacing, geometry, and viewport.
- `presentation.schema.json` — the contract AI or a writer must meet. It limits title and body length and does not expose any styling fields.
- `src/styles.css` — reusable visual primitives and four presentation templates.
- `decks/<deck-name>/` — a self-contained presentation package: required `brief.md` plus optional `assets/`.
- `src/build-content.mjs` — converts Markdown sections into the presentation content contract.
- `src/render-deck.mjs` — compiles structured content into `deck.html`.
- `export-pdf.mjs` — renders the HTML into a PDF using headless Chromium.

## Templates

`cover`, `statement`, `cards` (2–4 cards), and `process` (3–5 steps). Add a new template only when a new information pattern cannot be expressed through an existing component.

## Build

```sh
npm install
npx playwright install chromium
npm run build
```

The generated file is `dist/presentation.pdf`.

## Create an editable PowerPoint deck

The PDF renderer remains the best choice when repeatability matters most. Use the PPTX workflow when a recipient must edit the deck in PowerPoint, or when the source is a PDF, DOCX, spreadsheet, or mixed research package.

1. Fetch the bundled workflow after cloning this repository:

   ```sh
   git submodule update --init --recursive
   python3 -m pip install -r vendor/ppt-master/requirements.txt
   npm run pptx:verify
   ```

2. Place source material in `vendor/ppt-master/projects/<deck-name>/sources/`.
3. Open this repository with an agent-capable editor and ask it to read `vendor/ppt-master/AGENTS.md`, then create a PPTX from those sources using the **Signal** template once it has been created.

The workflow produces editable `.pptx` files under its project `exports/` folder. See [the PPTX upgrade guide](docs/PPTX_UPGRADE.md) for the division of responsibilities, template migration, and the PDF-source licensing note.
