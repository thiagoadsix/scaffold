---
name: atomic-design
description: Classifica e organiza componentes seguindo Atomic Design (Atoms, Molecules, Organisms, Templates, Pages). Use ao criar novos componentes, reorganizar o design system, ou decidir em qual nivel um componente pertence. Tambem use quando o usuario perguntar sobre a estrutura do design system, hierarquia de componentes, ou como organizar componentes. Funciona com qualquer ferramenta (Pencil, Figma, React, Flutter).
allowed-tools: Read, Grep, Glob
---

# Atomic Design — Guia de Classificacao

Guia para classificar, criar e organizar componentes seguindo a metodologia Atomic Design de Brad Frost. Este skill e **ferramenta-agnostico** — funciona com Pencil (.pen), Figma, React, Flutter, ou qualquer stack.

> Para implementacao pratica no Pencil (.pen), use `/pen-format`.

## Modelo Mental

Atomic Design NAO e um processo linear ("primeiro atoms, depois molecules..."). E um modelo mental para pensar na UI como um todo coeso E como partes individuais ao mesmo tempo.

> "Atomic design is not a linear process, but rather a mental model to help us think of our user interfaces as both a cohesive whole and a collection of parts at the same time." — Brad Frost

## Os 5 Niveis

| Nivel | O que e | Exemplos |
|-------|---------|----------|
| **Atoms** | Elementos indivisiveis — nao podem ser decompostos sem perder funcao | Button, Input, Select, Checkbox, Radio, Switch, Avatar, Spinner, Skeleton, Tag, Divider, ProgressBar, Filter Chip |
| **Molecules** | Combinacao simples de atoms com UMA funcao clara | Toast, Alert, EmptyState, Card, Modal, Tabs, Section Header, Dropdown Menu, Filter Bar, Inline Notice |
| **Organisms** | Secoes completas e distintas da interface, compostas de molecules e/ou atoms | Header (logo+nav+actions), BottomTabBar (tabs compostos), Drawer (items+labels+badges), NavBar, Sidebar |
| **Templates** | Layouts de pagina com estrutura de conteudo (placeholder) | Layout de tela de login, layout de dashboard |
| **Pages** | Templates preenchidos com conteudo real representativo | Tela de login com textos reais, dashboard com dados |

## Decision Tree Rapido

```
Novo componente? Responda:

Q1: Pode ser decomposto em partes funcionais menores?
  NAO → ATOM (Primitivo)
  SIM → Q2

Q2: Combina atoms para UMA funcao especifica?
  SIM → MOLECULE
  NAO → Q3

Q3: Forma uma secao distinta e auto-contida da UI?
  SIM → ORGANISM
  NAO → E um TEMPLATE/LAYOUT (vai para Screens)
```

**Regras de desempate:**
- Se funciona isoladamente e tem UMA responsabilidade → molecule
- Se so faz sentido dentro de um contexto pai (ex: Tab dentro de TabGroup) → mesmo nivel do pai
- Na duvida, classifique um nivel mais simples — favorece reuso
- Teste dos "3+ contextos": se usa em 3+ lugares diferentes, pertence ao design system

## Regras Criticas

1. **Sempre crie como componente reutilizavel primeiro** → depois instancie nos showcases e screens
2. **Nunca hardcode estilos** — use tokens de design do projeto
3. **Nomenclatura**: `{Projeto}{Component}/{Variant}` (ex: `NimbloToast/Success`, `AcmeButton/Primary`)
4. **Composicao sobre configuracao**: prefira slots e children a mega-props
5. **Um componente = uma responsabilidade**: se faz muita coisa, decomponha

## Guias Detalhados

Para informacoes mais aprofundadas, consulte:
- [classification-guide.md](classification-guide.md) — Guia completo de classificacao com exemplos e edge cases
- [component-creation.md](component-creation.md) — Checklists e principios para criar componentes em cada nivel
- [reference.md](reference.md) — Teoria de Brad Frost + adaptacoes modernas + como outros DS fazem
