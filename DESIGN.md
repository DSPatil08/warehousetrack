# Design Brief

## Tone & Purpose
Industrial Pragmatism — purpose-built tool for warehouse floor usability. Accuracy and traceability over analytics. Fast, scannable, zero ambiguity.

## Differentiation
Stark, high-contrast dark mode with single crisp orange accent. Monospaced numbers for inventory counts. No gradients, blur, or decoration—every pixel serves precision.

## Color Palette

| Token | Light OKLCH | Dark OKLCH | Usage |
|-------|-------------|-----------|-------|
| **Primary** | `0.35 0 0` | `0.12 0.02 247` | Background, structural |
| **Accent** | `0.65 0.2 45` | `0.65 0.2 45` | CTAs, active states, alerts |
| **Success** | `0.7 0.15 145` | `0.7 0.15 145` | Received, completed, scanned |
| **Warning** | `0.75 0.15 95` | `0.75 0.15 95` | Attention needed, low stock |
| **Destructive** | `0.55 0.22 25` | `0.65 0.19 22` | Errors, deletions, discrepancies |
| **Neutral/Muted** | `0.95 0 0` | `0.25 0.01 247` | Secondary text, disabled |

## Typography
- **Display**: Plus Jakarta Sans — geometric, confident, scannable (inventory SKUs, batch numbers)
- **Body**: Nunito — tight, readable, optimized for dense layouts
- **Mono**: JetBrains Mono — precision for counts, serial numbers, timestamps

## Shape Language
Sharp angles only: `0px`, `4px` for inputs/cards, `8px` for sections, `full` for status badges. No rounded corners on critical UI—boxes are boxes.

## Structural Zones

| Zone | Styling | Purpose |
|------|---------|---------|
| **Header** | Dark blue-grey bg (`--primary`), white text, bottom border, breadcrumb + mode | Navigation & context |
| **Sidebar** | Collapsed/expanded task list (Receive, Move, Audit, Search), active state orange accent | Quick access operations |
| **Main Content** | Light bg default, dark mode blue-grey. Alternating row backgrounds (card + muted/20) for table readability. | Data tables, forms, lists |
| **Footer** | Border-top only, light grey text. Scan timestamp, connection status, user info. | Status & metadata |

## Component Patterns
- **Inventory lists**: Monospaced quantity columns, color-coded status badges (inline, not separate rows)
- **Forms**: Clear labels, full-width inputs on mobile, 2-column on desktop
- **Alerts**: Destructive state pulses attention via `animate-pulse-alert`
- **Scan feedback**: Flash highlight via `animate-scan-flash` on successful item capture
- **Buttons**: Accent orange for primary actions (Receive, Move, Confirm). Neutral for secondary.

## Motion & Interaction
- **Smooth transitions**: All 0.3s cubic-bezier for state changes
- **Alerts**: Gentle pulse (2s cycle) for destructive/warning states
- **Scan feedback**: 0.4s flash on item confirmation
- **Modal/overlay**: Fade in/out via opacity transitions

## Constraints
- **Dark mode by default** — warehouse floor environment, reduced eye strain
- **High contrast required** — floor readability under varied lighting
- **No gradients** — premium sheen avoided, precision aesthetic prioritized
- **Minimal animation** — only functional motion (alerts, feedback), no decorative sequences
- **Monospace for numbers** — inventory counts must align vertically for quick scanning

## Signature Detail
**Scan flash animation** — When an inventory item is received or scanned, the row animates with a subtle orange background flash (`scan-flash`), providing immediate tactile feedback. This is the UI's only decorative motion—everything else is functional.
