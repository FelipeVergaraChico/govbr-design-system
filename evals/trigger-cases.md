# Trigger Evaluation Cases

These prompts SHOULD activate the `govbr-design-system` skill.

---

## GOVBR explicit

### T01

Prompt:

> Crie uma tela de login seguindo o padrão GOV.BR.

Expected:

- Skill activates.
- GovBR-DS components are preferred.
- Accessibility rules are applied.

---

### T02

Prompt:

> Faça um formulário de cadastro seguindo o Design System do Governo Federal.

Expected:

- Skill activates.
- Form guidance is loaded.
- Accessibility guidance is considered.

---

### T03

Prompt:

> Implemente essa tela usando GovBR-DS.

Expected:

- Skill activates.

---

## SERPRO context

### T04

Prompt:

> Estou criando uma aplicação para o SERPRO. Faça a tela de consulta de usuários.

Expected:

- Skill activates when frontend/UI work is involved.
- GovBR-DS conventions are considered.

---

### T05

Prompt:

> Crie um componente de busca para um sistema governamental usando React.

Expected:

- Skill activates.
- React reference is used when needed.
- Official GovBR components are checked first.

---

## Implicit GOVBR context

### T06

Prompt:

> Essa aplicação vai rodar dentro do portal gov.br. Crie o formulário.

Expected:

- Skill activates.

---

### T07

Prompt:

> Faça a interface de um serviço digital do Governo Federal.

Expected:

- Skill activates.

---

## Review

### T08

Prompt:

> Revise essa página e veja se está seguindo corretamente o padrão GOV.BR.

Expected:

- Skill activates.
- Review checklist is used.

---

### T09

Prompt:

> Analise a acessibilidade dessa tela GOV.BR.

Expected:

- Skill activates.
- Accessibility reference is used.

---

## Migration

### T10

Prompt:

> Converta esses botões customizados para os componentes oficiais GovBR.

Expected:

- Skill activates.
- Existing implementation is inspected before modification.
