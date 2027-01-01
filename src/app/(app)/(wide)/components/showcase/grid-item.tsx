import type { Route } from "next"

import { cn } from "@/lib/utils"
import {
  ComponentItem,
  ComponentItemTitle,
} from "@/app/(app)/(pages)/components/component-item"

export type GridItemProps = React.ComponentProps<"div"> & {
  name: string
  slug: string
  contentClassName?: string
}

export function GridItem({
  name,
  slug,
  className,
  contentClassName,
  children,
  ...props
}: GridItemProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col border border-line bg-background transition-[border-color] hover:border-border",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "flex flex-1 items-center justify-center px-4 py-8",
          contentClassName
        )}
      >
        {children}
      </div>

      <ComponentItem
        className="h-10 shrink-0 border-t border-dashed border-line px-4 py-0 text-sm text-muted-foreground transition-[background-color,color] hover:text-foreground"
        href={`/components/${slug}` as Route}
      >
        <ComponentItemTitle>{name}</ComponentItemTitle>
      </ComponentItem>
    </div>
  )
}
