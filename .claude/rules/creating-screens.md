---
paths:
  - "apps/web/src/app/**"
  - "apps/mobile/src/app/**"
---

# Criando Telas

Ao criar telas novas (web ou mobile):

1. Consulte o design em `design/nimblo.pen` usando Pencil MCP tools (`batch_get`, `get_screenshot`)
2. Leia `design/CLAUDE.md` para IDs de componentes, tokens e regras de layout
3. Use componentes existentes antes de criar novos
4. Tipos de API: `import type { ... } from '@nimblo/types'`
5. Validacao de forms: `import { ...Schema } from '@nimblo/validation'`
6. Chamadas API: use hooks de `@nimblo/api-client`
7. Auth/RBAC: use `@nimblo/auth`
8. Formatters: use `@nimblo/utils` (CPF, datas, enderecos)

> Para detalhes de stack e padroes, consultar: `.claude/rules/web-conventions.md` e `.claude/rules/mobile-conventions.md`
