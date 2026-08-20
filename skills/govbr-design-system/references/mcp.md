# GovBR-DS MCP

The optional `govbr-ds` MCP server provides local access to synchronized
official GovBR-DS component documentation. The published package can be
started by an MCP client with:

```bash
npx -y govbr-ds-mcp
```

Use the MCP when it is available. Do not attempt to install or configure it
unless the user asked for environment changes.

## Discovery and search

Use `list_components` to discover which components are present in the local
documentation index.

Use `search_docs` for focused questions about usage, behavior, anatomy,
accessibility, desktop/mobile behavior, and other synchronized component
documentation. Prefer a component filter when the target component is known.

Use `get_component` when the complete structured documentation for one
component is needed.

Tool names may be namespaced by the MCP client. Identify them by their exposed
name and description rather than assuming a client-specific prefix.

## Resources

Use these Resources when complete Markdown context is more appropriate than a
search snippet:

- `govbr-ds://catalog`
- `govbr-ds://components/{slug}`
- `govbr-ds://components/{slug}/accessibility`

Do not request every component resource. Load only the component relevant to
the task.

## Prompts

The server exposes these workflows when the client supports MCP Prompts:

- `implement_govbr_component`
- `review_govbr_component`
- `check_govbr_accessibility`

Use them when the user asks for the corresponding implementation or review
workflow and the client makes Prompts available. The prompt supplies official
documentation as context; the connected model still performs the implementation
or review.

## Boundaries

The MCP currently covers synchronized GovBR-DS component documentation and
component-specific accessibility guidance. It does not establish technical APIs
for Web Components or framework wrappers unless that information is explicitly
present in the returned documentation.

For properties, attributes, events, methods, slots, CSS Parts, React, Angular,
Vue, SSR, or version-specific integration, continue to use the relevant bundled
references and official WBC documentation.

If the MCP is unavailable, continue with bundled references and official online
sources. The skill must remain usable without MCP.
