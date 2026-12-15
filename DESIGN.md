# Design: The Yardage Book

The visual direction for travisfrye.dev. Approved as a homepage mockup on December 15, 2026. Tokens live in `src/app/globals.css`.

## The idea

A yardage book is how a golfer studies a hole before choosing a shot: read the ground, pick a line, commit. The site borrows its drawing style (contour lines, a plotted putt, big plain numbers) because that is close to how product work gets done.

Golf shapes the drawing, not the words. No golf puns, hole numbers, or par in headings or case studies. Someone who has never played should not notice they are missing anything.

## Color

| Token | Use |
|---|---|
| `background`, `band`, `surface` | Pale green page, quieter section ground, raised areas |
| `foreground`, `muted` | Main and secondary text |
| `border`, `rule` | Decorative hairlines; lines that carry structure |
| `accent` | Links and quiet emphasis |
| `action` | Red. The one main action in a view, and nothing else |
| `turf`, `turf-foreground`, `contour`, `flag` | The dark green bands and what is drawn on them |

Dark mode is the same course at dusk, not a separate look. Text must meet WCAG AA (4.5:1) in both themes.

## Type

Archivo only, using its width axis for contrast.

| Utility | Width | Use |
|---|---|---|
| `type-display` | Wide, black | The name and section headings |
| `type-title` | Slightly wide, extra bold | Project, company, and feature names |
| `type-figure` | Narrow, extra bold | Results and other large numbers |
| (default) | Normal | Reading text, 16 to 17px |

Sizes: `text-name`, `text-section`, `text-feature`, `text-lead`, `text-figure`. Nothing below 13px. Labels use sentence case, not tracked capitals.

## Layout

- Separate things with ruled lines and space, not rounded boxes and shadows.
- Full-width bands, content up to `max-w-page`, sides padded with `px-gutter`, sections with `py-section`.
- Home page order: hero, projects, experience, about, contact.
- Experience is a ruled table with one key result per job. Details open in place.

## Shared pieces

In `src/components/ui.tsx`. Use these before writing new styles.

| Piece | Use |
|---|---|
| `buttonClass` | The one main action in a view |
| `linkClass`, `inlineLinkClass` | Every other action; links inside a sentence |
| `turfClass`, `turfButtonClass` | A dark green contour band and the main action on it |
| `PageSection`, `Subheading` | Home-page sections; headings inside case studies |
| `StatRow` | Results as large figures under rules |
| `RuledColumns` | Short titled points side by side |

The contour lines are `public/images/contours.svg`, drawn by `scripts/contours.py`.

A project appears on the home page when it has a `home` entry in `data.ts`: with an image it becomes a large feature, without one it becomes a row.

Case studies run in this order: what it is, results on the green band, the thing itself, problem and solution, impact, how it works, then the collapsed full story. Each kind of content has its own shape, so pages differ as their content does.

## Motion

One opening moment: a slow putt (about 12 seconds) rolls past the three results and drops. It starts when the green is on screen and plays once. It has no pause control, by choice. After that, only small hover and focus feedback. Everything respects reduced-motion settings.

## Content rules

- Harvest Moisture is linked from the Intelinair row in Experience, not from the projects section.
- Employer work is never the lead feature and gets no product imagery. Personal and client projects lead.
- The projects section is framed as learning in public, not as a trophy case.
