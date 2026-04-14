# Criando Componentes — Guia de Classificacao por Nivel

Checklists e principios para criar componentes em cada nivel do Atomic Design. Este guia e **ferramenta-agnostico** — funciona com Pencil (.pen), Figma, React, Flutter, ou qualquer stack.

> Para o workflow pratico de implementacao no Pencil (.pen), use `/pen-format` → [component-workflow.md](../pen-format/component-workflow.md).

## Fluxo de Criacao (Qualquer Nivel)

```
1. Classificar → Use o decision tree (SKILL.md ou classification-guide.md)
2. Verificar reuso → Existe um componente similar? Reutilize antes de criar
3. Definir a interface → Quais props/slots o componente expoe?
4. Implementar → Crie como componente reusavel na ferramenta escolhida
5. Validar → O componente segue as regras do nivel?
6. Usar nas telas → Via referencia, NUNCA copia
```

---

## Criando Atoms

Atoms sao elementos indivisiveis. Sao os building blocks mais basicos.

### Checklist
- [ ] Nao pode ser decomposto em partes menores funcionais
- [ ] Tem UMA funcao clara (acao, entrada, display, feedback)
- [ ] Usa tokens de design para todas as propriedades visuais
- [ ] E reutilizavel (componente, nao inline)
- [ ] Nomenclatura: `{Projeto}{Atom}/{Variant}` (ex: `NimbloButton/Primary`)

### Categorias de Atoms

| Categoria | Exemplos |
|---|---|
| Acao | Button, IconButton |
| Entrada | Input, Select, Checkbox, Radio, Switch |
| Display | Avatar, Tag/Chip, Divider, Skeleton |
| Feedback | Spinner, ProgressBar |

---

## Criando Molecules

Molecules combinam 2+ atoms para UMA funcao especifica.

### Checklist
- [ ] Combina atoms existentes do DS
- [ ] Tem UMA responsabilidade clara
- [ ] Segue principio "do one thing well"
- [ ] Usa refs/instancias de atoms internamente (quando possivel)
- [ ] E reutilizavel
- [ ] Nomenclatura: `{Projeto}{Molecule}/{Variant}`

### Principio: Single Responsibility

Cada molecule deve fazer UMA coisa bem:
- Toast → notificar temporariamente
- Alert → informar com contexto
- EmptyState → comunicar ausencia + oferecer acao
- Card → agrupar conteudo relacionado
- Modal → apresentar conteudo focado
- Tabs → alternar visoes de conteudo

Se uma molecule comeca a fazer DUAS coisas, provavelmente precisa ser decomposta ou promovida a organism.

### Composicao com Slots

Para molecules flexiveis como Card e Modal, use slots:

```
Card (reusable)
├── CardHeader (slot) — aceita conteudo customizado
├── CardBody (slot) — aceita conteudo customizado
└── CardFooter (slot) — aceita conteudo customizado
```

Consumidores preenchem os slots com atoms ou outro conteudo. O Card controla layout e estilo, nao conteudo.

---

## Criando Organisms

Organisms sao secoes completas da interface que servem necessidades multiplas do usuario.

### Checklist
- [ ] Forma uma secao distinta e reconhecivel da UI
- [ ] Combina molecules e/ou atoms para funcoes multiplas
- [ ] Pode ser reutilizado em multiplas telas/contextos
- [ ] E reutilizavel
- [ ] Nomenclatura: `{Projeto}{Organism}/{Variant}`

### Organisms no contexto mobile

Mobile tem organisms especificos:
- **Header** — titulo + back button + acoes (mais simples que web)
- **Bottom Tab Bar** — navegacao persistente no rodape
- **Drawer** — menu lateral com items agrupados
- **Bottom Sheet** — organism unico de mobile (container modal do rodape)

### Organisms no contexto web

Web tem organisms proprios:
- **Navigation Bar** — logo + links + acoes (mais complexo que mobile)
- **Sidebar** — navegacao lateral persistente
- **Footer** — links institucionais + copyright
- **Data Table** — tabela com sort, filter, pagination

### Navegacao como concern de sistema

Componentes de navegacao (TabBar, Header, Drawer, NavBar) sao transversais — aparecem em todas as telas. Trate-os como componentes de **sistema**, nao de uma tela especifica.

---

## Criando Templates e Pages (Screens)

Templates e Pages sao os niveis mais altos do Atomic Design. Representam telas completas.

### Template vs Page

| Template | Page |
|---|---|
| Estrutura de conteudo | Conteudo real representativo |
| Placeholder text/images | Texto e imagens reais |
| Testa o layout | Testa a efetividade do DS com conteudo real |

### Feedback Loop

> "Se o conteudo real nao funciona no template, volte e modifique molecules, organisms e templates." — Brad Frost

Ao criar Pages com conteudo real:
1. Texto muito longo? Ajuste o atom/molecule de texto
2. Imagem nao encaixa? Ajuste o container
3. Espacamento estranho? Revise os tokens de spacing
4. O pattern nao serve o conteudo? Reestruture o organism

As partes influenciam o todo, e o todo influencia as partes.
