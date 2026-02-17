"use client"

import * as React from "react"

import { ColorPicker } from "@/components/color-picker/color-picker"

function ColorPickerDemo() {
  const [color, setColor] = React.useState("#3b82f6")

  return (
    <div className="flex flex-col gap-6">
      {/* Controlled */}
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Controlled</p>
        <div className="flex items-center gap-4">
          <ColorPicker value={color} onChange={setColor} />
          <span className="text-muted-foreground font-mono text-sm">
            {color}
          </span>
        </div>
      </div>

      {/* Uncontrolled */}
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Uncontrolled</p>
        <ColorPicker defaultValue="#22c55e" />
      </div>

      {/* Custom presets */}
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Custom Presets</p>
        <ColorPicker
          defaultValue="#8b5cf6"
          presets={["#8b5cf6", "#a855f7", "#d946ef", "#ec4899", "#f43f5e"]}
        />
      </div>

      {/* Disabled */}
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Disabled</p>
        <ColorPicker defaultValue="#6b7280" disabled />
      </div>

      {/* No presets */}
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">No Presets</p>
        <ColorPicker defaultValue="#ef4444" presets={[]} />
      </div>

      {/* Preview */}
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Live Preview</p>
        <div
          className="h-24 w-full rounded-md border transition-colors"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  )
}

export { ColorPickerDemo }
