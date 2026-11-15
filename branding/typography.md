# Typography — Global Tech Launchpad

## Font pairing

| Role | Font | Why |
|------|------|-----|
| Headings / display | **Space Grotesk** | Geometric, technical, distinctive — reads as "future of work" |
| Body / UI | **Inter** | Neutral, highly legible at small sizes, great for dashboards |
| Code | **JetBrains Mono** (fallback: ui-monospace) | Code samples, certificates, terminal-style UI |

Load via Google Fonts in production; the app falls back to system fonts
(`ui-sans-serif`, `system-ui`) when offline.

## Type scale

| Token | Size / line-height | Usage |
|-------|--------------------|-------|
| Display | 60px / 1.05 | Landing hero (desktop) |
| H1 | 36px / 1.15 | Page titles |
| H2 | 30px / 1.25 | Section headings |
| H3 | 20px / 1.35 | Card titles |
| Body | 16px / 1.6 | Paragraphs |
| Small | 14px / 1.5 | UI labels, meta |
| Caption | 12px / 1.4 | Footnotes, timestamps |

## Rules

1. Headings are **bold** (700) in Space Grotesk; never use light weights
   for headings on the dark background.
2. Body copy is Inter at 16px with 1.6 line-height — long lessons must
   stay readable on phones.
3. Numbers that matter (prices, scores, progress %) are bold and in the
   display font.
4. Never set body text below 14px except captions.
