---
name: design-feature
description: "Implementa uma feature completa no design system (.pen file) usando orquestracao de equipe. Pipeline padronizado: componentes → validacao → telas → validacao → UX Flow → validacao final → atualizar spec. Use quando o usuario pedir para implementar/desenhar uma feature no .pen file, ou disser 'vamos implementar a feature X no design'."
---

# Design Feature Pipeline

Implementa uma feature completa no design system (`.pen` file) usando um pipeline padronizado com orquestracao de equipe (TeamCreate + 3 agentes).

## Quando usar

- Usuario pede para implementar/desenhar uma feature no .pen file
- Usuario diz "vamos implementar a feature X no design"
- Usuario referencia um arquivo de `features/` para implementar no design
- Qualquer trabalho que envolva criar componentes + telas + UX Flow no .pen

## Pipeline padronizado (7 tasks)

```
Task 1: [designer]    Criar componentes novos (Atoms/Molecules/Organisms)
Task 2: [reviewer]    Screenshot + validar componentes (depende de 1)
Task 3: [designer]    Criar secao de telas (4 estados: default, variante, empty/error, skeleton)
Task 4: [reviewer]    Screenshot + validar telas (depende de 3)
Task 5: [designer]    Criar UX Flow (secoes documentais seguindo padrao Export UX Flow)
Task 6: [reviewer]    Validacao final completa (depende de 5)
Task 7: [documenter]  Atualizar spec da feature com node IDs (depende de 6)
```

## Equipe (3 agentes)

| Agente | Tipo | Responsabilidade |
|---|---|---|
| **designer** | pen-expert | Constroi componentes e telas no .pen file. Usa caveman mode para respostas concisas. |
| **reviewer** | design (read-only) | Tira screenshots, valida qualidade visual, aplica heuristicas UX. Usa ux-heuristics e ui-ux-pro-max para validacao de qualidade. |
| **documenter** | general-purpose | Atualiza o arquivo de spec da feature com node IDs criados. |

## Processo do orquestrador (voce)

### Fase 1: Analise

1. **Ler o arquivo de spec da feature** (`features/XX-nome.md`)
2. **Ler o estado do .pen file**:
   - `batch_get` no documento (readDepth:2) para entender estrutura
   - `batch_get` com `patterns: [{reusable: true}]` para listar componentes existentes
   - `get_variables` para listar tokens/variaveis do DS
3. **Identificar**:
   - Quais componentes existentes podem ser reutilizados via `ref`
   - Quais componentes novos precisam ser criados
   - Quantas telas sao necessarias e quais estados (Pro/Free, Empty, Skeleton, etc.)
   - Onde posicionar a nova secao no canvas (x position)

### Fase 2: Planejamento

1. Entrar em **Plan Mode** (`EnterPlanMode`)
2. Escrever plano com:
   - **Inventario**: tabela de componentes existentes para ref (ID, nome, uso)
   - **Novos componentes**: especificacao hierarquica completa (arvore de nodes)
   - **Telas**: detalhamento de cada estado
   - **UX Flow**: secoes seguindo padrao do Export UX Flow
   - **Posicao no canvas**: x position entre secoes existentes
3. Sair do Plan Mode para aprovacao do usuario

### Fase 3: Execucao com equipe

1. **Criar equipe** (`TeamCreate`)
2. **Criar 7 tasks** com dependencias (Task N+1 bloqueada por Task N)
3. **Lancar 3 agentes** simultaneamente:
   - `designer` (pen-expert) — comeca Task #1 imediatamente
   - `reviewer` (design) — aguarda Task #1
   - `documenter` (general-purpose) — aguarda Task #6
4. **Coordenar**: ao receber notificacao de task completa:
   - Marcar task como completed
   - Desbloquear proxima task
   - Enviar mensagem ao proximo agente com contexto (IDs criados, etc.)
5. **Encerrar equipe** ao final (shutdown + TeamDelete)

### Fase 4: Resumo

Apresentar ao usuario:
- Componentes criados (nome + ID)
- Telas criadas (nome + ID + estado)
- UX Flow (ID + secoes)
- Mapa atualizado de cobertura de features

## Regras do designer

O agente designer DEVE:
- Usar **caveman mode** para comunicacao concisa
- Usar APENAS variaveis do DS (`$--*`) — NUNCA hardcodar cores, fontes, espacamentos
- Criar componentes como `reusable: true`
- Usar `ref` para componentes existentes — NUNCA recriar
- **NUNCA usar x/y em refs dentro de flexbox** — quando o parent tem `layout: "vertical"` ou `layout: "horizontal"`, refs devem ser inseridos SEM x/y. Adicionar x/y causa deslocamento visual grave (elementos saem do container). x/y so sao permitidos com `layoutPosition: "absolute"` ou `layout: "none"`
- Validar com `get_screenshot` apos cada secao
- Informar IDs criados ao team lead

## Regras do reviewer

O agente reviewer DEVE:
- Usar `batch_get` com `resolveVariables: false` para verificar uso de variaveis
- Usar `get_screenshot` para validacao visual
- Aplicar checklist de qualidade:
  - [ ] Zero cores hardcodadas (tudo via `$--*`)
  - [ ] Zero fontes hardcodadas (tudo via `$--font-*`)
  - [ ] Espacamentos seguem escala do DS (`$--space-*`)
  - [ ] Border radius via `$--radius-*`
  - [ ] Componentes internos sao `ref` (nao copias)
  - [ ] **Zero x/y em refs dentro de flexbox** (BLOQUEADOR se encontrado)
  - [ ] Tipografia correta (Inter para UI, Geist Mono para codigo)
  - [ ] Consistencia visual com secoes existentes
- Aplicar heuristicas UX (Nielsen) nos fluxos
- Reportar issues ao designer com node IDs e valores corretos
- Aprovar ou rejeitar (com justificativa)

## Regras do documenter

O agente documenter DEVE:
- Ler o arquivo de spec da feature
- Adicionar secao `## Design` ao final com tabela de node IDs
- Formato da tabela: `| Tela / Componente | Node ID | Descricao |`
- Incluir TODOS os IDs: secao container, telas, componentes, UX Flow + sub-secoes

## Padroes visuais do ACT

### Secao de telas (outer frame)
```
cornerRadius: 16
fill: #0A0B10
stroke: {align: inside, fill: #1E2130, thickness: 1}
padding: [80, 40, 40, 40]
layout: vertical
gap: 40
```

### Titulo de secao
```
fill: #4A9FD8
fontFamily: Inter
fontSize: 14
fontWeight: 700
letterSpacing: 2
(texto em UPPERCASE)
```

### Telas
```
width: 1280
height: 800
fill: $--background
```

### UX Flow (seguir padrao do Export UX Flow `6xu8z`)
```
layout: vertical
gap: 40
width: fill_container
Sub-secoes: titulo 16px/600 + subtitle 13px muted + conteudo
```

### Grupo de telas
```
gap: 80 (entre telas)
```

## Posicoes no canvas (referencia)

```
Atoms:         x: -4
Molecules:     x: -4
Organisms:     x: -4
Auth:          x: 1850
Dashboard:     x: 3500
Consentimento: x: 7200
Recap:         x: 9040
Busca:         x: 16000
```
