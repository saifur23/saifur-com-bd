# saifur.com.bd — New Portfolio Site

> **Superseded.** The site has since been redesigned to the “Voidrunner” interface
> system (dark, neon, Tektur/Onest). This document records the earlier “Bengal
> workshop” direction and its reasoning; it is not the current design. See `README.md`
> for the live token set and component map.

**Stack:** Astro 5 (static) + Tailwind v4
**Host:** existing cPanel (FTP upload of `dist/`)
**Structure:** multi-page + case studies
**Visual lane:** Bengal workshop
**Contact:** WhatsApp + email/tel links, no form
**Excluded:** no blog/notes section, no dark mode, no JS framework

---

## 1. What this site is for

The visitor is a buyer under time pressure: a business owner, or a marketing lead who needs a site that actually gets finished. They arrive skeptical, having seen a hundred developer portfolios. The page has one job: **make them decide to message you.** That means claim, then proof, then trust, then action. Not a gallery.

Two audiences, one page, different proof:
- **Client work** (WordPress, 8 shipped sites) proves you deliver end to end.
- **Lab** (agentic AI apps, built but not deployed) proves you're not standing still.

The second is a differentiator only if it's presented honestly. Never fake a live link.

---

## 2. Design direction: Bengal workshop

A workshop keeps a job book. Ruled lines, numbered entries, the work logged in order, a stamp in the corner. That is the organising metaphor, and it is why this site cannot be mistaken for a template.

**Commitment level:** Statement. Clay and teal carry real surface area; this is a brand page, not a dashboard.

### 2.1 Color tokens

Built in OKLCH, hand-tuned to pass contrast. Values to wire as CSS custom properties and Tailwind v4 `@theme` entries — every component references the token, never the hex.

| Token | Hex | Role |
|---|---|---|
| `--paper` | `#F6F1E7` | Page surface. Warm, not white. |
| `--paper-deep` | `#EFE7D8` | Alternating band, inset panels |
| `--ink` | `#1A1A17` | Headlines, primary text |
| `--graphite` | `#4A4740` | Body copy |
| `--muted` | `#7A7466` | Captions, metadata |
| `--jute` | `#D9C9A8` | Hairlines, dividers, chips |
| `--clay` | `#B4552D` | Graphic accent: rules, numerals, large marks |
| `--clay-ink` | `#8E3F1F` | Small text, links, button fill (clay fails 4.5:1 at body size) |
| `--clay-wash` | `#F0DECF` | Hover row fill, plate backing |
| `--teal` | `#14453F` | Dark bands: testimonial, footer |
| `--teal-ink` | `#0C2E2A` | Teal hover state |
| `--on-teal` | `#EFE9DB` | Text on teal |

**Measured contrast (verify again in build with `check.mjs`):**
- `clay` on `paper` ≈ **4.38:1** → large text and graphics only, never body.
- `clay-ink` on `paper` ≈ **6.4:1** → all small text and links.
- `teal` on `paper` ≈ **9.5:1**; `on-teal` on `teal` ≈ **10.7:1**.

**Neutrals are tinted toward the clay hue** (chroma well under 0.02) so the greys read authored rather than empty. No gradients anywhere on the page. No purple, blue, or violet.

### 2.2 Type

Self-hosted via `@fontsource-variable/*`. No runtime Google Fonts request — cPanel-hosted site on BD bandwidth cannot afford it.

| Role | Family | Spec |
|---|---|---|
| Display | **Fraunces** (variable, opsz 9–144, WONK 1) | H1 clamp(2.75rem, 7vw, 6.5rem), weight 600, tracking −0.02em, line-height 1.02 |
| Heading | **Fraunces** | H2 clamp(2rem, 4vw, 3.25rem), weight 600, line-height 1.08 |
| Text | **Instrument Sans** | 17px / 1.65, weight 400, measure **66ch** max |
| Metadata | **JetBrains Mono** | 12–13px, uppercase, tracking 0.06em, tabular numerals |

Fraunces is a worn, letterpress-feeling serif: a workshop signboard, not a startup wordmark. Instrument Sans stays quiet so the serif carries voice. Mono appears **only** on job-book data (index numbers, year, stack, status) — never on body copy.

Body copy scale is fixed at four steps only: 15 / 17 / 21 / 26px. No in-between sizes.

### 2.3 Space, edge, depth

- Spacing scale: **4 / 8 / 12 / 16 / 24 / 36 / 56 / 88 / 136**. Nothing off-scale (the "1-4-9" rhythm).
- Radius: **2px** on plates and images, **0** on rules and buttons. No pill radii anywhere. Squared edges are the decision that makes the workshop read as built rather than generated.
- Depth: **no drop shadows.** Depth comes from hairline rules (`1px solid var(--jute)`) and two surface tones. One exception: the video plate gets a `1px` jute border and a 6px bottom rule in clay.
- Grid: 12 columns, 1240px max, 24px gutter, 88px page margin on desktop; single column with 20px margin below 768px.

### 2.4 Signature details (the memorable three)

1. **The job book.** Work is a ruled ledger, not a card grid. See §4.2.
2. **The seal.** A 44px circular stamp, 1.5px clay ring, monogram **স** (Bangla *sa*) in Fraunces, rotated −8°. Used **once per page**, max: beside the section that follows the hero, and as the favicon. Small, quiet, unmistakably yours.
3. **Jute ruling.** A 24px grid of 1px `--jute` lines at 4% opacity, fading out via radial mask, behind the hero and the footer seam only. Never tiled across the whole page.

---

## 3. Information architecture

```
/                         Home
/work/                    All client work (index)
/work/axxessdoor/         Case study × 8
/lab/                     Agentic AI apps (index)
/lab/<slug>/              Lab detail × 3–4
/about/                   Story, credentials, credibility
/contact/                 WhatsApp, email, phone, links
/404/                     Designed not-found
```

**Home section order** (this order is the argument):

1. Masthead bar (hairline) — name · location · availability
2. Hero — type-led claim, portrait panel, one action
3. **Job book** — the 8 shipped sites, ruled ledger
4. **Testimonial band** — full-bleed teal, the video, Thomas Ancona
5. **Lab** — agentic AI apps, honestly labelled
6. Process — four stations on a rule
7. About — short, with the portrait detail
8. Contact / footer — teal

Testimonial sits high on purpose: a client's own voice outranks anything you say about yourself, and you asked for it to be highlighted.

---

## 4. Page specs

### 4.1 Home — hero

**Deliberately not** badge + centered headline + subtext + two pills + image. Asymmetric, type-left, photo-right.

```
┌───────────────────────────────────────────────────────────┐
│ SAIFUR RAHMAN   ·   MOULVIBAZAR, BD   ·   TAKING WORK 2026 │  ← mono, hairline under
├──────────────────────────────────┬────────────────────────┤
│                                  │                        │
│  Complete website                │   [ portrait photo ]   │
│  solutions, start                │   full-bleed vertical  │
│  to finish.                      │   panel, 2px radius    │
│                                  │   caption underneath:  │
│  I design, build, write and      │   "Munshibazar workshop"│
│  keep websites that clients      │                        │
│  in the US and Bangladesh        │                        │
│  actually use. Eight in          │                        │
│  production right now.           │                        │
│                                  │                        │
│  [ Message on WhatsApp ]  See the work ↓                   │
│                                  │                        │
└──────────────────────────────────┴────────────────────────┘
   ← job book row 01 peeks up by 56px (cliffhanger)
```

- H1 breaks across 3 lines; the third line is `clay` in Fraunces italic (**italic on the final phrase only**, a structural emphasis, not a font hodgepodge).
- Single primary action. "See the work" is a text link with a 1px underline offset 4px, not a second button.
- Portrait: 4:5, object-fit cover, `--jute` border, 2px radius, mono caption. If no photo is supplied, `PortraitPlate` renders a designed clay-on-paper monogram plate — not a grey box.
- One hero motion: name lines rise from `translateY(18px)` with a mask, 520ms, 60ms stagger, ease-out quart. Nothing else animates on load.

### 4.2 The job book (signature component)

A `<ol>` of bordered rows. No cards, no shadows, no rounded chips.

**Each row, desktop:**
```
01 │ AXXESSDOOR              American door manufacturer    WP · 2023   ↗
   │ ────────────────────────────────────────────────────────────────
02 │ ROCK YOUR FIRM          Marketing agency, US           WP · 2024   ↗
```

- Index numeral: JetBrains Mono, 13px, `--clay`, tabular.
- Client name: Fraunces 26px, `--ink`.
- Descriptor: Instrument Sans 15px, `--muted`.
- Stack · year: mono, `--muted`.
- 1px `--jute` bottom rule on every row; on hover/focus the rule becomes 2px `--clay` and the row fills `--clay-wash`.
- **Hover plate (≥1024px only):** a fixed 260×180 screenshot panel follows the pointer within the list container, crossfading between rows at 180ms. `pointer: fine` only — never gated functionality.
- Rows 1–3 show a small "Featured" mark in mono clay; the rest are quieter.

**Interaction and a11y:**
- Each `<li>` contains one `<a>` covering the row → `/work/<slug>/`. One focus target per project.
- The live-site link must **not** be nested inside that anchor (invalid HTML). It sits as a sibling `<a>` outside, absolutely positioned right, with its own `aria-label="Visit AxxessDoor live site (opens in a new tab)"`, `target="_blank"`, `rel="noopener noreferrer"`, and a 44×44px hit area.
- Hover plate is `aria-hidden="true"` and `pointer-events: none`; all its information exists as row text.
- Mobile: no plate. A 72×54 thumbnail sits inline at the right of each row.

### 4.3 Testimonial band

- Full-bleed `--teal`. 88px vertical padding.
- Left: Fraunces italic pull quote (26–34px, `--on-teal`), max 28ch. Right: the video plate, 16:9, 1px jute border.
- **YouTube facade:** static `i.ytimg.com/vi/cVRO3G1IrJ0/maxresdefault.jpg` poster + a real `<button>` play control. `youtube-nocookie.com` iframe is injected **only on click**. No YouTube JS on first load — this is the single biggest performance win on the page.
- Attribution: "Thomas Ancona · Rock Your Company" with a link to `commercialoutbound.ai`.
- Poster gets `?maxresdefault` with a documented `hqdefault` fallback if the page is 4:3.
- Caption under the plate: honest runtime if known, otherwise omit. Do not invent a duration.

### 4.4 Lab

Different register from the job book, because these are applications, not websites.

- Intro paragraph states the position plainly: these are agentic apps built while learning, not deployed yet. Naming the limitation builds more trust than hiding it.
- Entries laid out **2-up asymmetric plates** (not a uniform tile grid): large screenshot plate + a stacked fact list beside it — what it does, what it's built with, status.
- Status is a squared 2px-radius label, mono, colour-coded by meaning **plus** text: `BUILT · NOT DEPLOYED` (jute/clay), `IN PROGRESS` (muted), `LIVE` (teal). Never colour alone.
- No fake live links. If nothing is deployed, none ship.
- Each entry links to `/lab/<slug>/` for the longer explanation, screenshots, and stack.

### 4.5 Process

Four stations, not icon tiles.

- A single 1px horizontal `--jute` rule with four clay nodes; a 01–04 mono label above each node, Fraunces 21px title below, 2-line description in graphite at 15px.
- Vertical on mobile, rule rotating to a left spine.
- Keep your existing copy, tightened. "Step 01" becomes `01`. No GIF icons.

### 4.6 About

- Two columns on desktop: portrait crop (3:4) + editorial prose at 66ch.
- Lead with the verifiable: BBA and MBA (Management, National University), Diploma in Web Design and Development, based in Moulvibazar, working with US and BD clients.
- One honest paragraph on the shift into agentic coding. This is the section that makes the Lab credible.
- Credentials as a ruled two-column list (institution / qualification), not badges or logo strips.
- Link out: freelancer.com/u/rahmansaifur, fiverr.com/saifur23, facebook.com/saifur23.

### 4.7 Contact / footer

- `--teal` block. H2 in Fraunces, `--on-teal`.
- Three ruled rows: WhatsApp (primary, clay-ink fill button), email `mail.saifur23@gmail.com`, phone `+880 1718 015497`. All real `<a href>` with correct `wa.me` / `mailto:` / `tel:` schemes.
- Address line: Munshibazar, Kamalganj, Moulvibazar, Bangladesh.
- No form. No newsletter. No social icon strip of mixed-style SVGs — three text links, consistent.
- Small print: © year, "Built with Astro", link to saifur.work as the previous version.

### 4.8 Case study template

One template, field-driven. Fields that are present render; absent fields collapse cleanly — so a thin case page looks intentional, not half-finished.

**Frontmatter schema** (`src/content.config.ts`, zod):
```ts
{
  title, slug, client, sector,
  year, stack: string[], url, featured: boolean,
  order: number,
  summary,                       // 1 sentence, used on index + OG
  problem, approach, outcome,    // optional Markdown blocks
  services: string[],            // optional
  cover, gallery: {src, alt, caption}[],
  testimonial?: { quote, author, role },
  draft: boolean
}
```

**Page order:** breadcrumb → client name (Fraunces 56–72px) → one-line summary → fact table (sector / stack / year / live link) as a ruled 4-row block → lead screenshot full width → Problem / Approach / Outcome as three labelled prose blocks → gallery grids (2-up) → services ruled list → next-project link.

Tiering: the 3 `featured` projects get full narrative fields. The other 5 ship with summary + facts + screenshots + services, which reads as a concise spec sheet rather than a stub. Adding depth later is a frontmatter edit, not a redesign.

### 4.9 Work index (`/work/`)

Same job-book component, full length, plus filters. Filters as **square text buttons** with an underline for active state — not pill chips:
`All · WordPress · Agentic · AI`. Filtering is CSS-driven on a data attribute; each row also exists in the DOM, so it works without JS and no content is hidden behind an interaction.

---

## 5. Technical plan

### 5.1 Project shape

```
D:\Saifur.com.bd\
  astro.config.mjs          output:'static', build.format:'directory'
  src/
    styles/global.css       @theme tokens + base type + rules
    layouts/Base.astro      head, SEO, masthead, footer, skip-link
    components/
      Masthead.astro
      Footer.astro
      Hero.astro
      JobBook.astro  JobRow.astro
      HoverPlate.astro
      PortraitPlate.astro    (designed placeholder)
      ProjectPlate.astro     (designed screenshot placeholder)
      VideoTestimonial.astro (YouTube facade)
      SealMark.astro
      ProcessRule.astro
      SectionHead.astro
      Meta.astro             (SEO + JSON-LD)
    pages/
      index.astro  about.astro  contact.astro  404.astro
      work/index.astro  work/[slug].astro
      lab/index.astro   lab/[slug].astro
    content/
      work/ *.md   (8)
      lab/ *.md    (3–4)
    content.config.ts
    assets/     (fonts are @fontsource; images local)
  public/ .htaccess  robots.txt  favicon.svg
```

`build.format: 'directory'` writes `/work/axxessdoor/index.html`, which Apache serves correctly from cPanel without rewrite rules. `trailingSlash: 'always'` keeps links canonical.

### 5.2 Tailwind v4 tokens

All tokens live in `src/styles/global.css` under `@theme`, so `bg-paper`, `text-graphite`, `border-jute`, `font-display`, `text-h1` are real utilities. This satisfies the design-system rule: documented values must be referenced tokens, not repeated hex.

### 5.3 Content and assets

- Content Collections with zod validation; a bad frontmatter entry fails the build rather than shipping a broken page.
- **Placeholders are designed, not empty.** Two components:
  - `ProjectPlate` — clay-on-paper, ruled, mono caption with the client name and a small diagonal "SCREENSHOT PENDING" stamp. Looks like a filed plate awaiting a print.
  - `PortraitPlate` — paper-deep field, `স` seal at large scale, mono caption.
- Real images drop into `src/assets/work/<slug>/` and Astro `<Image>` handles sizing, AVIF/WebP, and `width`/`height` to kill CLS. Every image gets real alt text describing the site, not "screenshot".
- A `CONTENT-TODO.md` at the repo root is the fill-in list (see §6).

### 5.4 JavaScript budget

Vanilla TS only, no framework, three small modules:
1. Mobile nav toggle (with `aria-expanded`, Escape to close, focus return)
2. Hover plate position/crossfade (progressive enhancement, desktop only)
3. YouTube facade injection

Total budget **under 6 KB gzipped**. Lighthouse targets: Performance ≥ 95, Accessibility 100, SEO 100 on mobile.

### 5.5 cPanel specifics

- `public/.htaccess`: gzip/brotli for text types, `Cache-Control: public, max-age=31536000, immutable` for `/_astro/`, `max-age=3600` for HTML, HTTPS redirect, `ErrorDocument 404 /404.html`, and security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- Deploy is: `npm run build` → upload contents of `dist/` to `public_html/`. Document it in `README.md` with an optional `lftp`/WinSCP mirror command.
- Before DNS switch: keep `saifur.work` untouched, and add a note that WordPress's `saifur.work` stays the old version.

### 5.6 SEO and metadata

- Per-page `<title>`, description, canonical, OG + Twitter card. Default OG image generated as a static 1200×630 clay/paper card.
- `@astrojs/sitemap`; `robots.txt` with sitemap reference.
- JSON-LD: `Person` (name, jobTitle, address, sameAs → freelancer, fiverr, facebook) on home/About; `ProfessionalService` on Contact; `CreativeWork` per case study.
- `lang="en"`; Bangla `স` glyphs get `lang="bn"` where used as a mark.
- Structured heading order, one `<h1>` per page.

---

## 6. Content fill-in list

The design ships without blocking on these, using designed placeholders. `CONTENT-TODO.md` will list them with exact file paths.

**Blocking correctness (must verify before launch — every URL below is unverified; fetches were blocked in planning):**
- All 8 client URLs. `axxessdoor.com` is `http://` in the old page — confirm it still resolves and upgrade to https if supported.
- YouTube ID `cVRO3G1IrJ0` and the poster image at `maxresdefault`.
- `saifur.work` photo assets still resolve.
- `wa.me/8801718015497` link format and the prefilled message text.

**Needs you:**
- Portrait photo of yourself (want: 4:5 and 3:4 crops, ≥1600px).
- One screenshot per client site (want: 16:10, ≥1600px wide, browser chrome optional).
- 3–4 Lab entries: name, one-line purpose, what it does, stack, status, screenshots.
- 3 featured projects: what the problem was, what you built, what changed.
- Years of experience, if you want the number stated anywhere. I will not invent it.
- Optional: any second testimonial.

**Policy:** no metric, client name, testimonial, or duration appears on the site that you have not supplied. No invented "50+ projects" counters.

---

## 7. Build order

1. Scaffold Astro + Tailwind v4, `global.css` tokens, fonts, base layout, `.htaccess`.
2. `Base.astro`, Masthead, Footer, `Meta.astro`, skip-link, focus styles.
3. Home: Hero → SealMark → JobBook (with placeholder plates) → ProcessRule.
4. VideoTestimonial with facade.
5. Lab index + home Lab section.
6. Content collections, 8 work entries (facts from the old page, verified), `[slug]` template.
7. About, Contact, Work index with filters, 404.
8. Lab detail pages.
9. SEO pass: JSON-LD, sitemap, OG image, headings.
10. Write `.commandcode/design/design-system.md` + `design-system.html` from the real tokens.
11. Run the design gate, fix failures, then verification.

---

## 8. Verification

**Design gate (from the reflexes checklist) before calling it done:**
- No gradients anywhere; grep the CSS for `gradient`, `backdrop-filter`, `box-shadow`.
- Zero cards on the home page; nested containers flattened.
- Radius audit: only 2px plates, 0 on rules/buttons, no pill radii.
- Hero does not follow badge/center/two-buttons/image; no floating stat cards; no uppercase eyebrow labels above headings.
- Font check: Fraunces + Instrument Sans + JetBrains Mono, each justified above; no Inter/Roboto fallback in the loaded stack.
- Copy read: no emoji, no exclamation points, no Title Case buttons, no filler, no em dashes.
- Spacing lint: every value in the 4/8/12/16/24/36/56/88/136 scale.
- Icon audit: one stroke weight; likely only two icons exist (arrow, play).

**Contrast:** run `node "<design skill>/scripts/check.mjs" .` and fix every FAIL inside scope. Confirm `clay` is never used below 24px text.

**Accessibility:**
- Full keyboard walk: masthead → hero → all 8 ledger rows → each external-link button → video play → footer.
- Visible `:focus-visible` ring on every interactive element (`2px clay-ink`, `outline-offset: 3px`).
- Video button announces state and loads the iframe with a focusable, titled frame.
- 200% zoom and 320px width: no horizontal scroll, no clipped text, no fixed-height text containers.
- `prefers-reduced-motion: reduce` kills the hero reveal and all transitions.

**Responsive:** 320 / 375 / 768 / 1024 / 1440 / 2560. Layout must **recompose** (hero stacks, ledger drops the plate, process rotates vertical), not merely shrink.

**Performance:** Lighthouse mobile ≥ 95 across the board; fonts preloaded and subset; no render-blocking third-party requests on first load; verify zero YouTube network requests until the play button is pressed.

**Content integrity:** every external link returns 200; every image has meaningful alt text; zero placeholder plates remain on featured projects; no unverified statistic appears anywhere.

---

## 9. Decisions I made without asking

- **No dark mode.** Warm paper is the brand; a dark variant would dilute it and double the token work.
- **No writing/blog.** Your call, and it keeps v1 tight.
- **No contact form.** WhatsApp converts better for your actual clients and needs no third party.
- **Testimonial above the Lab.** Trust before novelty.
- **5 of 8 case pages are compact by design**, with a field-driven template so depth can be added later without redesign.
- **No animation library.** Hero reveal and row transitions are CSS; that is the whole motion system.

---

## 10. Build status

Built and verified. 17 pages, `npm run build` exits 0.

### What shipped

| Area | State |
|---|---|
| Tokens, type scale, base layout | Done — `@theme` in `global.css`, three self-hosted families |
| Home: hero, job book, testimonial, lab, process | Done, all sections present in plan order |
| Work index with filters | Done — CSS-driven on `data-requires`, works without JS |
| 8 case study pages | Done — facts from old site; 3 featured carry the full template |
| Lab index + 3 detail pages | Done — but entries are **labelled scaffolding** awaiting your apps |
| About, Contact, 404 | Done |
| SEO: JSON-LD, sitemap, robots, canonicals | Done |
| `.htaccess` for cPanel | Done |

### Deviations from the plan, and why

- **Seal mark is geometric, not `স`.** Fraunces has no Bengali glyphs, so the Bangla
  monogram would have fallen back to a different font on every OS — an inconsistent brand
  mark. Replaced with a font-independent stamp. If you want the Bangla letter, it needs a
  deliberate Bengali webfont (extra ~100 KB) — worth deciding on purpose.
- **Fonts are not trimmed to Latin-only.** The build ships 13 woff2 files, but
  `unicode-range` means a browser only downloads the subsets the page actually needs.
  Cyrillic/Greek/Vietnamese cost disk space on the server, not visitor bandwidth.
- **Scripts are external, not inline.** Component scripts are emitted as separate files
  (~2.6 KB total) so the CSP could drop `script-src 'unsafe-inline'`.
- **The testimonial is not a pull quote.** The plan called for a quote, but I had no
  wording from the client and will not invent one. The band now frames the video
  factually and lets his own recorded voice be the proof.
- **Sectors section reframed.** "Sectors I have built for" was an overstatement and
  rendered as a 20-chip wall. Now a two-column list phrased as where you work.

### Verified

- 17 routes generate; every ledger link resolves to a real page
- Zero horizontal overflow at 375px, measured in-page
- Zero inline scripts across all pages; CSP tightened
- No gradients, no shadows, radii limited to 2px/0
- Contrast gate passes on `src` (fixed `--color-muted` from 4.13:1 → 5.15:1)
- No encoding corruption in built output

### Not verified — cannot be, from here

Every external URL. Fetches were blocked by a proxy during planning and the build, so
**no client site, the YouTube video, the poster image, or `saifur.work` has been confirmed
to load.** See `CONTENT-TODO.md` §1. This is the one thing standing between a working site
and a portfolio full of dead links.

### Waiting on you

1. Client screenshots + your portrait.
2. Three Lab apps, with real names and statuses.
3. Problem / approach / outcome prose for the 3 featured case studies.
4. Confirmation that all 8 client URLs and the video resolve.
