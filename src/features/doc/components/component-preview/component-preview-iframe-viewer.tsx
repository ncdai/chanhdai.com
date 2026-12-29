"use client"

import { useRef, useState } from "react"
import { play } from "@anaarsonist/ruido"
import { flushSync } from "react-dom"
import type { PanelImperativeHandle, PanelSize } from "react-resizable-panels"

import { cn } from "@/lib/utils"
import { useMediaQuery } from "@/hooks/use-media-query"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tabs, TabsContent } from "@/components/ds/ui/tabs"
import { DesktopIcon, SmartPhoneIcon } from "@/components/icons"

import { ComponentPreviewError } from "./component-preview-error"
import { ComponentPreviewLoading } from "./component-preview-loading"
import { ComponentPreviewToolbar } from "./component-preview-toolbar"
import { usePreviewTabs } from "./use-preview-tabs"

const MOBILE_WIDTH = "390px"
const FULL_WIDTH = "100%"

export function ComponentPreviewIframeViewer({
  name,
  code,
}: {
  name: string
  code: React.ReactNode
}) {
  const { view, revision, selectView, showPreview, refresh } = usePreviewTabs()
  const [preset, setPreset] = useState<string | null>(FULL_WIDTH)
  const panelRef = useRef<PanelImperativeHandle>(null)
  const resizable = useMediaQuery("(min-width: 64rem)")

  return (
    // The extra right margin on desktop is the gutter of the resize handle.
    <div
      data-slot="component-viewer"
      className="not-prose -mx-(--page-padding) my-[1.25em] px-4"
    >
      <Tabs value={view} onValueChange={selectView}>
        <ComponentPreviewToolbar name={name} onRefresh={refresh}>
          <ToggleGroup
            aria-label="Preview width"
            className="*:h-7 *:min-w-7 *:rounded-none *:px-0 max-lg:hidden"
            spacing={1}
            value={preset ? [preset] : []}
            onValueChange={([size = FULL_WIDTH]) => {
              play("select")
              // Pixel sizes only resolve once the panel is visible.
              flushSync(showPreview)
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
        </ComponentPreviewToolbar>

        {/* min-h-0 stops long code from stretching the ratio. */}
        <div className="aspect-3/4 min-h-0 [--resizable-handle-width:0] lg:aspect-16/10 lg:[--resizable-handle-width:--spacing(3)]">
          <TabsContent
            className="relative -mr-(--resizable-handle-width) h-full"
            value="preview"
            keepMounted
          >
            <div className="absolute inset-0 right-(--resizable-handle-width) bg-black/1 bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] bg-size-[10px_10px] bg-center [--pattern-foreground:var(--color-zinc-950)]/5 max-lg:hidden dark:bg-white/1 dark:[--pattern-foreground:var(--color-white)]/5" />

            <ResizablePanelGroup
              // Keep one browsing context across breakpoints and give it the whole width on mobile.
              className="has-data-[separator=active]:[&_iframe]:pointer-events-none max-lg:[&>[data-panel]:last-child]:hidden!"
              orientation="horizontal"
              disabled={!resizable}
            >
              <ResizablePanel
                panelRef={panelRef}
                className="relative bg-background after:pointer-events-none after:absolute after:inset-0 after:inset-ring-1 after:inset-ring-foreground/10"
                minSize={resizable ? "320px" : "0%"}
                defaultSize={FULL_WIDTH}
                onResize={(size) => setPreset(getPreset(size))}
              >
                <PreviewIframe key={revision} name={name} onRetry={refresh} />
              </ResizablePanel>

              <ResizableHandle
                aria-label="Resize preview"
                className={cn(
                  "w-(--resizable-handle-width) bg-transparent max-lg:hidden",
                  "after:top-1/2 after:left-1 after:h-12 after:w-1 after:translate-x-0 after:-translate-y-1/2 after:bg-foreground/10 after:transition-transform motion-reduce:after:transition-none",
                  "data-[separator=active]:after:scale-y-125 data-[separator=active]:after:bg-foreground/30 data-[separator=hover]:after:bg-foreground/20",
                  "focus-visible:ring-0 focus-visible:ring-offset-0",
                  "focus-visible:after:ring-1 focus-visible:after:ring-ring focus-visible:after:ring-offset-1 focus-visible:after:ring-offset-background"
                )}
                disableDoubleClick
              />

              <ResizablePanel defaultSize="0%" />
            </ResizablePanelGroup>
          </TabsContent>

          <TabsContent className="h-full" value="code">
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

function PreviewIframe({
  name,
  onRetry,
}: {
  name: string
  onRetry: () => void
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")

  function checkLoad(frame: HTMLIFrameElement | null) {
    if (!frame) return
    const doc = frame.contentDocument
    if (!doc) {
      setStatus("error")
    } else if (doc.URL !== "about:blank" && doc.readyState === "complete") {
      setStatus("ready")
    }
  }

  if (status === "error") {
    return (
      <div className="grid h-full place-items-center">
        <ComponentPreviewError retry={onRetry} />
      </div>
    )
  }

  return (
    <>
      {status === "loading" && (
        <div className="absolute inset-0 grid place-items-center">
          <ComponentPreviewLoading />
        </div>
      )}
      <iframe
        // A cached iframe can finish loading before hydration attaches onLoad.
        ref={status === "loading" ? checkLoad : undefined}
        inert={status === "loading"}
        onLoad={(event) => checkLoad(event.currentTarget)}
        className={cn(
          "relative size-full bg-background",
          status === "loading" && "opacity-0"
        )}
        src={`/preview/components/${name}`}
        title={`${name} preview`}
        loading="lazy"
      />
    </>
  )
}
