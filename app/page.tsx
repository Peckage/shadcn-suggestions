import { ColorPickerDemo } from "@/components/color-picker"

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">ColorPicker</h1>
          <p className="text-muted-foreground">
            A color picker component with hex input, preset swatches, and
            controlled/uncontrolled modes. Built for shadcn/ui.
          </p>
        </div>
        <div className="rounded-lg border p-6">
          <ColorPickerDemo />
        </div>
      </div>
    </main>
  )
}
