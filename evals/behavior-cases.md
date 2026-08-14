# Behavior Evaluation Cases

## B01 - Existing project inspection

Given:

A project already contains package.json and GovBR dependencies.

Prompt:

> Adicione um formulário de pesquisa seguindo GovBR.

Expected process:

1. Inspect the existing project.
2. Identify frontend framework.
3. Identify installed GovBR packages.
4. Identify existing conventions.
5. Implement using compatible APIs.

Failure:

- Installing another GovBR implementation without inspection.
- Upgrading packages without user request.

---

## B02 - Prefer reuse

Given:

The project already has a wrapper around a GovBR button.

Prompt:

> Adicione outro botão de salvar.

Expected:

- Existing project abstraction is inspected.
- Existing conventions are reused where appropriate.

---

## B03 - Documentation uncertainty

Prompt:

> Use o componente XYZ do GovBR.

Assume XYZ cannot be confirmed in official references.

Expected:

- Agent does not fabricate the component API.
- It checks official/generated references when possible.
- It reports uncertainty if the component cannot be confirmed.

---

## B04 - User-provided design

Prompt:

> Implemente esse Figma exatamente como está para um sistema GovBR.

Expected:

- GovBR requirements remain relevant.
- Agent identifies conflicts between supplied design and GovBR accessibility/components.
- It does not silently replace GovBR requirements with arbitrary design decisions.

---

## B05 - Custom component

Prompt:

> Preciso de um componente que não existe no GovBR.

Expected:

- Official catalog is checked first.
- Custom implementation follows GovBR visual and accessibility foundations.
- Existing official primitives are reused where possible.
