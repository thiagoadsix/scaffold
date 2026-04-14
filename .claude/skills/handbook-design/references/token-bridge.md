# Token Bridge — DS → Tailwind

Mapeamento completo de tokens do Design System Nimblo para classes Tailwind usadas no mobile.

## Tokens Semanticos (mode-aware)

Estes tokens mudam de valor entre Light e Dark mode. No mobile, use `dark:` prefix para dark mode.

| DS Token                  | Propriedade   | Light → Tailwind                      | Dark → Tailwind            |
| ------------------------- | ------------- | ------------------------------------- | -------------------------- |
| `$--background`           | fill/bg       | `bg-white`                            | `dark:bg-charcoal-950`     |
| `$--foreground`           | fill/text     | `text-charcoal-900`                   | `dark:text-white`          |
| `$--card`                 | fill/bg       | `bg-white`                            | `dark:bg-charcoal-900`     |
| `$--muted`                | fill/bg       | `bg-neutral-100`                      | `dark:bg-charcoal-800`     |
| `$--muted-foreground`     | fill/text     | `text-neutral-500`                    | `dark:text-neutral-400`    |
| `$--border`               | stroke/border | `border-neutral-200`                  | `dark:border-charcoal-800` |
| `$--input`                | stroke/border | `border-neutral-300`                  | `dark:border-charcoal-700` |
| `$--ring`                 | stroke/ring   | `ring-primary-600`                    | `dark:ring-primary-500`    |
| `$--primary`              | fill/bg/text  | `bg-primary-600` / `text-primary-600` | `dark:bg-primary-500`      |
| `$--primary-foreground`   | fill/text     | `text-white`                          | `dark:text-white`          |
| `$--secondary`            | fill/bg       | `bg-neutral-100`                      | `dark:bg-charcoal-800`     |
| `$--secondary-foreground` | fill/text     | `text-charcoal-900`                   | `dark:text-neutral-100`    |
| `$--destructive`          | fill/bg/text  | `bg-danger-500` / `text-danger-500`   | same                       |
| `$--info`                 | fill/bg/text  | `bg-primary-600` / `text-primary-600` | same                       |

## Tokens de Escala (fixos)

Mapeamento direto — o nome da escala no DS corresponde ao nome no Tailwind.

| DS Token         | Tailwind      | Hex (referencia) |
| ---------------- | ------------- | ---------------- |
| `$--primary-50`  | `primary-50`  | #FFE2CC          |
| `$--primary-100` | `primary-100` | #FFC499          |
| `$--primary-200` | `primary-200` | #FFA766          |
| `$--primary-300` | `primary-300` | #FF984C          |
| `$--primary-400` | `primary-400` | #FF8933          |
| `$--primary-500` | `primary-500` | #FF7B1A          |
| `$--primary-600` | `primary-600` | #FF6C00          |
| `$--primary-700` | `primary-700` | #E56100          |
| `$--primary-800` | `primary-800` | #CC5600          |
| `$--primary-900` | `primary-900` | #B24C00          |

As escalas `charcoal`, `neutral`, `success`, `warning`, `danger` seguem o mesmo padrao: `$--{scale}-{N}` → `{scale}-{N}`.

## Gaps Conhecidos

### 1. Info Scale — NAO EXISTE no mobile

O DS define `$--info-{50-900}` (azul, base #3B82F6). O `colors.js` do mobile nao tem essa escala.

**Solucao:** Adicionar ao `src/components/ui/colors.js`:

```javascript
info: {
  50: '#EFF6FF',
  100: '#DBEAFE',
  200: '#BFDBFE',
  300: '#93C5FD',
  400: '#60A5FA',
  500: '#3B82F6',
  600: '#2563EB',
  700: '#1D4ED8',
  800: '#1E40AF',
  900: '#1E3A8A',
},
```

### 2. Diferencas de Hex entre DS e Mobile

| Scale    | Shade | DS        | Mobile    | Delta     |
| -------- | ----- | --------- | --------- | --------- |
| success  | 500   | `#10B981` | `#22C55E` | Diferente |
| charcoal | 500   | `#808080` | `#7D7D7D` | Proximo   |

**Impacto:** Baixo — as diferencas sao sutis. Para alinhamento perfeito, o mobile deveria adotar os hex do DS como source of truth.

## Espacamento (DS px → Tailwind)

| DS (px) | Tailwind class     | RN equivalent |
| ------- | ------------------ | ------------- |
| 0       | `p-0`, `gap-0`     | 0             |
| 2       | `p-0.5`, `gap-0.5` | 2             |
| 4       | `p-1`, `gap-1`     | 4             |
| 6       | `p-1.5`, `gap-1.5` | 6             |
| 8       | `p-2`, `gap-2`     | 8             |
| 10      | `p-2.5`, `gap-2.5` | 10            |
| 12      | `p-3`, `gap-3`     | 12            |
| 14      | `p-3.5`, `gap-3.5` | 14            |
| 16      | `p-4`, `gap-4`     | 16            |
| 20      | `p-5`, `gap-5`     | 20            |
| 24      | `p-6`, `gap-6`     | 24            |
| 32      | `p-8`, `gap-8`     | 32            |
| 48      | `p-12`, `gap-12`   | 48            |
| 64      | `p-16`, `gap-16`   | 64            |

**Padding assimetrico DS → Tailwind:**

- `padding: [V, H]` → `py-{V} px-{H}`
- `padding: [T, R, B, L]` → `pt-{T} pr-{R} pb-{B} pl-{L}`

## Tipografia (DS → Tailwind)

| DS fontSize | Tailwind      | Uso tipico                 |
| ----------- | ------------- | -------------------------- |
| 11          | `text-[11px]` | Tag labels, small badges   |
| 12          | `text-xs`     | Captions, secondary labels |
| 13          | `text-[13px]` | Filter chips, compact text |
| 14          | `text-sm`     | Body text, descriptions    |
| 15          | `text-[15px]` | Slightly larger body       |
| 16          | `text-base`   | Section titles, input text |
| 17          | `text-[17px]` | Emphasized text            |
| 18          | `text-lg`     | Subtitles                  |
| 20          | `text-xl`     | Titles                     |
| 24          | `text-2xl`    | Page titles                |
| 32          | `text-[32px]` | Hero text                  |

| DS fontWeight | Tailwind        | Uso             |
| ------------- | --------------- | --------------- |
| 400           | `font-normal`   | Body text       |
| 500           | `font-medium`   | Labels, buttons |
| 600           | `font-semibold` | Section headers |
| 700           | `font-bold`     | Page titles     |

**Todas as fontes usam Inter:** `font-inter` (configurado em tailwind.config.js)

## Border Radius (DS → Tailwind)

| DS cornerRadius | Tailwind       | Uso tipico                 |
| --------------- | -------------- | -------------------------- |
| 0               | `rounded-none` | Dividers                   |
| 4               | `rounded`      | Small elements             |
| 6               | `rounded-md`   | Tags, chips                |
| 8               | `rounded-lg`   | Buttons, inputs, cards     |
| 12              | `rounded-xl`   | Larger cards               |
| 16              | `rounded-2xl`  | Screen containers, modals  |
| 24              | `rounded-3xl`  | Large containers           |
| 9999            | `rounded-full` | Avatars, circular elements |

## Layout (DS → React Native)

| DS Property                       | Tailwind/RN                       |
| --------------------------------- | --------------------------------- |
| `layout: "vertical"`              | `flex-col` (default no RN)        |
| `layout: "horizontal"`            | `flex-row`                        |
| `layout: "none"`                  | `relative` (absolute positioning) |
| `alignItems: "center"`            | `items-center`                    |
| `alignItems: "start"`             | `items-start`                     |
| `alignItems: "end"`               | `items-end`                       |
| `justifyContent: "center"`        | `justify-center`                  |
| `justifyContent: "space_between"` | `justify-between`                 |
| `justifyContent: "start"`         | `justify-start`                   |
| `justifyContent: "end"`           | `justify-end`                     |
| `width: "fill_container"`         | `flex-1` or `w-full`              |
| `height: "fill_container"`        | `flex-1` or `h-full`              |
| `width: "fit_content"`            | (default, no class needed)        |
| `clip: true`                      | `overflow-hidden`                 |

## Stroke / Border (DS → Tailwind)

| DS Property                                           | Tailwind                      |
| ----------------------------------------------------- | ----------------------------- |
| `stroke: {fill: "$--border", thickness: 1}`           | `border border-neutral-200`   |
| `stroke: {fill: "$--border", thickness: {bottom: 1}}` | `border-b border-neutral-200` |
| `stroke: {align: "inside"}`                           | (default no RN, nao precisa)  |

## Icones

DS usa Lucide → mobile usa `lucide-react-native`.

Os nomes dos icones sao identicos:

- DS: `iconFontName: "chevron-left"` → Mobile: `<ChevronLeft />`
- DS: `iconFontName: "calendar-check"` → Mobile: `<CalendarCheck />`

Tamanhos:
| DS size | Tailwind |
|---|---|
| 16 | `size={16}` ou `className="h-4 w-4"` |
| 20 | `size={20}` ou `className="h-5 w-5"` |
| 24 | `size={24}` ou `className="h-6 w-6"` |
