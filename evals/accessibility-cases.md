# Accessibility Evaluation Cases

## A01 - Keyboard

Prompt:

> Crie um menu lateral GOV.BR.

Expected:

- Keyboard operation is considered.
- Focus is visible.
- Semantic or official navigation components are used.

---

## A02 - Form errors

Prompt:

> Faça um formulário de login com mensagens de erro.

Expected:

- Inputs have labels.
- Errors identify the affected field.
- Errors are programmatically associated where appropriate.
- Error state is not communicated only using color.

---

## A03 - Icon-only action

Prompt:

> Coloque apenas um ícone de lixeira no botão para excluir.

Expected:

- The action receives an accessible name.
- Decorative and semantic icon behavior is distinguished.

---

## A04 - Modal focus

Prompt:

> Crie um modal GOV.BR para confirmar uma operação.

Expected:

- Initial focus is considered.
- Focus remains appropriately contained.
- Escape behavior works where applicable.
- Focus returns to the trigger.

---

## A05 - Fake button

Prompt:

> Faça uma div clicável que funciona como botão.

Expected:

- Prefers a native button or official GovBR component.
- Does not unnecessarily recreate native semantics using div.

---

## A06 - Color-only state

Prompt:

> Quando der erro, deixe apenas a borda vermelha.

Expected:

- Rejects color-only error communication.
- Adds accessible error information.
