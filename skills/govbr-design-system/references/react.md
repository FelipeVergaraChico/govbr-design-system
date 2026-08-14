# GovBR-DS with React

## Preferred implementation

Prefer the official React integration:

@govbr-ds/webcomponents-react

Do not create React replicas of GovBR components when an official
component is available.

## Before modifying a project

Inspect:

- package.json
- installed @govbr-ds packages
- existing GovBR components
- current project conventions

Never upgrade GovBR-DS packages automatically.

## Component usage

Before using a component:

1. Verify that it exists in the GovBR-DS component catalog.
2. Verify its React API.
3. Verify accessibility requirements.
4. Prefer supported properties over custom CSS overrides.

## Styling

Prefer:

1. component properties
2. GovBR utilities/tokens
3. documented CSS Parts

Avoid targeting internal Shadow DOM implementation details.
