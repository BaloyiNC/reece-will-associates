---
name: Reece Will Associates Casework
description: A practical casework workspace that keeps staff operations distinct from client-visible progress.
colors:
  forest: "#183c38"
  signal-lime: "#d3ef73"
  ink: "#22322e"
  muted: "#788681"
  line: "#e3e9e5"
  ground: "#f5f7f4"
  surface: "#ffffff"
typography:
  display:
    fontFamily: "Segoe UI, Aptos, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.4vw, 31px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.055em"
  body:
    fontFamily: "Segoe UI, Aptos, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Segoe UI, Aptos, system-ui, sans-serif"
    fontSize: "9px"
    fontWeight: 700
    letterSpacing: "0.08em"
rounded:
  sm: "3px"
  md: "4px"
  lg: "6px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "24px"
  2xl: "38px"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "#f4f8f6"
    rounded: "{rounded.md}"
    padding: "0 13px"
    height: "36px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "#52635b"
    rounded: "{rounded.md}"
    padding: "0 13px"
    height: "36px"
---

# Design System: Reece Will Associates Casework

## Overview

**Creative North Star: "The Matter Route."**

The interface turns matter movement into a navigable work route: ownership, next action, milestone, and publication boundary stay legible in the same workspace. The staff experience uses a persistent spruce rail and a pale, low-noise work surface; the client preview simplifies the same record to progress and intentionally published updates.

The system favors operational clarity over decoration. Signal-lime is reserved for selected navigation and small progress cues. The layout is dense enough for a practice overview, but divides content with whitespace, fine rules, and clear text hierarchy rather than nested containers.

**Key Characteristics:**
- Deep spruce anchors navigation; signal-lime marks selected or advancing states.
- Pale green-gray and white carry the work surface with restrained borders.
- System sans-serif type prioritizes dependable cross-platform rendering.
- Matter journey and publication state are expressed with simple route and timeline marks.

## Colors

A restrained spruce-and-lime palette sits on a pale green-gray neutral ground.

### Primary
- **Deep Spruce** (#183c38): Staff navigation rail and primary actions.
- **Signal Lime** (#d3ef73): Selected navigation, primary identity mark, and small wayfinding cues. Keep it high-signal rather than using it as a large background.

### Neutral
- **Matter Ink** (#22322e): Main text and high-contrast interface content.
- **Quiet Sage** (#788681): Secondary text and explanatory labels; maintain sufficient contrast for the actual background.
- **Rule Line** (#e3e9e5): Dividers, table edges, and control outlines.
- **Pale Workground** (#f5f7f4): Main application background.
- **Paper Surface** (#ffffff): Tables, portal surfaces, dialogs, and navigation header.

### Named Rules

**The Publication Boundary Rule.** Client-visible state must be distinguishable from staff-only information; do not rely on color alone to communicate publication or privacy.

**The Signal Rule.** Lime highlights direction and selected state; it is not a substitute for readable text, status labels, or focus indicators.

## Typography

**Display Font:** Segoe UI, Aptos, system-ui, sans-serif  
**Body Font:** Segoe UI, Aptos, system-ui, sans-serif  
**Label Font:** Same system stack; no separate mono face.

**Character:** Neutral, sturdy system typography with a compact display scale and straightforward labels. Avoid external font dependencies so the interface remains self-contained and consistent with operating-system rendering.

### Hierarchy
- **Display** (700, 24–31px, 1.15 line-height): Main page heading; tightly tracked to make the page context immediate.
- **Headline** (600–700, 14–22px): Section and matter titles.
- **Title** (600, 10–13px): Table entries, actions, and dialog labels.
- **Body** (400, 10–12px, approximately 1.5 line-height): Operational descriptions and client update content.
- **Label** (600–700, 8–10px): Status, metadata, and small uppercase navigation context; retain readable contrast and do not rely on tiny uppercase labels for essential instructions.

### Named Rules

**The Useful Scale Rule.** Use hierarchy, weight, and spacing to distinguish content; do not turn case data into oversized promotional metrics.

## Layout

The staff desktop composition uses a 248px persistent navigation rail, a 66px sticky top bar, and a fluid main workspace capped at 1500px. The workspace uses approximately 38px outer gutters on wide screens, reducing to 25px and 18px at narrower widths. The dashboard pairs a due-work queue with the matter journey, then gives the recent-matter register the full content width.

At 1120px, the sidebar narrows; at 900px, dashboard and portal columns stack. At 680px, the sidebar becomes a slide-in navigation drawer, page actions and matter content reflow, and the matter table becomes a list of compact records. Preserve the client/staff distinction and reachable navigation as the viewport changes.

The spacing rhythm uses compact 4–12px groupings, 18–24px section spacing, and larger page gutters. The matter register may be horizontally scrollable where the full table remains necessary; at phone sizes use the existing record-list layout instead.

## Elevation & Depth

At rest, surfaces are flat and separated by fine borders and tonal differences. Shadows are reserved for transient layers such as notifications, the matter detail panel, and dialogs. Focus rings and the navigation active inset are structural state indicators, not decoration.

### Shadow Vocabulary
- **Notification popover** (`0 14px 36px rgba(27,51,43,.15)`): Separate the small notification panel from the sticky header.
- **Matter detail panel** (`-14px 0 40px rgba(18,43,35,.12)`): Distinguish the contextual side panel from the workspace.
- **Dialog** (`0 20px 60px rgba(18,43,35,.2)`): Provide clear modal separation while preserving the background context.

### Named Rules

**The Flat-at-Rest Rule.** Use borders and tone for persistent content; add elevation only when a layer temporarily overlays another.

## Shapes

Most controls and containers use precise 3–6px corners. Status pills and avatars are the rounded exceptions, because they mark state or identity rather than enclosing page content. Outlines stay light and consistent; avoid soft, oversized card radii that weaken the register's operational rhythm.

## Components

### Buttons
- **Shape:** Compact 4px radius.
- **Primary:** Deep spruce background, pale text, 36px height, and 13px horizontal padding.
- **Hover / Focus:** Slight upward feedback on primary action; visible 3px focus outline with offset across keyboard-operable controls.
- **Secondary / Ghost:** White surface with a fine neutral border; ghost actions use sage text and gain a quiet background on hover.

### Chips
- **Style:** Small text-led status pills with a pale tint, dark-enough label, and a state dot.
- **State:** Active, awaiting client, in-review, on-hold, and completed each have distinct hue families. Keep the written status visible and never use the dot as the only signal.

### Cards / Containers
- **Corner Style:** 4–6px.
- **Background:** White against Pale Workground.
- **Shadow Strategy:** Flat at rest; see Elevation & Depth for transient overlays.
- **Border:** 1px Rule Line to define table and content regions.
- **Internal Padding:** 12–22px depending on the density and importance of the region.

### Inputs / Fields
- **Style:** White fill, 1px neutral outline, 4px radius, compact labels and clear examples.
- **Focus:** Border shifts to sage and a subtle 2px focus halo; retain the global keyboard outline.
- **Error / Disabled:** Disabled controls must remain understandable; errors should state the problem and recovery action.

### Navigation

The desktop rail uses a spruce field, light text, and a lime active icon with a narrow inset marker. Navigation labels remain visible with icons. On mobile, the rail becomes a dismissible drawer opened by a labeled menu button; keep keyboard focus visible and return it to the trigger when closed.

### Matter Journey

Use a continuous, thin route line with discrete stage points and visible counts. The route summarizes the case register; it must not suggest legal outcomes, guaranteed completion dates, or authoritative procedural guidance.

## Do's and Don'ts

### Do:
- **Do** keep staff ownership, due work, status, and next milestone easy to scan.
- **Do** pair client-visible and staff-only information with clear words and intentional actions.
- **Do** retain a responsive matter register and readable status labels.
- **Do** preserve visible keyboard focus and respect reduced-motion preferences.
- **Do** use synthetic data labels in demo-facing experiences.

### Don't:
- **Don't** imply that this local browser prototype enforces access control or protects confidential records.
- **Don't** show staff-only notes or task details in client-facing presentations.
- **Don't** use lime alone to communicate a meaningful state.
- **Don't** present progress percentages, stages, or sample deadlines as legal advice or service promises.
