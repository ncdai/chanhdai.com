"use client"

import { useRef, useState } from "react"
import { flushSync } from "react-dom"
import type { PanelImperativeHandle, PanelSize } from "react-resizable-panels"

import { cn } from "@/lib/utils"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Button } from "@/components/ds/ui/button"
import {
  Tabs,
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsTrigger,
} from "@/components/ds/ui/tabs"
import {
  DesktopIcon,
  FullScreenIcon,
  RefreshIcon,
  SmartPhoneIcon,
} from "@/components/icons"

const MOBILE_WIDTH = "390px"
const FULL_WIDTH = "100%"

/** Slimmed-down fork of the block viewer, for a single demo in a doc. */
export function ComponentViewer({
  name,
  code,
}: {
  name: string
  code: React.ReactNode
}) {
  const [view, setView] = useState("preview")
  const [preset, setPreset] = useState<string | null>(FULL_WIDTH)
  const [iframeKey, setIframeKey] = useState(0)
  const panelRef = useRef<PanelImperativeHandle>(null)

  return (
    // The extra right margin on desktop is the gutter of the resize handle.
    <div
      data-slot="component-viewer"
      className="not-prose my-[1.25em] lg:-mr-2"
    >
      <Tabs value={view} onValueChange={setView}>
        <div className="flex items-center justify-between lg:pr-2">
          <TabsList>
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsIndicator />
          </TabsList>

          <div className="flex items-center gap-1 border p-1">
            <ToggleGroup
              className="*:h-7 *:min-w-7 *:rounded-none *:px-0 max-lg:hidden"
              spacing={1}
              value={preset ? [preset] : []}
              // Pressing the active size again clears it, so go back to full width.
              onValueChange={([size = FULL_WIDTH]) => {
                // Pixel sizes only resolve once the panel is visible.
                flushSync(() => setView("preview"))
                panelRef.current?.resize(size)
              }}
            >
              <ToggleGroupItem aria-label="Mobile" value={MOBILE_WIDTH}>
                <SmartPhoneIcon />
              </ToggleGroupItem>

              <ToggleGroupItem aria-label="Full width" value={FULL_WIDTH}>
                <DesktopIcon />
              </ToggleGroupItem>
            </ToggleGroup>

            <ToolbarSeparator className="max-lg:hidden" />

            <ToolbarButton
              nativeButton={false}
              render={
                <a
                  href={`/preview/components/${name}`}
                  target="_blank"
                  rel="noopener"
                  aria-label="Open in New Tab"
                >
                  <FullScreenIcon className="size-4" />
                </a>
              }
            />

            <ToolbarSeparator />

            <ToolbarButton
              aria-label="Refresh Preview"
              onClick={() => {
                setView("preview")
                setIframeKey((key) => key + 1)
              }}
            >
              <RefreshIcon className="size-4" />
            </ToolbarButton>
          </div>
        </div>

        {/* The desktop ratio is too short for most demos at phone width.
            min-h-0 stops long code from stretching the ratio. */}
        <div className="aspect-3/4 min-h-0 lg:aspect-16/10">
          <TabsContent className="relative h-full" value="preview" keepMounted>
            <div className="relative h-full after:pointer-events-none after:absolute after:inset-0 after:inset-ring-1 after:inset-ring-foreground/10 lg:hidden">
              <ComponentViewerIframe key={iframeKey} name={name} />
            </div>

            {/* The panel group sets its own inline display, so a wrapper hides it. */}
            <div className="relative h-full max-lg:hidden">
              <div className="absolute inset-0 right-2 bg-black/0.75 bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] bg-size-[10px_10px] bg-center [--pattern-foreground:var(--color-zinc-950)]/5 dark:bg-white/0.75 dark:[--pattern-foreground:var(--color-white)]/5" />

              <ResizablePanelGroup
                // The iframe would swallow the pointer while dragging over it.
                className="has-data-[separator=active]:[&_iframe]:pointer-events-none"
                orientation="horizontal"
              >
                <ResizablePanel
                  panelRef={panelRef}
                  className="relative after:pointer-events-none after:absolute after:inset-0 after:inset-ring-1 after:inset-ring-foreground/10"
                  minSize="320px"
                  defaultSize={FULL_WIDTH}
                  onResize={(size) => setPreset(getPreset(size))}
                >
                  <ComponentViewerIframe key={iframeKey} name={name} />
                </ResizablePanel>

                <ResizableHandle
                  className={cn(
                    "w-2 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0",
                    "after:top-1/2 after:left-1 after:h-12 after:w-1 after:translate-x-0 after:-translate-y-1/2 after:bg-foreground/10 after:transition-all",
                    "data-[separator=active]:after:scale-y-125 data-[separator=active]:after:bg-foreground/30 data-[separator=hover]:after:bg-foreground/20"
                  )}
                  disableDoubleClick
                />

                <ResizablePanel defaultSize="0%" />
              </ResizablePanelGroup>
            </div>
          </TabsContent>

          <TabsContent className="h-full lg:pr-2" value="code">
            {code}
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}

function getPreset({ asPercentage, inPixels }: PanelSize) {
  if (Math.round(asPercentage) === 100) return FULL_WIDTH
  if (Math.round(inPixels) === parseInt(MOBILE_WIDTH)) return MOBILE_WIDTH
  return null
}

function ToolbarButton(props: React.ComponentProps<typeof Button>) {
  return (
    <Button
      className="size-7 border-none dark:hover:bg-muted"
      variant="ghost"
      size="icon-xs"
      {...props}
    />
  )
}

function ToolbarSeparator({ className }: { className?: string }) {
  return (
    <Separator
      className={cn("data-vertical:h-4 data-vertical:self-center", className)}
      orientation="vertical"
    />
  )
}

function ComponentViewerIframe({ name }: { name: string }) {
  return (
    <iframe
      className="size-full bg-background"
      src={`/preview/components/${name}`}
      title={`${name} preview`}
      // Also keeps the iframe hidden at the current breakpoint from loading.
      loading="lazy"
    />
  )
}
