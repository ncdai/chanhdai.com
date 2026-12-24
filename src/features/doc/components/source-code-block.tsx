import type { HighlightCodeOptions } from "@/lib/highlight-code"
import { highlightCode } from "@/lib/highlight-code"
import { cn } from "@/lib/utils"
import { CodeBlockCaption, CodeBlockFrame } from "@/components/mdx-code-block"

type SourceCodeBlockProps = HighlightCodeOptions & {
  className?: string
  code: string
  language: string
  title?: string
  fillHeight?: boolean
}

export async function SourceCodeBlock({
  className,
  code,
  language,
  title,
  regionLabel = title ?? "Source code",
  fillHeight = false,
  showLineNumbers,
  highlightedLines,
}: SourceCodeBlockProps) {
  const html = await highlightCode(code, language, {
    regionLabel,
    showLineNumbers,
    highlightedLines,
  })

  return (
    <figure
      data-rehype-pretty-code-figure=""
      data-slot="source-code-block"
      className={cn(
        "not-prose",
        fillHeight && "my-0 flex h-full flex-col",
        className
      )}
    >
      {title && (
        <CodeBlockCaption
          className="pointer-coarse:min-h-12 pointer-coarse:pr-12"
          data-rehype-pretty-code-title=""
          data-language={language}
        >
          {title}
        </CodeBlockCaption>
      )}

      <CodeBlockFrame
        code={code}
        hasTitle={!!title}
        copyLabel={`Copy ${regionLabel}`}
        className={cn(
          "*:data-[slot=copy-button]:opacity-100 *:data-[slot=copy-button]:focus-visible:ring-ring *:data-[slot=copy-button]:pointer-coarse:size-10",
          !title && "*:data-fade-overlay:opacity-100",
          fillHeight && "flex-1 overflow-hidden"
        )}
      >
        {/* A single HTML string avoids serializing and reconciling every token. */}
        <div
          className={cn(
            "has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ring",
            "*:scroll-fade *:overflow-y-auto",
            fillHeight ? "h-full *:h-full" : "*:max-h-[min(30rem,60svh)]"
          )}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </CodeBlockFrame>
    </figure>
  )
}
