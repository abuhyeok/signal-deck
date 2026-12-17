# Design references and adaptation

Signal is a presentation system, not a visual clone of another system. These references informed its operating principles:

| Reference | Principle adapted into Signal |
| --- | --- |
| [Material Design 3 foundations](https://m3.material.io/foundations/) | Tokens make color, typography, and theme decisions reusable across design and code. Signal uses semantic dark/light token files rather than template-level hex values. |
| [Material Design theming guidance](https://developer.android.com/codelabs/m3-design-theming) | Semantic roles must retain their purpose across themes. Signal keeps canvas, surface, text, muted text, line, and accent roles in both themes. |
| [Carbon components](https://carbondesignsystem.com/components/overview/components/) | Components are maintained as a coherent set, not isolated one-off screens. Signal documents each template’s use case and verifies gallery coverage. |
| [Carbon grid guidance](https://carbondesignsystem.com/components/tabs/usage/) | Grid alignment improves hierarchy and scanability. Signal uses a fixed 120px edge and explicit component gaps at presentation scale. |

## Signal’s own point of view

- **Calm canvas:** mostly neutral surfaces let the narrative, data, and evidence lead.
- **One accent, one job:** blue identifies orientation and important detail; it is never decorative filler.
- **Editorial hierarchy:** a slide makes one primary claim, then offers a supporting layer.
- **Evidence over ornament:** every card, process step, or image must advance the argument.
- **Theme parity:** dark and light are equally maintained render targets, not inverse afterthoughts.
