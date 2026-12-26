# Content TODO

Everything on this site is real, but several things are **placeholders awaiting your
material**. This file lists exactly what to supply and where it goes. Nothing below is
invented — where I did not have facts, the page says so in plain words rather than
guessing.

---

## 1. Blocking before launch

These affect correctness, not looks. Verify each one.

| # | Item | Where | Why it matters |
|---|---|---|---|
| 1 | `usp.usahosting.site` | `src/content/work/usp.md` | Linked as United Steel Product (ongoing build), but returns a 500 error on 26 Dec 2026. Confirm once the build is live, or remove `url:` until it is. |
| 2 | All client URLs | `src/content/work/*.md` → `url:` | Fetched and confirmed on 26 Dec 2026, except USP. Re-check before launch, since sites change. |
| 3 | YouTube ID `cVRO3G1IrJ0` | `src/data/site.ts` → `testimonial.videoId` | The whole testimonial band depends on it. Confirm it plays and is not unlisted/private. |
| 4 | Poster image `maxresdefault` | `src/components/VideoTestimonial.astro` | Not every video has a max-res thumbnail. If the teaser is blank, change `maxresdefault` to `hqdefault`. |
| 5 | WhatsApp number | `src/data/site.ts` → `whatsapp`, `phoneHref` | Confirm `wa.me/8801718015497` opens a chat with the prefilled message. |
| 6 | `saifur.work` still up | `src/data/site.ts` → `previousSite` | The footer links it as "the previous portfolio". It must resolve at launch. |

---

## 2. Photos

**Portraits: supplied.** `fig1.png` is the studio headshot (already cut out) used in the
hero ring, graded and framed on the site's dark backdrop. `fig2.jpeg` is the office scene,
cropped to 4:5 and graded for the About plate. They ship as:

| File | Use |
|---|---|
| `public/fig-01-studio-v3.webp` (1000×1000) | Hero ring on the home page |
| `public/fig-02-portrait-v3.webp` (1000×1250) | Portrait plate on home and About |

Both are 1× at roughly twice the rendered size, so they stay sharp on retina screens. If
you re-shoot the portrait, replace the source and rebuild these two crops to match.

**Client screenshots: 15 of 18 captured.** Live homepages were screenshotted at 1280×800
and saved as `public/work-shots/<slug>.webp`, then attached through the `cover:` field in
each work entry. Three still show the `SCREENSHOT PENDING` plate:

| Entry | Why |
|---|---|
| `usp` | The site returns a 500 error. |
| `spices` | `worldfoodcompany.net` no longer resolves. |
| `service-reviews` | `servicereviews.ai` no longer resolves. |

Re-capture those when the domains are back and add the same `cover:` block.

---

## 3. The Lab — currently scaffolding

`src/content/lab/entry-01.md` … `entry-03.md` are **honest layout slots**, clearly labelled
`BUILT · NOT DEPLOYED`. They exist so the section can be seen and judged. They are not
real projects and the page says so.

For each app you want to show, replace one entry with:

```yaml
title:        # the app's name
summary:      # one sentence, what it does
status:       # 'live' | 'built' | 'progress'
stack:        # e.g. [TypeScript, Node, Claude API]
url:          # only if it is genuinely deployed
repo:         # optional
order:        # display order
```

Plus body copy for `/lab/<slug>/`: what problem it solves, how it works, what you
learned. Add a screenshot and the card stops looking like a slot.

**Do not add a `url` unless the app is actually deployed.** The site's credibility rests
on the Lab being the one place that does not overstate.

---

## 4. Case studies

Eighteen projects are listed, twelve of them `featured: true` (the twelve shown on the home
page). All eighteen currently render **facts only** — no `problem`, `approach`, or `outcome`
prose, because I did not have it and would not invent a project narrative.

To turn any of them into a full case study, add to that `.md`:

```markdown
problem:   # what was broken or missing before you started
approach:  # what you actually did
outcome:   # what changed for the client
```

Those three fields are what separate a portfolio from a link list. They are the highest
value content you can write. Axxess Door, Commercial Outbound and the current USP build are
the best candidates.

---

## 5. Facts stated, and facts still withheld

These come from you and now appear on the site — confirm each one before launch:

- **Since 2016.** Hero, telemetry strip, About and the JSON-LD.
- **1,000+ projects delivered.** Telemetry strip and About copy.
- **Worldwide, most clients in the US.** Hero, About, Contact and footer. No country is
  named as a base, and no city address is published.
- **USA Hosting (`usahosting.site`)** as an optional service. Scope table, About,
  Contact and footer.

Still deliberately absent:

- Any client metric (traffic, conversion, revenue). No invented percentages.
- Testimonial wording. The video is the testimonial; I did not put words in the client's
  mouth. See `VideoTestimonial.astro` — the caption describes the recording, and the
  client's own voice is the proof.

---

## 6. Optional polish

- A second testimonial, if you have one. The band is built for one hero video; a second
  would need a layout decision.
- `og:image` is a generated card in the new system (`public/og.png`, 1200x630). A photo
  of you at the desk would still be better — regenerate at the same size.
- `favicon.svg` is the geometric seal. Fine as-is.
