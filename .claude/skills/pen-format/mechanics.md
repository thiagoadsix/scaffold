# Mecanicas do .pen — Guia Pratico para Componentes

Este guia cobre as mecanicas do formato .pen que sao essenciais para criar, instanciar e compor componentes em qualquer projeto Pencil.

> **Schema formal de tipos:** [schema.ts](schema.ts) — todas as interfaces e tipos do formato .pen em TypeScript.

## 0. Validacao Apos Screenshot (OBRIGATORIO)

**Toda vez que usar `get_screenshot`, valide o resultado contra os Foundations (`lizfd`) e componentes existentes (`zykYr`, `kk6Mw`, `hdJ1w`).**

### Checklist Foundations

| Fundacao | Regra | Errado | Certo |
|---|---|---|---|
| **Colors** | Sempre usar tokens Nimblo | `fill: "#FF6C00"` | `fill: "$--primary"` |
| **Typography** | Inter, escala definida | `fontSize: 17.5` | `fontSize: 17` |
| **Spacing** | Grid de 4px | `gap: 10` | `gap: 8` ou `gap: 12` |
| **Border Radius** | Escala progressiva | `cornerRadius: 10` | `cornerRadius: 8` ou `cornerRadius: 12` |
| **Icons** | Lucide, 16/20/24px | `width: 18, height: 18` | `width: 16, height: 16` ou `width: 20` |

### Checklist Componentes

Ao ver o screenshot, pergunte:
1. **Existe um componente reusavel para isso?** Se sim, use `ref` — nunca recrie inline
2. **Estou usando a variante correta?** (ex: NimbloTag/Success, nao um frame verde manual)
3. **Os overrides sao via `descendants` ou `U()`?** Nunca hardcode propriedades que deveriam vir do source

### Escalas de Referencia

**Font Sizes:** 11, 12, 13, 14, 15, 16, 17, 18, 20, 24, 32
**Font Weights:** 400 (normal), 500 (medium), 600 (semibold), 700 (bold)
**Spacing (4px grid):** 0, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 32, 48, 64
**Border Radius:** 0, 4, 6, 8, 12, 16, 24, 28, 9999 (full)
**Icon Sizes:** 14, 16, 20, 22, 24, 48

## 1. Componentes e Instancias

### Criando um Componente Reusavel

Qualquer objeto com `reusable: true` se torna um componente. No Nimblo DS, componentes DEVEM ser criados dentro do sub-frame "Source Components" do showcase correto.

> **Schema:** `Entity.reusable` (schema.ts:207) — `reusable?: boolean` transforma qualquer objeto em componente reutilizavel via `ref`.

```javascript
// Atom: dentro de Atoms (zykYr) > Showcase > Source Components
chip=I(srcFrame,{type:"frame",name:"NimbloFilterChip/Active",reusable:true,
  layout:"horizontal",alignItems:"center",gap:4,cornerRadius:8,
  fill:"$--primary",padding:[8,12]})
label=I(chip,{type:"text",id:"label",content:"Filter",
  fill:"#FFFFFF",fontFamily:"Inter",fontSize:13,fontWeight:"500"})
chevron=I(chip,{type:"icon_font",id:"chevron",iconFontFamily:"lucide",
  iconFontName:"chevron-down",width:14,height:14,fill:"#FFFFFF"})
```

### Criando uma Instancia (ref)

`ref` cria uma instancia que replica todo o subtree do componente:

```javascript
// Instancia simples
instance=I(parent,{type:"ref",ref:"09TLR"})  // 09TLR = NimbloFilterChip/Active
```

A instancia herda TODAS as propriedades do componente. Para customizar, use overrides.

## 2. Sistema de Overrides

> **Schema:** `Ref` interface (schema.ts:336-349):
> ```typescript
> interface Ref extends Entity {
>   type: "ref";
>   ref: string;  // ID do componente source
>   descendants?: {
>     [key: string]: {}  // key = ID path do descendente
>     // Property overrides: so as propriedades customizadas (sem id/type/children)
>     // Object replacement: node tree completo com type (substitui o descendente)
>   };
> }
> ```

### Override de Propriedades na Raiz

Propriedades colocadas diretamente no objeto `ref` sobrescrevem a raiz do componente:

```javascript
// Mudar largura do botao
btn=I(parent,{type:"ref",ref:"SYMlJ",width:"fill_container"})
// SYMlJ = NimbloButton/Primary, agora ocupa toda largura do pai
```

### Override de Descendentes via `descendants`

Para customizar objetos DENTRO do componente, use o mapa `descendants` com o ID do descendente como chave:

```javascript
// Inline com descendants
btn=I(parent,{type:"ref",ref:"SYMlJ",
  descendants:{
    "CEbcl": {content:"Salvar Notas"}  // CEbcl = label text do botao
  }
})
```

### Override via Update (U) — Alternativa

Apos inserir uma instancia, use `U(instanceId+"/descendantId", {...})`:

```javascript
btn=I(parent,{type:"ref",ref:"SYMlJ"})
U(btn+"/CEbcl",{content:"Salvar Notas"})
```

Ambas abordagens produzem o mesmo resultado. `U()` e mais legivel quando ha muitos overrides.

### Override de Instancias Aninhadas (Slash-Path)

Quando um componente contem uma `ref` interna, use o caminho `instanceId/descendantId`:

```javascript
// NimbloHeader/Home (wP9un) contem internamente:
//   SJFi5 = ref de NimbloAvatar (YKL79)
//     YKL79 contem WZBhW = text com iniciais

header=I(screen,{type:"ref",ref:"wP9un",width:"fill_container"})
U(header+"/hpRKI",{content:"Ola, Benicio!"})        // texto direto
U(header+"/60MNa",{enabled:false})                    // desabilitar subtitulo
U(header+"/SJFi5/WZBhW",{content:"BM"})              // instancia aninhada: avatar > iniciais
```

**Regra:** Para cada nivel de aninhamento de `ref`, adicione um segmento ao path separado por `/`.

### Desabilitando Partes de uma Instancia

Use `enabled: false` para esconder partes de um componente sem removê-las:

```javascript
// Esconder o chevron do FilterChip
chip=I(parent,{type:"ref",ref:"09TLR"})
U(chip+"/kc7BV",{enabled:false})  // kc7BV = chevron icon
```

### Substituicao de Objetos (Object Replacement)

Quando o override contem a propriedade `type`, o subtree inteiro e substituido:

```javascript
// Substituir o label de texto por um icone
iconBtn=I(parent,{type:"ref",ref:"SYMlJ",
  descendants:{
    "CEbcl": {
      type:"icon_font",  // presenca de 'type' = substituicao total
      iconFontFamily:"lucide",
      iconFontName:"check",
      width:16,height:16,fill:"#FFFFFF"
    }
  }
})
```

### Substituicao de Children

Um frame pode manter suas propriedades mas ter seus `children` substituidos — ideal para componentes container como Card e Modal:

```javascript
card=I(parent,{type:"ref",ref:"4MFfh",  // NimbloCard
  descendants:{
    "VYkeZ": {  // VYkeZ = content frame do Card
      children: [
        {type:"text",content:"Conteudo customizado",fill:"$--foreground",
         fontFamily:"Inter",fontSize:14}
      ]
    }
  }
})
```

## 3. Slots

> **Schema:** `Frame.slot` (schema.ts:297-298):
> ```typescript
> /** Frame "slot" — intended to be customized with children in instances.
>  *  Each element is an ID of a "recommended" reusable component. */
> slot?: string[];
> ```

### Conceito

Um `slot` e um frame dentro de um componente marcado para receber conteudo customizado:

```json
{
  "id": "content",
  "type": "frame",
  "slot": ["SYMlJ", "1ZI46"]  // IDs de componentes recomendados para preencher
}
```

### Padrao Atual no Nimblo DS

Os componentes Nimblo usam slots informais — frames vazios com `height: "fit_content(0)"`:

- **NimbloCard** (`4MFfh`): frame `VYkeZ` (content) e slot implicito
- **NimbloEmptyState** (`I5luk`): embute ref do NimbloButton diretamente

### Como Preencher um Slot em uma Instancia

```javascript
card=I(parent,{type:"ref",ref:"4MFfh"})
// Inserir conteudo no slot via Insert
customText=I(card+"/VYkeZ",{type:"text",content:"Meu conteudo",
  fill:"$--foreground",fontFamily:"Inter",fontSize:14})
```

Ou via children replacement no `descendants` (ver secao anterior).

## 4. Sistema de Variaveis e Temas

> **Schema:** `Variable` e tipos compostos (schema.ts:6-18):
> ```typescript
> /** Para vincular uma variavel a uma propriedade, use o nome com prefixo $. */
> type Variable = string;  // ex: "$--primary"
> type NumberOrVariable = number | Variable;
> type ColorOrVariable = Color | Variable;  // Color = hex RGBA/RGB
> type BooleanOrVariable = boolean | Variable;
> type StringOrVariable = string | Variable;
> ```

### Referenciando Variaveis

Use o prefixo `$` para referenciar variaveis:

```javascript
I(parent,{type:"frame",fill:"$--primary",
  stroke:{fill:"$--border",thickness:1}})
I(parent,{type:"text",fill:"$--foreground",fontSize:14})
```

### Tipos de Tokens Nimblo

**Semanticos (mode-aware — mudam com Light/Dark):**
- Superficies: `--background`, `--foreground`, `--card`, `--muted`, `--muted-foreground`
- Bordas: `--border`, `--input`, `--ring`
- Branding: `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground`
- Status: `--destructive`, `--info`

**Escala (fixos — NAO mudam com tema):**
- `--primary-{50-900}` (Orange)
- `--charcoal-{50-950}`
- `--neutral-{50-900}`
- `--success-{50-900}` (Green)
- `--warning-{50-900}` (Amber)
- `--danger-{50-900}` (Red)
- `--info-{50-900}` (Blue)

**Utilitarios:**
- Espacamento: `--space-{0-16}` (0=0px, 1=4px, ..., 16=64px)
- Opacidade: `--opacity-{disabled,hover,pressed,overlay}`
- Z-index: `--z-{base,dropdown,sticky,fixed,modal,popover,tooltip}`
- Animacao: `--duration-{fast,normal,slow,complex}`, `--ease-{default,in,out}`

### Quando Usar Semantico vs Escala

| Caso | Use | Exemplo |
|------|-----|---------|
| Fundo de tela/card | Semantico | `$--background`, `$--card` |
| Texto principal | Semantico | `$--foreground` |
| Texto secundario | Semantico | `$--muted-foreground` |
| Bordas | Semantico | `$--border` |
| Cor primaria de branding | Semantico | `$--primary` |
| Chip de status success | Escala | fill `$--success-100`, text `$--success-700` |
| Chip de status warning | Escala | fill `$--warning-50`, text `$--warning-700` |
| Card com destaque | Escala | fill `$--primary-50`, stroke `$--primary-200` |
| Avatar background | Escala | `$--primary-100` ou `$--primary-50` |

### Anti-Patterns

```javascript
// ERRADO: hex hardcoded
I(parent,{type:"text",fill:"#FF6C00"})

// ERRADO: token shadcn (prefixo v:)
I(parent,{type:"text",fill:"$v:--primary"})

// CERTO: token Nimblo
I(parent,{type:"text",fill:"$--primary"})
```

### Temas

O Nimblo DS usa um eixo de tema: `v:Mode` com valores `Light` e `Dark`.

Para forcar um tema em um frame:
```javascript
I(parent,{type:"frame",theme:{"v:Mode":"Dark"},fill:"$--background"})
// $--background sera resolvido como a cor dark mode
```

## 5. Layout para Componentes

> **Schema:** `Layout` + `SizingBehavior` (schema.ts:20-54):
> ```typescript
> interface Layout {
>   layout?: "none" | "vertical" | "horizontal";
>   gap?: NumberOrVariable;
>   padding?: NumberOrVariable                              // todos os lados
>     | [NumberOrVariable, NumberOrVariable]                 // [horizontal, vertical]
>     | [NumberOrVariable, NumberOrVariable, NumberOrVariable, NumberOrVariable]; // [T,R,B,L]
>   justifyContent?: "start" | "center" | "end" | "space_between" | "space_around";
>   alignItems?: "start" | "center" | "end";
> }
> /** fit_content / fill_container — numero opcional em parenteses e o fallback. */
> type SizingBehavior = string;  // "fit_content", "fill_container", "fit_content(100)"
> ```
>
> **`Text.textGrowth`** (schema.ts:279-284):
> ```typescript
> /** NUNCA defina width/height sem textGrowth. */
> textGrowth?: "auto"              // auto-size, sem wrap
>   | "fixed-width"                // width fixo, height cresce
>   | "fixed-width-height";        // ambos fixos, pode overflow
> ```

### Flexbox Basico

```javascript
// Horizontal (padrao de frame)
{type:"frame",layout:"horizontal",gap:8,alignItems:"center"}

// Vertical
{type:"frame",layout:"vertical",gap:12,padding:16}

// Sem layout (posicionamento absoluto)
{type:"frame",layout:"none"}  // filhos usam x, y
```

**REGRA:** Quando o pai usa flexbox (`layout: horizontal/vertical`), `x` e `y` dos filhos sao IGNORADOS.

### Sizing Dinamico

```javascript
// Filho preenche o pai
{width:"fill_container",height:"fill_container"}

// Pai se ajusta aos filhos
{width:"fit_content",height:"fit_content"}

// Com fallback (quando vazio)
{width:"fit_content(200)",height:"fit_content(0)"}
```

**REGRA:** `fill_container` so funciona quando o pai tem layout flexbox.
**REGRA:** NAO use `fit_content` no pai se TODOS os filhos usam `fill_container` (dependencia circular).

### Text Growth (Critico para Texto)

```javascript
// Texto auto-size (sem wrap, nunca use width/height)
{type:"text",content:"Label",fontSize:14}

// Texto com wrap (DEVE especificar width)
{type:"text",content:"Descricao longa...",
  textGrowth:"fixed-width",width:"fill_container",fontSize:14}

// Texto com dimensoes fixas (DEVE especificar width E height)
{type:"text",content:"...",
  textGrowth:"fixed-width-height",width:200,height:48,fontSize:14}
```

**REGRA:** NUNCA defina `width` ou `height` em texto sem definir `textGrowth` primeiro.
**REGRA:** Texto SEM `fill` e invisivel. SEMPRE defina `fill` em textos.

### Padroes por Nivel Atomico

**Atoms** — simples, padding fixo:
```javascript
// Botao: centrado, padding fixo
{layout:"horizontal",justifyContent:"center",alignItems:"center",
 gap:8,padding:[10,20],cornerRadius:8}

// Tag: compacto
{layout:"horizontal",alignItems:"center",padding:[4,8],cornerRadius:6}
```

**Molecules** — vertical, filhos fill_container:
```javascript
// Card: vertical, filhos esticam
{layout:"vertical",cornerRadius:8,width:360,
 stroke:{align:"inside",fill:"$--border",thickness:1}}
// filhos: {width:"fill_container"}
```

**Organisms** — altura fixa, zonas flexiveis:
```javascript
// Header: 64px, horizontal, espaco entre items
{layout:"horizontal",alignItems:"center",padding:[0,16],
 width:375,height:64,fill:"$--background",
 stroke:{fill:"$--border",thickness:{bottom:1}}}
// content frame: {width:"fill_container"} empurra avatar pra direita
```

## 6. Composicao entre Niveis

### Atoms: Auto-contidos

Atoms NAO usam `ref` internamente. Sao compostos de primitivos:
- `frame`, `text`, `icon_font`, `rectangle`, `ellipse`

```javascript
// NimbloTag/Success — atom puro, sem refs internas
{type:"frame",reusable:true,fill:"$--success-50",cornerRadius:6,
 padding:[4,8],alignItems:"center",
 children:[{type:"text",content:"Tag",fill:"$--success-700",fontSize:11,fontWeight:"600"}]}
```

### Molecules: Compoe Atoms via ref

```javascript
// NimbloEmptyState — contem ref de NimbloButton/Primary (SYMlJ)
{type:"frame",reusable:true,layout:"vertical",alignItems:"center",gap:16,
 children:[
   {type:"icon_font",iconFontName:"inbox",width:48,height:48,fill:"$--muted-foreground"},
   {type:"text",content:"No items yet",fontSize:20,fontWeight:"600"},
   {type:"text",content:"Add your first item.",fontSize:14,fill:"$--muted-foreground"},
   {type:"ref",ref:"SYMlJ"}  // atom embarcado
 ]}
```

### Organisms: Compoe Molecules e Atoms

```javascript
// NimbloHeader/Home — contem ref de NimbloAvatar (atom)
{type:"frame",reusable:true,layout:"horizontal",alignItems:"center",height:64,
 children:[
   {type:"icon_font",iconFontName:"menu",width:24,height:24},
   {type:"frame",layout:"vertical",width:"fill_container",
    children:[
      {type:"text",content:"Ola, Joao!"},
      {type:"text",content:"Subtitulo"}
    ]},
   {type:"ref",ref:"YKL79"}  // NimbloAvatar atom
 ]}
```

### Screens: Compoe Tudo via ref, NUNCA inline

```javascript
// CERTO: tudo via ref
header=I(screen,{type:"ref",ref:"wP9un",width:"fill_container"})
chip=I(body,{type:"ref",ref:"09TLR"})
btn=I(footer,{type:"ref",ref:"SYMlJ",width:"fill_container"})

// ERRADO: recriar estilos inline quando componente existe
I(screen,{type:"frame",fill:"$--primary",padding:[10,20],cornerRadius:8,
  children:[{type:"text",content:"Salvar",fill:"#FFFFFF"}]})
// Isso e um botao hardcoded — use ref:"SYMlJ" ao inves
```

### Quando Criar Componente vs Build Inline

- **3+ repeticoes na mesma tela** → extraia como componente (ex: row de aluno)
- **Aparece em 2+ fluxos** → DEVE ser componente
- **1 ocorrencia unica** → pode ser inline (ex: summary bar especifica de uma tela)
- **Na duvida** → crie como componente — favorece reuso futuro

## 7. Debugging e Manutencao

### Diagnosticar Layout com snapshot_layout

```
snapshot_layout(filePath, parentId, maxDepth: 2)
```

Retorna os retangulos computados de cada node. Use para:
- Verificar se filhos estao sendo clipped pelo pai
- Debugar overflow invisivel
- Confirmar que `fill_container` esta funcionando
- Ver dimensoes reais apos calculo de layout

Com `problemsOnly: true`, retorna SOMENTE nodes com problemas (clipping, overlap).

### Auditar Propriedades com search_all_unique_properties

```
search_all_unique_properties(parentIds: ["zykYr"])
```

Busca recursivamente todas as propriedades unicas no subtree. Util para:
- Listar todos os `fontSize` usados nos Atoms → verificar consistencia tipografica
- Encontrar `fill` com hex hardcoded que deveria ser token
- Auditar `cornerRadius`, `gap`, `padding` para padroes consistentes

### Refatorar em Massa com replace_all_matching_properties

```
replace_all_matching_properties(
  parentIds: ["zykYr", "kk6Mw", "hdJ1w"],
  match: {fill: "$v:--primary"},
  replace: {fill: "$--primary"}
)
```

Substitui recursivamente todas as propriedades que batem com o padrao. Casos de uso:
- Migrar tokens shadcn (`$v:--*`) para Nimblo (`$--*`)
- Trocar uma cor em todo o DS
- Atualizar fontFamily globalmente
- Corrigir cornerRadius inconsistente

### Gerenciar Tokens com get_variables / set_variables

**Ler tokens atuais:**
```
get_variables()  // retorna todas as variaveis e seus valores por tema
```

**Criar ou atualizar tokens:**
```
set_variables({
  "--novo-token": {type: "color", value: [
    {value: "#FF6C00", theme: {"v:Mode": "Light"}},
    {value: "#FF8533", theme: {"v:Mode": "Dark"}}
  ]}
})
```

### Exportar Assets com export_nodes

```
export_nodes(nodeIds: ["L1l2Z"], format: "png", folder: "./images/screens")
```

Formatos suportados: PNG, JPEG, WEBP, PDF. Use para:
- Gerar imagens de componentes para documentacao
- Exportar screens para review
- Criar assets para apresentacoes

## 8. Imagens e Assets (Operacao G)

NAO existe node type `image`. Imagens sao aplicadas como **fill** em frames/rectangles via a operacao `G()`.

> **Schema:** `Fill` (image variant) (schema.ts:115-123):
> ```typescript
> { type: "image"; enabled?: BooleanOrVariable; blendMode?: BlendMode;
>   opacity?: NumberOrVariable; url: string; mode?: "stretch" | "fill" | "fit"; }
> ```
> Imagem e uma das 4 variantes de `Fill`: `color`, `gradient`, `image`, `mesh_gradient`.

### AI Generated

```javascript
heroImg=I(parent,{type:"frame",name:"Hero Image",width:400,height:300,cornerRadius:12})
G(heroImg,"ai","modern school classroom, bright, warm colors")
```

### Stock Photos (Unsplash)

```javascript
avatar=I(parent,{type:"frame",width:48,height:48,cornerRadius:9999})
G(avatar,"stock","student portrait young")
```

### Regras de Assets
- Sempre crie o frame/rectangle ANTES de aplicar G()
- Use `cornerRadius` no frame para imagens arredondadas
- Use `clip: true` se a imagem pode transbordar
- Seja especifico no prompt: `"minimalist coffee logo, flat vector"` > `"logo"`
- Para icones, prefira `icon_font` (Lucide) — G() e para imagens reais

## 9. Problemas Comuns e Solucoes

### Texto invisivel

**Causa:** Text node sem propriedade `fill`.
**Solucao:** SEMPRE defina `fill` em textos:
```javascript
// ERRADO — texto invisivel
{type:"text",content:"Hello"}

// CERTO
{type:"text",content:"Hello",fill:"$--foreground",fontFamily:"Inter",fontSize:14}
```

### Layout nao funciona (filhos empilhados no canto)

**Causa:** Frame pai sem `layout` definido (default e `none` = absoluto).
**Solucao:** Defina `layout: "vertical"` ou `"horizontal"` no pai:
```javascript
// ERRADO — filhos ficam empilhados em (0,0)
{type:"frame",children:[...]}

// CERTO
{type:"frame",layout:"vertical",gap:12,children:[...]}
```

### fill_container nao funciona

**Causa:** Pai nao tem layout flexbox, ou todos os filhos usam fill_container (dependencia circular).
**Solucao:** Certifique-se que o pai tem `layout: "vertical"` ou `"horizontal"`. Ao menos um filho ou o pai deve ter tamanho fixo ou `fit_content`.

### Texto nao faz wrap (linha unica muito longa)

**Causa:** `textGrowth` nao definido (default `auto` = nunca faz wrap).
**Solucao:**
```javascript
{type:"text",content:"Texto longo...",
 textGrowth:"fixed-width",width:"fill_container",
 fill:"$--foreground",fontFamily:"Inter",fontSize:14}
```

### Update de descendente copiado falha (IDs nao encontrados)

**Causa:** `C()` (Copy) recria IDs dos filhos. O `U()` referencia IDs antigos.
**Solucao:** Use `descendants` na propria operacao Copy, NAO U() separado:
```javascript
// ERRADO — IDs do original, nao da copia
copied=C("original","parent",{})
U(copied+"/childId",{content:"Novo"})  // FALHA — childId e novo

// CERTO — use descendants na copia
copied=C("original","parent",{descendants:{"childId":{content:"Novo"}}})
```

### Design muito grande para um batch_design

**Causa:** Mais de 25 operacoes necessarias.
**Solucao:** Divida por secoes logicas:
1. **Batch 1:** Estrutura (container + header + areas principais) — `placeholder: true`
2. **Batch 2:** Conteudo da secao A (filter chips, contadores)
3. **Batch 3:** Conteudo da secao B (cards, listas)
4. **Batch 4:** Footer (tab bar) + remover `placeholder: false`

### batch_get retorna dados truncados ("...")

**Causa:** `readDepth` muito baixo para a profundidade do tree.
**Solucao:** Aumente `readDepth` ou leia nodes filhos especificos em chamadas separadas:
```
// Passo 1: visao geral
batch_get(nodeIds: ["zykYr"], readDepth: 1)

// Passo 2: detalhar um filho especifico
batch_get(nodeIds: ["ghsrg"], readDepth: 3)
```

### Componentes sobrepostos no canvas

**Causa:** Inseriu sem verificar posicao.
**Solucao:** Use `find_empty_space_on_canvas` antes ou `positionDirection` no Copy:
```javascript
copy=C("original",document,{positionDirection:"right",positionPadding:100})
```

## 10. Boas Praticas (Resumo)

### Sempre comece com contexto
Nunca implemente baseado em suposicoes. Sempre faca `get_editor_state` + `batch_get` dos componentes relevantes primeiro.

### Validacao incremental
Valide com `get_screenshot` **durante** a implementacao, nao so no final. Capture apos cada secao logica para pegar problemas cedo.

### Reuso sobre recriacao
Sempre verifique se existe um componente Nimblo antes de criar inline. Consulte o cheat-sheet.md para IDs. Consistencia no DS e mais importante que velocidade.

### Design system primeiro
Quando em duvida entre fidelidade visual e padrao do DS, prefira o padrao do DS. Ajuste spacing/sizing minimamente para manter harmonia visual.

### Documente desvios
Se precisar desviar de um padrao (ex: spacing fora do grid, componente inline), documente o motivo com uma `note` no canvas:
```javascript
I(parent,{type:"note",content:"Spacing 10px usado aqui por limitacao de espaco",
  width:200,height:60})
```

### Placeholder workflow
1. Crie frames com `placeholder: true` ANTES de inserir conteudo
2. Trabalhe dentro do placeholder
3. Remova `placeholder: false` SOMENTE quando finalizar aquele frame
4. NAO trabalhe em outro frame enquanto um placeholder estiver aberto
