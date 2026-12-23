# HackUDC 2027 brand guidelines

Rules for anyone designing or writing for HackUDC 2027, on the website and off
it. The public version, with downloads, is the [brand page](https://hackudc.com/brand/).

The HackUDC and GPUL names, logos, and illustrations belong to GPUL. Other
events may not use them. For anything not covered here, write to
hackudc@gpul.org.

## Logo

There are three shapes in five colors, each as SVG and PNG. The files are in
`public/brand/`, named `hackudc-2027-<shape>-<color>`, and
`hackudc-2027-logos.zip` holds all of them. The website itself imports its own
copies from `src/assets/brand/`.

| Shape        | Use                                                             |
| ------------ | --------------------------------------------------------------- |
| `horizontal` | Default.                                                        |
| `compact`    | When the horizontal one doesn't fit or its text gets too small. |
| `vertical`   | Narrow surfaces such as bottles. Prefer `compact` when it fits. |

| Color   | Backgrounds                                                             |
| ------- | ----------------------------------------------------------------------- |
| `navy`  | Cream, white, or sky blue. Default.                                     |
| `cream` | Navy or black.                                                          |
| `blue`  | Navy. On other dark backgrounds, check that it reads well.              |
| `red`   | Cream or white preferred; sky blue is allowed.                          |
| `black` | Cream or white, only when navy clashes, e.g. next to other black logos. |

Leave clear space around the logo. On a photo, place it on an even area.

## Color palette

Use the tokens from `src/styles/global.css`. Do not put raw colors in
components.

|                                                     Swatch                                                      | Token    | Hex       | Role                                                       |
| :-------------------------------------------------------------------------------------------------------------: | -------- | --------- | ---------------------------------------------------------- |
| <span style="display:inline-block;width:4rem;height:1.5rem;background:#030846;border:1px solid #030846"></span> | `ink`    | `#030846` | Primary text, borders, and dark surfaces.                  |
| <span style="display:inline-block;width:4rem;height:1.5rem;background:#bf2100;border:1px solid #bf2100"></span> | `red`    | `#bf2100` | Accent for what must stand out; sponsorship.               |
| <span style="display:inline-block;width:4rem;height:1.5rem;background:#a3d5ff;border:1px solid #030846"></span> | `blue`   | `#a3d5ff` | Light surface, used less than `cream`.                     |
| <span style="display:inline-block;width:4rem;height:1.5rem;background:#fafafa;border:1px solid #030846"></span> | `cream`  | `#fafafa` | Default light surface and text on dark/red surfaces.       |
| <span style="display:inline-block;width:4rem;height:1.5rem;background:#f5dc8f;border:1px solid #030846"></span> | `yellow` | `#f5dc8f` | Reserved decorative highlight; use sparingly.              |
| <span style="display:inline-block;width:4rem;height:1.5rem;background:#000000;border:1px solid #030846"></span> | `black`  | `#000000` | Technical exception only; prefer `ink` for interface text. |

`gold`, `gold-deep`, and `gold-dark` also exist in the theme. They are only for the
award details in the project deck and are not brand colors.

### Text contrast

Ratios are rounded down. WCAG AA asks for 4.5 for normal text and 3 for large text.

| Text     | Background | Ratio | Use             |
| -------- | ---------- | ----- | --------------- |
| `ink`    | `cream`    | 17.8  | Any text        |
| `ink`    | `blue`     | 11.9  | Any text        |
| `cream`  | `ink`      | 17.8  | Any text        |
| `cream`  | `red`      | 5.8   | Any text        |
| `red`    | `cream`    | 5.8   | Any text        |
| `red`    | `blue`     | 3.9   | Large text only |
| `blue`   | `cream`    | 1.4   | Not for text    |
| `yellow` | `cream`    | 1.2   | Not for text    |

The red logo on sky blue is allowed, but small red text on sky blue is not.

### Alternative tones from hackOS

The event platform uses these mixes for surfaces, secondary text, and interface
states. Do not use them in logos. Use the resulting hex at full opacity, or
`color-mix(in srgb, …)` in CSS: lowering an element's opacity gives a different
color on each background.

| Tone        | Hex       | Mix                      | Use                                         |
| ----------- | --------- | ------------------------ | ------------------------------------------- |
| Soft blue   | `#DCEDFC` | 35% `blue` + 65% `cream` | Controls and selected surfaces.             |
| Pale blue   | `#EDF4FB` | 15% `blue` + 85% `cream` | Secondary surfaces.                         |
| Blue canvas | `#F0F6FB` | 12% `blue` + 88% `cream` | Page backgrounds.                           |
| Soft navy   | `#484C78` | 72% `ink` + 28% `cream`  | Secondary text on light surfaces.           |
| Blue navy   | `#3B5087` | 65% `ink` + 35% `blue`   | Informational icons/text on light surfaces. |
| Soft red    | `#DF988A` | 45% `red` + 55% `cream`  | Notices and actions on dark surfaces.       |

### Using color

- `cream` is the default background and `ink` the default text color.
- Use one main background color and one accent per design.
- Borders are `ink` on light surfaces and `cream` on `ink` or `red`.
- `yellow` is for small details, never for text or large backgrounds.
- Prefer flat color. The hero's fade to `cream` and the floating navigation's
  glass are the exceptions; do not add more.

## Typography

| Typeface | Use                                                          |
| -------- | ------------------------------------------------------------ |
| Arvo     | Headings and large numbers. Not for paragraphs or small text |
| Inter    | Paragraphs, navigation, buttons, and labels.                 |

- Do not add typefaces. The "Sold out" banner in the hero is lettering drawn
  with Roboto, not a third brand typeface.
- Write copy in natural case and apply uppercase with CSS.
- Use tabular figures for prices, counts, and dates that may change.

## Layout and illustration

- Buttons, frames, and large sections are square. Rounded corners are for
  controls, labels, and cards that hold photos or figures.
- Illustrations are drawn with flat brand colors and clear outlines. Do not mix
  in stock imagery or another illustration style.
- Check every design on a phone.

## Motion

- Content appears once, with the shared `reveal` utility. Do not write a
  separate entrance animation for each section.
- Endless loops carry `data-loop`, so they stop off screen.
- With reduced motion on, everything is visible and still.

## Writing

- Write HackUDC and hackOS with this capitalization.
- Use American English. In Spanish and Galician, "hackathon" is masculine.
- Headings give information: "Arvo for headings, Inter for everything else",
  not "Typography".
- Say what people can do and how. "Form a team of up to four people" says more
  than "enjoy a unique experience".
- Start button labels with a verb.
- Do not repeat "HackUDC" as a label next to the logo.

## Accessibility

- Do not rely on color, motion, or hover alone to give information.
- Everything works with a keyboard and has a visible focus state.
- Images that carry information have alt text; decorative ones are hidden from
  screen readers.

## Do and don't

| Do                                                      | Don't                                                   |
| ------------------------------------------------------- | ------------------------------------------------------- |
| Leave space around the logo.                            | Push it against text, edges, or other logos.            |
| Keep its proportions.                                   | Stretch, crop, or rotate it.                            |
| Place it on one of the backgrounds listed above.        | Place it on a color where it barely shows.              |
| Use the supplied files.                                 | Redraw it, change its colors, or add shadows.           |
| Use the HackUDC logo for the event, hackOS for the app. | Join the logo with another one to make a new mark.      |
| Use a single accent color in each design.               | Use yellow for text or large backgrounds.               |
| Ask at hackudc@gpul.org when a case isn't covered.      | Use the name, logo, or illustrations for another event. |
