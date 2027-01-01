# Styling

## Color palette

All colors are CSS variables in `src/index.css`, each written as
`light-dark(light, dark)`. The browser picks the side that matches
`color-scheme`, which follows the system unless the theme switch sets
`data-theme` on `<html>`. Use the variables; when adding a color, give it
both values and add it to this table.

| Variable                 | Light     | Dark      | Used for                                  |
| ------------------------ | --------- | --------- | ----------------------------------------- |
| `--bg`                   | `#ffffff` | `#15171c` | Page background, inputs, cards            |
| `--surface`              | `#f7f8fa` | `#1d2027` | Table header, name column, hover fills    |
| `--raised`               | `#ffffff` | `#2c303a` | Selected zoom button                      |
| `--text`                 | `#1f2430` | `#e6e8ec` | Main text                                 |
| `--text-muted`           | `#5b6270` | `#9aa1ad` | Labels, secondary text, quiet buttons     |
| `--border`               | `#d0d4dc` | `#353a45` | Boxes, inputs, buttons                    |
| `--border-soft`          | `#e4e7ec` | `#2a2e37` | Row lines, chips                          |
| `--weekend`              | `#f5f6f8` | `#1a1d23` | Weekend columns in the timeline           |
| `--accent`               | `#3b73d9` | `#5b8ff0` | Main buttons, selection, focus ring       |
| `--accent-hover`         | `#2f62c2` | `#74a1f3` | Main buttons on hover                     |
| `--accent-soft`          | `#a8c7fa` | `#2f4a7a` | Not used at the moment (was the logo)     |
| `--danger`               | `#e5484d` | (same)    | Today line, broken arrows, delete, errors |
| `--arrow`                | `#a0a8b6` | `#5f6878` | Dependency arrows                         |
| `--bar`                  | `#dbe6fb` | `#243552` | Remaining part of a task bar              |
| `--bar-progress`         | `#3b73d9` | `#5b8ff0` | Finished part of a bar, progress bars     |
| `--bar-text`             | `#1d3768` | `#d6e2fa` | Task name over the remaining part         |
| `--bar-text-on-progress` | `#ffffff` | `#0c1730` | Task name over the finished part          |
| `--done`                 | `#2f9e6b` | `#3fb37f` | Finished part of a 100% task              |
| `--done-soft`            | `#d3efe1` | `#1f3d31` | Remaining part of a 100% task             |
| `--done-text`            | `#ffffff` | `#062014` | Task name on a 100% task                  |

Not variables, on purpose: white text on accent buttons, black shadows
(`rgb(0 0 0 / …)`), and the dark pop-up backdrop. They read the same in both
themes. Tints of the accent or danger color use `color-mix()` on the
variable instead of a new color.

## Rules

- Colors are CSS variables in `src/index.css`, each with a light and a dark
  value (`light-dark()`). Add new colors there for both themes; don't
  hard-code them in components, and don't test `prefers-color-scheme`
  directly, since the theme switch can override it.
- Hover-only effects go inside `@media (hover: hover)`: phones keep `:hover`
  on the last tapped element.
- Animations stay short (≤ 300 ms). `prefers-reduced-motion` is handled
  globally in `index.css`; animations started from code check
  `prefersReducedMotion()` (`utils/motion.ts`).
- Grid columns that hold inputs use `minmax(0, 1fr)`, or date inputs push
  the layout wider than a phone screen.
- Phone layout lives in the `@media (max-width: 640px)` block of `App.css`
  (the table becomes cards there).

## No slop design

"Slop" is the generic look of AI-made interfaces: the same handful of tells
repeated everywhere. The catalog at https://impeccable.style/slop/ lists 68
of them. **One or two on a screen don't make a design slop**: some are fine
choices in context, and a tell is a reason to look closer, not an automatic
fail. **Many at once do.** Before sending screenshots of a visual change,
count the tells on that screen; if several show up together, rework the
design instead of shipping it.

The tells, by group (names as in the catalog):

- **Visual details**: decorative grid-line background, hard offset shadow,
  thick colored border on a rounded element, glassmorphism everywhere,
  side-tab accent border, 1px hairline border with a wide soft shadow,
  repeating-gradient stripes, extreme border radius on cards, rough
  hand-drawn SVG illustrations.
- **Typography**: small label above a heading, tiny interface text, one
  word alone on the last line, heading with a stub last line, flat type
  hierarchy, icon tile stacked above a heading, italic serif display
  headline, badge above the main headline, oversized hero headline,
  crushed letter spacing, overused font (e.g. Inter everywhere), one font
  for everything, all-caps body text.
- **Color and contrast**: radial-gradient glow behind content, soft
  spotlight, the "AI palette" (purple/blue gradients), dark mode with
  glowing neon accents, gradient text, gray text on a colored background,
  cream/beige palette by reflex.
- **Layout and space**: tiny numbered section labels ("01 Discover"),
  cards flush against a scroller's edge, text covered by another element,
  unbalanced columns, a heading closer to the previous section than to its
  own, hero metric layout ("10M+ users"), identical card grids, monotonous
  spacing, nested cards, lines longer than ~75 characters, content
  overflowing its box, clipped menus and pop-overs.
- **Motion**: pulsing status dot, decorative blinking cursor, auto-scrolling
  marquee, bounce or elastic easing.
- **Copy**: the same text repeated in one container, em-dash overuse,
  generic marketing claims ("world-class, next-generation"), forced
  contrast ("Not a feature. A platform."), calling things "theater".
- **Imagery**: placeholder-style illustrations, jagged image masks, images
  hidden under heavy overlays, broken or empty images.
- **General quality**: JavaScript errors on load, content stuck invisible
  waiting for an animation, cramped padding, body text touching the page
  edge, justified text, low-contrast text, skipped heading levels, tight
  line height, tiny body text, wide letter spacing on body text.
- **Whole sites**: three recognisable full looks to avoid copying: "the
  2022 look" (purple gradients, glass panels, neon glow), the typical
  Claude look (beige paper, italic serif headline, editorial labels), and
  the typical GPT look (bold borders, hard shadows, sticker badges).

For Mapplan, which is a work tool rather than a landing page, the groups
that matter most are typography, color and contrast, layout and space,
motion, and general quality. Hero, marketing-copy and imagery tells mostly
apply if a landing page is ever added.
