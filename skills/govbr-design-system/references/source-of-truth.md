# GovBR-DS Sources of Truth

When implementing a GOV.BR interface, use official sources in the
following order.

## Design and UX

When connected, use the `govbr-ds` MCP server as the preferred local interface
to the synchronized official component documentation. It provides focused
search, complete component documents, and component-specific accessibility
guidance without runtime HTTP requests.

Official Padrão Digital de Governo:

https://www.gov.br/ds

Use this source for:

- visual design
- component purpose
- component anatomy
- component usage
- accessibility guidance
- interaction recommendations
- visual foundations
- UX patterns

## Technical implementation

Official GovBR-DS Web Components documentation:

https://webcomponent-ds.estaleiro.serpro.gov.br/

Use this source for:

- Web Component tags
- properties
- attributes
- methods
- events
- slots
- CSS Parts
- React integration
- Angular integration
- Vue integration
- JavaScript integration
- SSR and hydration

## Priority

When there is a conflict:

1. Current project version takes precedence for API compatibility.
2. Official GovBR-DS defines design and UX.
3. The MCP is the preferred local access path for the official component
   documentation it has synchronized.
4. Official WBC documentation defines Web Component implementation.
5. Bundled generated references are fallback documentation.

The MCP is a synchronized snapshot. If freshness or version alignment is in
doubt, compare its source metadata with the project version and current official
documentation.

Never invent undocumented APIs.

Never assume that an API from another GovBR-DS version exists in
the version installed by the project.

## Existing projects

Before changing an existing project:

1. Inspect package.json.
2. Detect installed @govbr-ds packages.
3. Detect the installed major version.
4. Inspect how GovBR components are currently used.
5. Preserve the existing major version unless explicitly requested
   to migrate.

## New projects

For new projects, prefer the currently recommended GovBR-DS
implementation when documentation can be consulted.

Do not pin package versions based only on model memory.
