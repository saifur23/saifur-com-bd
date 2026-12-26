# saifur.com.bd

Portfolio site for Saifur Rahman — freelance web developer, Moulvibazar, Bangladesh.
Static Astro build, designed to be uploaded to existing cPanel hosting.

## Design system — “Voidrunner”

A dark, technical, neon-accented interface language: near-black canvas, 96px
engineering grid, acid-green signal colour, angular type. Every colour is a token in
`@theme` inside `src/styles/global.css`; components never hard-code hex.

| Spec token (`example-design.md`) | Implementation | Used for |
|---|---|---|
| primary `#C6FF3D` | `--color-acid` | main actions, active states, markers |
| neutral `#07080C` | `--color-void` | page canvas |
| surface `#11141B` | `--color-surface` | panels, badge fills |
| card `#0E1117` | `--color-panel` | stat and info cards |
| input `#0B0D12` | `--color-inset` | wells, plates, table bodies |
| on-surface `#E9ECF3` | `--color-chalk` | primary text, outlined display |
| secondary `#8D97B0` | `--color-steel` | supporting copy |
| muted `#5E667A` | `--color-ash` | tertiary labels |
| border `#2A2F3A` | `--color-edge` | structural hairlines |
| tertiary `#FF6A3D` | `--color-ember` | warnings, secondary readouts |
| error `#FF4D4D` | `--color-alert` | destructive states only |

- **Type.** Tektur (700/900) drives headings, labels and buttons; Onest carries body
  copy. Both self-hosted, no runtime Google Fonts request. Headings are uppercase;
  body text stays sentence case.
- **Shapes.** Sharp corners by default. Primary buttons are 72px tall with clipped
  opposite corners; pills are reserved for status badges and the contact dock.
- **Depth.** Glow, tonal panels and hairlines — no conventional drop shadows. The
  ambient green/orange field and grid are fixed layers on `body::before/after`.
- **Labels.** `.hud` for tracked-out uppercase metadata, `.eyebrow` for section
  kickers with a leading rule, `.section-head` for title-plus-telemetry headers.

`--color-ash` is lifted from the spec's `#5E667A` to `#7C859B` so 11–13px labels clear
WCAG AA on the near-black canvas.

## Stack

- **Astro 5**, `output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'`
- **Tailwind v4** via `@tailwindcss/vite`; design tokens live in `@theme` in `src/styles/global.css`
- **No JS framework.** Four small vanilla modules (~2.3 KB total): mobile nav, work
  filters, video facade, contact dock
- Self-hosted fonts via `@fontsource-variable` (tektur, onest)

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run preview  # serve the built output
```

> `npm run check` currently errors inside `@astrojs/language-server`
> (`convertToTsx` vs `convertToTSX` in `@astrojs/compiler` ≥ 2.13). It is an upstream
> toolchain mismatch, not a site error. `npm run build` is the working gate and it
> compiles every page.

## Deploy to cPanel

1. `npm run build`
2. Upload the **contents** of `dist/` into `public_html/` (FTP or cPanel File Manager).
3. `public/.htaccess` is copied into `dist/` automatically — confirm it landed in
   `public_html/.htaccess`. It handles HTTPS redirect, compression, caching, security
   headers and the 404 page.

With `lftp`:

```bash
lftp -c "open -u USER,PASS ftp.yourhost.com; mirror -R --delete dist/ public_html/"
```

Keep the WordPress site at `saifur.work` untouched until DNS is switched. The new site
links to it as “the previous portfolio”.

## Structure

```
src/
  styles/global.css        design tokens (@theme), base type, HUD components
  data/site.ts             single source of truth: contact, socials, testimonial, stats
  layouts/                 Base (head/SEO), Page (masthead + main + footer + dock)
  components/              Masthead, Hero, Telemetry, Systems, JobBook, JobRow,
                           VideoTestimonial, Process, ScopeCheck, LabCard,
                           PortraitPlate, ProjectPlate, PageHeader, SectionHead,
                           LaunchPanel, Dock, Footer, Mark, Icon
  content/work/*.md        18 client sites, 12 featured (zod-validated)
  content/lab/*.md         app builds
  pages/                   index, work/, lab/, about, contact, 404
public/
  .htaccess  robots.txt  favicon.svg  og.png  apple-touch-icon.png
  fig-01-studio-v2.webp  fig-02-portrait-v2.webp
```

## Content

**Read `CONTENT-TODO.md` before launch.** The portrait is now real (cut from
`saifur.jpeg` and composed onto the site backdrop). The client screenshots and the Lab
entries are still designed placeholders awaiting your material. Every external URL is
unverified, so none of them have been confirmed to resolve.

## Notes on what this build deliberately avoids

- No contact form, no newsletter, no third-party scripts of any kind.
- No YouTube request until the play button is pressed (facade pattern).
- No invented stats, client metrics, or testimonial wording.
- Hosting is presented as an optional service (USA Hosting), never as a requirement.
- No animation beyond one hero reveal, a slow scan line on the portrait plate, and
  hover transitions; all of it respects `prefers-reduced-motion`.
