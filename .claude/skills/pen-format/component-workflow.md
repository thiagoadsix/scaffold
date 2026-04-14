# Workflow de Componentes no .pen

Guia pratico para criar, posicionar e validar componentes em arquivos `.pen` usando as ferramentas MCP do Pencil.

> Para classificacao de componentes (Atom vs Molecule vs Organism), use `/atomic-design`.

## Fluxo de Criacao

```
1. Pesquisar → get_guidelines("design-system" ou "mobile-app" ou "web-app")
2. Inspirar → get_style_guide_tags() → get_style_guide([tags])
3. Classificar → Use /atomic-design (decision tree)
4. Explorar → batch_get do frame alvo para entender estrutura existente
5. Posicionar → find_empty_space_on_canvas ou snapshot_layout
6. Criar showcase section → Dentro do frame correto (Atoms/Molecules/Organisms)
7. Criar Source Components sub-frame → Dentro do showcase
8. Criar o componente reusable → DENTRO do Source Components (reusable: true)
9. Adicionar previews → refs do componente no mesmo showcase
10. Validar → get_screenshot para verificar visualmente
11. Usar nas Screens → ref do componente, NUNCA copia
```

## Tools MCP para o Workflow

### Fase de Pesquisa (antes de criar)

**`get_guidelines(topic)`** — Retorna regras de design para o contexto:
- `"design-system"` → Compor telas usando componentes existentes
- `"mobile-app"` → Regras especificas de design mobile
- `"web-app"` → Regras para web apps
- `"landing-page"` → Regras para landing pages
- `"table"` → Trabalhar com tabelas

**`get_style_guide_tags()`** → **`get_style_guide(tags, name)`** — Inspiracao visual:
1. Chame `get_style_guide_tags()` para ver tags disponiveis
2. Escolha tags relevantes para o componente
3. Chame `get_style_guide([tags])` para receber um style guide completo

Use quando estiver desenhando telas, dashboards, apps ou componentes do zero. NAO precisa para tarefas puramente composicionais ("adicione um botao aqui").

### Fase de Exploracao (entender o estado atual)

**`batch_get(patterns, nodeIds)`** — Ler nodes existentes:
- Por IDs: `nodeIds: ["frameId"]` com `readDepth: 2` para ver filhos
- Por padrao: `patterns: [{reusable: true}]` para listar componentes
- Combine multiplas buscas em uma chamada

**`snapshot_layout(parentId, maxDepth)`** — Ver retangulos de layout computados:
- Util para debugar overflow, clipping, ou posicionamento errado
- Use `problemsOnly: true` para so ver nodes com problemas
- Use `maxDepth: 0` para ver so o nivel superior (encontrar espaco no canvas)

**`find_empty_space_on_canvas(width, height, direction, padding)`** — Encontrar espaco vazio:
- `direction`: "top", "right", "bottom", "left"
- `nodeId`: opcional, busca ao redor de um node especifico
- Sem `nodeId`: busca ao redor de todo o conteudo do canvas

**`get_variables()`** — Ver todas as variaveis e temas definidos no arquivo

### Fase de Validacao (depois de criar)

**`get_screenshot(nodeId)`** — Screenshot de um node especifico:
- SEMPRE use apos criar/modificar para validar visualmente
- Analise a imagem retornada buscando: alinhamento, espacamento, cores, tipografia, overflow

### Ferramentas de Manutencao

**`search_all_unique_properties(parentIds)`** — Encontrar todas as propriedades unicas:
- Util para auditar consistencia (ex: quais fontSize estao sendo usados?)
- Busca recursiva no subtree dos parent IDs fornecidos

**`replace_all_matching_properties(parentIds, match, replace)`** — Substituicao em massa:
- Renomear tokens, trocar cores, atualizar fontes em todo o DS
- Exemplo: trocar todos `$v:--primary` por `$--primary`

**`set_variables()`** — Criar ou atualizar variaveis/temas:
- Adicionar novos tokens de cor, espacamento, etc.
- Atualizar valores existentes

**`export_nodes(nodeIds, format, folder)`** — Exportar como imagem:
- Formatos: PNG, JPEG, WEBP, PDF
- Util para gerar assets, documentacao, ou compartilhar designs

## REGRA CRITICA: Onde criar componentes

**NUNCA crie componentes reutilizaveis soltos no canvas, em frames temporarios, ou fora dos frames organizacionais.**

O source component (`reusable: true`) DEVE ser criado DENTRO do sub-frame "Source Components" da sua showcase section.

**Workflow correto em batch_design:**
```javascript
// 1. Criar showcase section DENTRO do frame do nivel correto
showcase=I("parentFrame",{type:"frame",name:"Filter Chip",layout:"vertical",gap:32,
  padding:48,cornerRadius:16,fill:"$--background",width:"fill_container"})

// 2. Criar titulo
title=I(showcase,{type:"frame",layout:"vertical",gap:8,width:"fill_container"})
I(title,{type:"text",content:"Filter Chip",fill:"$--foreground",
  fontFamily:"Inter",fontSize:24,fontWeight:"700"})
I(title,{type:"text",content:"Descricao do componente.",
  fill:"$--muted-foreground",fontFamily:"Inter",fontSize:14,
  textGrowth:"fixed-width",width:"fill_container"})

// 3. Criar Source Components sub-frame
src=I(showcase,{type:"frame",name:"Source Components",layout:"vertical",
  gap:16,padding:24,cornerRadius:8,fill:"$--neutral-50",
  width:"fill_container",stroke:{align:"inside",fill:"$--border",thickness:1}})

// 4. Criar o componente reusable AQUI DENTRO
chip=I(src,{type:"frame",name:"NimbloFilterChip/Active",reusable:true,
  alignItems:"center",gap:4,cornerRadius:8,fill:"$--primary",padding:[8,12]})
I(chip,{type:"text",name:"label",content:"Filter",fill:"#FFFFFF",
  fontFamily:"Inter",fontSize:13,fontWeight:"500"})

// 5. Adicionar previews com refs
variants=I(showcase,{type:"frame",name:"Variants",layout:"horizontal",gap:12})
preview=I(variants,{type:"ref",ref:chip})
```

**ERRADO:**
```javascript
// NUNCA faca isso — componente solto no canvas
comp=I(document,{type:"frame",name:"MeuComponente",reusable:true,x:9999,y:9999,...})
// ... depois tenta mover pra dentro → trabalho duplo, usuario nao encontra
```

**Por que isso importa:**
- Componentes soltos no canvas ficam invisiveis pro usuario
- Exigem movimentacao posterior (operacoes extras, risco de erro)
- Quebram o padrao visual (tudo vive dentro dos showcase frames)
- O usuario espera encontrar componentes organizados por nivel

## Regras de Tokens

- SEMPRE use tokens de projeto: `$--primary`, `$--foreground`, `$--border`
- NUNCA use tokens importados diretamente: `$v:--primary`, `$v:--foreground`
- Tokens semanticos (mode-aware): `--background`, `--foreground`, `--card`, `--muted`, `--primary`, `--destructive`
- Tokens de escala (fixos): `--primary-{50-900}`, `--neutral-{50-900}`, `--success-{50-900}`, etc.

## Nomenclatura de Componentes

- Formato: `{Projeto}{Component}/{Variant}`
- Exemplos: `NimbloButton/Primary`, `NimbloToast/Success`, `NimbloHeader/Home`
- Sub-componentes internos: `NimbloBottomTab/Active`, `NimbloDrawerItem/Default`
- Adapte o prefixo ao seu projeto (Nimblo, Acme, etc.)

## Arquitetura de Camadas

1. **Source Component** (`reusable: true`) — Source of truth, DENTRO do showcase Source Components
2. **Showcase frame** — usa `ref` do componente pra preview
3. **Screens** — usa `ref` do mesmo componente

Mudar o source → atualiza showcase e screens automaticamente.

## Estrutura do Showcase por Nivel

```
ComponentName (frame, cornerRadius:16, fill:$--background, padding:48, gap:32)
├── title (frame)
│   ├── Nome (text, fontSize:24, fontWeight:700)
│   └── Descricao (text, fontSize:14, fill:$--muted-foreground)
├── Variants (frame, gap:24)
│   └── Row de variantes (refs do componente)
├── States (frame, gap:24) — opcional
│   └── Default, Hover, Pressed, Disabled, Loading
├── Source Components (frame, cornerRadius:8, fill:$--neutral-50, padding:24, stroke:$--border)
│   └── O componente reusable original
```

## Exemplo Completo: Criando um Badge

```javascript
// 1. Criar showcase DENTRO do frame do nivel correto
showcase=I("atomsFrame",{type:"frame",name:"Badge",layout:"vertical",gap:32,
  padding:48,cornerRadius:16,fill:"$--background",width:"fill_container"})

// 2. Titulo
title=I(showcase,{type:"frame",layout:"vertical",gap:8,width:"fill_container"})
I(title,{type:"text",content:"Badge",fill:"$--foreground",
  fontFamily:"Inter",fontSize:24,fontWeight:"700"})
I(title,{type:"text",content:"Indicador numerico ou de status compacto.",
  fill:"$--muted-foreground",fontFamily:"Inter",fontSize:14,
  textGrowth:"fixed-width",width:"fill_container"})

// 3. Source Components
src=I(showcase,{type:"frame",name:"Source Components",layout:"vertical",
  gap:16,padding:24,cornerRadius:8,fill:"$--neutral-50",
  width:"fill_container",stroke:{align:"inside",fill:"$--border",thickness:1}})
I(src,{type:"text",content:"Source Components",fill:"$--foreground",
  fontFamily:"Inter",fontSize:14,fontWeight:"600"})

// 4. Componente reusable DENTRO do Source Components
badge=I(src,{type:"frame",name:"NimbloBadge/Default",reusable:true,
  layout:"horizontal",alignItems:"center",justifyContent:"center",
  gap:4,padding:[2,8],cornerRadius:9999,fill:"$--primary"})
I(badge,{type:"text",name:"label",content:"Badge",fontFamily:"Inter",
  fontSize:12,fontWeight:"500",fill:"#FFFFFF"})

// 5. Preview com refs
variants=I(showcase,{type:"frame",name:"Variants",layout:"horizontal",
  gap:12,width:"fill_container"})
I(variants,{type:"ref",ref:badge})
```

## Screens: Regras de Estrutura

### Organizacao por Fluxo

```
Screens
├── Auth Flow
│   ├── Flow Diagram (sequencia visual)
│   ├── Row 1 (max 3 telas)
│   │   ├── 1. Welcome (375x812)
│   │   ├── 2. Login (375x812)
│   │   └── 3. Register (375x812)
│   └── Row 2
│       └── 4. Forgot Password (375x812)
├── Dashboard Flow
│   └── ...
```

### Regras
- Cada tela: 375x812px (mobile) — ajuste para web conforme necessidade
- Max 3 por row, gap 24px
- Labels abaixo: "1. Welcome", "2. Login"
- Background da tela: `$--background`
- Background do container: `$--neutral-200` (contraste)
- TUDO via `ref` de componentes — ZERO estilos hardcoded
- Flow diagram no topo de cada fluxo
