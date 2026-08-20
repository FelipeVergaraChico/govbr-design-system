# GovBR-DS Components

Prefer official GovBR-DS components over custom equivalents.

Official catalog:

https://www.gov.br/ds/components/visao-geral

Technical implementation:

https://webcomponent-ds.estaleiro.serpro.gov.br/

## Before using a component

Determine:

1. What user problem it solves.
2. Whether GovBR-DS provides an equivalent component.
3. Whether that component exists in the project's installed version.
4. Its accessibility requirements.
5. Its documented technical API.

When the `govbr-ds` MCP server is available:

1. Use `list_components` when the component name is unknown.
2. Use `search_docs` to locate relevant usage or behavior sections.
3. Use `get_component` or `govbr-ds://components/{slug}` for the complete
   synchronized component documentation.
4. Use the component accessibility Resource when accessibility guidance is
   needed.

## Before creating a custom component

Search the official component catalog.

Do not create custom equivalents of existing GovBR components merely
to obtain a slightly different visual appearance.

## APIs

Never invent:

- properties
- attributes
- events
- methods
- slots
- CSS Parts

Verify them against the WBC documentation or generated references.

Do not infer technical APIs solely from a conceptual component document returned
by the MCP.

## Deprecated components

Do not introduce deprecated components into new implementations.

If an existing project uses a deprecated component:

1. Do not silently replace it.
2. Identify the supported alternative.
3. Preserve behavior unless migration was requested.

## Composition

Prefer composing official components rather than modifying their
internal implementation.

## Component categories

Common categories include:

- actions
- forms
- navigation
- content
- data display
- feedback
- overlays
- page structure
