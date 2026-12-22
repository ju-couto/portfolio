---
name: Julia Couto — Portfolio
description: AI-first product engineer's portfolio, set like a well-ruled working sheet.
colors:
  paper: "#ECE8F1"
  field-paper: "#F8F6FA"
  ink: "#17121F"
  ink-muted: "#5A5266"
  rule: "#D6CFE0"
  tint: "#E2DCEA"
  action-purple: "#6D28D9"
  action-purple-deep: "#5B21B6"
  action-purple-outline: "#8E5BE8"
  field-border: "#7E7395"
  avatar-ground: "#EFE8FB"
  selection: "#E4D7FB"
  on-action: "#FFFFFF"
  error-red: "#B91C1C"
  ok-ground: "#EAF6EE"
  ok-ink: "#14532D"
  ok-border: "#36895A"
  alert-ground: "#FDECEC"
  alert-ink: "#7F1D1D"
  alert-border: "#D9534F"
  paper-dark: "#141019"
  ink-dark: "#F2EEF7"
  ink-muted-dark: "#B7AEC6"
  rule-dark: "#2E2738"
  tint-dark: "#1E1828"
  action-purple-dark: "#B79CFA"
  action-purple-deep-dark: "#CDBBFC"
  button-purple-dark: "#7C3AED"
  button-purple-hover-dark: "#6D28D9"
  action-purple-outline-dark: "#8B6FD8"
  field-border-dark: "#7D7290"
  avatar-ground-dark: "#2A2236"
  selection-dark: "#4C3A75"
  error-red-dark: "#FCA5A5"
  ok-ground-dark: "#12261A"
  ok-ink-dark: "#BBF7D0"
  ok-border-dark: "#3F8F5C"
  alert-ground-dark: "#2A1215"
  alert-ink-dark: "#FECACA"
  alert-border-dark: "#B4504F"
typography:
  display:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(3rem, 7vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(1.3125rem, 2.2vw, 1.625rem)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.4
  small:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.45
rounded:
  focus: "4px"
  nav: "6px"
  control: "8px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  field-gap: "20px"
  lg: "24px"
  xl: "32px"
  column-gap: "48px"
components:
  button-primary:
    backgroundColor: "{colors.action-purple}"
    textColor: "{colors.on-action}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.action-purple-deep}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.action-purple-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 24px"
    height: "52px"
  button-secondary-hover:
    backgroundColor: "{colors.tint}"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.nav}"
    padding: "10px 12px"
  nav-link-hover:
    backgroundColor: "{colors.tint}"
  input:
    backgroundColor: "{colors.field-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "12px 14px"
    height: "52px"
  status-ok:
    backgroundColor: "{colors.ok-ground}"
    textColor: "{colors.ok-ink}"
    rounded: "{rounded.control}"
    padding: "14px 16px"
  status-alert:
    backgroundColor: "{colors.alert-ground}"
    textColor: "{colors.alert-ink}"
    rounded: "{rounded.control}"
    padding: "14px 16px"
  avatar:
    backgroundColor: "{colors.avatar-ground}"
    rounded: "{rounded.full}"
    width: "320px"
---

# Design System: Julia Couto — Portfolio

## Overview

**Creative North Star: "Folha de trabalho" (The Working Sheet)**

The page is a well-ruled working sheet on lilac paper. Everything a recruiter needs sits in plain, highly legible type, separated by thin rules instead of boxes, and the only colour that speaks is the action purple, which marks what can be clicked. The finish is quiet and exact: it shows someone who builds with care, not someone decorating a template.

The sheet is read first on a phone, arriving from a CV or LinkedIn link, so the order is fixed: who Julia is and what she does now, then the way out (CV, contact, LinkedIn, GitHub), then the evidence (Sobre, Experiência, Formação). It works the same in light and dark: dark is the same sheet at night, not a different world.

Rejected on purpose: the dark "dev portfolio" with neon accents, the avatar in a card, statistics in boxes, pills and badges, all-caps labels, kicker labels above headings, animation competing with reading, and pure white paper (it tired the eyes).

**Key Characteristics:**
- Lilac paper, near-black ink, one action colour.
- One family, Atkinson Hyperlegible Next, chosen for low-vision legibility (coherent with her accessibility research).
- Thin rules divide; corners appear only on controls.
- Flat: no shadows anywhere.
- Light and dark from the same semantic tokens, following the system by default.

## Colors

A cool, low-contrast paper with one saturated purple reserved for action.

### Primary
- **Roxo de ação** (#6D28D9 light, #B79CFA dark): links, the primary button fill (#7C3AED in dark, so white text keeps 5.7:1), list markers, the current-section underline and every focus ring. Deep variant (#5B21B6 light, #CDBBFC dark) for hover and the secondary button's text.

### Neutral
- **Papel lilás** (#ECE8F1 light, #141019 dark): the page. Never pure white.
- **Papel de campo** (#F8F6FA light; dark uses the page colour): form fields, a step lighter than the page so they read as writable.
- **Tinta** (#17121F light, #F2EEF7 dark): headings and body text.
- **Tinta suave** (#5A5266 light, #B7AEC6 dark): dates, secondary lines, "(obrigatório)", the tool list values. Passes AA on the page (6.1:1 light).
- **Fio** (#D6CFE0 light, #2E2738 dark): section and row dividers, the header's bottom edge.
- **Tinta de fundo** (#E2DCEA light, #1E1828 dark): hover ground for nav links, the theme button and the secondary button.
- **Borda de campo** (#7E7395 light, #7D7290 dark): input and menu-button borders, kept at or above 3:1 against both page and field.

### Feedback
- **Erro** (#B91C1C light, #FCA5A5 dark): field error text and the invalid border; errors are also written out, never colour-only.
- **Enviado** (ground #EAF6EE / ink #14532D / border #36895A; dark #12261A / #BBF7D0 / #3F8F5C) and **Falha** (ground #FDECEC / ink #7F1D1D / border #D9534F; dark #2A1215 / #FECACA / #B4504F): the form's status messages.

### Named Rules
**The One Voice Rule.** Purple means "you can act here". It never fills a decorative surface, a heading or an icon that does nothing.

**The Paper Rule.** The page is never #FFFFFF. If a surface needs to stand out, use a rule or the field paper, not a brighter white.

## Typography

**Font:** Atkinson Hyperlegible Next (400, 500, 700, 800) with `system-ui, sans-serif` fallback. One family carries every role; hierarchy comes from size and weight, not from mixing faces. No monospace on the page.

### Hierarchy
- **Display** (800, clamp(3rem, 7vw, 5.25rem), line-height 1, tracking -0.035em): the name in the hero, once per page.
- **Headline** (800, clamp(2rem, 3.6vw, 2.75rem), 1.1, -0.025em): section titles (Sobre, Experiência, Formação, Contato).
- **Title** (800, 1.375rem, 1.3, -0.01em): role names and the degree.
- **Lead** (400, clamp(1.3125rem, 2.2vw, 1.625rem), 1.4, max 30ch, balanced): the positioning line under the name.
- **Body** (400, 1.125rem, 1.6): paragraphs and bullets, measure capped at 62–68ch.
- **Label** (700, 1rem): nav links, buttons, form labels, the "Com o que trabalho" heading.
- **Small** (500, 0.9375rem, 1.45): errors, the sending note, the footer.

All sizes are in rem so the visitor's browser font-size setting scales the page. Headings use `text-wrap: balance`; paragraphs, list items and definitions use `text-wrap: pretty`.

**The No Caps Rule.** No all-caps labels or kickers above headings. A heading stands on its own.

## Layout

A single centred column (max 1120px, 24px side padding, 16px at ≤420px) under a sticky one-line bar (64px). Sections are separated by a full-width rule and vertical padding of clamp(64px, 8vw, 104px); Formação is shorter (clamp(48px, 6vw, 72px)).

Two-column grids carry the content on desktop and collapse to one column at ≤760px:
- Hero: text 1.5fr, avatar 1fr, 48px gap; on mobile the avatar moves above the name at 112px.
- Sobre: text 1.3fr, tool list 1fr.
- Experiência and Formação: a 220px meta column (company, dates) beside the role and bullets, 48px gap.
- Contato: text and other ways 1fr, form 1.2fr; the form's name and email share a row until ≤760px.

Spacing rhythm is 8 / 12 / 16 / 20 / 24 / 32 / 48px. More space sits above a heading than below it.

Breakpoints: 760px (nav collapses into a "Menu" drawer, grids stack, buttons go full width) and 420px (compact bar: icon-only menu button, only the other language shown).

## Elevation & Depth

Flat by design. There are no shadows; depth is tonal. The sticky bar is the only layered surface: a 94% paper tint with `backdrop-filter: saturate(1.4) blur(8px)` and a bottom rule, so content passing under it stays legible without a shadow.

**The Rule-Not-Box Rule.** Group with a thin rule or spacing, never with a card. Nested containers are always wrong here.

## Shapes

- **Controls** (8px): buttons, inputs, textarea, the menu button, status messages, the skip link.
- **Nav hover** (6px): the tint behind nav links.
- **Focus** (4px radius on the outline): a 2px action-purple ring, offset 3px (1px on fields).
- **Avatar** (full circle, 320px desktop, 112px mobile), image scaled 1.1 inside to crop its baked ring.

Everything else is square: sections, rows and lists have no radius because they have no box.

## Components

- **Primary button:** action-purple fill, white label (700, 1.0625rem), 52px tall, 24px horizontal padding, 8px corners; hover deepens to #5B21B6 (dark: #6D28D9). Used for "Baixar CV (PDF)" and "Enviar mensagem". The send button keeps a fixed minimum width (204px) and, while sending, shows a spinner and "Enviando…" without changing colour; the spinner stops under reduced motion.
- **Secondary button:** paper fill, 1.5px #8E5BE8 border, deep-purple label; hover tints the ground. Used for "Entre em contato".
- **Text links with icon:** LinkedIn, GitHub and the CV in Contato; ink label (700, 1rem), 44px tall target, purple on hover.
- **Header bar:** "Julia Couto" (800, 1.1875rem) left; Sobre · Experiência · Formação · Contato, then PT/EN behind a rule, then the theme button (44px). The current section and the current language get a 2px purple underline. At ≤760px the links and theme toggle move into a drawer opened by a bordered "Menu" button; the drawer closes on Escape, a link, a tap outside the bar or a scroll past 48px.
- **Language switch:** "PT" and "EN" visible, accessible names "PT – Português" / "EN – English", each 44×44px.
- **Tool list (Com o que trabalho):** a definition list in rows (140px term, values in muted ink), divided by rules.
- **Experience entry:** meta column (company bold, dates muted, `<time>` with a computed current month for "atual"), role as Title with the company added for screen readers, bullets with purple markers.
- **Form field:** label above (700, 1rem) with "(obrigatório)" in muted ink; 52px field (140px textarea), 1.5px field border, hover to muted ink, focus to purple. Errors are written below the field, named by cause (empty, missing @, missing domain, spaces), linked with `aria-describedby`, and cleared as soon as the field becomes valid.
- **Status messages:** success in a polite live region ("Mensagem enviada. Vou responder no e-mail que você informou."); failure in an alert region that keeps the draft and offers the email address.

## Do's and Don'ts

**Do:**
- Do keep purple for things that act: links, the primary button, markers, focus.
- Do divide with rules and spacing; keep every interactive target at 44×44px or more.
- Do write sizes in rem and keep body measure under 70ch.
- Do keep both themes on the same semantic tokens and check contrast in each (text ≥4.5:1, field borders ≥3:1).
- Do respect reduced motion: no smooth scroll, no theme fade, a static spinner.

**Don't:**
- Don't put the avatar, stats or skills in cards, and don't add number tiles, pills or badges.
- Don't use pure white paper, neon accents or gradient text.
- Don't add all-caps labels or kickers above headings.
- Don't add shadows; the only blur is the header bar's.
- Don't add a second typeface or monospace "tech" styling.
- Don't animate entrances section by section.
