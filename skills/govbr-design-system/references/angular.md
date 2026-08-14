# Angular Integration

Use this reference when the project uses Angular.

## Existing project first

Inspect:

- package.json
- Angular version
- GovBR-DS packages
- application configuration
- existing component integration

Follow the project's current integration strategy.

## Components

Prefer official GovBR-DS Angular integration where appropriate.

Verify:

- component names
- inputs
- outputs
- event types

Do not infer Angular APIs from React or raw Web Component examples.

## Forms

When integrating GovBR components with Angular forms:

- preserve form semantics
- preserve validation
- preserve accessibility
- follow the officially supported integration pattern

## Accessibility

Angular templates do not remove native accessibility requirements.

Use semantic HTML and accessible names correctly.
