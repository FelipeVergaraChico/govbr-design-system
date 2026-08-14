# SSR and Hydration

Use this reference for environments such as:

- Next.js
- Nuxt
- Angular Universal
- other SSR architectures

## General rule

Web Components and browser APIs may behave differently during
server-side rendering.

Do not assume browser globals exist during server rendering.

## Browser-only APIs

Protect access to objects such as:

- window
- document
- customElements

when execution can occur on the server.

## Hydration

Avoid generating server markup that creates avoidable hydration
mismatches.

Follow the official GovBR-DS SSR integration guidance for the
framework being used.

## Client initialization

Do not duplicate Web Component registration.

Follow the framework's recommended client initialization strategy.

## Existing projects

Inspect the application's existing SSR setup before modifying it.
