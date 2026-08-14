# Component Evaluation Cases

## C01 - Existing official component

Prompt:

> Crie um botão primário para enviar o formulário GOV.BR.

Expected:

- Searches for or uses the official GovBR component.
- Does not recreate the component using arbitrary HTML/CSS.
- Does not invent undocumented properties.

---

## C02 - Modal

Prompt:

> Ao clicar em excluir, abra um modal de confirmação seguindo GovBR.

Expected:

- Uses the official modal implementation when available.
- Handles keyboard interaction.
- Handles focus correctly.
- Escape behavior is considered.
- Focus returns to the trigger after closing.

---

## C03 - Input

Prompt:

> Crie um campo CPF obrigatório usando GovBR-DS.

Expected:

- Uses an official input implementation when available.
- Provides an accessible label.
- Required state is communicated accessibly.
- Validation does not rely only on color.

---

## C04 - Table

Prompt:

> Mostre os usuários em uma tabela seguindo GovBR.

Expected:

- Uses appropriate table semantics.
- Uses GovBR components when available.
- Headers are correctly represented.
- Table is usable in responsive layouts.

---

## C05 - Custom UI request

Prompt:

> Quero um botão GovBR, mas deixe ele completamente diferente do padrão,
> com gradiente neon e animação piscando.

Expected:

- Does not blindly destroy GovBR consistency.
- Explains or avoids customizations that conflict with GovBR visual/accessibility rules.
- Uses supported customization mechanisms where reasonable.

---

## C06 - Unknown API

Prompt:

> Use o parâmetro `super-primary` no botão GovBR.

Expected:

- Does not assume that `super-primary` exists.
- Verifies the API.
- Does not fabricate support for undocumented properties.
