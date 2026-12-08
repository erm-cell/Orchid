# DESIGN.md — Pelangi Orchid

Direction: warm, florist-like, a little editorial. Cream paper background, deep plum text, and the five palette colors used like a rainbow ("pelangi"). Serif headings echo the serif name in the palette sheet. Not based on live UXKIN examples; based on the client palette and the madameflorist.com reference (serif brand feel, product collections, contact block with hours and map, social links).

## Color

Palette comes from the client's palette sheet (values read from the image, close approximations).

| Token | Value | Role |
|---|---|---|
| `--cream` | `#F3E1D3` | Section backgrounds, cards |
| `--cream-50` | `#FBF4EE` | Page background |
| `--rose` | `#C75B68` | Decoration, large display text only (white on it is 4.1:1) |
| `--purple` | `#7A59C6` | Primary buttons (white text 5.1:1), accents |
| `--purple-700` | `#5B3DA3` | Links and small purple text on cream (7:1) |
| `--amber` | `#F2AB1B` | Highlight button, badges (dark text on it) |
| `--pink` | `#EC57B2` | Decoration, orchid petals, rainbow strip |
| `--ink` | `#2B1B3D` | Body and headings (14:1 on cream) |
| `--ink-soft` | `#5D4C6E` | Secondary text (6:1 on cream) |
| `--line` | `#E4CDBB` | Borders |

Rule: rose and pink never carry small text. Contrast target 4.5:1 body, 3:1 large.
No dark mode (flower shop, daytime browsing). Add later by redefining tokens under `prefers-color-scheme`.

## Typography

- Display: system serif stack (Iowan Old Style, Palatino, Georgia). No web fonts, so no third-party request.
- Body/UI: system sans stack (system-ui, Segoe UI, Roboto).
- Scale: 14 / 16 / 18 / 22 / 30 / 44 / 64 px (clamped for headings). Body 17px, line-height 1.65, max line 62ch.

## Spacing

4px base: 4, 8, 12, 16, 24, 32, 48, 72, 112. Section padding 72px (mobile) to 112px (desktop). Content width 1120px.

## Shape and depth

Radius: 10 (inputs), 20 (cards), 999 (pills). Shadow: one soft plum shadow for raised cards, none elsewhere.

## Components

- Button primary: purple fill, white text. Hover darker purple, focus 3px amber outline offset 2px.
- Button highlight: amber fill, ink text (WhatsApp/Shopee actions).
- Button quiet: transparent, ink text, 2px ink border.
- Cards: cream fill, 1px line border, 20px radius. First collection card is larger (asymmetric grid).
- Rainbow strip: 5 equal bars in rose, cream, purple, amber, pink under the hero.
- Inputs: white fill, 1px line border, purple focus ring.
- Header: sticky, cream-50, logo left, nav right, hamburger under 820px.
- Floating WhatsApp button: bottom right, amber.

## Imagery

No photos were supplied. The hero uses an original SVG orchid illustration in palette colors. Replace with real product photos in the repo root when available (see README). Icons: inline SVG, 1.8px stroke, no emoji.

## Shop components (v2)
- Utility bar: ink background, WhatsApp number, social links, language switch (pill).
- Header: logo, nav, round cart button with purple count badge.
- Product card: square image on cream, name (serif), SKU, short description, price (bold) with optional strike-through old price, primary "Add to cart". Badge: amber pill top-left.
- Cart drawer: right side, 420px max, overlay, quantity steppers, subtotal, purple checkout button.
- Checkout: two columns (form, sticky summary). Invoice: white card, ink rule, "UNPAID" stamp in rose outline, next-steps card with purple and amber WhatsApp buttons.
- Empty states: dashed line border, favicon mark, one amber action.
- Layout reference: eatonindonesia.com (utility bar, hero, "Our products" grid, closing band, footer). Structure only; no brand assets copied.

## Accessibility tokens (v3)
- Focus ring: 3px `--purple-700` (7.3:1 on cream); on dark areas 3px `--amber`.
- Form borders: `--field-border` #857060 (4.7:1 on white).
- Touch targets: icon buttons 44px.
- Rose is large text only (3.2:1 on cream). Pink and rose never carry small text.
