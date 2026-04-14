---
name: handbook-design
description: |
  Design System handbook for Nimblo — reading .pen files, extracting component specs,
  mapping design tokens to code (Tailwind/NativeWind), and validating visual fidelity.

  Use this skill when:
  - Reading or interpreting the Nimblo Design System (.pen file)
  - Extracting component specs for implementation
  - Mapping design tokens to Tailwind/NativeWind classes
  - Validating visual fidelity between design and code
  - Understanding mockups and screen layouts in the DS

  IMPORTANT: .pen files are encrypted — use ONLY Pencil MCP tools (batch_get, get_screenshot, etc.)
  Never use Read, Grep, or cat on .pen files.

  Para mecanica do formato .pen (flexbox, nodes, operacoes batch_design), use /pen-format.
allowed-tools:
  - Read
  - Grep
  - Glob
---

# Pen Format — Guia de Leitura do DS para Mobile

Guia para **ler e interpretar** o Nimblo Design System (`.pen` file) no contexto de implementacao React Native. Este skill e complementar ao **pen-expert agent** que executa as leituras.

> Este skill ensina COMO ler o DS. Para classificacao de componentes, use `/atomic-design`. Para executar leituras, use o **pen-expert agent**.

## Quando Usar

- Implementar uma tela que ja existe como mockup no DS
- Entender as specs visuais de um componente antes de codar
- Validar se o codigo mobile bate com o DS
- Descobrir quais componentes/telas existem no DS
- Mapear tokens do DS para classes Tailwind

## Guias

- [reading-guide.md](references/reading-guide.md) — Como navegar e ler o DS: estrutura, tools MCP, interpretacao de nodes
- [cheat-sheet.md](references/cheat-sheet.md) — Referencia rapida: IDs de frames, componentes, tokens, mapeamento DS→Tailwind
- [token-bridge.md](references/token-bridge.md) — Mapeamento completo de tokens DS → Tailwind classes + gaps conhecidos

## Fluxo Tipico

```
1. Abrir o DS     → open_document("nimblo.pen")
2. Orientar       → get_editor_state()
3. Navegar        → batch_get(nodeIds: ["yJc1q"], readDepth: 1)  // ver flows
4. Ler componente → batch_get(nodeIds: ["componentId"], readDepth: 3)
5. Screenshot     → get_screenshot(nodeId)  // ver visual
6. Extrair tokens → get_variables()
7. Traduzir       → DS token → Tailwind class (ver token-bridge.md)
8. Implementar    → React Native com NativeWind
```

## Conceitos-Chave para Leitura

### Estrutura do .pen

O arquivo `.pen` e uma arvore de nodes. Cada node tem:

- **type**: `frame`, `text`, `icon_font`, `ref`, `rectangle`, `ellipse`
- **id**: identificador unico
- **name**: nome legivel (ex: "NimbloButton/Primary")
- **children**: nodes filhos (hierarquia)
- **reusable**: `true` = componente reutilizavel (source of truth)
- **ref**: referencia a outro componente (instancia)

### O que e um `ref`?

Uma instancia de um componente reusavel. No DS:

- **Source component** = o original (`reusable: true`)
- **ref** = uma copia que herda todas as propriedades do source

Para o mobile, isso significa: **um unico componente React Native** corresponde ao source. Cada `ref` no DS e uma **instancia** desse componente com props diferentes.

### O que sao `descendants`?

Overrides aplicados em nodes DENTRO de um `ref`. Ex: mudar o texto do label de um botao.

Para o mobile, `descendants` = **props do componente**. Se o DS faz `descendants: {"CEbcl": {content: "Salvar"}}`, no mobile voce faz `<Button>Salvar</Button>`.

### Tokens

Valores prefixados com `$` sao variaveis:

- `$--primary` → cor primaria (mode-aware)
- `$--foreground` → cor de texto (mode-aware)
- `$--success-700` → cor fixa da escala

No mobile, tokens viram classes Tailwind. Ver [token-bridge.md](references/token-bridge.md).

## References

| Referência | Conteúdo | Quando ler |
|-----------|---------|------------|
| `references/reading-guide.md` | Como navegar a estrutura do DS, encontrar componentes e telas | Primeira vez lendo o DS |
| `references/cheat-sheet.md` | Referência rápida de propriedades e tokens | Durante implementação |
| `references/token-bridge.md` | Mapeamento completo DS tokens → Tailwind/NativeWind classes | Traduzindo specs pra código |
