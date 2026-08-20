# GovBR-DS Accessibility

Accessibility is a mandatory requirement.

Never treat accessibility as optional polish.

When the `govbr-ds` MCP server is available, consult
`govbr-ds://components/{slug}/accessibility` or search with `search_docs` and a
component filter before making component-specific accessibility claims. For a
code review workflow, use `check_govbr_accessibility` when MCP Prompts are
available.

Not every component has a dedicated accessibility document. If none is
available, apply the general rules below and state the documentation limitation
instead of inventing component-specific requirements.

## General rules

Interfaces must be usable with:

- keyboard
- screen readers
- zoom
- different viewport sizes
- assistive technologies

## Semantic HTML

Prefer native semantic elements whenever possible:

- button
- a
- input
- select
- textarea
- fieldset
- legend
- nav
- main
- header
- footer
- section
- table
- dialog

Do not replace native controls with generic div or span elements
without a documented reason.

## Keyboard

All interactive functionality must be keyboard accessible.

Check at least:

- Tab
- Shift+Tab
- Enter
- Space
- Escape when applicable
- arrow keys when defined by the interaction pattern

## Focus

Interactive elements must have visible focus.

Do not remove focus outlines unless an accessible replacement exists.

When opening overlays or dialogs:

- move focus appropriately
- keep focus within the dialog when required
- restore focus to the triggering element on close

## Accessible names

Interactive controls must have accessible names.

Do not rely only on:

- placeholders
- icons
- color
- position

## Forms

Every field must have an associated label.

Validation errors must:

- identify the problem
- identify the affected field
- be available programmatically
- not rely exclusively on color

## Images and icons

Decorative images must not create unnecessary screen-reader noise.

Meaningful images must have an appropriate accessible description.

Icons that represent actions need an accessible name.

## Color

Never use color as the only way to communicate:

- errors
- success
- warnings
- selection
- state

Maintain sufficient text and interface contrast.

## ARIA

Prefer native HTML over ARIA whenever native HTML already provides
the correct semantics.

Never add ARIA attributes without understanding their effect.

ARIA state must reflect the actual state of the interface.

## Dynamic content

For important asynchronous changes, provide appropriate accessible
feedback.

Do not announce irrelevant interface changes excessively.
