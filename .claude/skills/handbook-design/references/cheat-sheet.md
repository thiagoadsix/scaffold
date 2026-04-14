# Cheat Sheet — DS para Mobile

Referencia rapida de IDs, componentes e mapeamentos para consulta durante implementacao.

## Frame IDs — Top Level

| Frame       | Node ID |
| ----------- | ------- |
| Foundations | `lizfd` |
| Atoms       | `zykYr` |
| Molecules   | `kk6Mw` |
| Organisms   | `hdJ1w` |
| Screens     | `yJc1q` |
| Dark Mode   | `cZrBP` |

## Showcase Frame IDs

### Atoms (`zykYr`)

| Componente  | Frame ID | Mobile Equivalent                    |
| ----------- | -------- | ------------------------------------ |
| Button      | `ghsrg`  | `src/components/ui/button.tsx`       |
| Input       | `WGHvT`  | `src/components/ui/input.tsx`        |
| Select      | `FBFg7`  | `src/components/ui/select.tsx`       |
| Checkbox    | `UjCDK`  | `src/components/ui/checkbox.tsx`     |
| Radio       | `TnSr6`  | `src/components/ui/radio.tsx`        |
| Switch      | `MHOZ0`  | `src/components/ui/switch.tsx`       |
| ProgressBar | `JXTW3`  | `src/components/ui/progress-bar.tsx` |
| Spinner     | `hxyzJ`  | `src/components/ui/spinner.tsx`      |
| Skeleton    | `MZFxM`  | `src/components/ui/skeleton.tsx`     |
| Tag / Chip  | `8AgOA`  | `src/components/ui/tag.tsx`          |
| Divider     | `8ZKhv`  | `src/components/ui/divider.tsx`      |
| Avatar      | `xxnY3`  | `src/components/ui/avatar.tsx`       |
| Filter Chip | `JdTxT`  | `src/components/ui/filter-chip.tsx`  |

### Molecules (`kk6Mw`)

| Componente     | Frame ID | Mobile Equivalent                             |
| -------------- | -------- | --------------------------------------------- |
| Toast          | `CP2Qq`  | `src/components/molecules/toast.tsx`          |
| Alert          | `SnyRo`  | `src/components/molecules/alert.tsx`          |
| Empty State    | `f7jO0`  | `src/components/molecules/empty-state.tsx`    |
| Card           | `NpkHZ`  | `src/components/molecules/card.tsx`           |
| Modal          | `yVcy2`  | Bottom sheet pattern                          |
| Tabs           | `rhRCX`  | Expo Router tabs                              |
| Section Header | `AewXk`  | `src/components/molecules/section-header.tsx` |
| Dropdown Menu  | `Qv12h`  | `src/components/molecules/dropdown-menu.tsx`  |
| Filter Bar     | `2R2PD`  | `src/components/molecules/filter-bar.tsx`     |
| Inline Notice  | `OuFfF`  | `src/components/molecules/inline-notice.tsx`  |

### Organisms (`hdJ1w`)

| Componente     | Frame ID | Mobile Equivalent                               |
| -------------- | -------- | ----------------------------------------------- |
| Header         | `8iQw4`  | `src/components/organisms/custom-header.tsx`    |
| Bottom Tab Bar | `IuZEA`  | `src/components/organisms/floating-tab-bar.tsx` |
| Drawer         | `DRLgj`  | Expo Router drawer                              |

## Componentes Reusaveis — IDs para batch_get

### Buttons

| Componente               | ID      |
| ------------------------ | ------- |
| NimbloButton/Primary     | `SYMlJ` |
| NimbloButton/Secondary   | `S97Kn` |
| NimbloButton/Outline     | `emTFB` |
| NimbloButton/Ghost       | `JS93h` |
| NimbloButton/Destructive | `biSnj` |
| NimbloButton/CTA         | `UH3mC` |
| NimbloButton/Link        | `lpnNN` |
| NimbloIconButton/Primary | `bOVFB` |
| NimbloIconButton/Ghost   | `VUksR` |

### Inputs

| Componente           | ID      |
| -------------------- | ------- |
| NimbloInput/Default  | `1ZI46` |
| NimbloInput/Filled   | `BUUfj` |
| NimbloSelect/Default | `gkQxc` |
| NimbloSelect/Filled  | `USuUw` |

### Toggles

| Componente               | ID      |
| ------------------------ | ------- |
| NimbloCheckbox/Checked   | `d8l2W` |
| NimbloCheckbox/Unchecked | `PIo1c` |
| NimbloRadio/Selected     | `akHH2` |
| NimbloSwitch/On          | `HCsFb` |
| NimbloSwitch/Off         | `wo8rm` |

### Feedback & Display

| Componente            | ID      |
| --------------------- | ------- |
| NimbloProgress        | `rl4YN` |
| NimbloSpinner         | `prj3Q` |
| NimbloSkeleton/Line   | `cSB1f` |
| NimbloSkeleton/Circle | `zy0I3` |
| NimbloDivider         | `B0HUq` |
| NimbloAvatar          | `YKL79` |

### Tags

| Componente        | ID      |
| ----------------- | ------- |
| NimbloTag         | `0dLG7` |
| NimbloTag/Success | `wsChI` |
| NimbloTag/Warning | `hSjSB` |

### Filter Chips

| Componente                | ID      |
| ------------------------- | ------- |
| NimbloFilterChip/Active   | `09TLR` |
| NimbloFilterChip/Inactive | `NzewX` |

### Molecules

| Componente          | ID      |
| ------------------- | ------- |
| NimbloEmptyState    | `I5luk` |
| NimbloCard          | `4MFfh` |
| NimbloSectionHeader | `pviTt` |
| NimbloFilterBar     | `zJM7O` |
| NimbloInlineNotice  | `GloZt` |
| NimbloToast/Info    | `hnkTT` |
| NimbloAlert         | `ozb2I` |
| NimbloDropdownMenu  | `TqAEc` |

### Organisms

| Componente               | ID      |
| ------------------------ | ------- |
| NimbloHeader/Home        | `wP9un` |
| NimbloBottomTabBar       | `Ezp8Y` |
| NimbloBottomTab/Active   | `TD6Ku` |
| NimbloBottomTab/Inactive | `RsRnu` |

## Status Color Pairings → Tailwind

| Status  | Background      | Text               | Border               |
| ------- | --------------- | ------------------ | -------------------- |
| Success | `bg-success-50` | `text-success-700` | `border-success-200` |
| Warning | `bg-warning-50` | `text-warning-700` | `border-warning-200` |
| Danger  | `bg-danger-50`  | `text-danger-700`  | `border-danger-200`  |
| Neutral | `bg-neutral-50` | `text-neutral-500` | `border-neutral-200` |
| Primary | `bg-primary-50` | `text-primary-600` | `border-primary-200` |
