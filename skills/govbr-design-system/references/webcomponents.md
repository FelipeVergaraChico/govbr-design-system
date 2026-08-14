# GovBR-DS Web Components

The official GovBR-DS Web Components implementation should be
preferred for modern GovBR frontend projects when compatible with the
project architecture.

## Before implementation

Inspect package.json and determine:

- installed @govbr-ds packages
- installed version
- frontend framework
- existing component usage

## API verification

Before writing a Web Component API, verify:

- tag name
- properties
- attributes
- events
- methods
- slots
- CSS Parts

Do not infer APIs from similar components.

## Native platform conventions

Prefer APIs aligned with:

- HTML
- DOM
- browser standards
- WAI-ARIA

Do not recreate behavior already provided by the component.

## Events

Use documented events.

Do not assume framework-style event names exist on the underlying Web
Component.

## Slots

Use documented slots to provide component content.

Do not manipulate internal Shadow DOM nodes.

## Shadow DOM

Treat component internals as private implementation details.

Do not write selectors that depend on internal DOM structure.

For supported styling, use documented:

- properties
- attributes
- CSS custom properties
- CSS Parts

## Version compatibility

Do not upgrade GovBR-DS automatically.

When implementing in an existing project, follow the API documented
for the installed version.
