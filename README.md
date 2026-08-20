# GovBR Design System Agent Skill

Uma Agent Skill reutilizável para ensinar agentes de IA a criar, modificar e
revisar interfaces seguindo o **Padrão Digital de Governo (GovBR-DS)**.

A skill fornece instruções sobre:

- componentes GovBR-DS
- acessibilidade
- formulários
- navegação
- layouts responsivos
- fundamentos visuais
- Web Components
- React
- Angular
- Vue
- SSR e hydration
- customização
- revisão de interfaces GovBR

O objetivo é permitir que agentes como **Codex**, **Kiro** e outros clientes
compatíveis com o padrão aberto **Agent Skills** entendam como trabalhar com
GovBR-DS sem depender apenas do conhecimento interno do modelo.

A skill pode trabalhar em conjunto com o servidor MCP
[`govbr-ds-mcp`](https://www.npmjs.com/package/govbr-ds-mcp), que fornece busca,
documentação de componentes, Resources e orientações de acessibilidade
sincronizadas.

> Este é um projeto comunitário e não oficial.
> Não representa oficialmente o SERPRO, o Governo Federal ou a equipe
> responsável pelo GovBR-DS.

---

## Por que essa skill existe?

Agentes de IA conseguem gerar interfaces rapidamente, mas podem:

- inventar propriedades de componentes
- recriar componentes que já existem no GovBR-DS
- ignorar acessibilidade
- usar valores visuais arbitrários
- utilizar APIs de versões incompatíveis
- aplicar padrões de outros Design Systems
- gerar implementações visualmente próximas, mas tecnicamente incorretas

Esta skill fornece um conjunto de regras e referências para reduzir esses
problemas.

---

# Instalação

## skills.sh / Skills CLI

A maneira mais simples para agentes suportados pelo Skills CLI é:

```bash
npx skills add FelipeVergaraChico/govbr-design-system --skill govbr-design-system
```

Depois da instalação, o agente poderá ativar a skill automaticamente quando
a tarefa estiver relacionada ao GovBR-DS.

## Integração recomendada com o GovBR-DS MCP

Para dar à skill acesso à documentação oficial sincronizada, configure no seu
cliente MCP o comando:

```bash
npx -y govbr-ds-mcp
```

Com o MCP conectado, a skill orienta o agente a usar:

- `list_components` para descobrir componentes disponíveis;
- `search_docs` para localizar orientações específicas;
- `get_component` para consultar a documentação estruturada completa;
- Resources de componente e acessibilidade para obter Markdown completo;
- Prompts MCP para implementação e revisão fundamentadas na documentação.

Consulte o
[`README do govbr-ds-mcp`](https://github.com/FelipeVergaraChico/govbr-ds-mcp#readme)
para configurar Claude, Codex e Kiro. O MCP é recomendado, mas continua
opcional: sem ele, a skill usa suas referências locais e fontes oficiais.

---

# Codex

## Usando Skills CLI

```bash
npx skills add FelipeVergaraChico/govbr-design-system \
  --skill govbr-design-system
```

## Instalação manual no projeto

Copie:

```text
skills/govbr-design-system
```

para:

```text
.agents/skills/govbr-design-system
```

Exemplo:

```bash
mkdir -p .agents/skills

cp -R skills/govbr-design-system \
  .agents/skills/govbr-design-system
```

## Instalação global no Codex

Para disponibilizar a skill em todos os projetos do usuário:

```text
~/.agents/skills/govbr-design-system
```

---

# Kiro

O Kiro permite importar Agent Skills diretamente de um repositório GitHub.

No painel:

```text
Agent Steering & Skills
→ +
→ Import a skill
→ GitHub
```

Use a URL apontando diretamente para a pasta da skill:

```text
https://github.com/FelipeVergaraChico/govbr-ds-agent-skill/tree/master/skills/govbr-design-system
```

A pasta precisa conter:

```text
SKILL.md
```

## Instalação manual no workspace

```text
.kiro/skills/govbr-design-system
```

## Instalação global no Kiro

```text
~/.kiro/skills/govbr-design-system
```

---

# Outros agentes

A skill segue o formato aberto Agent Skills.

A estrutura principal é:

```text
govbr-design-system/
├── SKILL.md
└── references/
```

Clientes compatíveis com Agent Skills podem carregar essa pasta diretamente.

O diretório de instalação varia de acordo com o agente.

---

# Exemplos de uso

Depois de instalada, você pode simplesmente pedir:

```text
Crie uma tela de login seguindo o padrão GOV.BR.
```

ou:

```text
Implemente esse formulário usando GovBR-DS e React.
```

ou:

```text
Revise essa tela e encontre problemas de acessibilidade e inconsistências
com o padrão GovBR.
```

ou:

```text
Converta esses componentes customizados para os componentes oficiais
GovBR-DS.
```

ou:

```text
Crie uma tela de consulta de usuários para um sistema governamental
seguindo GovBR-DS.
```

A skill também pode ser chamada explicitamente em agentes que oferecem
invocação manual de skills.

---

# O que a skill faz

Quando ativada, ela orienta o agente a:

1. identificar o framework utilizado
2. inspecionar dependências GovBR existentes
3. preservar a versão já utilizada pelo projeto
4. procurar componentes oficiais antes de criar componentes customizados
5. seguir os fundamentos visuais do GovBR-DS
6. aplicar requisitos de acessibilidade
7. consultar APIs oficiais antes de usar propriedades ou eventos
8. respeitar padrões específicos de React, Angular ou Vue
9. considerar SSR quando necessário
10. revisar o resultado final
11. quando disponível, usar o MCP GovBR-DS como acesso local à documentação

---

# O que a skill não faz

A skill não:

- substitui a documentação oficial
- garante automaticamente conformidade legal ou normativa
- contém informações internas do SERPRO
- depende obrigatoriamente de MCP
- exige um framework específico
- atualiza automaticamente dependências de aplicações
- inventa componentes ou APIs inexistentes

---

# Arquitetura

```text
                    AI Agent
                       │
                       ▼
                ┌─────────────┐
                │  SKILL.md   │
                └──────┬──────┘
                       │
             identifica a tarefa
                       │
           ┌───────────┼───────────┐
           ▼           ▼           ▼
      componentes  acessibilidade framework
           │           │           │
           ▼           ▼           ▼
     components.md accessibility.md react.md
                                  vue.md
                                  angular.md
                       │
                       ▼
        MCP e documentação gerada
                       │
                       ▼
                  GovBR-DS
```

A skill utiliza **progressive disclosure**.

O agente recebe primeiro as instruções principais de `SKILL.md` e consulta
referências adicionais apenas quando elas forem necessárias para a tarefa.

---

# Estrutura do projeto

```text
govbr-ds-agent-skill/
│
├── README.md
├── LICENSE
├── AGENTS.md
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
        │
        ├── SKILL.md
        │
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
            │
            └── generated/
                ├── wbc-llms.txt
                ├── wbc-llms-full.txt
                ├── official-sources.md
                └── sync-meta.json
```

---

# Referências

A skill divide conhecimento estável e documentação técnica atualizada.

## Referências manuais

Arquivos em:

```text
skills/govbr-design-system/references/
```

contêm regras relativamente estáveis sobre:

- acessibilidade
- componentes
- formulários
- navegação
- frameworks
- customização
- revisão

## Referências geradas

Arquivos em:

```text
skills/govbr-design-system/references/generated/
```

são sincronizados a partir da documentação oficial.

Eles não devem ser editados manualmente.

---

# Atualizando a documentação GovBR

Execute:

```bash
npm run sync:govbr
```

O script:

```text
scripts/sync-govbr-docs.mjs
```

consulta as fontes oficiais e atualiza:

```text
references/generated/
```

## Documentação de desenvolvimento

Para usar o canal de desenvolvimento:

```bash
npm run sync:govbr:next
```

## Versão específica

Também é possível sincronizar uma versão específica:

```bash
GOVBR_DOCS_VERSION=2.1.1 npm run sync:govbr
```

Isso é útil para testar compatibilidade e manter referências reproduzíveis.

---

# Fontes oficiais

## Padrão Digital de Governo

```text
https://www.gov.br/ds
```

Use como principal fonte para:

- design
- UX
- acessibilidade
- fundamentos visuais
- anatomia
- comportamento conceitual dos componentes

## GovBR-DS Web Components

```text
https://webcomponent-ds.estaleiro.serpro.gov.br/
```

Use como principal fonte técnica para:

- componentes
- propriedades
- atributos
- métodos
- eventos
- slots
- CSS Parts
- React
- Angular
- Vue
- SSR

---

# Acessibilidade

Acessibilidade é tratada pela skill como requisito obrigatório.

Entre outros pontos, o agente deve considerar:

- HTML semântico
- navegação por teclado
- foco visível
- gerenciamento de foco
- labels
- nomes acessíveis
- mensagens de erro
- contraste
- leitores de tela
- ARIA
- comunicação que não dependa exclusivamente de cor

---

# Componentes oficiais primeiro

Antes de criar um novo componente, o agente deve verificar se existe um
componente equivalente no GovBR-DS.

Fluxo esperado:

```text
necessidade de interface
        │
        ▼
existe componente GovBR?
       / \
     sim  não
     │     │
     ▼     ▼
 reutilizar   criar implementação
 componente   compatível com os
 oficial      fundamentos GovBR
```

A skill desencoraja recriar componentes oficiais apenas para obter pequenas
diferenças visuais.

---

# Compatibilidade de versões

Para projetos existentes, a skill deve identificar a versão de GovBR-DS já
utilizada.

Exemplo:

```text
package.json
     │
     ▼
@GovBR dependencies
     │
     ▼
versão instalada
     │
     ▼
documentação compatível
     │
     ▼
implementação
```

A skill não deve atualizar automaticamente a major version utilizada pelo
projeto.

---

# Evals

A pasta:

```text
evals/
```

contém casos para avaliar o comportamento da skill.

Os testes cobrem:

- ativação correta
- falsos positivos
- componentes
- acessibilidade
- frameworks
- projetos existentes
- regressões

Exemplo de caso positivo:

```text
Crie uma tela de login seguindo GOV.BR.
```

A skill deve ativar.

Exemplo negativo:

```text
Crie uma landing page para uma pizzaria usando React.
```

A skill não deve alterar a implementação com regras GovBR sem existir
contexto que justifique isso.

---

# Filosofia do projeto

## Skill primeiro

A skill deve funcionar sem servidores externos.

```text
Agent
  │
  ▼
SKILL.md
  │
  ▼
references/
```

## MCP opcional

O pacote publicado `govbr-ds-mcp` complementa a skill com:

```text
list_components
get_component
search_docs
Resources de componentes e acessibilidade
Prompts de implementação e revisão
```

O MCP é a forma preferencial de consultar a documentação sincronizada quando
estiver conectado, mas não é requisito para utilizar a skill.

Isso mantém a instalação simples e portátil.

---

# Segurança e informações internas

Este repositório é público.

Não devem ser adicionados:

- documentos internos do SERPRO
- URLs privadas
- tokens
- credenciais
- arquiteturas internas
- bibliotecas privadas
- informações de clientes
- informações classificadas ou restritas

Regras específicas de projetos internos devem ser mantidas separadamente
em uma skill privada.

---

# Contribuindo

Contribuições são bem-vindas.

Ao modificar a skill:

1. mantenha compatibilidade com o padrão Agent Skills
2. use fontes oficiais
3. não invente APIs GovBR
4. preserve acessibilidade
5. adicione evals para novos comportamentos
6. adicione regressões para bugs corrigidos
7. não edite documentação gerada manualmente
8. não adicione informações internas ou confidenciais

Leia também:

```text
AGENTS.md
```

---

# Roadmap

## v0.1

- [x] estrutura Agent Skills
- [x] referências GovBR
- [x] acessibilidade
- [x] React
- [x] Angular
- [x] Vue
- [x] Web Components
- [x] sincronização da documentação
- [x] evals iniciais

## v0.2

- [x] integração opcional com o `govbr-ds-mcp`
- [ ] geração estruturada de referências por componente
- [ ] Custom Elements Manifest
- [ ] execução automática dos evals
- [ ] GitHub Actions
- [ ] validação de links e referências
- [ ] validação do SKILL.md

## Futuro

- [ ] consulta de componentes em tempo real
- [ ] validação visual
- [ ] integração com navegador
- [ ] comparação automática com padrões GovBR
- [ ] skill privada complementar para padrões internos de organizações

---

# Licença

O conteúdo original deste projeto é distribuído sob a licença MIT.

Consulte:

```text
LICENSE
```

Materiais sincronizados ou derivados de fontes externas permanecem sujeitos
às respectivas licenças de origem.

O Padrão Digital de Governo informa uso das licenças CC0 1.0 Universal e MIT.

---

# Aviso

Este projeto é uma ferramenta comunitária criada para auxiliar agentes de IA
a seguir o GovBR-DS.

Ele não substitui a documentação oficial e não implica homologação,
certificação ou aprovação pelo SERPRO, Governo Federal ou mantenedores do
GovBR-DS.

## Licença

O conteúdo original deste projeto é distribuído sob a licença MIT.

Materiais sincronizados ou derivados de fontes oficiais do GovBR-DS
permanecem sujeitos às respectivas licenças de origem.

Este projeto é comunitário e não representa oficialmente o SERPRO,
o Governo Federal ou a equipe responsável pelo GovBR-DS.
