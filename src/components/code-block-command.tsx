"use client"

import { useMemo } from "react"
import { play } from "@anaarsonist/ruido"

import type { NpmCommands } from "@/types/unist"
import type { PackageManager } from "@/hooks/use-package-manager"
import { usePackageManager } from "@/hooks/use-package-manager"
import {
  Tabs,
  TabsContent,
  TabsIndicator,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { IconSwap, IconSwapItem } from "@/registry/components/icon-swap"

import { CopyButton } from "./copy-button"
import { getIconForPackageManager } from "./icons"

export function CodeBlockCommand({
  __pnpm__,
  __yarn__,
  __npm__,
  __bun__,
}: NpmCommands) {
  const [packageManager, setPackageManager] = usePackageManager()

  const tabs = useMemo(() => {
    return {
      pnpm: __pnpm__,
      yarn: __yarn__,
      npm: __npm__,
      bun: __bun__,
    }
  }, [__pnpm__, __yarn__, __npm__, __bun__])

  return (
    <div data-slot="code-block-command" className="relative">
      <Tabs
        className="gap-0"
        value={packageManager}
        onValueChange={(value) => {
          play("select")
          setPackageManager(value as PackageManager)
        }}
      >
        <div className="border-b px-4">
          <TabsList className="h-9 rounded-none bg-transparent p-0 inset-ring-0 dark:bg-transparent [&_svg]:size-4 [&_svg]:text-muted-foreground">
            <IconSwap>
              <IconSwapItem className="mr-2" key={packageManager}>
                {getIconForPackageManager(packageManager)}
              </IconSwapItem>
            </IconSwap>

            {Object.entries(tabs).map(([key]) => {
              return (
                <TabsTrigger
                  key={key}
                  className="h-7 rounded-none p-0 px-2 font-mono"
                  value={key}
                >
                  {key}
                </TabsTrigger>
              )
            })}

            <TabsIndicator className="h-0.5 translate-y-px rounded-none bg-foreground ring-0 dark:bg-foreground" />
          </TabsList>
        </div>

        {Object.entries(tabs).map(([key, value]) => {
          return (
            <TabsContent key={key} value={key}>
              <div className="bg-code">
                <pre className="overflow-x-auto overscroll-x-contain leading-5">
                  <code
                    data-slot="code-block"
                    data-language="bash"
                    data-line=""
                    className="font-mono text-sm/none text-muted-foreground"
                  >
                    {value}
                  </code>
                </pre>
              </div>
            </TabsContent>
          )
        })}
      </Tabs>

      <CopyButton
        className="absolute top-1 right-1 z-10 size-7 rounded-none border-none text-muted-foreground [&_svg:not([class*='size-'])]:size-4"
        variant="ghost"
        size="icon-xs"
        text={tabs[packageManager] || ""}
        event="copy_npm_command"
      />
    </div>
  )
}
