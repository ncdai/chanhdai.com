import type { Route } from "next"

import { cn } from "@/lib/utils"
import {
  ComponentItem,
  ComponentItemDot,
  ComponentItemTitle,
} from "@/app/(app)/(pages)/components/component-item"
import {
  COMPONENTS_CATEGORY,
  getDocBySlug,
} from "@/features/doc/data/documents"

export type GridItemProps = React.ComponentProps<"div"> & {
  slug: string
  contentClassName?: string
}

export function GridItem({
  slug,
  className,
  contentClassName,
  children,
  ...props
}: GridItemProps) {
  const doc = getDocBySlug(slug, COMPONENTS_CATEGORY)

  if (!doc) {
    throw new Error(`No component doc found for showcase slug "${slug}"`)
  }

  const { title, new: isNew, updated: isUpdated } = doc.metadata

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
        <ComponentItemTitle>{title}</ComponentItemTitle>
        {(isNew || isUpdated) && (
          <ComponentItemDot type={isNew ? "new" : "updated"} />
        )}
      </ComponentItem>
    </div>
  )
}
