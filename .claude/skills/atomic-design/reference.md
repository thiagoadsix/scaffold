# Referencia Teorica — Atomic Design

## A Metodologia de Brad Frost

Fonte: [Atomic Design, Chapter 2](https://atomicdesign.bradfrost.com/chapter-2/)

### Conceito Central

Atomic Design e um modelo mental para construir interfaces como um sistema coerente, indo do abstrato ao concreto. NAO e um processo linear step-by-step.

> "Don't interpret the five stages of atomic design as 'Step 1: atoms; Step 2: molecules...' Instead, think of the stages as a mental model that allows us to concurrently create final UIs and their underlying design systems."

### A Metafora da Quimica (e seus limites)

Atoms → Molecules → Organisms segue a quimica: elementos se combinam em moleculas, que formam organismos. Mas Brad Frost intencionalmente QUEBRA a metafora nos niveis 4 e 5:

> "It's time to say goodbye to our chemistry analogy...Ultimately we must step into language that is more appropriate for our final output."

Templates e Pages usam linguagem familiar de design/web porque levar a metafora quimica longe demais confundiria stakeholders.

### Por que nao usar so "components"?

> "The issue with terms like components and modules is that a sense of hierarchy can't be deduced from the names alone. Atoms, molecules, and organisms imply a hierarchy."

A hierarquia implicita nos nomes e o valor — qualquer pessoa com conhecimento basico de quimica entende que atoms < molecules < organisms.

### O Espectro Abstrato-Concreto

Brad Frost usa a analogia do pintor de Frank Chimero:

> "The painter, when at a distance from the easel, can assess and analyze the whole...Then he steps back again to see what he's done in relation to the whole."

Aplicado ao design: quando trabalhamos em um componente especifico, somos o pintor no detalhe. Quando vemos esse componente no contexto de um layout com conteudo real, estamos avaliando o todo. Ambas perspectivas sao necessarias.

### Content-Design Loop

> "Content needs to be structured and structuring alters your content. It's not 'content then design', or 'content or design'. It's 'content and design'." — Mark Boulton

O conteudo real nas Pages revela se os patterns atomicos precisam de ajuste. Se um nome de pessoa quebra o layout, a molecule precisa ser reestruturada. Isso cria um feedback loop entre as partes e o todo.

### NAO e dogma rigido

> "Atomic design is not rigid dogma. Ultimately, whatever taxonomy you choose to work with should help you and your organization communicate more effectively."

O time de design da GE renomeou os niveis para "Principles, Basics, Components, Templates, Features, Applications" — e tudo bem. O importante e a hierarquia e a comunicacao, nao os nomes especificos.

---

## Como Outros Design Systems Organizam

Nenhum DS major usa "Atoms/Molecules/Organisms" literalmente. Todos simplificam:

### Por Funcao (mais popular)

**Material Design 3 (Google):**
- Actions (buttons, FABs)
- Communication (badges, progress, snackbars)
- Containment (cards, dialogs, bottom sheets)
- Navigation (nav bar, drawer, tabs, top app bar)
- Selection (checkboxes, chips, radio, sliders, switches)

**Ant Design:**
- General, Layout, Navigation, Data Entry, Data Display, Feedback

### Por Complexidade Simplificada

**Shopify Polaris:** Foundations → Components → Patterns
**IBM Carbon:** Components → Patterns
**Atlassian:** Foundations → Components → Patterns

### Lista Flat

**shadcn/ui:** Tudo e "component", ordem alfabetica. Mais simples de navegar.

### Recomendacao de Nathan Curtis (EightShapes)

> "Don't distinguish Elements from Components — just call them all Components. Distinguish Components from Patterns."

Duas categorias: building blocks reuasaveis (Components) e guias de montagem (Patterns).

---

## Adaptacoes Modernas (2024-2025)

### O Que Funciona

1. **Design tokens como fundacao real.** O modelo original de Frost nao tinha tokens. Hoje, tokens (primitive → semantic → component) sao a base de tudo. A Nimblo ja faz isso.

2. **O modelo mental, nao a taxonomia.** Times usam Atomic Design como framework de pensamento ("construa pequeno, componha pra cima") sem rotular rigidamente. Brad Frost: "the specific labels have never been the point."

3. **2-3 tiers ao inves de 5.** Times bem-sucedidos simplificam:
   - Primitives/Foundations: tokens + atoms
   - Components: molecules + organisms
   - Patterns/Sections: templates + guidance
   Templates e Pages ficam na aplicacao, nao no design system.

4. **Componentes context-aware.** Componentes que adaptam por contexto (viewport, tema, container) ao inves de variantes separadas mobile/desktop.

5. **Composicao via slots.** Slots permitem que componentes pais definam "buracos" que consumidores preenchem. Mantem estrutura do DS com flexibilidade.

### O Que NAO Funciona

1. **Taxonomia rigida de 5 niveis.** Causa debates infinitos de classificacao. Times gastam tempo argumentando ao inves de construindo.

2. **Montagem so bottom-up.** Design real frequentemente comeca com uma tela e decompoe. NAO e sempre atoms → molecules → organisms.

3. **Sem guia para logica de negocio.** Atomic Design nao diz onde ficam state management, API calls ou logica condicional.

4. **Tratar como estrutura de pastas literalmente.** Ter pastas `atoms/`, `molecules/`, `organisms/` cria problemas de navegacao. Desenvolvedores perdem tempo descobrindo em qual pasta um componente pertence.

5. **Ignorar cross-cutting concerns.** Animacao, responsividade, acessibilidade e temas cortam todos os niveis.

---

## O Problema do Card (Nathan Curtis / EightShapes)

O Card e o exemplo canonico de componente que "atravessa niveis":

### Solucao: Arquitetura de Composicao

**Camada 1 — Card Container (Atom/Primitive):**
Superficie minima: elevacao, border-radius, padding. Aceita qualquer children.

**Camada 2 — Card Zones (Slots):**
Zonas nomeadas: CardHeader, CardBody, CardFooter, CardMedia. Fornecem estrutura de layout sem ditar conteudo.

**Camada 3 — Cards Compostos (Patterns/Organisms):**
ProductCard, ProfileCard, StatCard — montagens pre-compostas documentadas como patterns, nao como componentes.

### Principios

- **Evite mega-components**: nao crie Card com 20+ props controlando cada variacao
- **Slots sobre props**: deixe consumidores injetar conteudo em zonas pre-definidas
- **Documente a composicao**: mostre COMO montar, nao tente conter toda logica internamente

---

## Atomic Design para Mobile

### Consideracoes Especificas

1. **Espaco limitado simplifica organisms.** Header mobile = titulo + back + acao. Muito mais simples que web.

2. **Patterns nativos de plataforma:** Bottom sheets, pull-to-refresh, swipe gestures — sao patterns comportamentais que cortam niveis de componentes.

3. **Tela = Template.** Em mobile, "page" = screen. Templates mapeiam bem para layouts de tela (ListScreen, DetailScreen, FormScreen).

4. **Navegacao e concern de sistema.** TabBar, NavigationStack, DrawerMenu nao pertencem a nenhuma tela especifica. Trate como componentes de sistema separados da hierarquia.

---

## Fontes

- Brad Frost — [Atomic Design, Chapter 2](https://atomicdesign.bradfrost.com/chapter-2/)
- Nathan Curtis / EightShapes — [On Classification in Design Systems](https://eightshapes.com/articles/on-classification-in-design-systems/)
- Nathan Curtis — [Cards and Composability](https://eightshapes.com/articles/cards-and-composability-in-design-systems/)
- Material Design 3 — [Components](https://m3.material.io/components)
- Shopify Polaris — [Components](https://polaris-react.shopify.com/components)
- IBM Carbon — [Carbon Design System](https://carbondesignsystem.com/)
- shadcn/ui — [Architecture](https://ui.shadcn.com/)
