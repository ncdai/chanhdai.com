"use client"

import { useState } from "react"
import { Toggle } from "@base-ui/react/toggle"
import { ToggleGroup } from "@base-ui/react/toggle-group"
import {
  TextAlignCenterIcon,
  TextAlignEndIcon,
  TextAlignStartIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import {
  ElasticSlider,
  type ElasticSliderProps,
} from "@/registry/components/elastic-slider"

type Align = "left" | "center" | "right"

type Preset = {
  name: string
  text: string
  size: number
  lineHeight: number
  spacing: number
  align: Align
}

const PRESETS: Preset[] = [
  {
    name: "Headline",
    text: "Good ideas\nstart messy.",
    size: 64,
    lineHeight: 1.1,
    spacing: 0,
    align: "center",
  },
  {
    name: "Pangram",
    text: "The five boxing wizards jump quickly.",
    size: 56,
    lineHeight: 1.1,
    spacing: 0,
    align: "center",
  },
  {
    name: "Numbers",
    text: "0123456789\n$4.99 at 10:45, +12%",
    size: 64,
    lineHeight: 1.2,
    spacing: 0.02,
    align: "center",
  },
  {
    name: "Note",
    text: "feedback on the header:\n– logo feels too heavy\n– nav needs more air\n– love the new icons!\n– ship it?",
    size: 28,
    lineHeight: 1.4,
    spacing: 0,
    align: "left",
  },
]

const ALIGN_OPTIONS = [
  { value: "left", label: "Align left", icon: TextAlignStartIcon },
  { value: "center", label: "Align center", icon: TextAlignCenterIcon },
  { value: "right", label: "Align right", icon: TextAlignEndIcon },
] as const

export function TypeTester({ labelledBy }: { labelledBy: string }) {
  const [preset, setPreset] = useState(PRESETS[0].name)
  const [text, setText] = useState(PRESETS[0].text)
  const [size, setSize] = useState(PRESETS[0].size)
  const [lineHeight, setLineHeight] = useState(PRESETS[0].lineHeight)
  const [spacing, setSpacing] = useState(PRESETS[0].spacing)
  const [align, setAlign] = useState<Align>(PRESETS[0].align)

  const applyPreset = (name: string) => {
    const next = PRESETS.find((item) => item.name === name)
    if (!next) {
      return
    }

    setPreset(next.name)
    setText(next.text)
    setSize(next.size)
    setLineHeight(next.lineHeight)
    setSpacing(next.spacing)
    setAlign(next.align)
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 p-4">
        <SegmentedGroup value={preset} onValueChange={applyPreset}>
          {PRESETS.map((item) => (
            <SegmentedItem key={item.name} value={item.name}>
              {item.name}
            </SegmentedItem>
          ))}
        </SegmentedGroup>

        <SegmentedGroup
          value={align}
          onValueChange={(value) => setAlign(value as Align)}
        >
          {ALIGN_OPTIONS.map(({ value, label, icon: Icon }) => (
            <SegmentedItem
              key={value}
              className="px-0"
              value={value}
              aria-label={label}
            >
              <Icon />
            </SegmentedItem>
          ))}
        </SegmentedGroup>
      </div>

      <div className="dot-grid bg-size-[10px_10px] bg-center p-px">
        <textarea
          className="block h-112 w-full resize-none content-center bg-transparent px-4 py-6 font-handwritten outline-none focus-visible:inset-ring-2 focus-visible:inset-ring-ring/50 sm:h-80"
          style={{
            fontSize: size,
            lineHeight,
            letterSpacing: `${spacing}em`,
            textAlign: align,
          }}
          value={text}
          onChange={(event) => setText(event.target.value)}
          spellCheck={false}
          aria-labelledby={labelledBy}
        />
      </div>

      <div className="grid gap-2 p-4 sm:grid-cols-3">
        <ControlSlider
          label="Size"
          min={16}
          max={128}
          step={1}
          value={size}
          onValueChange={setSize}
          formatValue={(value) => `${value}px`}
        />
        <ControlSlider
          label="Line height"
          min={0.8}
          max={2}
          step={0.05}
          value={lineHeight}
          onValueChange={setLineHeight}
          formatValue={(value) => value.toFixed(2)}
        />
        <ControlSlider
          label="Spacing"
          min={-0.1}
          max={0.2}
          step={0.01}
          value={spacing}
          onValueChange={setSpacing}
          formatValue={(value) => `${value.toFixed(2)}em`}
        />
      </div>

      <div className="h-px" />
    </>
  )
}

function ControlSlider(props: ElasticSliderProps) {
  return (
    <ElasticSlider
      className={cn(
        "[--elastic-slider-height:--spacing(8)]",
        "[--elastic-slider-bg:var(--color-zinc-50)] dark:[--elastic-slider-bg:var(--color-zinc-900)]",
        "[--elastic-slider-fill:var(--color-zinc-100)] dark:[--elastic-slider-fill:var(--muted)]",
        "[--elastic-slider-fill-active:var(--color-zinc-100)] dark:[--elastic-slider-fill-active:var(--muted)]"
      )}
      {...props}
    />
  )
}

function SegmentedGroup({
  value,
  onValueChange,
  children,
}: {
  value: string
  onValueChange: (value: string) => void
  children: React.ReactNode
}) {
  return (
    <ToggleGroup
      className="flex h-8 w-fit items-center rounded-lg bg-zinc-50 p-0.5 text-muted-foreground inset-ring-1 inset-ring-border/64 dark:bg-zinc-900"
      value={[value]}
      onValueChange={(next) => {
        if (next.length > 0) {
          onValueChange(next[0])
        }
      }}
    >
      {children}
    </ToggleGroup>
  )
}

function SegmentedItem({ className, ...props }: Toggle.Props) {
  return (
    <Toggle
      className={cn(
        "flex h-full min-w-7 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium whitespace-nowrap transition-[color,background-color] outline-none hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "data-pressed:bg-white data-pressed:text-foreground data-pressed:inset-ring-1 data-pressed:inset-ring-foreground/10 dark:data-pressed:bg-muted dark:data-pressed:inset-ring-foreground/6",
        "focus-visible:inset-ring-1 focus-visible:inset-ring-ring data-pressed:focus-visible:inset-ring-ring",
        className
      )}
      {...props}
    />
  )
}
