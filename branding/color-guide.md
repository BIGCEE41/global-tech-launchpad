# Color Guide — Global Tech Launchpad

Modern dark tech look: midnight-black background, electric blue as the
action colour, ai purple and cyber cyan for highlights.

## Palette

| Token            | Hex       | Usage |
|------------------|-----------|-------|
| `midnight-black` | `#0A0F1E` | Page background, logo tile |
| `electric-blue`  | `#0078D4` | Primary buttons, links, progress |
| `ai-purple`    | `#7B61FF` | Secondary accents, gradients, Pro badge |
| `cyber-cyan`     | `#00E5FF` | Highlights, sparks, success moments |
| `white`          | `#FFFFFF` | Headings, primary text |

Supporting tones (unchanged): `surface` `#111827` for cards, panels and
nav; `border` `#1E293B` for card borders and dividers; `muted` `#94A3B8`
for secondary text and captions; `danger` `#EF4444` for errors and
destructive actions.

## CSS variables

```css
--midnight-black: #0A0F1E;
--electric-blue: #0078D4;
--ai-purple: #7B61FF;
--cyber-cyan: #00E5FF;
--white: #FFFFFF;
```

Defined in `apps/web/app/globals.css`.

## Rules

1. **Electric blue is the only action colour.** Links, primary buttons
   and progress bars are electric blue; never use ai purple or cyber
   cyan for a clickable action.
2. **AI Purple is for identity** — gradients, the Pro badge, brand
   moments. **Cyber cyan is for celebration only** — certificates,
   streaks, highlights.
3. **Text contrast:** body text on `midnight-black`/`surface` must stay
   at `#94A3B8` or lighter. Never use pure black text on the dark
   background.
4. **Light surfaces** (certificates, invoices) invert the scheme: white
   background, `midnight-black` text, electric-blue accents.

## Tailwind tokens

Defined in `apps/web/tailwind.config.ts` as `ink`, `surface`, `accent`
and `gold` — update them to the new tokens when the config is next
touched.
