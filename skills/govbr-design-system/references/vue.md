# Vue Integration

Use this reference when the project uses Vue.

## Existing project first

Inspect:

- package.json
- Vue version
- GovBR-DS packages
- application bootstrap
- existing GovBR integration

Follow existing conventions.

## Components

Prefer the official GovBR-DS Vue integration when compatible with the
project.

Verify:

- component names
- props
- emitted events
- slots

Do not translate React examples mechanically into Vue.

## Reactivity

Keep application state in Vue.

Do not manipulate GovBR component internals directly when state can be
controlled through documented APIs.

## Accessibility

Vue does not replace native accessibility requirements.

Maintain:

- labels
- semantic HTML
- keyboard interaction
- focus behavior
- accessible names
