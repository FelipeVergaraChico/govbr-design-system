# Feedback and Overlays

Provide feedback appropriate to the consequence and importance of
the user's action.

## Messages

Feedback should clearly communicate:

- what happened
- whether action is required
- what the user can do next

## Loading

Use loading indicators when the user needs to understand that work is
still in progress.

Avoid loading indicators for operations that finish effectively
instantaneously.

## Notifications

Do not overuse notifications.

Persistent or important information should not disappear before the
user has had reasonable time to understand it.

## Modal dialogs

Use modal dialogs only when interruption is justified.

A modal must have:

- an accessible name
- correct initial focus
- keyboard operation
- appropriate Escape behavior
- appropriate focus containment
- focus restoration after closing

Do not create nested modals unless there is a documented and
unavoidable requirement.

## Confirmation

Use confirmation when an action has meaningful or difficult-to-reverse
consequences.

Do not ask for confirmation for routine low-risk actions.
