# Raihanroo.github.io

Personal portfolio for **Raihan Islam (Ashab)** — Junior DevOps Engineer working with
Linux, Docker, GitHub Actions CI/CD and AWS.

Live site: **https://raihanroo.github.io**

## Stack

- Plain HTML, CSS and JavaScript — no build step, no dependencies
- Google Fonts: *Instrument Serif* (display) + *Inter Tight* (body)
- SVG icons inlined; the hero backdrop is drawn on a `<canvas>`

## Structure

```
index.html          page markup and section scaffolding
assets/styles.css   design system and all layout rules
assets/main.js      content data, rendering and interactions
```

## Sections

1. **Hero** — animated headline, live canvas particle network, key stats
2. **Summary** — short positioning statement and headline numbers
3. **Roles** — three tracks (Cloud & DevOps, Backend & Data, Operations & Coordination)
4. **Projects** — filterable card grid; every card opens a detail modal with
   rationale, a flow diagram, implementation notes and the stack, and links to the
   matching GitHub repository
5. **Experience** — backend and automation internships, plus two Hajj-season
   operations roles
6. **About** — background, focus and availability
7. **Skills** — toolkit grouped by what it is used for
8. **Education** — degrees and professional training
9. **Contact** — direct links and a primary email call-to-action

## Interactions

- Scroll progress bar and a nav that condenses on scroll
- Section-aware active-link highlighting via `IntersectionObserver`
- Reveal-on-scroll animations for cards and blocks
- Project filtering by tag
- Project detail modal with focus trap, `Escape` to close and scroll lock
- Mobile drawer navigation
- Fully keyboard accessible, with `prefers-reduced-motion` support

## Editing content

All copy and project data live in the data objects at the top of
`assets/main.js` (`PROFILE`, `ROLES`, `PROJECTS`, `JOBS`, `EDU`, `SKILLS`,
`CONTACT_ROWS`, `STATS`, `HSTATS`, `FACTS`). Update those arrays and the page
re-renders — no HTML needs to be touched.

Each project may carry a `repo` field; when present the card shows a **Code**
button linking to `https://github.com/Raihanroo/<repo>` and the modal shows a
*View source on GitHub* button.

Colours and spacing are CSS custom properties in the `:root` block of
`assets/styles.css`.

The public CV is `assets/Raihan_Islam_DevOps_STAR_Resume-v6.pdf`, linked from
the hero and contact sections. Replace the PDF and keep both links in
`index.html` in sync when updating the resume.

## Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploying

The repository is a GitHub Pages site. Push to the default branch and the
site is published at `https://raihanroo.github.io`.
