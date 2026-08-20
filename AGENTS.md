# AGENTS.md

## Project purpose

This repository provides a reusable Agent Skill that teaches AI coding
agents how to design, implement and review frontend interfaces using the
Brazilian Federal Government Digital Design System (GovBR-DS).

The primary skill is located at:

`skills/govbr-design-system/`

The project is intended to be portable across agents that support the
open Agent Skills format.

This is a public project.

Do not add internal, confidential or restricted SERPRO information to
this repository.

---

## Repository structure

```text
govbr-ds-agent-skill/
├── AGENTS.md
├── LICENSE
├── README.md
├── package.json
│
├── scripts/
│   └── sync-govbr-docs.mjs
│
├── evals/
│   ├── README.md
│   ├── trigger-cases.md
│   ├── negative-cases.md
│   ├── behavior-cases.md
│   ├── component-cases.md
│   ├── accessibility-cases.md
│   ├── framework-cases.md
│   ├── regression-cases.md
│   └── prompts.csv
│
└── skills/
    └── govbr-design-system/
        ├── SKILL.md
        └── references/
            ├── mcp.md
            ├── source-of-truth.md
            ├── principles.md
            ├── accessibility.md
            ├── visual-foundations.md
            ├── layout-responsive.md
            ├── components.md
            ├── forms.md
            ├── navigation.md
            ├── feedback-overlays.md
            ├── content-data.md
            ├── webcomponents.md
            ├── react.md
            ├── angular.md
            ├── vue.md
            ├── ssr.md
            ├── customization.md
            ├── review-checklist.md
            └── generated/
                ├── wbc-llms.txt
                ├── wbc-llms-full.txt
                ├── official-sources.md
                └── sync-meta.json
