"use client"

import { TextAlignLeftIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type { TOCItemType } from "fumadocs-core/toc"

import { trackEvent } from "@/lib/events"
import { cn } from "@/lib/utils"
import {
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Collapsible,
  CollapsibleChevronDownIcon,
} from "@/components/collapsible-animated"

export function TOCInline({
  items,
  className,
  children,
  onOpenChange,
  ...props
}: React.ComponentProps<typeof Collapsible> & {
  items: TOCItemType[]
}) {
  if (!items.length) {
    return null
  }

  return (
    <Collapsible
      className={cn(
        "not-prose group/inline-toc rounded-xl bg-surface font-sans inset-ring-1 inset-ring-border/64",
        className
      )}
      onOpenChange={(open, eventDetails) => {
        trackEvent({ name: "toc_inline_toggle", properties: { open } })
        onOpenChange?.(open, eventDetails)
      }}
      {...props}
    >
      <CollapsibleTrigger className="inline-flex w-full items-center gap-2 rounded-xl py-2.5 pr-2 pl-4 text-sm font-medium outline-none group-data-open/inline-toc:rounded-b-none focus-visible:inset-ring-2 focus-visible:inset-ring-ring/50 [&_svg]:size-4">
        <HugeiconsIcon icon={TextAlignLeftIcon} strokeWidth={1.75} />
        {children ?? "On this page"}
        <div className="ml-auto shrink-0 text-muted-foreground">
          <CollapsibleChevronDownIcon duration={0.15} strokeWidth={1.75} />
        </div>
      </CollapsibleTrigger>

      <CollapsibleContent>
        <ul className="flex flex-col px-4 pb-2">
          {items.map((item) => (
            <li key={item.url} className="flex py-1">
              <a
                href={item.url}
                data-depth={item.depth}
                className="text-sm text-muted-foreground transition-colors hover:text-accent-foreground data-[depth=3]:pl-4 data-[depth=4]:pl-8"
                onClick={handleItemClick}
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
}

function handleItemClick(e: React.MouseEvent<HTMLAnchorElement>) {
  const url = e.currentTarget.getAttribute("href") ?? ""
  const title = e.currentTarget.textContent ?? ""
  const depth = Number(e.currentTarget.getAttribute("data-depth"))
  trackEvent({
    name: "toc_inline_item_click",
    properties: { url, title, depth },
  })
}
