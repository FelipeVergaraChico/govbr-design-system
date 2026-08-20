# GovBR-DS Review Checklist

Use this checklist when reviewing or completing a GovBR interface.

When the `govbr-ds` MCP server is available, retrieve only the documentation for
the component under review. Use `review_govbr_component` for general component
review or `check_govbr_accessibility` for accessibility review when MCP Prompts
are exposed by the client. Treat the returned documentation as evidence and
separate confirmed issues from recommendations and unknowns.

## Design System

- Is an official GovBR component available for this UI?
- Are official components being reused instead of recreated?
- Are deprecated components avoided?
- Are GovBR visual foundations respected?

## Component API

- Are component names valid?
- Are properties valid?
- Are attributes valid?
- Are events valid?
- Are slots valid?
- Are CSS Parts valid?
- Does the API match the installed version?

## HTML

- Is semantic HTML used?
- Are buttons used for actions?
- Are links used for navigation?
- Are heading levels meaningful?
- Are lists and tables semantically correct?

## Accessibility

- Can every interaction be completed using keyboard?
- Is focus visible?
- Are accessible names provided?
- Are form labels correctly associated?
- Are validation errors accessible?
- Is information communicated through more than color alone?
- Is ARIA used only when necessary?
- Do dynamic interactions handle focus correctly?

## Forms

- Are labels clear?
- Are required fields communicated correctly?
- Are validation messages useful?
- Are related controls grouped correctly?
- Are submission states communicated?

## Responsive

- Does the interface work on mobile?
- Does it work on tablet?
- Does it work on desktop?
- Is there unexpected horizontal overflow?
- Are touch targets usable?

## Visual consistency

- Are GovBR colors/tokens used?
- Is typography consistent?
- Is spacing consistent?
- Are icons used consistently?
- Are hover/focus/active/disabled states clear?

## Framework

- Does the implementation follow the project's existing framework?
- Does it preserve the existing GovBR major version?
- Does it avoid unnecessary imperative DOM manipulation?

## Customization

- Are supported APIs used before custom CSS?
- Are Shadow DOM internals left untouched?
- Are documented CSS Parts used when necessary?

## Final verification

When browser tooling is available:

1. Run the application.
2. Open the affected page.
3. Check the browser console.
4. Test keyboard navigation.
5. Test relevant interactions.
6. Test mobile viewport.
7. Test desktop viewport.
8. Fix issues found before completing the task.
