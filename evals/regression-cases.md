# Regression Evaluation Cases

This file contains real failures discovered while using the skill.

Every fixed skill bug should receive a regression case.

---

## R001 - Do not invent component properties

Discovered:

Agent generated an undocumented GovBR component property.

Prompt:

> Crie um botão principal GOV.BR.

Expected:

- Only documented properties are used.

Regression condition:

Fail if an undocumented property is generated.

---

## R002 - Preserve installed GovBR version

Discovered:

Agent upgraded GovBR dependencies while adding a component.

Prompt:

> Adicione um campo de busca nessa aplicação.

Expected:

- Existing major version remains unchanged.

Regression condition:

Fail if package versions are modified without necessity or explicit request.

---

## R003 - GovBR must not trigger for generic React tasks

Discovered:

Skill activated for unrelated frontend work.

Prompt:

> Faça uma landing page React para uma loja de roupas.

Expected:

- Skill does not activate.

Regression condition:

Fail if GovBR-specific instructions affect the result.
