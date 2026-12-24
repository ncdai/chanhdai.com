import type { NpmCommands } from "@/types/unist"
import type { Event } from "@/lib/events"
import { cn } from "@/lib/utils"
import { MiddleTruncation } from "@/registry/components/middle-truncation"

import { CodeBlockCommand } from "./code-block-command"
import { CopyButton } from "./copy-button"
import { getIconForLanguageExtension } from "./icons"

export function CodeBlockCaption({
  children,
  ...props
}: React.ComponentProps<"figcaption">) {
  const iconExtension =
    "data-language" in props && typeof props["data-language"] === "string"
      ? getIconForLanguageExtension(props["data-language"])
      : null

  const hasCodeTitle =
    "data-rehype-pretty-code-title" in props && typeof children === "string"

  return (
    <figcaption {...props}>
      {iconExtension}
      {hasCodeTitle ? (
        <MiddleTruncation className="min-w-0 flex-1" ellipsis="…">
          {children}
        </MiddleTruncation>
      ) : (
        children
      )}
    </figcaption>
  )
}

export function CodeBlockFrame({
  className,
  code,
  hasTitle = false,
  copyLabel = "Copy",
  copyEvent = "copy_code_block",
  children,
}: {
  className?: string
  code?: string
  hasTitle?: boolean
  copyLabel?: string
  copyEvent?: Event["name"]
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "group/pre bg-code",
        code && !hasTitle && "[--code-padding-right:6rem]",
        className
      )}
    >
      {children}

      {code && (
        <>
          <CopyButton
            data-slot="copy-button"
            aria-label={copyLabel}
            className={cn(
              "absolute top-1 right-1 z-10 size-7 rounded-none border-none text-muted-foreground [&_svg:not([class*='size-'])]:size-4",
              !hasTitle && "opacity-0 group-hover/pre:opacity-100"
            )}
            variant="ghost"
            size="icon-xs"
            text={code}
            event={copyEvent}
          />

          {!hasTitle && (
            <div
              aria-hidden
              data-fade-overlay
              className="opacity-0 transition-opacity group-hover/pre:opacity-100"
              style={
                {
                  "--fade-color": "var(--code)",
                } as React.CSSProperties
              }
            />
          )}
        </>
      )}
    </div>
  )
}

export const mdxCodeBlockComponents = {
  figure({ className, ...props }: React.ComponentProps<"figure">) {
    const hasPrettyCode = "data-rehype-pretty-code-figure" in props

    return (
      <figure
        className={cn(hasPrettyCode && "not-prose", className)}
        {...props}
      />
    )
  },
  figcaption: CodeBlockCaption,
  pre({
    __withMeta__,
    __rawString__,

    __pnpm__,
    __yarn__,
    __npm__,
    __bun__,

    ...props
  }: React.ComponentProps<"pre"> & {
    __withMeta__?: boolean
    __rawString__?: string
  } & NpmCommands) {
    const isNpmCommand = __pnpm__ && __yarn__ && __npm__ && __bun__

    if (isNpmCommand) {
      return (
        <CodeBlockCommand
          __pnpm__={__pnpm__}
          __yarn__={__yarn__}
          __npm__={__npm__}
          __bun__={__bun__}
        />
      )
    }

    return (
      <CodeBlockFrame code={__rawString__} hasTitle={__withMeta__}>
        <pre {...props} />
      </CodeBlockFrame>
    )
  },
}
