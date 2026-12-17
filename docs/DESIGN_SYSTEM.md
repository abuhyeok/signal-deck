# Presentation Design System

## Purpose

This system produces consistent 1920 × 1080 (16:9) PDF presentations from a folder of content. It separates **content** (a deck folder) from **visual decisions** (tokens, templates, and styles). Its design language is called **Signal**: calm surfaces, editorial hierarchy, and evidence-first composition.

## Visual language

| Decision | Rule |
| --- | --- |
| Canvas | Dark: `#050506`; Light: `#f5f5f7` |
| Text | Near-white or near-black; muted text carries supporting information only |
| Accent | One blue action/detail color per theme |
| Typography | Pretendard Variable (Korean + Latin), falling back to Apple SD Gothic Neo / Noto Sans KR; large, tight display type; compact labels |
| Grid | Fixed 120px edge; 24px component gap; 28px card radius |
| Tone | Minimal, high contrast, generous space, no decorative gradients beyond the subtle corner glow |

Read [references and adaptation](REFERENCES.md) to understand what Signal adopted and what it deliberately made its own.

## Templates

| Template | Best use | Content rule |
| --- | --- | --- |
| `cover` | Opening promise | One title and one concise subtitle |
| `statement` | A pivotal insight | One idea; no competing detail |
| `cards` | 2–4 comparable points | Headline + short explanation per card |
| `process` | 3–5 ordered steps | Verb-led steps with a clear sequence |
| `image` | Evidence or a visual story | One image, title, and caption |

## HTML deck patterns

For hand-built HTML decks (video, flow diagrams, stepped reveals) that the five templates cannot express, follow [HTML deck patterns](HTML_DECK_PATTERNS.md): two delivery modes (stepped vs. advance-only), ten layout patterns with a no-more-than-two-in-a-row rule, entrance-motion timing, and the tone rules for internal sharing.

## Typography

Signal uses [Pretendard](https://github.com/orioncactus/pretendard) (SIL Open Font License 1.1) so Korean and Latin text share one typeface on every machine, including the Linux runner that builds PDFs in GitHub Actions. The family and the webfont URL live in `tokens.json` (`type.family`, `type.webfont`). The renderer links the webfont, and the PDF and gallery exports wait for `document.fonts.ready` before capture. Korean text uses `word-break: keep-all` so lines break between words, never inside one. Display and title tracking is −0.032em with 1.1–1.16 line height, looser than the earlier SF-tuned values, because Hangul glyphs fill the full em box. Hand-built HTML decks add the same `<link>` (see [HTML deck patterns](HTML_DECK_PATTERNS.md#폰트)).

## Icons

Signal uses a deliberately small Lucide SVG set: `sparkles`, `lightbulb`, `layers-3`, `grid-3x3`, `route`, `image`, `chart-no-axes-combined`, and `circle-check-big`. Use an icon only when it improves classification or sequence recognition; never use it as decoration. Icons inherit the semantic `accent` token and work in both themes. See [attributions](ATTRIBUTIONS.md).

## Source of truth

- Dark theme: [`tokens.json`](../tokens.json)
- Light theme: [`themes/light.tokens.json`](../themes/light.tokens.json)
- Component behavior: [`src/styles.css`](../src/styles.css) and [`src/render-deck.mjs`](../src/render-deck.mjs)
- Approved template coverage: [`examples/template-gallery-dark.json`](../examples/template-gallery-dark.json) and [`examples/template-gallery-light.json`](../examples/template-gallery-light.json)

Run `npm run check:system` after token or template changes. Run `npm run gallery` to regenerate the visual proof shown in the README.
