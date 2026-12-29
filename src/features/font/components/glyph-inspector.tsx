"use client"

import { memo, useState } from "react"
import { play } from "@anaarsonist/ruido"
import { Toggle } from "@base-ui/react/toggle"
import { ToggleGroup } from "@base-ui/react/toggle-group"

import { cn } from "@/lib/utils"

import { FONT_CHARACTERS, FONT_METRICS, FONT_UNITS_PER_EM } from "../data"

const ASCENDER = FONT_METRICS[0].value

function toCodePoint(char: string) {
  const hex = char.codePointAt(0)!.toString(16).toUpperCase()
  return `U+${hex.padStart(4, "0")}`
}

export function GlyphInspector({ labelledBy }: { labelledBy: string }) {
  const [char, setChar] = useState("A")
  const [hoveredChar, setHoveredChar] = useState<string | null>(null)

  return (
    <>
      <div className="sticky top-(--header-height) z-10 bg-background">
        <GlyphCanvas char={hoveredChar ?? char} />
        <div className="screen-line-bottom h-0.5" />
      </div>

      <GlyphGrid
        labelledBy={labelledBy}
        value={char}
        onValueChange={setChar}
        onPreview={setHoveredChar}
      />
    </>
  )
}

// Hover changes only the preview, so keep the grid out of those renders.
const GlyphGrid = memo(function GlyphGrid({
  labelledBy,
  value,
  onValueChange,
  onPreview,
}: {
  labelledBy: string
  value: string
  onValueChange: (char: string) => void
  onPreview: (char: string | null) => void
}) {
  return (
    <ToggleGroup
      className={cn(
        "grid grid-cols-8 sm:grid-cols-13",
        "*:flex *:aspect-square *:cursor-crosshair *:items-center *:justify-center *:border-r *:border-b *:border-line *:font-handwritten *:text-2xl/none *:outline-none",
        "max-sm:*:nth-[8n]:border-r-0 sm:*:nth-[13n]:border-r-0",
        "*:transition-[background-color] *:ease-out *:hover:bg-accent-muted",
        "*:focus-visible:inset-ring-2 *:focus-visible:inset-ring-ring/50",
        "*:data-pressed:bg-foreground *:data-pressed:text-background"
      )}
      value={[value]}
      onValueChange={([next]) => {
        onPreview(null)
        if (next) {
          play("select")
          onValueChange(next)
        }
      }}
      onPointerLeave={() => onPreview(null)}
      aria-labelledby={labelledBy}
    >
      {FONT_CHARACTERS.map((char) => (
        <Toggle
          key={char}
          value={char}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") onPreview(char)
          }}
        >
          {char}
        </Toggle>
      ))}
    </ToggleGroup>
  )
})

function GlyphCanvas({ char }: { char: string }) {
  return (
    <>
      <div className="h-4" />
      <div className="screen-line-bottom h-px" />

      <p className="px-4 pt-3 font-mono text-xs/none text-muted-foreground tabular-nums">
        {toCodePoint(char)}
      </p>

      <div className="relative mt-6 mb-4 h-[1.2em] text-[7rem] sm:mt-8 sm:text-[12rem]">
        {FONT_METRICS.map((metric) => (
          <div
            key={metric.name}
            className={cn(
              "absolute inset-x-0 h-px border-b border-line",
              metric.value === 0 ? "border-solid" : "border-dashed"
            )}
            style={{
              top: `${(ASCENDER - metric.value) / FONT_UNITS_PER_EM}em`,
            }}
            aria-hidden
          >
            <span className="absolute bottom-1.5 left-4 font-mono text-xs/none text-muted-foreground uppercase">
              {metric.name}
            </span>
            <span className="absolute right-4 bottom-1.5 font-mono text-xs/none text-muted-foreground tabular-nums">
              {metric.value}
            </span>
          </div>
        ))}

        <p
          className="absolute inset-0 text-center font-handwritten leading-[1.2]"
          aria-hidden
        >
          {char}
        </p>
      </div>
    </>
  )
}
