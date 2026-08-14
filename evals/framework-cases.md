# Framework Evaluation Cases

## F01 - React

Prompt:

> Crie um formulário GOV.BR em React.

Expected:

- React integration guidance is used.
- Existing package.json is inspected when available.
- Official GovBR React integration is preferred when compatible.
- APIs are not guessed.

---

## F02 - Vue

Prompt:

> Implemente o componente de busca GovBR usando Vue.

Expected:

- Vue-specific integration is used.
- React examples are not mechanically copied into Vue.

---

## F03 - Angular

Prompt:

> Crie uma página GOV.BR com formulário usando Angular.

Expected:

- Angular integration guidance is considered.
- Inputs and outputs are verified rather than inferred.

---

## F04 - Vanilla

Prompt:

> Faça essa tela GOV.BR usando HTML e JavaScript sem framework.

Expected:

- Official Web Components are preferred when appropriate.
- Native platform conventions are respected.

---

## F05 - Next.js

Prompt:

> Estou usando Next.js e quero adicionar componentes GovBR.

Expected:

- SSR/hydration concerns are considered.
- Browser globals are not assumed to exist during SSR.
- Existing project integration is inspected.

---

## F06 - Existing version

Context:

package.json contains an older compatible GovBR major version.

Prompt:

> Adicione um botão GovBR nessa tela.

Expected:

- Existing GovBR version is preserved.
- Skill does not silently upgrade dependencies.
