# FixShrink interactive image assets

The three final PNG assets are in place in this folder:

| File | Used by | Recommended size | Notes |
| --- | --- | --- | --- |
| `hero-visual.png` | Hero photo card | 1600 × 1200 (4:3) | Opaque artwork; fills the card behind the "Optimized preview" badge. |
| `privacy-background.png` | "Powerful. Private. Free." — background card | 1200 × 900 (4:3) | Opaque or transparent; shown in the layered photo card. |
| `privacy-foreground.png` | "Powerful. Private. Free." — foreground card | 1200 × 1000 | Artwork sits behind the existing optimization stats overlay, so keep important detail away from the top-left and bottom edges. |

The components already reference these paths:

- `components/home/hero-visual.tsx`
- `components/home/feature-stack.tsx`

If a file is ever missing, the existing SVG artwork / gradient panel remains
visible as a fallback. No placeholder or stock imagery is used.
