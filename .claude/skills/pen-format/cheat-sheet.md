# Cheat Sheet — Nimblo DS

Referencia rapida de IDs, tokens e padroes para trabalhar com o design system.

## Frame IDs — Top Level

| Frame | Node ID | Descricao |
|---|---|---|
| Cover | `Zfp9R` | Capa |
| Foundations | `lizfd` | Cores, tipografia, espacamento |
| Atoms | `zykYr` | Componentes atomicos |
| Molecules | `kk6Mw` | Componentes compostos |
| Organisms | `hdJ1w` | Componentes complexos |
| Meta | `O0Ieg` | CustomHeader, guias |
| Dark Mode | `cZrBP` | Preview dark theme |
| Screens | `yJc1q` | Fluxos globais (Auth, Tab Screens, Configuracoes) |
| Student \| Screens | `AFe2M` | Fluxos do aluno (Aluno Flow) |
| Teacher \| Screens | `1Hutn` | Fluxos do professor (Planos, Frequencia, Notas) |
| Web - Teacher | `3ZEOC` | Telas web/desktop do professor |

## Showcase Frame IDs

### Atoms (`zykYr`)

| Componente | Frame ID |
|---|---|
| Button | `ghsrg` |
| Input | `WGHvT` |
| Select | `FBFg7` |
| Checkbox | `UjCDK` |
| Radio | `TnSr6` |
| Switch | `MHOZ0` |
| ProgressBar | `JXTW3` |
| Spinner | `hxyzJ` |
| Skeleton | `MZFxM` |
| Tag / Chip | `8AgOA` |
| Divider | `8ZKhv` |
| Avatar | `xxnY3` |
| Filter Chip | `JdTxT` |

### Molecules (`kk6Mw`)

| Componente | Frame ID |
|---|---|
| Toast | `CP2Qq` |
| Alert | `SnyRo` |
| Empty State | `f7jO0` |
| Card | `NpkHZ` |
| Modal | `yVcy2` |
| Tabs | `rhRCX` |
| Section Header | `AewXk` |
| Dropdown Menu | `Qv12h` |
| Filter Bar | `2R2PD` |
| Inline Notice | `OuFfF` |

### Organisms (`hdJ1w`)

| Componente | Frame ID |
|---|---|
| Header | `8iQw4` |
| Bottom Tab Bar | `IuZEA` |
| Drawer | `DRLgj` |

## Componentes Reusaveis — IDs e Descendentes

### Buttons

| Componente | ID | Label ID |
|---|---|---|
| NimbloButton/Primary | `SYMlJ` | `CEbcl` |
| NimbloButton/Secondary | `S97Kn` | — |
| NimbloButton/Outline | `emTFB` | — |
| NimbloButton/Ghost | `JS93h` | — |
| NimbloButton/Destructive | `biSnj` | — |
| NimbloButton/CTA | `UH3mC` | — |
| NimbloButton/CTA-Icon | `aekoN` | — |
| NimbloButton/Link | `lpnNN` | — |

### Icon Buttons

| Componente | ID |
|---|---|
| NimbloIconButton/Primary | `bOVFB` |
| NimbloIconButton/Secondary | `BmkqV` |
| NimbloIconButton/Destructive | `ZTFJ4` |
| NimbloIconButton/Outline | `8iTtB` |
| NimbloIconButton/Ghost | `VUksR` |

### Inputs

| Componente | ID |
|---|---|
| NimbloInput/Default | `1ZI46` |
| NimbloInput/Filled | `BUUfj` |
| NimbloSelect/Default | `gkQxc` |
| NimbloSelect/Filled | `USuUw` |

### Toggles

| Componente | ID |
|---|---|
| NimbloCheckbox/Checked | `d8l2W` |
| NimbloCheckbox/Unchecked | `PIo1c` |
| NimbloRadio/Selected | `akHH2` |
| NimbloRadio/Unselected | `GDIH9` |
| NimbloSwitch/On | `HCsFb` |
| NimbloSwitch/Off | `wo8rm` |

### Feedback & Display

| Componente | ID | Descendentes |
|---|---|---|
| NimbloProgress | `rl4YN` | `vR8yl` (fill bar — width em px, 999 = 100%) |
| NimbloSpinner | `prj3Q` | — |
| NimbloSkeleton/Line | `cSB1f` | — |
| NimbloSkeleton/Circle | `zy0I3` | — |
| NimbloSkeleton/Rectangle | `buXl4` | — |
| NimbloDivider | `B0HUq` | — |
| NimbloAvatar | `YKL79` | `WZBhW` (initials text) |

### Tags

| Componente | ID | Label ID |
|---|---|---|
| NimbloTag | `0dLG7` | `mKyfQ` |
| NimbloTag/Success | `wsChI` | `57tCV` |
| NimbloTag/Warning | `hSjSB` | `7vYJg` |

### Filter Chips

| Componente | ID | Label ID | Chevron ID |
|---|---|---|---|
| NimbloFilterChip/Active | `09TLR` | `iczhs` | `kc7BV` |
| NimbloFilterChip/Inactive | `NzewX` | `9JjaL` | `o3y3v` |

### Molecules

| Componente | ID | Descendentes Principais |
|---|---|---|
| NimbloToast/Info | `hnkTT` | — |
| NimbloAlert | `ozb2I` | — |
| NimbloEmptyState | `I5luk` | `bdseO` (icon), `crlwU` (title), `eX8ms` (desc), `lAhUX/CEbcl` (btn label) |
| NimbloCard | `4MFfh` | `t7i8d` (title), `fyD65` (desc), `VYkeZ` (content slot) |
| NimbloSectionHeader | `pviTt` | — |
| NimbloDropdownMenu | `TqAEc` | — |
| NimbloFilterBar | `zJM7O` | — |
| NimbloInlineNotice | `GloZt` | `YfzpF` (icon), `F6v9F` (title), `Qbcct` (subtitle) |

### Organisms

| Componente | ID | Descendentes Principais |
|---|---|---|
| NimbloHeader/Home | `wP9un` | `7vTCX` (menu), `hpRKI` (greeting), `60MNa` (subtitle), `SJFi5/WZBhW` (avatar initials) |
| NimbloBottomTabBar | `Ezp8Y` | — (container, adicione tabs como filhos) |
| NimbloBottomTab/Active | `TD6Ku` | `YroG6` (icon), `M1NQR` (label) |
| NimbloBottomTab/Inactive | `RsRnu` | `za8Jn` (icon), `m2ps9` (label) |
| NimbloDrawerItem/Default | `iReSV` | — |
| NimbloDrawerItem/Active | `4pc6s` | — |
| NimbloDrawerGroupLabel | `7Cm4g` | — |
| NimbloDrawerBadge | `EIOwC` | — |

## Pareamentos de Cores por Status

| Status | Background | Texto | Borda |
|---|---|---|---|
| Success | `$--success-50` ou `$--success-100` | `$--success-700` | `$--success-200` |
| Warning | `$--warning-50` ou `$--warning-100` | `$--warning-700` | `$--warning-200` |
| Danger | `$--danger-50` ou `$--danger-100` | `$--danger-700` | `$--danger-200` |
| Info | `$--info-50` ou `$--info-100` | `$--info-700` | `$--info-200` |
| Neutral | `$--neutral-50` ou `$--neutral-100` | `$--muted-foreground` | `$--border` |
| Primary (destaque) | `$--primary-50` | `$--primary` | `$--primary-200` |

## Template: Source Components Sub-Frame

```javascript
src=I(showcase,{type:"frame",name:"Source Components",layout:"vertical",
  gap:16,padding:24,cornerRadius:8,fill:"$--neutral-50",
  width:"fill_container",stroke:{align:"inside",fill:"$--border",thickness:1}})
```

## Template: Showcase Section

```javascript
showcase=I("FRAME_ID",{type:"frame",name:"ComponentName",layout:"vertical",
  gap:32,padding:48,cornerRadius:16,fill:"$--background",width:"fill_container"})
title=I(showcase,{type:"frame",layout:"vertical",gap:8,width:"fill_container"})
I(title,{type:"text",content:"Component Name",fill:"$--foreground",
  fontFamily:"Inter",fontSize:24,fontWeight:"700"})
I(title,{type:"text",content:"Descricao do componente.",
  fill:"$--muted-foreground",fontFamily:"Inter",fontSize:14,
  textGrowth:"fixed-width",width:"fill_container"})
```

## Template: Screen Frame

```javascript
screen=I(wrapper,{type:"frame",name:"Screen Name",width:375,height:812,
  cornerRadius:16,fill:"$--background",clip:true,
  stroke:{align:"inside",fill:"$--border",thickness:1},
  layout:"vertical",placeholder:true})
```

## Template: Flow Container

Escolha o parent ID correto conforme o perfil:
- `yJc1q` — Screens (fluxos globais)
- `AFe2M` — Student | Screens (fluxos do aluno)
- `1Hutn` — Teacher | Screens (fluxos do professor)
- `3ZEOC` — Web - Teacher (telas web/desktop do professor)

```javascript
flow=I("AFe2M",{type:"frame",name:"Flow Name",layout:"vertical",
  fill:"$--neutral-200",cornerRadius:16,padding:48,gap:32,
  width:"fill_container",placeholder:true})
```

## Template: Tab Bar (3 tabs)

```javascript
tabcontainer=I(content,{type:"frame",padding:[12,16,21,16],
  justifyContent:"center",width:"fill_container"})
tabbar=I(tabcontainer,{type:"ref",ref:"Ezp8Y",width:"fill_container"})
tab1=I(tabbar,{type:"ref",ref:"TD6Ku"})  // ou RsRnu para inactive
U(tab1+"/YroG6",{iconFontName:"file-text"})  // ou za8Jn para inactive
U(tab1+"/M1NQR",{content:"Notas"})           // ou m2ps9 para inactive
```

## Tab Bar — Icones por Tab

| Tab | Icone | Ativo | Inativo |
|---|---|---|---|
| Notas | `file-text` | `TD6Ku` | `RsRnu` |
| Frequencia | `calendar-check` | `TD6Ku` | `RsRnu` |
| Planos | `book-open` | `TD6Ku` | `RsRnu` |

## Workflow MCP — Ordem Recomendada

```
1. get_editor_state(include_schema: true)     → estado atual + schema
2. get_guidelines("design-system")            → regras de composicao
   get_guidelines("mobile-app")               → regras mobile (se aplicavel)
3. get_style_guide_tags()                     → tags disponiveis
   get_style_guide([tags relevantes])         → inspiracao visual
4. batch_get(nodeIds/patterns)                → explorar estrutura existente
5. get_variables()                            → ver tokens disponiveis
6. find_empty_space_on_canvas(...)            → onde posicionar novo conteudo
7. batch_design(operations)                   → criar/editar (max 25 ops)
8. get_screenshot(nodeId)                     → validar visualmente
9. Repetir 7-8 para cada secao logica
```

### Quando Usar Cada Tool

| Preciso... | Tool |
|---|---|
| Iniciar qualquer tarefa de design | `get_editor_state` |
| Entender regras de design | `get_guidelines` |
| Inspiracao visual / style guide | `get_style_guide_tags` → `get_style_guide` |
| Ler nodes existentes | `batch_get` |
| Ver layout computado / debugar | `snapshot_layout` |
| Encontrar espaco no canvas | `find_empty_space_on_canvas` |
| Criar/editar/copiar/mover/deletar | `batch_design` |
| Validar visualmente | `get_screenshot` |
| Ver tokens/variaveis | `get_variables` |
| Criar/atualizar tokens | `set_variables` |
| Auditar propriedades | `search_all_unique_properties` |
| Refatorar em massa | `replace_all_matching_properties` |
| Exportar como imagem | `export_nodes` |
| Abrir outro arquivo .pen | `open_document` |
