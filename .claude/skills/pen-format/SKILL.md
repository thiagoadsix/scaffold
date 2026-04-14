---
name: pen-format
description: Guia especialista para trabalhar com arquivos .pen (Pencil editor). Use ao criar/editar componentes reutilizaveis, montar layouts com flexbox, gerenciar tokens e variaveis, debugar problemas de layout, ou compor telas com ref/descendants. Funciona para qualquer projeto .pen — design systems, apps mobile, apps web, landing pages, prototipos. Para tokens do DS, specs de componentes e mapeamento para Tailwind/NativeWind, use /handbook-design.
allowed-tools: Read, Grep, Glob
---

# Pen Format — Guia Especialista para .pen

Guia completo para trabalhar com arquivos `.pen` (Pencil editor). Cobre mecanicas do formato, composicao de componentes, layout, tokens, debugging e boas praticas.

> Este skill e **formato-focado**, nao **arquitetura-focado**. Ele ensina COMO trabalhar com .pen, nao COMO organizar seu design system. Para classificacao e organizacao de componentes, use `/atomic-design`.

## Quando Usar

- Criar ou editar componentes reutilizaveis (`reusable: true`, `ref`, `descendants`)
- Montar layouts com flexbox (`layout`, `gap`, `padding`, `justifyContent`, `alignItems`)
- Gerenciar tokens e variaveis (`$--primary`, temas Light/Dark)
- Debugar problemas de layout, overflow, texto invisivel
- Compor telas usando refs de componentes existentes
- Entender o schema formal do formato .pen

## Guias

- [mechanics.md](mechanics.md) — Guia completo: ref/descendants, variaveis/temas, layout, slots, imagens, debugging
- [component-workflow.md](component-workflow.md) — Workflow pratico: tools MCP, regras de posicionamento, templates de codigo
- [cheat-sheet.md](cheat-sheet.md) — Referencia rapida: IDs de frames, componentes, tokens, templates de codigo
- [schema.ts](schema.ts) — Schema formal de tipos do formato .pen em TypeScript (Entity, Frame, Text, Ref, Fill, Layout, etc.)
