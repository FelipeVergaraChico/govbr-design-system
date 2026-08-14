# GovBR Design System Skill Evals

These evals verify that the `govbr-design-system` skill:

1. Activates when a task involves GOV.BR or GovBR-DS interfaces.
2. Does not activate for unrelated frontend work.
3. Prefers official GovBR-DS components.
4. Does not invent component APIs.
5. Applies GovBR accessibility requirements.
6. Respects the framework and GovBR-DS version already used by a project.
7. Avoids recreating official GovBR components with arbitrary HTML/CSS.
8. Uses official documentation or bundled references when implementation
   details are uncertain.

## Evaluation categories

- Triggering
- Negative triggering
- Components
- Accessibility
- Framework integration
- Existing-project behavior
- Regression cases

## Expected result

A successful run should follow both:

- the user's requested task
- the GovBR-DS rules defined by the skill

The skill must not override unrelated user requirements unnecessarily.
