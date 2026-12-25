---
version: alpha
name: Voidrunner
description: A neon sci-fi game landing page with stark contrast, angular typography, and high-energy arcade accents.
colors:
  primary: "#C6FF3D"
  secondary: "#8D97B0"
  tertiary: "#FF6A3D"
  neutral: "#07080C"
  surface: "#11141B"
  on-surface: "#E9ECF3"
  muted: "#5E667A"
  border: "#2A2F3A"
  glow: "#C6FF3D80"
  error: "#FF4D4D"
typography:
  headline-display:
    fontFamily: Tektur
    fontSize: 128px
    fontWeight: 900
    lineHeight: 154px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Tektur
    fontSize: 52px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Tektur
    fontSize: 34px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Tektur
    fontSize: 20px
    fontWeight: 700
    lineHeight: 23px
    letterSpacing: 0px
  body-lg:
    fontFamily: Onest
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: Onest
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: Onest
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: Tektur
    fontSize: 20px
    fontWeight: 700
    lineHeight: 23px
    letterSpacing: 0px
  label-md:
    fontFamily: Tektur
    fontSize: 14px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.06em
  label-sm:
    fontFamily: Tektur
    fontSize: 12px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.08em
  micro:
    fontFamily: Onest
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  xs: 10px
  sm: 18px
  md: 26px
  lg: 34px
  xl: 90px
  gutter: 24px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral}"
    typography: "{typography.headline-sm}"
    rounded: "{rounded.none}"
    padding: 26px 30px
    height: 72px
  button-primary-hover:
    backgroundColor: "#D6FF68"
    textColor: "{colors.neutral}"
    rounded: "{rounded.none}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 10px 14px
  card:
    backgroundColor: "#0E1117"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
  input:
    backgroundColor: "#0B0D12"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
  chip:
    backgroundColor: "#11151B"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.sm}"
    padding: 8px 12px
---

# Voidrunner

## Overview
Voidrunner feels like a high-intensity sci-fi launch page built for players who want instant action, not explanation. The tone is dark, technical, and cinematic, with aggressive neon accents that make key calls to action feel urgent and powerful. Spacing is fairly generous around the hero, but the visual language is dense with detail, grid lines, and HUD-like instrumentation.

## Colors
- **Primary (#C6FF3D):** A radioactive yellow-green used for the main CTA, key highlights, status markers, and the gamey glow effects. It is the signature energy color of the system.
- **Neutral / Background (#07080C):** Near-black space used as the main canvas. It gives the neon accents maximum contrast and reinforces the void-like atmosphere.
- **On-surface (#E9ECF3):** A cool off-white used for primary readable text, logos, and outlined headline treatment. It keeps text crisp without feeling warm or soft.
- **Secondary (#8D97B0):** A muted steel-blue for supporting copy and less prominent labels. It reads like a dimmed cockpit interface value.
- **Surface (#11141B):** A deep charcoal-blue used for panels, badges, and inset UI containers. It helps separate layered elements without breaking the dark mode mood.
- **Muted (#5E667A):** A subdued slate tone for tertiary metadata and helper text, especially in small utility labels.
- **Tertiary (#FF6A3D):** A hot orange-red accent for warnings, velocity indicators, or secondary highlights when a contrasting energy cue is needed.
- **Border (#2A2F3A):** A low-contrast structural divider color for outlines, capsules, and subtle grid-aligned framing.
- **Glow (#C6FF3D80):** A translucent version of the primary color used for soft luminous effects behind active controls.
- **Error (#FF4D4D):** Reserved for destructive states or critical alerts; it should stay rare so the neon green remains the dominant signal.

## Typography
Typography is split between a futuristic display face and a clean supporting sans. Tektur drives the brand voice for headings, buttons, and labels, with heavy weights and tight tracking that create a blocky arcade feel. Onest handles paragraph copy and utility text, keeping longer content calm and readable against the intense visuals.

Use `headline-display` for the oversized hero statement, `headline-lg` and `headline-md` for section heads or large emphasis, and `headline-sm` / `label-*` for UI chrome. The display styles often appear uppercase with condensed, mechanical spacing, so labels should lean into that treatment when space allows. Body text should remain sentence case and lighter in weight to preserve contrast with the bold headers.

## Layout
The page uses a wide, centered hero composition with a strong left-to-right split: copy and CTA on the left, illustration and telemetry on the right. A soft grid overlay and ample negative space establish structure without needing visible containers everywhere. Use a loose desktop-first container with broad horizontal breathing room, and let the hero occupy much of the viewport height.

Spacing follows an even but punchy rhythm based on the `xs` through `xl` scale, with meaningful jumps between headline, paragraph, CTA, and tag rows. Section padding should feel roomy, while internal card and chip padding stays compact and precise. Controls should align to the underlying grid and keep consistent inter-element gaps rather than sprawling freely.

## Elevation & Depth
The system is mostly flat, but it uses glow, contrast, and inset shading to create depth. The strongest hierarchy comes from bright primary fills against the near-black background, with subtle borders and dark panels acting as layers rather than raised cards. The `glow` token and inset-like surfaces should be used sparingly to suggest propulsion, energy, or an active system state.

Shadows are not soft UI shadows in the conventional sense; they are atmospheric halos and internal darkness. Depth should feel technical and ambient, not skeuomorphic.

## Shapes
The shape language is angular and engineered. Buttons and panels favor sharp corners or very small radii, while the roundest elements are utility pills and orbital graphics that soften the composition. Overall, the system should feel machined, clipped, and purposeful rather than friendly or organic.

Use `rounded.none` for primary calls to action and major panels when the goal is maximum impact. Reserve `rounded.full` for compact status pills, platform badges, and capsule filters.

## Components
### Buttons
Primary buttons are the main attention magnet. Use `button-primary` with a solid `primary` fill, dark text, bold Tektur label treatment, and generous padding (`26px 30px`) so the button reads like a launch switch. Hover states can brighten the green slightly, but should not introduce gradients or soft rounding. Secondary buttons should be quieter, using dark surfaces, light text, and a pill shape for metadata-like actions.

Buttons should feel tall and tactile rather than slim. Keep icon spacing tight and aligned with the text baseline. Disabled states should reduce brightness and remove glow instead of changing the core shape language.

### Cards
Cards should use the `card` token: very dark, slightly lifted from the background by tonal contrast rather than heavy shadow. Borders should remain subtle, and internal padding should be compact. Cards are best for small stat blocks, platform badges, and system info like OS or performance readouts.

### Inputs
Inputs should follow the same restrained, technical styling as cards, with dark fills, low-contrast borders, and crisp light text. Focus states should rely on the primary green rather than a large outline. Avoid rounded, soft, or glossy input treatments.

### Chips and Tags
Chips such as feature tags and mode badges should use the `chip` token with tiny radii and narrow horizontal padding. They should read like hardware labels: compact, uppercase-friendly, and visually secondary to the CTA. Small neon dots or diamonds can be used as markers inside chips.

### Labels and Status Indicators
Telemetry elements like sector names, velocity, and platform badges should use `label-sm` or `micro` styles. These should be tracked out slightly and kept in uppercase or title case for the HUD feel. Use the tertiary orange sparingly for warnings or active readouts, and use the primary green for positive or selected states.

### Lists and Iconography
Feature lists should be short, clipped, and icon-led. Use small geometric markers such as diamonds, arrows, or chevrons rather than checkmarks. Icons should be simple, bright, and aligned tightly with text to preserve the arcade interface mood.

## Do's and Don'ts
- Do use high-contrast neon green for the main conversion action and key active states.
- Do keep typography bold, compact, and technically precise, especially for headings and controls.
- Do preserve the dark, space-like background and let panels emerge through tonal layering.
- Do use sharp or minimally rounded shapes for primary UI so the interface feels engineered.
- Don't introduce soft pastel palettes, airy gradients, or friendly consumer-app colors.
- Don't overuse shadows; depth should come from glow, borders, and contrast instead.
- Don't switch headline styles to a conventional sans serif; the display face is part of the brand signature.
- Don't make buttons pill-shaped by default when they represent the main action; keep the launch button angular and forceful.