import { getDocSource } from "@/features/doc/lib/doc-source"

import { ComponentPreviewIframeViewer } from "./component-preview-iframe-viewer"
import { SourceCodeBlock } from "./source-code-block"

export async function ComponentPreviewIframe({ name }: { name: string }) {
  const { code, language, target } = await getDocSource({ name })

  return (
    <ComponentPreviewIframeViewer
      name={name}
      code={
        <SourceCodeBlock
          code={code}
          language={language}
          title={target}
          showLineNumbers
          fillHeight
        />
      }
    />
  )
}
