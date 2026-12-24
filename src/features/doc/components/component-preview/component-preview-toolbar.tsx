import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"
import { Button, buttonVariants } from "@/components/ds/ui/button"
import { TabsIndicator, TabsList, TabsTrigger } from "@/components/ds/ui/tabs"
import { FullScreenIcon, RefreshIcon } from "@/components/icons"

const toolbarButton = {
  variant: "ghost",
  size: "icon-xs",
  className: "size-7 border-none dark:hover:bg-muted pointer-coarse:size-10",
} as const

export function ComponentPreviewToolbar({
  name,
  onRefresh,
  className,
  children,
}: {
  name: string
  onRefresh: () => void
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div
      data-slot="component-preview-toolbar"
      className={cn(
        "flex flex-wrap items-center justify-between gap-2",
        className
      )}
    >
      <TabsList
        aria-label={name.replaceAll("-", " ")}
        className="pointer-coarse:*:data-[slot=tabs-trigger]:h-10"
      >
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
        <TabsIndicator className="motion-reduce:transition-none motion-reduce:duration-0" />
      </TabsList>

      <div className="flex items-center gap-1 border p-1">
        {children && (
          <>
            {children}
            <ToolbarSeparator className="max-lg:hidden" />
          </>
        )}

        <a
          className={cn(buttonVariants(toolbarButton))}
          href={`/preview/components/${name}`}
          target="_blank"
          rel="noopener"
          aria-label="Open preview in new tab"
        >
          <FullScreenIcon className="size-4" />
        </a>

        <ToolbarSeparator />

        <Button
          {...toolbarButton}
          aria-label="Refresh preview"
          onClick={onRefresh}
        >
          <RefreshIcon className="size-4" />
        </Button>
      </div>
    </div>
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
