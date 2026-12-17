"use client"

import { memo, useRef, useState } from "react"
import { Toggle } from "@base-ui/react/toggle"
import { ToggleGroup } from "@base-ui/react/toggle-group"
import {
  TextAlignCenterIcon,
  TextAlignLeftIcon,
  TextAlignRightIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useMediaQuery } from "@/hooks/use-media-query"
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  ElasticSlider,
  type ElasticSliderProps,
} from "@/registry/components/elastic-slider"

type Align = "left" | "center" | "right"

type Language = "en" | "vi"

const LANGUAGES: { value: Language; label: string }[] = [
  { value: "en", label: "English" },
  { value: "vi", label: "Vietnamese" },
]

type Preset = {
  name: string
  text: Record<Language, string>
  size: number | { narrow: number; small: number; default: number }
  lineHeight: number
  spacing: number
  align: Align
}

const PRESETS: Preset[] = [
  {
    name: "Headline",
    text: {
      en: "Good ideas\nstart messy.",
      vi: "Nét chữ\nnết người.",
    },
    size: { narrow: 40, small: 48, default: 64 },
    lineHeight: 1.1,
    spacing: 0,
    align: "center",
  },
  {
    name: "Sentence",
    text: {
      en: "The five boxing wizards jump quickly.",
      vi: "Đi một ngày đàng,\nhọc một sàng khôn.",
    },
    size: 56,
    lineHeight: 1.1,
    spacing: 0,
    align: "center",
  },
  {
    name: "Numbers",
    text: {
      en: "0123456789\n$4.99 at 10:45, +12%",
      vi: "0123456789\n49.000đ lúc 10:45, +12%",
    },
    size: 64,
    lineHeight: 1.2,
    spacing: 0.02,
    align: "center",
  },
  {
    name: "Note",
    text: {
      en: "feedback on the header:\n– logo feels too heavy\n– nav needs more air\n– love the new icons!\n– ship it?",
      vi: "đi chợ chiều nay:\n– rau muống, đậu hũ\n– một ký thịt ba chỉ\n– nước mắm, trứng gà\n– cà phê sữa đá!",
    },
    size: 28,
    lineHeight: 1.4,
    spacing: 0,
    align: "left",
  },
]

type Color = {
  name: string
  paper: string
  ink: string
}

const COLORS: Color[] = [
  { name: "Carbon", paper: "#2b2fe0", ink: "#ffdf3d" },
  { name: "Canary", paper: "#ffdf3d", ink: "#2b2fe0" },
  { name: "Paper", paper: "#ffffff", ink: "#2b2fe0" },
  { name: "Night", paper: "#111111", ink: "#ffffff" },
  { name: "Blush", paper: "#ffc9dc", ink: "#2b2fe0" },
  { name: "Evergreen", paper: "#0b5d3b", ink: "#ffc9dc" },
  { name: "Cream", paper: "#f5ead2", ink: "#5c2e12" },
  { name: "Cocoa", paper: "#3b2416", ink: "#f5ead2" },
  { name: "Mint", paper: "#cfebd6", ink: "#0b5d3b" },
  { name: "Scarlet", paper: "#a80f18", ink: "#ffdf3d" },
  { name: "Airmail", paper: "#cfe4f7", ink: "#2b2fe0" },
  { name: "Plum", paper: "#4a1d54", ink: "#ffc9dc" },
]

const ALIGN_OPTIONS = [
  { value: "left", label: "Align left", icon: TextAlignLeftIcon },
  { value: "center", label: "Align center", icon: TextAlignCenterIcon },
  { value: "right", label: "Align right", icon: TextAlignRightIcon },
] as const

function usePresetSize(size: Preset["size"]) {
  const isNarrow = useMediaQuery("(width < 370px)")
  const isSmall = useMediaQuery("(width < 480px)")

  if (typeof size === "number") return size
  if (isNarrow) return size.narrow
  return isSmall ? size.small : size.default
}

export function TypeTester({ labelledBy }: { labelledBy: string }) {
  // Vietnamese first, so visitors notice the font covers it.
  const [language, setLanguage] = useState<Language>("vi")
  const [preset, setPreset] = useState(PRESETS[0])
  const [align, setAlign] = useState(preset.align)
  const [color, setColor] = useState<Color | null>(null)

  const presetSize = usePresetSize(preset.size)

  const applyPreset = (name: string) => {
    const next = PRESETS.find((item) => item.name === name)
    if (!next) {
      return
    }

    setPreset(next)
    setAlign(next.align)
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 p-4">
        <SegmentedGroup
          label="Language"
          value={language}
          onValueChange={(value) => setLanguage(value as Language)}
        >
          {LANGUAGES.map((item) => (
            <SegmentedItem key={item.value} value={item.value}>
              {item.label}
            </SegmentedItem>
          ))}
        </SegmentedGroup>

        <SegmentedGroup
          label="Preset"
          value={preset.name}
          onValueChange={applyPreset}
        >
          {PRESETS.map((item) => (
            <SegmentedItem key={item.name} value={item.name}>
              {item.name}
            </SegmentedItem>
          ))}
        </SegmentedGroup>

        <SegmentedGroup
          label="Text alignment"
          value={align}
          onValueChange={(value) => setAlign(value as Align)}
        >
          {ALIGN_OPTIONS.map(({ value, label, icon }) => (
            <SegmentedItem
              key={value}
              className="px-0"
              value={value}
              aria-label={label}
            >
              <HugeiconsIcon icon={icon} strokeWidth={1.75} />
            </SegmentedItem>
          ))}
        </SegmentedGroup>

        <ColorPicker value={color} onValueChange={setColor} />
      </div>

      <TypePreview
        key={preset.name}
        labelledBy={labelledBy}
        preset={preset}
        presetSize={presetSize}
        language={language}
        align={align}
        color={color}
      />
    </>
  )
}

function TypePreview({
  labelledBy,
  preset,
  presetSize,
  language,
  align,
  color,
}: {
  labelledBy: string
  preset: Preset
  presetSize: number
  language: Language
  align: Align
  color: Color | null
}) {
  const [customSize, setCustomSize] = useState<number | null>(null)
  const [lineHeight, setLineHeight] = useState(preset.lineHeight)
  const [spacing, setSpacing] = useState(preset.spacing)
  const size = customSize ?? presetSize

  return (
    <>
      <div className="px-4">
        {/* A language change resets the sample but keeps the slider values. */}
        <textarea
          key={language}
          className="block h-112 w-full resize-none content-center rounded-lg border border-foreground/10 bg-transparent px-4 py-6 font-handwritten ring-offset-2 ring-offset-background outline-none focus-visible:ring-2 focus-visible:ring-foreground sm:h-80"
          style={{
            fontSize: size,
            lineHeight,
            letterSpacing: `${spacing}em`,
            textAlign: align,
            backgroundColor: color?.paper,
            color: color?.ink,
          }}
          defaultValue={preset.text[language]}
          lang={language}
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
          onValueChange={setCustomSize}
          formatValue={formatSize}
        />
        <ControlSlider
          label="Line height"
          min={0.8}
          max={2}
          step={0.05}
          value={lineHeight}
          onValueChange={setLineHeight}
        />
        <ControlSlider
          label="Spacing"
          min={-0.1}
          max={0.2}
          step={0.01}
          value={spacing}
          onValueChange={setSpacing}
          formatValue={formatSpacing}
        />
      </div>

      <div className="h-px" />
    </>
  )
}

function ColorPicker({
  value,
  onValueChange,
}: {
  value: Color | null
  onValueChange: (value: Color | null) => void
}) {
  const commandRef = useRef<HTMLDivElement>(null)

  return (
    <Popover modal>
      <Tooltip>
        <TooltipTrigger
          render={
            <PopoverTrigger
              className="rounded-lg ring-offset-1 ring-offset-background outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              aria-label="Color"
            >
              <ColorSwatch className="size-8 rounded-lg" color={value} />
            </PopoverTrigger>
          }
        />
        <TooltipContent>{value?.name ?? "Default"}</TooltipContent>
      </Tooltip>

      <PopoverContent
        className="rounded-2xl bg-surface p-0"
        align="start"
        alignOffset={-8}
        initialFocus={commandRef}
        finalFocus={(closeType) => closeType === "keyboard"}
      >
        <Command
          ref={commandRef}
          tabIndex={-1}
          className={cn(
            "p-1 outline-none",
            "**:[[cmdk-group]]:px-1",
            "**:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-muted-foreground",
            "[&_[cmdk-item]_svg]:size-5 **:[[cmdk-item]]:p-2"
          )}
        >
          <div className="rounded-xl bg-background ring-1 ring-border">
            <CommandList className="scroll-fade scroll-py-(--scroll-fade-size) scroll-fade-10">
              <CommandGroup heading={`Colors (${COLORS.length})`}>
                <CommandItem onSelect={() => onValueChange(null)}>
                  <ColorSwatch className="size-4 rounded-full" color={null} />
                  Default
                  {!value && <CheckIcon className="ml-auto" />}
                </CommandItem>
                {COLORS.map((item) => (
                  <CommandItem
                    key={item.name}
                    onSelect={() => onValueChange(item)}
                  >
                    <ColorSwatch className="size-4 rounded-full" color={item} />
                    {item.name}
                    {value?.name === item.name && (
                      <CheckIcon className="ml-auto" />
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </div>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

function ColorSwatch({
  color,
  className,
}: {
  color: Color | null
  className?: string
}) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center bg-background text-foreground inset-ring-1 inset-ring-foreground/15",
        className
      )}
      style={{ backgroundColor: color?.paper, color: color?.ink }}
      aria-hidden
    >
      <span className="size-[37.5%] rounded-full bg-current" />
    </span>
  )
}

function formatSize(value: number) {
  return `${value}px`
}

function formatSpacing(value: number) {
  return `${value.toFixed(2)}em`
}

const ControlSlider = memo(function ControlSlider(props: ElasticSliderProps) {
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
})

function SegmentedGroup({
  label,
  value,
  onValueChange,
  children,
}: {
  label: string
  value: string
  onValueChange: (value: string) => void
  children: React.ReactNode
}) {
  return (
    <ToggleGroup
      aria-label={label}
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
