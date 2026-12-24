import type { HighlightCodeOptions } from "@/lib/highlight-code"
import { highlightCode } from "@/lib/highlight-code"
import { cn } from "@/lib/utils"
import { CodeBlockCaption, CodeBlockFrame } from "@/components/mdx-code-block"

type SourceCodeBlockProps = HighlightCodeOptions & {
  code: string
  language: string
  title?: string
  fillHeight?: boolean
}

export async function SourceCodeBlock({
  code,
  language,
  title,
  fillHeight = false,
  showLineNumbers,
  highlightedLines,
}: SourceCodeBlockProps) {
  const html = await highlightCode(code, language, {
    showLineNumbers,
    highlightedLines,
  })

  return (
    <figure
      data-rehype-pretty-code-figure=""
      className={cn("not-prose", fillHeight && "my-0 flex h-full flex-col")}
    >
      {title && (
        <CodeBlockCaption
          data-rehype-pretty-code-title=""
          data-language={language}
        >
          {title}
        </CodeBlockCaption>
      )}

      <CodeBlockFrame
        code={code}
        hasTitle={!!title}
        className={fillHeight ? "flex-1 overflow-hidden" : undefined}
      >
        {/* A single HTML string avoids serializing and reconciling every token. */}
        <div
          className={
            fillHeight
              ? "h-full [&_pre]:h-full [&_pre]:scroll-fade [&_pre]:overflow-y-auto"
              : undefined
          }
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </CodeBlockFrame>
    </figure>
  )
}
