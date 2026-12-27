---
name: Game Design Doc
description: A quiet, category-standard docs site for a Roblox game's design, read beside Studio.
colors:
  accent: "oklch(0.52 0.19 255)"
  accent-strong: "oklch(0.45 0.19 255)"
  accent-tint: "oklch(0.965 0.025 255)"
  accent-ring: "oklch(0.52 0.19 255 / 0.45)"
  bg: "oklch(0.995 0.002 260)"
  bg-subtle: "oklch(0.975 0.004 260)"
  bg-muted: "oklch(0.955 0.006 260)"
  fg: "oklch(0.22 0.016 262)"
  fg-muted: "oklch(0.45 0.016 262)"
  fg-subtle: "oklch(0.54 0.014 262)"
  border: "oklch(0.915 0.007 262)"
  border-strong: "oklch(0.86 0.009 262)"
  locked: "oklch(0.52 0.13 155)"
  locked-tint: "oklch(0.96 0.035 155)"
  draft: "oklch(0.5 0.12 70)"
  draft-tint: "oklch(0.965 0.04 85)"
  idea: "oklch(0.52 0.1 300)"
  idea-tint: "oklch(0.965 0.025 300)"
  warning: "oklch(0.52 0.19 25)"
  warning-tint: "oklch(0.97 0.02 25)"
typography:
  display:
    fontFamily: "Geist Variable, Noto Sans Thai Variable, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "2rem"
    fontWeight: 650
    lineHeight: 1.35
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Geist Variable, Noto Sans Thai Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 620
    lineHeight: 1.45
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Geist Variable, Noto Sans Thai Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Geist Variable, Noto Sans Thai Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: "Geist Variable, Noto Sans Thai Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.85
  ui:
    fontFamily: "Geist Variable, Noto Sans Thai Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Geist Variable, Noto Sans Thai Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
    lineHeight: 1.4
  mono:
    fontFamily: "Geist Mono Variable, Noto Sans Thai Variable, ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  pill: "999px"
spacing:
  topbar: "56px"
  sidebar: "260px"
  toc: "216px"
  measure: "70ch"
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  nav-link:
    textColor: "{colors.fg-muted}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "5px 10px"
  nav-link-hover:
    backgroundColor: "{colors.bg-muted}"
    textColor: "{colors.fg}"
  nav-link-active:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent-strong}"
  icon-button:
    textColor: "{colors.fg-muted}"
    rounded: "{rounded.sm}"
    size: "34px"
  icon-button-hover:
    backgroundColor: "{colors.bg-muted}"
    textColor: "{colors.fg}"
  search-trigger:
    backgroundColor: "{colors.bg-subtle}"
    textColor: "{colors.fg-subtle}"
    rounded: "{rounded.md}"
    height: "34px"
    width: "260px"
    padding: "0 6px 0 10px"
  status-locked:
    backgroundColor: "{colors.locked-tint}"
    textColor: "{colors.locked}"
    rounded: "{rounded.pill}"
    height: "22px"
    padding: "0 8px"
  status-draft:
    backgroundColor: "{colors.draft-tint}"
    textColor: "{colors.draft}"
    rounded: "{rounded.pill}"
    height: "22px"
    padding: "0 8px"
  status-idea:
    backgroundColor: "{colors.idea-tint}"
    textColor: "{colors.idea}"
    rounded: "{rounded.pill}"
    height: "22px"
    padding: "0 8px"
  callout-note:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent-strong}"
    rounded: "{rounded.md}"
    padding: "14px 16px"
  callout-tip:
    backgroundColor: "{colors.bg-subtle}"
    textColor: "{colors.fg}"
    rounded: "{rounded.md}"
    padding: "14px 16px"
  callout-warning:
    backgroundColor: "{colors.warning-tint}"
    textColor: "{colors.warning}"
    rounded: "{rounded.md}"
    padding: "14px 16px"
  callout-todo:
    backgroundColor: "{colors.bg-subtle}"
    textColor: "{colors.fg-muted}"
    rounded: "{rounded.md}"
    padding: "14px 16px"
  code-block:
    backgroundColor: "{colors.bg-subtle}"
    typography: "{typography.mono}"
    rounded: "{rounded.md}"
    padding: "14px 16px"
  pager-link:
    textColor: "{colors.fg}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  search-panel:
    backgroundColor: "{colors.bg}"
    rounded: "{rounded.lg}"
    width: "640px"
---

# Design System: Game Design Doc

## Overview

**Creative North Star: "The Reference Beside the Workbench"**

This is the category-standard documentation site played straight, at the craft level of the best product docs. The design disappears into the answer: a cool, near-white ground, near-black ink, hairline borders and one calibrated accent. The reader is a developer with Roblox Studio open on the other half of the screen; every decision serves finding a number or rule in seconds and trusting it.

Density is moderate and calm. Chrome is thin (a 56px top bar, a 260px sidebar, an optional "ในหน้านี้" rail) and the article column holds to a 70ch measure. Depth comes from tone and hairlines, not shadow; the only lifted surface is the search dialog. The accent hue is a single config value (`accentHue` in `site.config.ts`, written to `--accent-h`) so the site can take on the game's key colour later without any other change. Light and dark follow the system, and dark is tuned to sit beside Studio's dark theme without glare.

It refuses the novelty game-themed wiki skin and the dense fan-wiki infobox layout.

**Key Characteristics:**
- One accent, hue-parameterised, used for links, current location and focus.
- Design status (Locked, Draft, Idea) is the only semantic colour in navigation and page meta.
- Hairline borders and tonal steps carry all structure; flat surfaces at rest.
- One family (Geist, with Noto Sans Thai for Thai script) for UI and reading; Geist Mono only for code and values.
- Built for the half-screen split: drawer under 900px, inline contents under 1200px. Under 700px a phone layout adds a bottom bar.

## Colors

A restrained, slightly cool neutral system with one parameterised accent and a small, reserved status set. All values are OKLCH; the frontmatter records the light theme with the default accent hue (255). Dark-theme values live in the sidecar.

### Primary
- **Calibrated Accent** (accent): links, the active TOC entry, the brand mark, caret colour and pager hover border. Its hue is `--accent-h`; lightness and chroma are fixed per theme so any hue lands at comparable contrast.
- **Deep Accent** (accent-strong): text on accent tint (active nav item, selected search result, note callout title, search match highlight).
- **Accent Wash** (accent-tint): background of the active nav item, selected search result and note callout.
- **Focus Ring** (accent-ring): the 2px focus-visible outline, offset 2px, on every interactive element.

### Secondary
- **Studio Red** (warning, warning-tint): the warning callout only, at fixed hue 25. It does not follow the accent hue.

### Tertiary (status, reserved)
- **Locked Green** (locked, locked-tint): design decided and safe to build against.
- **Draft Amber** (draft, draft-tint): design in progress.
- **Idea Violet** (idea, idea-tint): not yet committed.

### Neutral
- **Paper** (bg): page ground, dialog panels, drawer.
- **Faint Slate** (bg-subtle): table headers, code blocks, search trigger, tip and to-do callouts.
- **Soft Slate** (bg-muted): hover fill for nav links, icon buttons, copy button and section index rows; inline code ground.
- **Ink** (fg): body text and headings.
- **Graphite** (fg-muted): ledes, secondary navigation text, table header text, blockquotes.
- **Pewter** (fg-subtle): meta text, TOC links at rest, list markers, placeholder and kbd text.
- **Hairline** (border) and **Strong Hairline** (border-strong): all dividers, table and code frames; the stronger step marks hover borders, blockquote rules and tip/to-do callout frames.

### Named Rules
**The One Dial Rule.** The accent is driven by a single hue value. Never hard-code an accent colour; derive it from `--accent-h` (or `oklch(from var(--accent) ...)` for alpha variants).

**The Reserved Status Rule.** Green, amber and violet mean Locked, Draft and Idea, and nothing else. Callouts never borrow them: note uses the accent, tip is neutral, warning is red at hue 25, to do is dashed neutral.

## Typography

**Display Font:** Geist Variable (with ui-sans-serif, system-ui, Segoe UI)
**Body Font:** Geist Variable
**Thai Font:** Noto Sans Thai Variable (self-hosted, after Geist in both stacks, so Latin stays Geist)
**Label/Mono Font:** Geist Mono Variable (with ui-monospace, Cascadia Code, Consolas)

**Character:** A single neutral grotesk does every job; hierarchy comes from size, weight and tight negative tracking on headings, not from a second display face. Mono is reserved for code and literal values.

### Hierarchy
- **Display** (650, 2rem, 1.35, -0.028em; 1.75rem under 560px): page title only, balanced wrapping.
- **Headline** (620, 1.375rem, 1.45, -0.02em): section headings (h2), 48px above, with a hover-revealed link anchor.
- **Title** (600, 1.125rem, 1.5, -0.01em): sub-sections (h3); h4 is 600 at 1rem.
- **Lede** (400, 1.125rem, 1.7, Graphite): the one-line page description under the title.
- **Body** (400, 16px, 1.85): article prose within a 70ch measure, pretty wrapping. Tables use 14.5px with tabular numerals; callouts 15px.
- **UI** (400 to 500, 13.5px to 14.5px): sidebar links, TOC, search results, meta.
- **Label** (600, 12.5px): sidebar group titles, the "ในหน้านี้" title, search hints. Sentence case, no tracking.
- **Mono** (400, 13.5px, 1.65): code blocks; inline code is 0.86em.

Line heights are set for Thai, which stacks vowels and tone marks above and below the line.

### Named Rules
**The Weight Not Width Rule.** Hierarchy is built from fine weight steps (400, 500, 550, 600, 620, 650) and negative tracking on headings. No uppercase, no letter-spaced small caps.

## Layout

A three-column docs frame: sticky 56px top bar; sticky 260px sidebar with its own scroll; a main area (max 1180px, padding 40px 32px 96px 56px) split into the article column (70ch max) and a 216px sticky "ในหน้านี้" rail with a 48px gap.

Responsive behaviour is built for a half-screen split next to Studio:
- **Under 1200px:** the TOC rail hides and a collapsible inline "ในหน้านี้" disclosure appears under the page header; main padding becomes 36px 40px 88px.
- **Under 900px:** the sidebar hides; a menu button opens the same navigation as a 320px left drawer. The search trigger shrinks to content width. Main padding 28px 24px 72px.
- **Under 700px (phones):** a fixed 58px bottom bar (เมนู, ค้นหา, ในหน้านี้) replaces the top bar's menu button and search trigger. ในหน้านี้ opens a bottom sheet, and search fills the screen.
- **Under 560px:** the brand label hides, the pager stacks, and tables of three or more columns restack into one block per row.

On coarse pointers (touch), controls are at least 44px high at any width.

Vertical rhythm in prose: 16px between paragraphs and lists, 6px between list items, 20 to 24px around tables, code and callouts, 48px above h2, 32px above h3, 64px above the page footer. Anchor scroll offset is the top bar height plus 24px.

## Elevation & Depth

Flat by default. Structure comes from 1px hairlines and three tonal steps of the neutral ground. The top bar is the only translucent surface (88% ground with saturate 1.4 and 10px blur). The search dialog is the only lifted surface, over a scrim.

### Shadow Vocabulary
- **Pop** (`box-shadow: 0 24px 48px -12px oklch(0.2 0.02 262 / 0.22), 0 2px 6px oklch(0.2 0.02 262 / 0.08)`; dark: `0 24px 56px -12px oklch(0 0 0 / 0.6), 0 0 0 1px var(--border)`): search dialog panel only.

### Named Rules
**The One Lift Rule.** Only the search dialog casts a shadow. Cards, callouts, code blocks, the pager and the drawer stay flat and are framed by hairlines.

## Shapes

Gently rounded, never pill-shaped except for status. Small controls (nav links, icon buttons, section index rows) use 6px; framed content (callouts, code, tables, pager cards, search trigger, search results, images) uses 8px; the search panel uses 12px. Status badges and dots are fully round. Inline code and the copy button use 5px, kbd 4px. Borders are always 1px; the to-do callout is the one dashed border.

## Components

### Buttons
- **Shape:** quiet, transparent controls with small corners (6px; 5px for copy).
- **Icon button:** 34px square (44px on touch), Graphite icon, Soft Slate fill and Ink icon on hover, 150ms.
- **Copy button (code):** 26px high, 12.5px label with icon, same hover as icon button; swaps from "คัดลอก" to a check and "คัดลอกแล้ว" for 1.6s.
- **Focus:** every button uses the shared 2px accent-ring outline.

### Search trigger
- **Style:** a field-shaped button in the top bar, 260px by 34px, Faint Slate fill, hairline border, 8px corners, search icon, "ค้นหา" text and a kbd hint (Ctrl K / Cmd K).
- **Hover:** border steps to Strong Hairline and text to Graphite.

### Status badge (signature)
- **Labels:** "ยืนยันแล้ว" (Locked), "ฉบับร่าง" (Draft), "แนวคิด" (Idea).
- **Style:** 22px pill, tint background, status-colour text at 12px weight 550, with a 7px currentColor dot. A native tooltip explains the status.
- **Dot alone:** 6 to 7px dot next to sidebar links and section index entries, with an accessible label.

### Callouts
- **Style:** flex row, 17px icon, bold title line, 14px 16px padding, 8px corners, 1px border.
- **Note:** Accent Wash ground, accent border at 25% alpha, Deep Accent icon and title.
- **Tip:** Faint Slate ground, Strong Hairline border, Ink icon and title.
- **Warning ("ข้อควรระวัง"):** warning tint ground, warning border at 30% alpha, red icon and title.
- **To do ("สิ่งที่ต้องทำ"):** Faint Slate ground, dashed Strong Hairline border, Graphite icon and title.

### Cards / Containers
- **Code block:** Faint Slate, hairline frame, 8px corners, a 36px header row with language name and copy button, Shiki dual-theme highlighting.
- **Table:** wrapped in a scrollable hairline frame with 8px corners; Faint Slate header row in 13px Graphite; 9px 14px cells. Tables with an empty header row become key/value tables (header hidden, first column 34% in Graphite 600).
- **Pager card:** hairline frame, 8px corners, 12px 16px padding; direction label in Pewter, title in Ink 550; border turns accent on hover.

### Inputs / Fields
- **Search field:** 54px row inside the dialog (58px on phones), borderless input at 16px, accent caret, Pewter placeholder, hairline under the row.

### Navigation
- **Sidebar:** groups separated by 22px, each with a 12.5px weight-600 Ink title. Links are 14px Graphite with 5px 10px padding and 6px corners; hover fills Soft Slate; the current page is Deep Accent on Accent Wash at weight 500.
- **On this page ("ในหน้านี้"):** 13.5px Pewter links, nested items indented 12px; hover Ink; the current section is accent at weight 500.
- **Narrow:** sidebar becomes a 320px drawer sliding in from the left over the scrim (220ms).
- **Bottom bar (phones):** three equal buttons, 20px icon over a 12px label, Paper ground with a hairline on top.
- **Section sheet (phones):** slides up from the bottom (220ms), at most 75% of the screen height, 12px top corners, hairline frame, no shadow; ends with a กลับขึ้นบนสุด button.

### Asset card
- Grid of cards at least 132px wide with 12px gaps; hairline frame, 8px corners, 12px padding. Square thumbnail on Faint Slate, label (14px 550), file name in Mono, and a bordered download button.

### Search dialog
- **Style:** 640px max panel 12vh from the top, Paper ground, 12px corners, Pop shadow. Results are 8px-rounded rows with icon, title (14.5px 550), page name and a two-line excerpt; the selected row takes Accent Wash with an enter hint. Matches are bold Deep Accent with an accent underline rather than a highlighter fill.
- **Motion:** 180ms pop-in (6px drop, 0.985 scale) with ease-out `cubic-bezier(0.16, 1, 0.3, 1)`; reduced motion collapses all animation.

## Do's and Don'ts

### Do:
- **Do** derive every accent use from `--accent-h`, including alpha variants via `oklch(from var(--accent) l c h / a)`.
- **Do** keep green, amber and violet for Locked, Draft and Idea status only.
- **Do** use note (accent), tip (neutral), warning (red, hue 25) and to do (dashed neutral) for callouts.
- **Do** frame content with 1px hairlines and tonal steps (bg, bg-subtle, bg-muted) rather than shadows.
- **Do** hold article text to the 70ch measure and test every page at half-screen width.
- **Do** give every interactive element the shared 2px accent-ring focus outline.
- **Do** use Geist Mono only for code and literal values.

### Don't:
- **Don't** cast a shadow on anything but the search dialog.
- **Don't** give callouts or other UI the status colours.
- **Don't** add uppercase, tracked labels above headings; headings stand on their own.
- **Don't** skin the site as a game-themed wiki or add fan-wiki infobox layouts.
- **Don't** hard-code a hue for the accent anywhere in components.
