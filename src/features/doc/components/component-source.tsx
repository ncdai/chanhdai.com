import type { DocSourceReference } from "@/features/doc/lib/doc-source"
import { getDocSource } from "@/features/doc/lib/doc-source"

import { SourceCodeBlock } from "./source-code-block"

type ComponentSourceProps = DocSourceReference & {
  title?: string
  /** Line ranges to highlight, e.g. `{1,3-5}`. */
  "data-code-meta"?: string
  className?: string
}

export async function ComponentSource({
  title,
  "data-code-meta": codeMeta,
  className,
  ...reference
}: ComponentSourceProps) {
  const { code, language, target } = await getDocSource(reference)

  return (
    <SourceCodeBlock
      className={className}
      code={code}
      language={language}
      title={title}
      regionLabel={title ?? target ?? reference.src}
      highlightedLines={parseHighlightedLines(codeMeta)}
    />
  )
}

function parseHighlightedLines(meta?: string) {
  const ranges = meta?.match(/\{([\d,\s-]+)\}/)?.[1]

  if (!ranges) {
    return undefined
  }

  return ranges.split(",").flatMap((range) => {
    const [start, end = start] = range.split("-").map(Number)
    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
  })
}
