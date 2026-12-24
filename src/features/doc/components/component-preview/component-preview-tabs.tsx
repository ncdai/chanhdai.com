"use client"

import { Suspense, useState } from "react"
import { catchError } from "next/error"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"
import { Tabs, TabsContent } from "@/components/ds/ui/tabs"
import { Index } from "@/registry/__index__"

import { ComponentPreviewError } from "./component-preview-error"
import { ComponentPreviewLoading } from "./component-preview-loading"
import { ComponentPreviewToolbar } from "./component-preview-toolbar"

// Reset just the client demo, leaving the document and its other demos intact.
const ComponentPreviewBoundary = catchError((_, { reset }) => (
  <ComponentPreviewError retry={reset} />
))

export type ComponentPreviewTabsProps = React.ComponentProps<"div"> & {
  name: string
  frameClassName?: string
  previewClassName?: string
  remountOnThemeChange?: boolean
}

export function ComponentPreviewTabs({
  className,
  frameClassName,
  previewClassName,
  name,
  remountOnThemeChange = false,
  code,
  ...props
}: ComponentPreviewTabsProps & {
  code: React.ReactNode
}) {
  const { resolvedTheme } = useTheme()
  const [view, setView] = useState("preview")
  const [revision, setRevision] = useState(0)
  const Preview = Index[name]?.component

  return (
    <div
      data-slot="component-viewer"
      className={cn("not-prose my-[1.25em]", className)}
      {...props}
    >
      <Tabs value={view} onValueChange={setView}>
        <ComponentPreviewToolbar
          name={name}
          onRefresh={() => {
            setView("preview")
            setRevision((value) => value + 1)
          }}
        />

        <TabsContent
          value="preview"
          className="focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div
            data-slot="preview"
            className={cn(
              "relative border bg-background p-2 text-foreground",
              frameClassName
            )}
          >
            <div
              data-slot="component-preview"
              className={cn(
                "flex min-h-72 items-center justify-center font-sans",
                previewClassName
              )}
            >
              <ComponentPreviewBoundary key={revision}>
                <Suspense fallback={<ComponentPreviewLoading />}>
                  <Preview
                    key={remountOnThemeChange ? resolvedTheme : undefined}
                  />
                </Suspense>
              </ComponentPreviewBoundary>
            </div>
          </div>
        </TabsContent>

        <TabsContent
          value="code"
          className={cn(
            "focus-visible:ring-2 focus-visible:ring-ring",
            "[&_pre:focus-visible]:inset-ring-2 [&_pre:focus-visible]:inset-ring-ring",
            "**:data-rehype-pretty-code-figure:m-0",
            "**:data-[slot=copy-button]:opacity-100"
          )}
        >
          {code}
        </TabsContent>
      </Tabs>
    </div>
  )
}
