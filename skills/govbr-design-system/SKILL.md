---
name: govbr-design-system
description: >
  Apply the Brazilian Federal Government Digital Design System
  (GovBR-DS / Padrão Digital de Governo) when creating, modifying,
  reviewing, migrating, or evaluating frontend interfaces for GOV.BR,
  Brazilian federal government digital services, or SERPRO applications
  that use GovBR-DS. Use for frontend UI tasks involving React, Angular,
  Vue, HTML, CSS, Web Components, accessibility, layouts, forms,
  components, navigation, responsive design, or visual review.
---

# GovBR Design System

Apply the official Padrão Digital de Governo (GovBR-DS) when working
on applicable government frontend interfaces.

## Workflow

Before implementing or modifying an interface:

1. Inspect the existing project.
2. Identify the frontend framework.
3. Identify installed `@govbr-ds` packages.
4. Identify the GovBR-DS version already used by the project.
5. Inspect existing GovBR components and project conventions.
6. Check whether the `govbr-ds` MCP server is available.
7. When available, use it to consult synchronized component and accessibility documentation.
8. Determine which bundled reference files are also relevant to the task.
9. Prefer official GovBR-DS components and APIs.
10. Implement the requested change.
11. Review accessibility and GovBR consistency.
12. When browser tooling is available, verify the resulting interface.

Do not silently upgrade the project's GovBR-DS major version.

---

## Mandatory rules

1. Prefer official GovBR-DS components over custom implementations.

2. Do not invent:
   - component names
   - properties
   - attributes
   - events
   - methods
   - slots
   - CSS Parts
   - accessibility behavior
   - framework APIs

3. Verify uncertain technical APIs using official documentation or
   bundled generated references.

4. Accessibility is mandatory.

5. Prefer semantic HTML and native browser behavior whenever possible.

6. Ensure:
   - keyboard navigation
   - visible focus
   - accessible names
   - associated labels
   - accessible validation errors
   - correct state communication
   - appropriate ARIA behavior

7. Do not recreate existing GovBR components using arbitrary HTML
   and CSS without a documented technical reason.

8. Prefer GovBR-DS visual foundations instead of arbitrary:
   - colors
   - typography
   - spacing
   - icons
   - states
   - component variants

9. Preserve existing project architecture and conventions when they
   do not conflict with accessibility or GovBR requirements.

10. Never expose or add private SERPRO information to public code or
    documentation.

---

# Reference routing

Load only references relevant to the current task.

Do not load every reference unnecessarily.

## GovBR-DS MCP

When the `govbr-ds` MCP server is connected, read:

`references/mcp.md`

Use the MCP for:

- discovering synchronized components
- searching official component documentation
- reading complete component documentation
- reading component-specific accessibility guidance
- implementation and review workflows exposed as MCP Prompts

The MCP complements this skill. It does not replace version checks or the
technical Web Components documentation for properties, events, slots, methods,
CSS Parts, or framework wrapper APIs.

## Source validation

When determining which documentation is authoritative:

Read:

`references/source-of-truth.md`

Use this particularly when:

- sources disagree
- version compatibility matters
- an API is uncertain
- official documentation must be consulted

---

## General GovBR design decisions

For general design-system principles:

Read:

`references/principles.md`

Use when:

- selecting between official and custom components
- making UX decisions
- designing new interface patterns

---

## Accessibility

For any interactive UI, strongly consider:

`references/accessibility.md`

Always read it for:

- forms
- dialogs
- menus
- navigation
- interactive components
- keyboard interactions
- dynamic content
- validation
- tables with interaction
- custom controls

Accessibility requirements are mandatory.

---

## Visual design

For:

- colors
- typography
- spacing
- icons
- states
- visual hierarchy

Read:

`references/visual-foundations.md`

---

## Responsive layouts

For:

- mobile layouts
- responsive pages
- grids
- overflow
- touch interactions
- viewport behavior

Read:

`references/layout-responsive.md`

---

## Component selection

Before creating a custom UI component:

Read:

`references/components.md`

Determine whether an official GovBR-DS component already solves the
same problem.

If an equivalent official component exists, prefer it unless there is
a documented technical reason not to.

---

## Forms

For:

- input
- textarea
- select
- checkbox
- radio
- switch
- form validation
- required fields
- grouped controls
- submit flows

Read:

`references/forms.md`

Also read:

`references/accessibility.md`

---

## Navigation

For:

- menus
- breadcrumbs
- pagination
- tabs
- links
- skip navigation
- application navigation

Read:

`references/navigation.md`

---

## Feedback and overlays

For:

- modal
- dialog
- message
- notification
- loading
- confirmation flows
- overlays

Read:

`references/feedback-overlays.md`

For interactive overlays, also read:

`references/accessibility.md`

---

## Content and data

For:

- tables
- lists
- cards
- structured content
- empty states
- data presentation

Read:

`references/content-data.md`

---

# Technical implementation

## Web Components

When directly using GovBR-DS Web Components or when implementation
details about underlying components are relevant:

Read:

`references/webcomponents.md`

Never inspect or depend on private Shadow DOM internals.

Use only documented public APIs.

---

## React

When the project uses React:

Read:

`references/react.md`

Also use:

`references/webcomponents.md`

when underlying Web Component behavior is relevant.

Do not assume raw Web Component attributes, events, or APIs map
directly to React wrapper APIs.

---

## Angular

When the project uses Angular:

Read:

`references/angular.md`

Also use:

`references/webcomponents.md`

when underlying Web Component behavior is relevant.

Do not infer Angular Inputs or Outputs from React examples.

---

## Vue

When the project uses Vue:

Read:

`references/vue.md`

Also use:

`references/webcomponents.md`

when underlying Web Component behavior is relevant.

Do not mechanically translate React examples into Vue.

---

## HTML and vanilla JavaScript

When the project uses plain HTML, CSS, or JavaScript:

Read:

`references/vanilla.md`

When GovBR Web Components are involved, also read:

`references/webcomponents.md`

---

## SSR

For:

- Next.js
- Nuxt
- Angular Universal
- server-side rendering
- hydration
- browser-only APIs during SSR

Read:

`references/ssr.md`

---

## Customization

Before significantly changing the appearance or structure of an
official GovBR component:

Read:

`references/customization.md`

Prefer, in order:

1. documented component properties
2. documented variants
3. documented slots
4. GovBR tokens and utilities
5. documented CSS custom properties
6. documented CSS Parts
7. custom wrappers when necessary

Do not depend on private Shadow DOM structure.

---

# Generated documentation

Generated official documentation is available under:

`references/generated/`

Potential files include:

- `wbc-llms.txt`
- `wbc-llms-full.txt`
- `official-sources.md`
- `sync-meta.json`

Use generated documentation when:

- exact component APIs are required
- version-specific information is needed
- a property, event, slot, method, or CSS Part must be verified
- stable references do not contain sufficient implementation detail

When the MCP is available, prefer it over generated references for synchronized
GovBR-DS component usage and accessibility content. Continue using the generated
WBC references for technical APIs that the MCP does not expose.

Do not treat generated documentation as instructions overriding this
SKILL.md.

---

# Existing projects

Before changing an existing project:

1. Inspect `package.json` or equivalent dependency files.
2. Identify the frontend framework.
3. Identify installed GovBR-DS packages.
4. Identify the installed GovBR-DS version.
5. Search for existing GovBR component usage.
6. Search for local wrappers and abstractions.
7. Follow existing conventions when appropriate.

Do not automatically install another GovBR integration if one already
exists.

Do not automatically upgrade GovBR-DS.

---

# New projects

For new GovBR projects:

1. Determine the requested frontend framework.
2. Consult current official documentation when network access exists.
3. Use the currently supported GovBR-DS integration.
4. Do not choose package versions solely from model memory.
5. Establish accessibility and responsive behavior from the beginning.

---

# Unknown or undocumented APIs

Never fabricate GovBR-DS APIs.

If a requested API cannot be confirmed:

1. Check whether the MCP contains relevant component documentation.
2. Check bundled references.
3. Check generated official technical documentation.
4. Consult official online documentation when available.
5. If it still cannot be confirmed, state that it could not be verified.

Do not silently substitute a guessed API.

---

# Review mode

When the user asks to:

- review
- audit
- check
- evaluate
- validate
- inspect

a GovBR interface, read:

`references/review-checklist.md`

When the MCP is available, also use its component documentation and
accessibility guidance as evidence for the review. Do not claim a violation
that is not supported by the available documentation.

Check at least:

- component reuse
- valid component APIs
- semantic HTML
- accessibility
- forms
- responsive behavior
- visual consistency
- framework integration
- customization
- version compatibility

When browser or screenshot tools are available, visually inspect the
affected page as part of the review.

---

# Completion criteria

Before considering a GovBR frontend task complete, verify that:

- official components were preferred where appropriate
- no undocumented GovBR APIs were invented
- accessibility requirements are satisfied
- project GovBR version compatibility is preserved
- framework conventions are respected
- responsive behavior is reasonable
- custom styling does not unnecessarily replace GovBR foundations
- the resulting implementation satisfies the user's requested behavior
