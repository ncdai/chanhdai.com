"use client"

import { Suspense } from "react"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"
import { Code as CodeInline } from "@/components/ui/typography"
import {
  Tabs,
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsTrigger,
} from "@/components/ds/ui/tabs"
import { Index } from "@/registry/__index__"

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

  const Preview = Index[name]?.component

  return (
    <div className={cn("not-prose my-[1.25em]", className)} {...props}>
      <Tabs defaultValue="preview">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
          <TabsIndicator />
        </TabsList>

        <TabsContent value="preview">
          <div
            data-slot="preview"
            className={cn(
              "relative border bg-background p-2 text-foreground",
              frameClassName
            )}
          >
            <div
              key={remountOnThemeChange ? resolvedTheme : undefined}
              data-slot="component-preview"
              className={cn(
                "flex min-h-72 items-center justify-center font-sans",
                previewClassName
              )}
            >
              <Suspense
                fallback={
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    Loading…
                  </div>
                }
              >
                {Preview ? (
                  <Preview />
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Component <CodeInline>{name}</CodeInline> not found in
                    registry.
                  </p>
                )}
              </Suspense>
            </div>
          </div>
        </TabsContent>

        <TabsContent
          value="code"
          className={cn(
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
