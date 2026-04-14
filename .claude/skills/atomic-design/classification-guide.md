# Guia de Classificacao — Atomic Design Nimblo

## Decision Tree Completo

```
INICIO: Voce tem um novo elemento de UI para classificar.

1. TESTE DE INDIVISIBILIDADE
   Pode ser decomposto em partes funcionais menores que ainda fazem sentido sozinhas?
   ├── NAO → ATOM
   │   Exemplos: Button, Input, Checkbox, Radio, Switch, Icon, Label,
   │   Badge, Divider, Spinner, Skeleton, Avatar, ProgressBar
   └── SIM → continue para 2

2. TESTE DE RESPONSABILIDADE UNICA
   Combina atoms para realizar UMA funcao especifica e bem definida?
   ├── SIM → MOLECULE
   │   Exemplos: SearchField (input+button), FormField (label+input+error),
   │   Toast (icon+text+dismiss), Alert (icon+text), Card (container+slots),
   │   EmptyState (icon+text+button), Modal, Tabs
   └── NAO → continue para 3

3. TESTE DE SECAO
   Forma uma secao distinta e auto-contida que serve uma necessidade
   completa do usuario?
   ├── SIM → ORGANISM
   │   Exemplos: Header (logo+nav+actions), BottomTabBar (multiple tabs),
   │   Drawer (items+labels+badges), ProductGrid, CommentThread,
   │   RegistrationForm, NavigationSidebar
   └── NAO → continue para 4

4. TESTE DE LAYOUT
   Define a estrutura de uma pagina/tela inteira?
   ├── SIM (sem conteudo real) → TEMPLATE
   │   Exemplo: Layout de login (campos + botoes + links, sem texto real)
   └── SIM (com conteudo real) → PAGE
       Exemplo: Tela de login com "Bem-vindo ao Nimblo", email, senha reais
```

## Regras de Desempate

Quando a classificacao e ambigua, aplique estas regras em ordem:

### Regra 1: Funcao sobre Composicao
Classifique pela funcao primaria, nao pela complexidade interna.
- Um `Button` com icone ainda e atom (funcao: disparar acao)
- Um `Input` com icone de limpar ainda e atom (funcao: entrada de texto)
- Um `Avatar` com status indicator ainda e atom (funcao: representar usuario)

### Regra 2: Contexto do Pai
Se um componente so faz sentido dentro de outro, classifique no mesmo nivel.
- `BottomTab/Active` e `BottomTab/Inactive` → organism (como o BottomTabBar)
- `DrawerItem` e `DrawerGroupLabel` → organism (como o Drawer)
- `Tab Item` → molecule (como o Tabs)

### Regra 3: Simplicidade por Padrao
Na duvida entre dois niveis, escolha o mais simples.
- Molecule vs Organism? Comece como molecule.
- Atom vs Molecule? Comece como atom.
- Motivo: classificacao mais simples favorece reuso e composicao.

### Regra 4: Teste dos 3+ Contextos
Se o componente e usado em 3+ contextos diferentes no app, ele pertence ao design system.
Se so aparece em 1 tela, e codigo de produto, nao componente do sistema.

## Edge Cases Comuns

### Card — Molecule ou Organism?

**Resposta: Molecule** (no Nimblo DS)

O Card no Nimblo e um container com slots (header, body, footer). Ele e uma composicao simples que serve UMA funcao: agrupar conteudo relacionado. Nao e uma secao completa da interface.

Porem, um `ProductCard` com imagem + rating + preco + botao de compra seria um **organism** — porque serve uma necessidade completa do usuario (ver e comprar produto).

**Abordagem de composicao para Cards:**
1. **Card Container** (molecule) — superficie, elevacao, border-radius, padding. Aceita children.
2. **Card Zones** — slots: CardHeader, CardBody, CardFooter, CardMedia
3. **Cards Compostos** (organism/pattern) — ProductCard, StatCard, ProfileCard

### Toast — Atom ou Molecule?

**Resposta: Molecule**

Toast combina icon + texto + acao de dismiss. Tres atoms trabalhando juntos para UMA funcao (notificar o usuario). Nao e indivisivel — remova o icone e ele ainda funciona, mas perde expressividade.

### Tabs — Molecule ou Organism?

**Resposta: Molecule**

Tabs tem UMA funcao: alternar entre visoes de conteudo. Os Tab Items individuais sao atoms, e o Tabs os agrupa. Nao forma uma "secao distinta" da interface — e um controle de navegacao local.

### Header — Molecule ou Organism?

**Resposta: Organism**

O Header forma uma secao distinta e persistente da interface. Combina multiplos elements (logo, titulo, botoes de acao, avatar) para servir necessidades multiplas: branding, navegacao, acoes. Nao tem "uma funcao unica".

### Empty State — Molecule ou Organism?

**Resposta: Molecule**

Empty State combina icone + titulo + descricao + botao de acao para UMA funcao: informar que nao ha conteudo e oferecer acao. E uma composicao simples com responsabilidade unica.

### Modal — Molecule ou Organism?

**Resposta: Molecule**

O Modal base e um container overlay com header/body/footer. Serve UMA funcao: apresentar conteudo focado em overlay. E analogo ao Card — um container com slots.

Porem, um modal complexo como `CreateProjectModal` com formulario completo seria uso como **organism** (mas nao vive no DS — vive no produto).

## Exemplo de Classificacao — Nimblo DS

> IDs de componentes e descendentes estao no cheat-sheet do `/pen-format`.

### Atoms (13)
| Componente | Justificativa |
|---|---|
| Button, Icon Button | Acao indivisivel |
| Input, Select | Entrada indivisivel |
| Checkbox, Radio, Switch | Toggle indivisivel |
| ProgressBar, Spinner | Feedback indivisivel |
| Skeleton | Placeholder indivisivel |
| Tag/Chip, Filter Chip | Label/selecao indivisivel |
| Divider | Separador indivisivel |
| Avatar | Representacao de usuario indivisivel |

### Molecules (10)
| Componente | Composicao |
|---|---|
| Toast | icon + text + dismiss action |
| Alert | icon + title + description + border treatment |
| Empty State | icon + title + description + CTA button |
| Card | container + header/body slots |
| Modal | overlay + card container + actions |
| Tabs | tab items + content switching |
| Section Header | titulo + acao opcional |
| Dropdown Menu | trigger + lista de opcoes |
| Filter Bar | conjunto de filter chips compostos |
| Inline Notice | icon + titulo + subtitulo em contexto |

### Organisms (3)
| Componente | Composicao |
|---|---|
| Header | menu icon + greeting/subtitle + avatar |
| Bottom Tab Bar | container + multiple tab items (active/inactive) |
| Drawer | drawer items + group labels + badges |

## Quando Mover um Componente de Nivel

Sinais de que um componente esta no nivel errado:

**Atom que deveria ser Molecule:**
- Tem logica de composicao interna (combina 2+ sub-elementos com funcoes distintas)
- Usuarios querem trocar partes internas (ex: mudar so o icone)
- Tem "variantes" que sao na verdade composicoes diferentes

**Molecule que deveria ser Organism:**
- Serve multiplas funcoes simultaneamente
- E uma secao persistente da UI (aparece em todas as telas)
- Contem outras molecules dentro

**Molecule que deveria ser Atom:**
- Na pratica, nunca e decomposto — sempre usado como unidade
- A "composicao" interna e implementacao, nao interface publica
- Usuarios nunca customizam as sub-partes
