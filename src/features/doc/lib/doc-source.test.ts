import { remark } from "remark"
import remarkMdx from "remark-mdx"
import { visit } from "unist-util-visit"
import { describe, expect, it } from "vitest"

import { Index } from "@/registry/__index__"
import { getComponentDocs } from "@/features/doc/data/documents"

import { getDocSource } from "./doc-source"

describe("getDocSource", () => {
  it("keeps the example's default export and rewrites registry imports", async () => {
    const source = await getDocSource({ name: "elastic-slider-demo" })

    expect(source.language).toBe("tsx")
    expect(source.target).toBe("components/elastic-slider-demo.tsx")
    expect(source.code).toContain("export default function ElasticSliderDemo")
    expect(source.code).toContain('from "@/components/elastic-slider"')
  })

  it("reads the same code by registry name and explicit path", async () => {
    const { code, language } = await getDocSource({
      name: "github-contributions",
    })
    const direct = await getDocSource({
      src: "src/registry/components/github-contributions/github-contributions.tsx",
    })

    expect(direct).toMatchObject({ code, language })
  })

  it("reports the missing registry name", async () => {
    await expect(getDocSource({ name: "missing-example" })).rejects.toThrow(
      "missing-example"
    )
  })
})

it("links every inline and iframe preview to a standalone example", () => {
  const parser = remark().use(remarkMdx)
  const invalid: string[] = []

  for (const { slug, content } of getComponentDocs()) {
    visit(parser.parse(content), (node) => {
      if (
        node.type !== "mdxJsxFlowElement" &&
        node.type !== "mdxJsxTextElement"
      )
        return
      if (
        node.name !== "ComponentPreview" &&
        node.name !== "ComponentPreviewIframe"
      ) {
        return
      }

      const name = node.attributes.find(
        (attr) => attr.type === "mdxJsxAttribute" && attr.name === "name"
      )?.value
      if (
        typeof name !== "string" ||
        Index[name]?.type !== "registry:example"
      ) {
        invalid.push(`${slug}: ${String(name)}`)
      }
    })
  }

  expect(invalid).toEqual([])
})
