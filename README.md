# shadcn-suggestions

Component suggestions and implementations for [shadcn/ui](https://ui.shadcn.com).

This repository contains polished, production-ready components that follow shadcn/ui conventions exactly. Each component is designed so it could be submitted as a PR to shadcn/ui — or used standalone in any project that uses shadcn.

## Components

### ColorPicker

A color picker with hex input, preset swatches, and support for controlled and uncontrolled modes.

**Features:**

- Controlled + uncontrolled usage
- HEX input with validation
- Preset color swatches (configurable)
- Keyboard accessible
- ARIA attributes for screen readers
- Follows shadcn/ui design language and code conventions

**Props:**

| Prop           | Type         | Default          | Description                          |
| -------------- | ------------ | ---------------- | ------------------------------------ |
| `value`        | `string`     | —                | Controlled hex color value           |
| `defaultValue` | `string`     | `"#000000"`      | Default color (uncontrolled mode)    |
| `onChange`      | `(v) => void`| —                | Callback when color changes          |
| `presets`      | `string[]`   | `DEFAULT_PRESETS` | Preset swatch colors                 |
| `disabled`     | `boolean`    | `false`          | Disable the picker                   |
| `className`    | `string`     | —                | Additional class for the trigger     |

**Usage:**

```tsx
import { ColorPicker } from "@/components/color-picker"

// Uncontrolled
<ColorPicker defaultValue="#3b82f6" />

// Controlled
const [color, setColor] = useState("#3b82f6")
<ColorPicker value={color} onChange={setColor} />

// Custom presets
<ColorPicker presets={["#ef4444", "#22c55e", "#3b82f6"]} />
```

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the component demo.

## Philosophy

- No unnecessary abstractions
- Minimal, composable components
- Consistent with shadcn/ui patterns (`data-slot`, `cn()`, function components, `React.ComponentProps`)
- No external dependencies beyond what shadcn/ui already uses

## License

MIT
