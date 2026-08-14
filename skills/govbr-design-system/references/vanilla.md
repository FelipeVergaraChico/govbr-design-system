# HTML and Vanilla JavaScript Integration

Use this reference when the project uses HTML, CSS and JavaScript
without React, Angular or Vue.

## Preferred implementation

When GovBR-DS Web Components are appropriate, use the official
Web Components implementation compatible with the project.

Before adding dependencies, inspect the existing project.

Do not introduce a second GovBR implementation when one already exists.

## HTML

Prefer semantic HTML.

Use native elements whenever they provide the required semantics and
behavior.

Examples include:

- button for actions
- a for navigation
- input for form controls
- nav for navigation regions
- main for primary page content
- table for tabular data

Do not recreate native semantics unnecessarily with div or span.

## Web Components

When using GovBR-DS Web Components:

Read:

`webcomponents.md`

Verify component APIs before use.

Do not invent:

- tags
- attributes
- properties
- events
- methods
- slots
- CSS Parts

## JavaScript

Prefer standard DOM APIs.

Avoid unnecessary imperative manipulation of component internals.

Listen only to documented component events.

When a component emits CustomEvent, verify the documented event name
and detail structure before accessing it.

## Registration

Follow the official GovBR-DS initialization and component registration
approach for the installed version.

Do not register the same custom elements multiple times.

## CSS

Prefer:

1. GovBR-DS tokens and utilities
2. documented component customization APIs
3. documented CSS custom properties
4. documented CSS Parts

Do not target private Shadow DOM markup.

## Accessibility

Vanilla JavaScript does not remove accessibility requirements.

Ensure:

- semantic HTML
- keyboard navigation
- visible focus
- accessible names
- associated labels
- correct state communication
- accessible validation

Read:

`accessibility.md`

when implementing interactive interfaces.
