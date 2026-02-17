"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

const DEFAULT_PRESETS = [
  "#000000",
  "#ffffff",
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#06b6d4",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#6b7280",
  "#d4d4d8",
] as const

function isValidHex(value: string): boolean {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value)
}

function normalizeHex(value: string): string {
  const hex = value.startsWith("#") ? value : `#${value}`
  if (/^#[0-9a-fA-F]{3}$/.test(hex)) {
    const [, r, g, b] = hex
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase()
  }
  return hex.toLowerCase()
}

interface ColorPickerProps {
  /** Current color value (hex string). Makes the component controlled. */
  value?: string
  /** Default color for uncontrolled mode. */
  defaultValue?: string
  /** Callback fired when the color changes. */
  onChange?: (value: string) => void
  /** Array of hex color strings for preset swatches. */
  presets?: string[]
  /** Whether the color picker is disabled. */
  disabled?: boolean
  /** Additional class name for the trigger button. */
  className?: string
}

function ColorPicker({
  value,
  defaultValue = "#000000",
  onChange,
  presets = [...DEFAULT_PRESETS],
  disabled = false,
  className,
}: ColorPickerProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [inputValue, setInputValue] = React.useState("")
  const [open, setOpen] = React.useState(false)

  const isControlled = value !== undefined
  const currentColor = isControlled ? value : internalValue

  // Keep the text input in sync when the popover opens or the controlled value changes
  React.useEffect(() => {
    setInputValue(currentColor.replace("#", ""))
  }, [currentColor, open])

  function handleColorChange(newColor: string) {
    const normalized = normalizeHex(newColor)
    if (!isControlled) {
      setInternalValue(normalized)
    }
    onChange?.(normalized)
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value.replace(/[^0-9a-fA-F]/g, "").slice(0, 6)
    setInputValue(raw)

    const candidate = `#${raw}`
    if (isValidHex(candidate)) {
      handleColorChange(candidate)
    }
  }

  function handleInputBlur() {
    const candidate = `#${inputValue}`
    if (isValidHex(candidate)) {
      handleColorChange(candidate)
    } else {
      // Reset to current valid color
      setInputValue(currentColor.replace("#", ""))
    }
  }

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      handleInputBlur()
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          data-slot="color-picker-trigger"
          variant="outline"
          size="sm"
          disabled={disabled}
          className={cn(
            "w-[120px] justify-start gap-2 px-3 font-normal",
            className
          )}
          aria-label={`Pick a color. Current: ${currentColor}`}
        >
          <span
            data-slot="color-picker-swatch"
            className="size-4 shrink-0 rounded-sm border"
            style={{ backgroundColor: currentColor }}
          />
          <span className="truncate text-xs uppercase">{currentColor}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        data-slot="color-picker-content"
        className="w-[232px] space-y-3 p-3"
        align="start"
      >
        {/* Native color input as a visual picker area */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="color-picker-native" className="text-xs">
            Color
          </Label>
          <input
            id="color-picker-native"
            type="color"
            value={currentColor}
            onChange={(e) => handleColorChange(e.target.value)}
            className="border-input h-[120px] w-full cursor-pointer rounded-md border bg-transparent p-1"
            aria-label="Color picker"
          />
        </div>

        {/* HEX input */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="color-picker-hex" className="text-xs">
            HEX
          </Label>
          <div className="flex items-center gap-1.5">
            <span className="text-muted-foreground text-sm">#</span>
            <Input
              id="color-picker-hex"
              data-slot="color-picker-input"
              value={inputValue}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              onKeyDown={handleInputKeyDown}
              className="h-8 font-mono text-xs uppercase"
              maxLength={6}
              aria-label="Hex color value"
            />
          </div>
        </div>

        {/* Preset swatches */}
        {presets.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs">Presets</Label>
            <div
              data-slot="color-picker-presets"
              className="flex flex-wrap gap-1.5"
              role="listbox"
              aria-label="Color presets"
            >
              {presets.map((preset) => {
                const normalized = normalizeHex(preset)
                const isActive =
                  normalizeHex(currentColor) === normalized
                return (
                  <button
                    key={normalized}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    aria-label={normalized}
                    className={cn(
                      "ring-ring size-6 rounded-sm border transition-all hover:scale-110 focus-visible:ring-2 focus-visible:outline-none",
                      isActive && "ring-2 ring-offset-1"
                    )}
                    style={{ backgroundColor: normalized }}
                    onClick={() => handleColorChange(normalized)}
                  />
                )
              })}
            </div>
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}

export { ColorPicker, DEFAULT_PRESETS }
export type { ColorPickerProps }
