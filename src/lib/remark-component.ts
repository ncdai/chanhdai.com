import { visit } from "unist-util-visit"

import type { UnistNode, UnistTree } from "@/types/unist"
import { getDocDependencyLines } from "@/features/doc/lib/doc-dependencies"
import { getDocSource } from "@/features/doc/lib/doc-source"
import { getInstallPrompt } from "@/features/doc/lib/install-prompt"

export function remarkComponent() {
  return async (tree: UnistTree) => {
    const sources: Promise<void>[] = []

    visit(tree, (node: UnistNode, index, parent) => {
      if (!parent || typeof index !== "number") return

      if (node.name === "CarbonAdsMobile") {
        parent.children.splice(index, 1)
        return index
      }

      if (
        node.name === "ComponentSource" ||
        node.name === "ComponentPreview" ||
        node.name === "ComponentPreviewIframe"
      ) {
        sources.push(
          getSourceCodeBlock(node).then((block) => {
            parent.children[index] = block
          })
        )
      }

      if (node.name === "DocDependencies") {
        const name = getNodeAttributeByName(node, "name")?.value as string
        const paragraphs = getDocDependencyLines(name).map((line) => ({
          type: "paragraph",
          children: [{ type: "text", value: line }],
        }))

        parent.children.splice(index, 1, ...paragraphs)

        // Splicing shifts the next sibling.
        return index + paragraphs.length
      }

      if (node.name === "InstallPrompt") {
        const name = getNodeAttributeByName(node, "name")?.value as string
        const prompt = getInstallPrompt(name)

        if (prompt) {
          const codeBlock = { type: "code", lang: "text", value: prompt }
          parent.children[index] = codeBlock
        }
      }
    })

    await Promise.all(sources)
  }
}

async function getSourceCodeBlock(node: UnistNode) {
  const title = getNodeAttributeByName(node, "title")?.value
  const showLineNumbers = getNodeAttributeByName(node, "showLineNumbers")
  const { code, language } = await getDocSource(getSourceReference(node))

  return {
    type: "code",
    lang: language,
    meta: [
      title ? `title="${title}"` : "",
      showLineNumbers ? "showLineNumbers" : "",
    ]
      .filter(Boolean)
      .join(" "),
    value: code,
  }
}

function getSourceReference(node: UnistNode) {
  const src = getNodeAttributeByName(node, "src")?.value
  const name = getNodeAttributeByName(node, "name")?.value

  if (node.name === "ComponentSource" && typeof src === "string") return { src }
  if (typeof name === "string") return { name }

  throw new Error(`Missing source reference on <${node.name}>`)
}

function getNodeAttributeByName(node: UnistNode, name: string) {
  return node.attributes?.find((attribute) => attribute.name === name)
}
