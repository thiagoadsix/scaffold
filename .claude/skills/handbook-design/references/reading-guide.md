# Guia de Leitura do DS (.pen)

Como navegar e extrair informacao do Nimblo Design System para implementacao mobile.

## 1. Abrindo o DS

O arquivo vive em outro repositorio:

```
/Users/thiagoandrade/Development/nimblo/nimblo-ds/nimblo.pen
```

Para abrir via MCP:

```
open_document("/Users/thiagoandrade/Development/nimblo/nimblo-ds/nimblo.pen")
get_editor_state(include_schema: true)
```

## 2. Estrutura de Alto Nivel

O DS e organizado em frames top-level:

| Frame       | Node ID | O que contem                                                         |
| ----------- | ------- | -------------------------------------------------------------------- |
| Foundations | `lizfd` | Cores, Tipografia, Espacamento, Border Radius, Elevacao, Iconografia |
| Atoms       | `zykYr` | 13 componentes primitivos (Button, Input, Tag, etc.)                 |
| Molecules   | `kk6Mw` | 10 composicoes (Card, Alert, EmptyState, FilterBar, etc.)            |
| Organisms   | `hdJ1w` | 3 complexos (Header, BottomTabBar, Drawer)                           |
| Screens     | `yJc1q` | Mockups mobile organizados por fluxo de usuario                      |
| Dark Mode   | `cZrBP` | Preview de componentes no tema escuro                                |

### Como explorar

```
// Ver todos os frames top-level
batch_get(nodeIds: ["ROOT"], readDepth: 1)

// Ver todos os fluxos de telas
batch_get(nodeIds: ["yJc1q"], readDepth: 1)

// Ver todos os atoms
batch_get(nodeIds: ["zykYr"], readDepth: 1)
```

## 3. Lendo Componentes

### Anatomia de um componente no DS

Cada componente vive dentro de um **showcase frame**:

```
Button (showcase frame)
├── Title section
│   ├── "Button" (titulo)
│   └── "Descricao..." (subtitulo)
├── Variants (refs do componente em diferentes estados)
├── Source Components (frame com fundo cinza)
│   └── NimbloButton/Primary (reusable: true) ← THIS IS THE SPEC
│       ├── label (text: "Button")
│       └── ... propriedades visuais
```

**O que importa para o mobile:** O node com `reusable: true` dentro de "Source Components" — ele contem todas as propriedades visuais que voce precisa implementar.

### Extraindo specs de um componente

```
// 1. Ler o componente (ex: NimbloButton/Primary = SYMlJ)
batch_get(nodeIds: ["SYMlJ"], readDepth: 3)

// 2. Screenshot para referencia visual
get_screenshot("SYMlJ")

// Resultado: JSON com todas as propriedades
// {
//   type: "frame",
//   name: "NimbloButton/Primary",
//   reusable: true,
//   fill: "$--primary",
//   cornerRadius: 8,
//   padding: [10, 20],
//   layout: "horizontal",
//   alignItems: "center",
//   justifyContent: "center",
//   gap: 8,
//   children: [
//     { type: "text", content: "Button", fill: "#FFFFFF", fontSize: 14, fontWeight: "500" }
//   ]
// }
```

### Traduzindo para React Native

Do JSON acima:

```tsx
// fill: "$--primary" → bg-primary-600
// cornerRadius: 8 → rounded-lg
// padding: [10, 20] → py-2.5 px-5
// layout: "horizontal" → flex-row
// alignItems: "center" → items-center
// justifyContent: "center" → justify-center
// gap: 8 → gap-2
// children text: fill "#FFFFFF", fontSize 14, fontWeight 500 → text-white text-sm font-medium

<Pressable className="flex-row items-center justify-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5">
  <Text className="font-inter text-sm font-medium text-white">Button</Text>
</Pressable>
```

## 4. Lendo Telas (Screens)

### Navegando os fluxos

```
// Ver fluxos disponiveis
batch_get(nodeIds: ["yJc1q"], readDepth: 1)
// Resultado: Auth Flow, Dashboard Flow, Notas Flow, Frequencia Flow, Planos Flow, etc.

// Detalhar um fluxo (ex: Frequencia Flow)
batch_get(patterns: [{name: "Frequência Flow"}], readDepth: 1)
// Resultado: linhas de telas (Row 1, Row 2, ...)

// Ler uma tela especifica
batch_get(nodeIds: ["screenId"], readDepth: 4)
```

### O que extrair de uma tela

Para cada screen mockup, extraia:

1. **Componentes usados** — Cada `ref` dentro da tela aponta para um componente DS
2. **Layout** — Direcao (vertical/horizontal), gaps, paddings
3. **Hierarquia** — Header no topo, conteudo no meio, tab bar no fundo
4. **Overrides** — `descendants` mostram quais textos/icones sao customizados
5. **Screenshot** — Referencia visual da tela completa

### Exemplo: Lendo uma tela de listagem

```
// Screenshot da tela completa
get_screenshot("screenId")

// Resultado da leitura (simplificado):
// Screen (375x812, vertical)
// ├── ref:"wP9un" (NimbloHeader) → CustomHeader no mobile
// ├── Body (vertical, padding 16, gap 16)
// │   ├── ref:"zJM7O" (NimbloFilterBar) → FilterBar component
// │   ├── ref:"pviTt" (NimbloSectionHeader) → SectionHeader
// │   └── ScrollView area
// │       ├── ref:"4MFfh" (NimbloCard) → Card com props customizadas
// │       ├── ref:"4MFfh" (NimbloCard) → Card
// │       └── ref:"4MFfh" (NimbloCard) → Card
// └── ref:"Ezp8Y" (NimbloBottomTabBar) → FloatingTabBar no mobile
```

**Traducao para React Native:**

```tsx
<View className="flex-1 bg-white">
  <CustomHeader title="Frequência" />
  <View className="flex-1 gap-4 px-4">
    <FilterBar filters={[...]} />
    <SectionHeader title="Turmas" />
    <FlatList data={items} renderItem={({item}) => <Card {...item} />} />
  </View>
  <FloatingTabBar />
</View>
```

## 5. Lendo Tokens / Foundations

### Ver todos os tokens

```
get_variables()
// Retorna: todas as variaveis com valores por tema (Light/Dark)
```

### Ver especificos do Foundations

```
// Paleta de cores
batch_get(nodeIds: ["lizfd"], readDepth: 2)

// Screenshot da pagina de Foundations
get_screenshot("lizfd")
```

### Iconografia

O DS usa Lucide icons. Para ver quais icones estao aprovados:

```
// Frame de Iconografia dentro de Foundations
batch_get(patterns: [{name: "Iconography"}], readDepth: 2)
```

No mobile, use `lucide-react-native` com os mesmos nomes de icone.

## 6. Validacao DS ↔ Mobile

### Checklist pos-implementacao

Apos implementar um componente/tela, valide contra o DS:

1. **Cores batem?** Compare tokens DS com classes Tailwind usadas
2. **Espacamento bate?** Compare gap/padding DS (px) com classes Tailwind
3. **Tipografia bate?** Compare fontSize/fontWeight DS com classes Tailwind
4. **Componentes corretos?** Cada `ref` no DS deve corresponder a um componente mobile
5. **Layout correto?** Direcao, alinhamento, distribuicao

### Quando o DS nao tem algo

Se o mockup nao existe no DS:

1. Procure componentes similares no DS que possam ser reutilizados
2. Siga os padroes de Foundations (cores, espacamento, tipografia)
3. Use componentes existentes do DS via composicao
4. Sinalize ao time de design que o mockup precisa ser adicionado

## 7. Tools MCP — Referencia Rapida

| Preciso...           | Tool                           | Exemplo                                              |
| -------------------- | ------------------------------ | ---------------------------------------------------- |
| Abrir o DS           | `open_document`                | `open_document("/path/to/nimblo.pen")`               |
| Ver estado atual     | `get_editor_state`             | `get_editor_state(include_schema: true)`             |
| Ler nodes            | `batch_get`                    | `batch_get(nodeIds: ["SYMlJ"], readDepth: 3)`        |
| Buscar por nome      | `batch_get`                    | `batch_get(patterns: [{name: "Button"}])`            |
| Screenshot           | `get_screenshot`               | `get_screenshot("nodeId")`                           |
| Ver layout computado | `snapshot_layout`              | `snapshot_layout(parentId, maxDepth: 2)`             |
| Ver tokens           | `get_variables`                | `get_variables()`                                    |
| Auditar propriedades | `search_all_unique_properties` | `search_all_unique_properties(parentIds: ["zykYr"])` |
| Exportar imagem      | `export_nodes`                 | `export_nodes(nodeIds: [...], format: "png")`        |
