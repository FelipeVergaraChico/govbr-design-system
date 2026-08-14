# GovBR-DS Customization

Customize GovBR components using supported public APIs.

## Preferred order

When changing a component appearance or content, prefer:

1. documented component properties
2. documented variants
3. documented slots
4. GovBR tokens and utilities
5. documented CSS custom properties
6. documented CSS Parts
7. custom wrappers when necessary

Avoid modifying internal component implementation.

## Shadow DOM

Do not depend on private Shadow DOM structure.

Internal markup may change without being part of the public API.

## CSS Parts

Use ::part() only for documented CSS Parts.

Do not invent part names.

## Slots

Use documented slots for content composition.

Do not manipulate private component children to inject content.

## Global CSS

Avoid broad selectors that unintentionally override GovBR-DS
components.

## Design consistency

Customization must not undermine:

- accessibility
- interaction behavior
- hierarchy
- recognizable GovBR patterns
- state visibility

## Forking

Do not fork an official component merely to make minor visual changes.

A fork should be considered only when there is a substantial technical
requirement and the tradeoff is understood.
