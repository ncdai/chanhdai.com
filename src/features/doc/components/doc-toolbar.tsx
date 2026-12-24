import type { Route } from "next"
import Link from "next/link"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ds/ui/button"
import { Kbd } from "@/components/ds/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ds/ui/tooltip"
import type { Doc } from "@/features/doc/types/document"

import { DocKeyboardShortcuts } from "./doc-keyboard-shortcuts"

const sections = {
  blog: { label: "Blog", itemLabel: "post", strokeWidth: 1.75 },
  components: { label: "Components", itemLabel: "component", strokeWidth: 2 },
}

export function DocToolbar({
  section,
  previous,
  next,
  children,
}: {
  section: keyof typeof sections
  previous: Pick<Doc, "slug"> | null
  next: Pick<Doc, "slug"> | null
  children: React.ReactNode
}) {
  const { label, itemLabel, strokeWidth } = sections[section]
  const previousHref = previous
    ? (`/${section}/${previous.slug}` as Route)
    : null
  const nextHref = next ? (`/${section}/${next.slug}` as Route) : null

  return (
    <div className="flex items-center justify-between p-2 pl-4">
      <DocKeyboardShortcuts previous={previousHref} next={nextHref} />

      <Button
        className="h-7 gap-2 border-none px-0 tracking-wider text-muted-foreground hover:text-foreground hover:no-underline"
        variant="link"
        size="sm"
        nativeButton={false}
        render={
          <Link href={`/${section}`}>
            <ArrowLeftIcon strokeWidth={strokeWidth} />
            {label}
          </Link>
        }
      />

      <div className="flex items-center gap-2">
        {children}

        {previousHref && (
          <DocNavigationButton
            href={previousHref}
            direction="previous"
            itemLabel={itemLabel}
          />
        )}

        {nextHref && (
          <DocNavigationButton
            href={nextHref}
            direction="next"
            itemLabel={itemLabel}
          />
        )}
      </div>
    </div>
  )
}

function DocNavigationButton({
  href,
  direction,
  itemLabel,
}: {
  href: Route
  direction: "previous" | "next"
  itemLabel: string
}) {
  const Icon = direction === "previous" ? ArrowLeftIcon : ArrowRightIcon
  const label = `${direction === "previous" ? "Previous" : "Next"} ${itemLabel}`

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            className="size-7 border-none"
            variant="secondary"
            size="icon-sm"
            nativeButton={false}
            render={
              <Link href={href} aria-label={label}>
                <Icon strokeWidth={1.75} />
              </Link>
            }
          />
        }
      />
      <TooltipContent className="pr-2 pl-3">
        <div className="flex items-center gap-3">
          {label}
          <Kbd>
            <Icon />
          </Kbd>
        </div>
      </TooltipContent>
    </Tooltip>
  )
}
