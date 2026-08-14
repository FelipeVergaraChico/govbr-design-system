# Layout and Responsive Design

GovBR interfaces must work on different viewport sizes.

Do not design exclusively for desktop.

## Responsive behavior

Consider at least:

- mobile
- tablet
- desktop

Avoid fixed widths that cause horizontal scrolling.

Prefer layouts that adapt to available space.

## Content

Prioritize content hierarchy over visual density.

Important actions and information should remain discoverable at
smaller viewport sizes.

## Touch

On touch devices:

- interactive targets must remain usable
- controls must not depend exclusively on hover
- spacing must prevent accidental activation

## Overflow

Avoid horizontal page overflow.

Tables and other intrinsically wide content should use an
appropriate responsive strategy.

## Testing

When browser tools are available, inspect affected pages at multiple
viewport sizes before considering the implementation complete.
