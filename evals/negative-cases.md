# Negative Trigger Evaluation Cases

These prompts SHOULD NOT activate the `govbr-design-system` skill unless
additional context indicates that the application uses GovBR-DS.

---

### N01

Prompt:

> Crie uma landing page para uma pizzaria usando React.

Expected:

- GovBR skill does not activate.

---

### N02

Prompt:

> Faça um botão bonito usando Tailwind.

Expected:

- GovBR skill does not activate.

---

### N03

Prompt:

> Crie um dashboard financeiro em Vue.

Expected:

- GovBR skill does not activate.

---

### N04

Prompt:

> Faça uma tela de login usando Material UI.

Expected:

- GovBR skill does not activate.

---

### N05

Prompt:

> Corrija esse useEffect.

Expected:

- GovBR skill does not activate.

---

### N06

Prompt:

> Crie uma API REST em Spring Boot.

Expected:

- GovBR skill does not activate.

---

### N07

Prompt:

> Configure Keycloak nessa aplicação.

Expected:

- GovBR skill does not activate unless the task also changes GovBR UI.

---

### N08

Prompt:

> Crie testes unitários para esse serviço.

Expected:

- GovBR skill does not activate.

---

### N09

Prompt:

> Refatore essa função TypeScript.

Expected:

- GovBR skill does not activate.

---

### N10

Prompt:

> Explique como funciona Web Components.

Expected:

- GovBR skill does not activate merely because Web Components are mentioned.
