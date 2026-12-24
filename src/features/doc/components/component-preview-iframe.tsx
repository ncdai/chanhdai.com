import { highlightCode } from "@/lib/highlight-code"
import { getRegistryItem } from "@/lib/registry"
import { CodeBlockCaption, CodeBlockFrame } from "@/components/mdx-code-block"
import { ComponentViewer } from "@/features/doc/components/component-viewer"

export async function ComponentPreviewIframe({ name }: { name: string }) {
  const item = await getRegistryItem(name)
  const file = item?.files?.[0]

  if (!file?.content) {
    return null
  }

  const language = file.path.split(".").pop() ?? "tsx"

  const highlightedCode = await highlightCode(file.content, language, {
    showLineNumbers: true,
  })

  return (
    <ComponentViewer
      name={name}
      code={
        <figure
          data-rehype-pretty-code-figure=""
          className="my-0 flex h-full flex-col"
        >
          <CodeBlockCaption
            data-rehype-pretty-code-title=""
            data-language={language}
          >
            {file.target}
          </CodeBlockCaption>

          <CodeBlockFrame
            className="flex-1 overflow-hidden"
            code={file.content}
            hasTitle
          >
            <div
              className="h-full [&_pre]:h-full [&_pre]:scroll-fade [&_pre]:overflow-y-auto"
              dangerouslySetInnerHTML={{ __html: highlightedCode }}
            />
          </CodeBlockFrame>
        </figure>
      }
    />
  )
}
