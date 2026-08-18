# Design Directions

## Approach 1

**Theme Name:** Paperwork, Reimagined

**Very Brief Intro:** A warm editorial task desk that turns ordinary work into a more intentional daily ritual. Soft paper tones and structured type make comparison feel clear rather than technical.

**Probability:** 0.07

## Approach 2

**Theme Name:** Control Room Ledger

**Very Brief Intro:** A compact operator console inspired by project ledgers and field notes. Dense but calm information blocks showcase task state, comparison, and clear ownership.

**Probability:** 0.03

## Approach 3

**Theme Name:** Sunday System

**Very Brief Intro:** A restrained, optimistic planning interface that contrasts an automated build with an authored build. Clean white space and a sharp citrus accent give routine work a fresh start.

**Probability:** 0.09

# Chosen Direction: Control Room Ledger

## Design Movement

The project uses a **contemporary editorial dashboard** aesthetic, drawing from expedition logs, product strategy memos, and modern software observability consoles rather than generic card-grid SaaS dashboards.

## Core Principles

1. **Ownership is legible:** The state, filter, and action hierarchy must be visible at a glance.
2. **Utility carries personality:** Useful labels, counts, and subtle status markers are the visual system—not decoration.
3. **Deliberate contrast:** Warm off-white reading space, graphite structure, and one lively citrus signal establish hierarchy without a dark neon interface.
4. **Crafted asymmetry:** The task input anchors a vertical workspace while the task summary lives in a companion column, avoiding a generic centered panel.

## Color Philosophy

Warm parchment and dense graphite make the task list feel like an owned working document. A singular **signal orange** is reserved for active controls, completed indicators, and small moments of progress; it communicates decisive action, not ambient decoration.

## Layout Paradigm

The application uses a broad workboard with a narrow metadata rail. On smaller screens, the rail collapses beneath the work surface so that task completion stays primary.

## Signature Elements

1. A thin orange status rule used in headings, input focus states, and active filters.
2. Compact monospaced metadata labels such as `TASKS / 03` and `FILTER / ACTIVE`.
3. Numbered task markers that make each row feel like a ledger entry.

## Interaction Philosophy

Interactions should communicate the consequence of a decision immediately: selecting a filter changes the active rule, adding a task inserts a newly numbered ledger row, and completing a task visibly resolves its status. Controls must remain keyboard-accessible and never rely on color alone.

## Animation

Task entry and completion use brief 160–220 ms opacity and transform transitions with a crisp ease-out. Filter changes are immediate aside from a subtle rule movement. Motion is disabled for users who request reduced motion.

## Typography System

**DM Serif Display** handles the editorial page title and feature headings. **Manrope** provides clear task text and controls. **IBM Plex Mono** is used sparingly for labels, filters, counts, and build metadata. Display type is never used for task titles or dense working content.

## Brand Essence

**An evidence-first task manager comparison for developers who want to make deliberate choices about how they build.**

Personality: **analytical, intentional, grounded.**

## Brand Voice

Headlines should be decisive and observational; CTAs should describe a specific action; microcopy should expose the system state rather than fill space.

Example lines: “Make the next change easy to find.” and “The code is only fast if tomorrow still makes sense.”

## Wordmark & Logo

The mark is an abstract orange ledger tab: three offset horizontal rules interrupted by a small square checkpoint, suggesting a task list with a deliberate decision point. It appears beside an all-caps monospace wordmark, never as a default text treatment.

## Signature Brand Color

**Ledger Orange — `#F26B38`**

## Style Decisions

- Ledger Orange is reserved for active states, checkpoint numerals, progress marks, and decision signals rather than expressive decorative emphasis.
- Supporting imagery must be paired with evidence artifacts such as task rows, ownership labels, build-state fragments, and concise logic traces.
- The primary comparison surface should read as a broad workboard with a secondary metadata rail rather than as an equal-weight marketing-card gallery.
