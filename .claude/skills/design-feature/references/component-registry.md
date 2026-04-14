# ACT Design System — Component Registry

Componentes reutilizaveis em `design/index.pen`. SEMPRE usar via `ref` — NUNCA recriar.

## Atoms

### Buttons
| Componente | ID | Uso |
|---|---|---|
| ACTButton/Primary | `RK76i` | Acao principal (Confirmar, Salvar, Gravar) |
| ACTButton/Secondary | `lfQkU` | Acao secundaria (Cancelar, Voltar) |
| ACTButton/Outline | `aSX1S` | Acao terciaria (Copiar, Exportar) |
| ACTButton/Ghost | `gz0Zp` | Acao discreta (Links, "Ver mais") |
| ACTButton/Destructive | `orqbA` | Acao destrutiva (Deletar) |

### Icon Buttons
| Componente | ID | Uso |
|---|---|---|
| ACTIconButton/Primary | `UcBoh` | Icone principal |
| ACTIconButton/Secondary | `Gcjsc` | Icone secundario |
| ACTIconButton/Outline | `BW4wT` | Icone com borda |
| ACTIconButton/Ghost | `MIofB` | Icone discreto (fechar, limpar) |
| ACTIconButton/Destructive | `wMogB` | Icone destrutivo |

### Inputs
| Componente | ID | Uso |
|---|---|---|
| ACTInput/Default | `h5Lh1` | Input com label |
| ACTInput/Filled | `jnQEA` | Input preenchido |
| ACTInput/Search | `ts6Uf` | Input de busca compacto |

### Checkboxes
| Componente | ID | Uso |
|---|---|---|
| ACTCheckbox/Checked | `Adwo7` | Estado marcado |
| ACTCheckbox/Unchecked | `HO7BJ` | Estado desmarcado |

### Tags / Badges
| Componente | ID | Uso |
|---|---|---|
| ACTTag/Default | `dM5o8` | Tag neutra |
| ACTTag/Success | `BzyUb` | Status positivo |
| ACTTag/Warning | `rUqLB` | Alerta |
| ACTTag/Danger | `0EmXk` | Erro |
| ACTTag/Pro | `1GT4w` | Badge Pro (feature paga) |
| ACTTag/Recording | `EG7AC` | Indicador de gravacao |

### Misc
| Componente | ID | Uso |
|---|---|---|
| ACTAvatar | `SuaJT` | Avatar 40px |
| ACTAvatar/Small | `ScSQj` | Avatar 28px |
| ACTDivider | `xLACf` | Linha divisoria |
| ACTProgress | `AVbOd` | Barra de progresso |

## Molecules

### Toasts
| Componente | ID | Uso |
|---|---|---|
| ACTToast/Info | `diqLW` | Informacao |
| ACTToast/Success | `AZ0Pq` | Sucesso |
| ACTToast/Error | `DeLpG` | Erro |
| ACTToast/Recording | `GNYci` | Indicador de gravacao |

### Cards
| Componente | ID | Uso |
|---|---|---|
| ACTCard | `snkHu` | Card generico |

### Status
| Componente | ID | Uso |
|---|---|---|
| ACTStatus/Recording | `RbwzF` | Dot + "Recording" vermelho |
| ACTStatus/Processing | `Idvy1` | Dot + "Processing" amarelo |
| ACTStatus/Ready | `nXqt9` | Dot + "Ready" verde |
| ACTStatus/Idle | `pxGg5` | Dot + "Idle" cinza |

### Empty States
| Componente | ID | Uso |
|---|---|---|
| ACTEmptyState | `T0pem` | Estado vazio generico |

### Search (Feature 10)
| Componente | ID | Uso |
|---|---|---|
| ACTSearchResultItem | `9C84B` | Card de resultado de busca |
| ACTSearchBar | `dBfy1` | Search bar vazia |
| ACTSearchBarFilled | `m05cj` | Search bar preenchida |

### Knowledge Base (Feature 11)
| Componente | ID | Uso |
|---|---|---|
| ACTTimelineItem | `0Gak9` | Item de timeline com connector, data, resumo, tag |
| ACTTopicCard | `JqraR` | Card de topico recorrente com evolucao e progress bar |
| ACTInsightCard | `ysQl5` | Notificacao proativa da IA (lightbulb) |
| ACTContactHeader | `u9Y8t` | Header de contato com avatar 40px, nome, stats |
| ACTContactRow | `Sbwe2` | Row de contato na listagem (avatar, nome, calls, topicos) |

### Calls (Feature 04)
| Componente | ID | Uso |
|---|---|---|
| ACTCallRow | `bV4Sg` | Row de call na lista (plataforma, titulo, status, acao) |
| ACTRecordingBanner | `qOLkO` | Banner de gravacao ativa (pulse, timer, stop) |
| ACTUploadRow | `qeROY` | Row de upload com progress bar |

### Settings
| Componente | ID | Uso |
|---|---|---|
| ACTSettingsRow | `pvQOB` | Row de configuracao (label, desc, acao) |
| ACTSettingsSection | `qwuUu` | Grupo de settings com header e rows |

### Desktop App (Feature 02)
| Componente | ID | Uso |
|---|---|---|
| ACTTrayMenu | `uYYPd` | Dropdown tray menu idle (macOS dark style) |
| ACTTrayMenuRecording | `OfbDX` | Tray menu recording (red border, timer, stop) |
| ACTDesktopNotification | `WJ12y` | Notificacao desktop "Recap pronto!" |

## Organisms

### Sections
| Componente | ID | Uso |
|---|---|---|
| ACTSection | `D7Sgc` | Secao com header + divider + content |

### Navigation
| Componente | ID | Uso |
|---|---|---|
| ACTFloatingBar | `asi6z` | Barra de navegacao flutuante (Dashboard, Calls, KB, Search) |

### Dialogs
| Componente | ID | Uso |
|---|---|---|
| ACTConsentDialog | `xHQfl` | Dialog de consentimento de gravacao |

## Document Structure (Frame IDs)

| Frame | ID | Conteudo |
|---|---|---|
| Atoms | `B0Ujp` | Componentes atomicos |
| Molecules | `6Pqxq` | Componentes compostos |
| Organisms | `w3EXT` | Componentes complexos |
| Auth | `MtyVI` | 4 telas + UX Flow |
| Dashboard | `TRrm5` | 4 telas + UX Flow |
| Consentimento | `znpfg` | 4 telas + UX Flow |
| Recap | `1nX25` | 4 telas + Export UX Flow |
| Busca Semantica | `bvLrF` | 4 telas + UX Flow |
| Knowledge Base | `O7y3U` | 4 telas + UX Flow |
| Calls | `Koh3W` | 4 telas + UX Flow |
| Desktop App | `Nt7WH` | 4 mockup boards + UX Flow |
| Settings | `qqJLx` | 3 telas + UX Flow |
